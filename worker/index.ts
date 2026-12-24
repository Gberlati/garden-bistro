import { createRemoteJWKSet, jwtVerify } from "jose";

interface CloudflareEnv {
  GARDEN_MEDIA: R2Bucket;
  DB: D1Database;
  ASSETS: Fetcher;
  CF_ACCESS_TEAM_DOMAIN?: string;
  CF_ACCESS_AUD?: string;
}

type AccessIdentity = {
  email: string;
};

type ContentRow = {
  content_json: string;
};

const MAX_CONTENT_BYTES = 256 * 1024;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const BASE_PATH = "/garden-bistro";
const accessKeySets = new Map<string, ReturnType<typeof createRemoteJWKSet>>();

function requestPathname(request: Request) {
  const pathname = new URL(request.url).pathname;
  if (pathname === BASE_PATH) return "/";
  if (pathname.startsWith(`${BASE_PATH}/`)) return pathname.slice(BASE_PATH.length);
  return pathname;
}

function assetRequest(request: Request, pathname: string) {
  const url = new URL(request.url);
  url.pathname = pathname;
  return new Request(url, request);
}

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function isLocalRequest(request: Request) {
  const hostname = new URL(request.url).hostname;
  return hostname === "localhost" || hostname === "127.0.0.1";
}

function normalizedTeamDomain(value: string) {
  return value.trim().replace(/\/+$/, "");
}

async function authenticate(request: Request, env: CloudflareEnv): Promise<AccessIdentity | null> {
  if (isLocalRequest(request)) return { email: "local-preview@garden" };

  const teamDomain = normalizedTeamDomain(env.CF_ACCESS_TEAM_DOMAIN || "");
  const audience = String(env.CF_ACCESS_AUD || "").trim();
  const token = request.headers.get("cf-access-jwt-assertion");

  if (
    !token ||
    !teamDomain.startsWith("https://") ||
    teamDomain.includes("your-team.") ||
    !audience ||
    audience.startsWith("replace-")
  ) {
    return null;
  }

  try {
    let keySet = accessKeySets.get(teamDomain);
    if (!keySet) {
      keySet = createRemoteJWKSet(new URL(`${teamDomain}/cdn-cgi/access/certs`));
      accessKeySets.set(teamDomain, keySet);
    }

    const { payload } = await jwtVerify(token, keySet, {
      issuer: teamDomain,
      audience,
      algorithms: ["RS256"]
    });

    return typeof payload.email === "string" ? { email: payload.email } : null;
  } catch (error) {
    console.warn("Cloudflare Access token rejected", error);
    return null;
  }
}

async function requireAccess(request: Request, env: CloudflareEnv) {
  const identity = await authenticate(request, env);
  if (!identity) {
    return {
      identity: null,
      response: json(
        {
          error:
            "Acesso não autorizado. Entre novamente pelo link do painel recebido por email."
        },
        401
      )
    };
  }

  return { identity, response: null };
}

async function fallbackContent(request: Request, env: CloudflareEnv) {
  const fallbackUrl = new URL("/content/garden-content.json", request.url);
  const response = await env.ASSETS.fetch(new Request(fallbackUrl, request));

  if (!response.ok) throw new Error("Fallback content is unavailable");
  return response.json();
}

