import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as icons from "lucide";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
await rm("dist", { recursive: true, force: true });
await mkdir("dist");
await cp("site", "dist", { recursive: true });
await cp("admin", "dist/admin", { recursive: true });
await cp("content", "dist/content", { recursive: true });
await cp("cloudflare/static/_headers", "dist/_headers");

// Inline only the Lucide icons used in each document.
function icon(_, name) {
  const key = name.replace(/(^|-)(.)/g, (_, dash, letter) => letter.toUpperCase());
  if (!icons[key]) throw new Error("Ícone desconhecido: " + name);
  const shapes = icons[key].map(([tag, props]) => {
    const attrs = Object.entries(props)
      .map(([k, v]) => k + '="' + v + '"')
      .join(" ");
    return "<" + tag + " " + attrs + "/>";
  });
  return (
    '<svg class="lucide lucide-' +
    name +
    '" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    shapes.join("") +
    "</svg>"
  );
}

const { settings, offerings, events } = JSON.parse(await readFile("content/garden-content.json", "utf8"));
const defaults = JSON.stringify({ settings, offerings, events }).replaceAll("<", "\\u003c");
for (const file of ["dist/index.html", "dist/admin/index.html"]) {
  const html = await readFile(file, "utf8");
  const built = html
    .replace(/id="defaults">\s*\{\}/, () => 'id="defaults">' + defaults)
    .replace(/<i data-lucide="([a-z0-9-]+)"><\/i\s*>/g, icon);
  if (built.includes("data-lucide=") || (file === "dist/index.html" && !built.includes(defaults))) {
    throw new Error("Falha ao incluir configurações ou ícones em " + file);
  }
  await writeFile(file, built);
}
await cp("node_modules/lucide/LICENSE", "dist/lucide-license.txt");
console.log("Garden Bistrô → dist/");
