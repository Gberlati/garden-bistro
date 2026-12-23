import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(projectRoot, "dist");

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(path.join(projectRoot, "site"), outputDir, { recursive: true });
await cp(path.join(projectRoot, "admin"), path.join(outputDir, "admin"), {
  recursive: true
});
await cp(path.join(projectRoot, "content"), path.join(outputDir, "content"), {
  recursive: true
});
await mkdir(path.join(outputDir, "vendor"), { recursive: true });
await cp(
  path.join(projectRoot, "node_modules", "lucide", "dist", "umd", "lucide.min.js"),
  path.join(outputDir, "vendor", "lucide.min.js")
);
await cp(
  path.join(projectRoot, "cloudflare", "static", "_headers"),
  path.join(outputDir, "_headers")
);

console.log("Cloudflare static bundle ready in dist/");