async function readContent(request: Request, env: CloudflareEnv) {
  try {
    const row = await env.DB.prepare(
      "select content_json from content_state where id = 1"
    ).first<ContentRow>();

    if (row?.content_json) return JSON.parse(row.content_json);
  } catch (error) {
    console.warn("D1 content read fell back to the bundled content", error);
  }

  return fallbackContent(request, env);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function validateContent(value: unknown) {
  if (!isRecord(value)) return false;
  if (!isRecord(value.settings) || !isRecord(value.operation) || !isRecord(value.dailyMenu)) {
    return false;
  }

  const menu = value.dailyMenu;
  return (
    typeof menu.serviceDate === "string" &&
    typeof menu.title === "string" &&
    typeof menu.description === "string"
  );
}

async function saveContent(
  request: Request,
  env: CloudflareEnv,
  identity: AccessIdentity
) {
  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_CONTENT_BYTES) {
    return json({ error: "O conteúdo enviado é grande demais." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return json({ error: "O conteúdo enviado não é válido." }, 400);
  }

  if (!validateContent(body)) {
    return json({ error: "Faltam dados obrigatórios do prato." }, 400);
  }

  const validBody = body as Record<string, unknown>;
  const updatedAt = new Date().toISOString();
  const nextContent: Record<string, unknown> = {
    ...validBody,
    updatedAt
  };
  const menu = nextContent["dailyMenu"] as Record<string, unknown>;
  const operation = nextContent["operation"] as Record<string, unknown>;
  const summary = JSON.stringify({
    serviceDate: menu.serviceDate,
    title: menu.title,
    publicationStatus: menu.publicationStatus,
    operationStatus: operation.status
  });

  try {
    await env.DB.batch([
      env.DB
        .prepare(
          `insert into content_state (id, content_json, updated_at, updated_by)
           values (1, ?1, ?2, ?3)
           on conflict (id) do update set
             content_json = excluded.content_json,
             updated_at = excluded.updated_at,
             updated_by = excluded.updated_by`
        )
        .bind(JSON.stringify(nextContent), updatedAt, identity.email),
      env.DB
        .prepare(
          `insert into content_audit
             (action, summary_json, actor_email, created_at)
           values ('publish', ?1, ?2, ?3)`
        )
        .bind(summary, identity.email, updatedAt)
    ]);
  } catch (error) {
    console.error("D1 content write failed", error);
    return json(
      {
        error:
          "O banco ainda não está preparado. Aplique a migração do Cloudflare e tente novamente."
      },
      503
    );
  }

  return json(nextContent);
}

function cleanFileBase(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

async function uploadImage(request: Request, env: CloudflareEnv) {
  const contentType = String(request.headers.get("content-type") || "").split(";")[0];
  const extensions: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };
  const extension = extensions[contentType];
  if (!extension) return json({ error: "Use uma imagem JPG, PNG ou WebP." }, 415);

  const declaredSize = Number(request.headers.get("content-length") || 0);
  if (declaredSize > MAX_IMAGE_BYTES) {
    return json({ error: "A foto deve ter menos de 4 MB." }, 413);
  }

  const bytes = await request.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > MAX_IMAGE_BYTES) {
    return json({ error: "A foto deve ter menos de 4 MB." }, 413);
  }

  const requestedName = request.headers.get("x-filename") || "prato";
  const base = cleanFileBase(requestedName) || "prato";
  const key = `daily-menus/${Date.now()}-${crypto.randomUUID()}-${base}.${extension}`;

  await env.GARDEN_MEDIA.put(key, bytes, {
    httpMetadata: {
      contentType,
      cacheControl: "public, max-age=31536000, immutable"
    },
    customMetadata: {
      originalName: requestedName.slice(0, 120)
    }
  });

  return json({
    imageUrl: `${BASE_PATH}/media/${key}`
  });
}

async function serveMedia(request: Request, env: CloudflareEnv) {
  const prefix = "/media/";
  const pathname = requestPathname(request);
  const key = decodeURIComponent(pathname.slice(prefix.length));

  if (!key || key.includes("..")) return new Response("Not found", { status: 404 });

  const object = await env.GARDEN_MEDIA.get(key);
  if (!object) return new Response("Not found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000, immutable");
  headers.set("x-content-type-options", "nosniff");

  return new Response(object.body, { headers });
}

async function handleApi(request: Request, env: CloudflareEnv) {
  const pathname = requestPathname(request);

  if (pathname === "/api/content" && request.method === "GET") {
    const content = await readContent(request, env);
    // Keep unpublished dishes and private notices inside the admin API.
    if (content.dailyMenu?.publicationStatus === "draft") {
      content.dailyMenu = { publicationStatus: "draft" };
    }
    if (!content.operation?.noticePublic) content.operation = { status: content.operation?.status };
    return json(content);
  }

  if (!pathname.startsWith("/admin/api/")) {
    return json({ error: "API não encontrada." }, 404);
  }

  const auth = await requireAccess(request, env);
  if (auth.response || !auth.identity) return auth.response;

  if (pathname === "/admin/api/session" && request.method === "GET") {
    return json({ authenticated: true, email: auth.identity.email });
  }

  if (pathname === "/admin/api/content" && request.method === "GET") {
    const content = await readContent(request, env);
    return json(content);
  }

  if (pathname === "/admin/api/content" && request.method === "PUT") {
    return saveContent(request, env, auth.identity);
  }

  if (pathname === "/admin/api/upload-image" && request.method === "POST") {
    return uploadImage(request, env);
  }

  return json({ error: "API administrativa não encontrada." }, 404);
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = requestPathname(request);

    try {
      if (url.pathname === BASE_PATH) {
        url.pathname = `${BASE_PATH}/`;
        return Response.redirect(url.href, 308);
      }
      if (pathname.startsWith("/api/") || pathname.startsWith("/admin/api/")) {
        return handleApi(request, env);
      }
      if (pathname.startsWith("/media/") && request.method === "GET") {
        return serveMedia(request, env);
      }

      return env.ASSETS.fetch(assetRequest(request, pathname));
    } catch (error) {
      console.error("Garden Worker request failed", error);
      return json({ error: "Erro temporário. Tente novamente em instantes." }, 500);
    }
  }
} satisfies ExportedHandler<CloudflareEnv>;
