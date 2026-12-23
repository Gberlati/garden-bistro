import { createServer } from "node:http";
import { createReadStream, promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = __dirname;
const contentPath = path.join(rootDir, "content", "garden-content.json");
const uploadsDir = path.join(rootDir, "site", "assets", "uploads");
const port = Number(process.env.PORT || 4173);
const adminPin = process.env.GARDEN_ADMIN_PIN || "garden";
const sessionToken = crypto.randomBytes(32).toString("hex");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sendJson(response, status, data, headers = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers
  });
  response.end(JSON.stringify(data, null, 2));
}

function sendText(response, status, text) {
  response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(text);
}

function isAuthenticated(request) {
  const cookie = request.headers.cookie || "";
  return cookie.split(";").some((part) => part.trim() === `garden_session=${sessionToken}`);
}

function readBuffer(request, limit = 30 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error("Payload too large"));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => resolve(Buffer.concat(chunks)));
    request.on("error", reject);
  });
}

async function readBody(request, limit) {
  return (await readBuffer(request, limit)).toString("utf8");
}

async function readJsonBody(request) {
  const body = await readBody(request);
  return body ? JSON.parse(body) : {};
}

function cleanFilename(filename) {
  const ext = path.extname(filename || "").toLowerCase();
  const safeExt = [".jpg", ".jpeg", ".png", ".webp"].includes(ext) ? ext : ".jpg";
  const base = path
    .basename(filename || "garden-upload", ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return `${Date.now()}-${base || "garden-upload"}${safeExt}`;
}

async function handleApi(request, response, url) {
  if (url.pathname === "/admin/api/session" && request.method === "GET") {
    sendJson(response, 200, { authenticated: true, email: "local-preview@garden" });
    return true;
  }

  if (url.pathname === "/api/session" && request.method === "GET") {
    sendJson(response, 200, { authenticated: isAuthenticated(request) });
    return true;
  }

  if (url.pathname === "/api/login" && request.method === "POST") {
    const body = await readJsonBody(request);
    if (body.pin !== adminPin) {
      sendJson(response, 401, { error: "PIN inválido" });
      return true;
    }

    sendJson(response, 200, { authenticated: true }, {
      "Set-Cookie": `garden_session=${sessionToken}; HttpOnly; SameSite=Lax; Path=/`
    });
    return true;
  }

  if (url.pathname === "/api/logout" && request.method === "POST") {
    sendJson(response, 200, { authenticated: false }, {
      "Set-Cookie": "garden_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
    });
    return true;
  }

  if (
    ["/api/content", "/admin/api/content"].includes(url.pathname) &&
    request.method === "GET"
  ) {
    const file = await fs.readFile(contentPath, "utf8");
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    response.end(file);
    return true;
  }

  if (
    ["/api/content", "/admin/api/content"].includes(url.pathname) &&
    request.method === "PUT"
  ) {
    if (url.pathname === "/api/content" && !isAuthenticated(request)) {
      sendJson(response, 401, { error: "Sessão expirada" });
      return true;
    }

    const body = await readJsonBody(request);
    const nextContent = {
      ...body,
      updatedAt: new Date().toISOString()
    };
    await fs.writeFile(contentPath, `${JSON.stringify(nextContent, null, 2)}\n`, "utf8");
    sendJson(response, 200, nextContent);
    return true;
  }

  if (url.pathname === "/admin/api/upload-image" && request.method === "POST") {
    const contentType = String(request.headers["content-type"] || "").split(";")[0];
    const extensions = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp"
    };
    const extension = extensions[contentType];
    if (!extension) {
      sendJson(response, 415, { error: "Imagem inválida" });
      return true;
    }

    const bytes = await readBuffer(request, 4 * 1024 * 1024);
    await fs.mkdir(uploadsDir, { recursive: true });
    const originalName = String(request.headers["x-filename"] || `prato${extension}`);
    const filename = cleanFilename(originalName);
    await fs.writeFile(path.join(uploadsDir, filename), bytes);
    sendJson(response, 200, {
      imageUrl: `/assets/uploads/${filename}`
    });
    return true;
  }

  if (url.pathname === "/api/upload-image" && request.method === "POST") {
    if (!isAuthenticated(request)) {
      sendJson(response, 401, { error: "Sessão expirada" });
      return true;
    }

    const body = await readJsonBody(request);
    const match = String(body.dataUrl || "").match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
    if (!match) {
      sendJson(response, 400, { error: "Imagem inválida" });
      return true;
    }

    await fs.mkdir(uploadsDir, { recursive: true });
    const filename = cleanFilename(body.filename);
    const filePath = path.join(uploadsDir, filename);
    await fs.writeFile(filePath, Buffer.from(match[2], "base64"));
    sendJson(response, 200, {
      imageUrl: `assets/uploads/${filename}`,
      previewUrl: `/site/assets/uploads/${filename}`
    });
    return true;
  }

  return false;
}

async function serveStatic(request, response, url) {
  const pathname = decodeURIComponent(url.pathname);
  const defaultPath =
    pathname === "/"
      ? "/site/index.html"
      : pathname.startsWith("/assets/")
        ? `/site${pathname}`
        : pathname === "/vendor/lucide.min.js"
          ? "/node_modules/lucide/dist/umd/lucide.min.js"
        : pathname;
  const filePath = path.normalize(path.join(rootDir, defaultPath));

  if (!filePath.startsWith(rootDir)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  try {
    const stats = await fs.stat(filePath);
    const finalPath = stats.isDirectory() ? path.join(filePath, "index.html") : filePath;
    const ext = path.extname(finalPath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-store" : "public, max-age=300"
    });
    createReadStream(finalPath).pipe(response);
  } catch {
    sendText(response, 404, "Not found");
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);

  try {
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/admin/api/")) {
      const handled = await handleApi(request, response, url);
      if (!handled) sendJson(response, 404, { error: "API não encontrada" });
      return;
    }

    await serveStatic(request, response, url);
  } catch (error) {
    sendJson(response, 500, { error: error.message || "Erro interno" });
  }
});

server.listen(port, () => {
  console.log(`Garden Bistro local server: http://localhost:${port}`);
  console.log(`Admin: http://localhost:${port}/admin/`);
  console.log(`PIN local: ${adminPin}`);
});
