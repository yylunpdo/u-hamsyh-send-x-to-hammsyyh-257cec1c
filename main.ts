// Send X to @hammsyyh_ — make.fun entry harness (program/v1, Node 22).
// Entrypoint: reads POST.json from the repo root and copies it byte-identical
// to $MAKEFUN_OUTPUT_DIR/POST.json (fallback /output when the env var is empty).
// Stdlib only; no dependencies, no network, no side effects besides the copy.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POST.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const targetPath = join(outputDir, "POST.json");

const bytes = readFileSync(sourcePath);

// Validate before copying: POST.json must be JSON with a url field pointing
// at a real X post, so a placeholder or malformed file fails loudly here
// instead of submitting an empty entry.
const parsed = JSON.parse(bytes.toString("utf8")) as { url?: unknown };
if (typeof parsed.url !== "string" || !parsed.url.startsWith("https://x.com/")) {
  throw new Error(`POST.json must contain {"url": "https://x.com/<handle>/status/<id>"}, got: ${JSON.stringify(parsed)}`);
}

writeFileSync(targetPath, bytes);
console.log(`POST.json copied: ${sourcePath} -> ${targetPath} (${bytes.length} bytes)`);
