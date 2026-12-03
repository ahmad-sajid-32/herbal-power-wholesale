// Restores binary assets (product/hero images, PDFs, favicon) from their
// base64-encoded .b64 copies. Binaries travel through Git as text because the
// push pipeline only accepts UTF-8 files; this script runs automatically via
// the predev / prebuild hooks in package.json, so `npm run dev`,
// `npm run build` and Vercel builds all restore the real files first.
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const searchDirs = ["public", "app"];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (entry.name.endsWith(".b64")) out.push(p);
  }
  return out;
}

let restored = 0;
for (const dir of searchDirs) {
  for (const b64Path of walk(join(root, dir))) {
    const target = b64Path.slice(0, -4); // strip .b64
    if (existsSync(target) && statSync(target).size > 0) continue;
    const data = Buffer.from(readFileSync(b64Path, "utf8").trim(), "base64");
    writeFileSync(target, data);
    restored++;
    console.log(`[decode-assets] restored ${target.replace(root + "/", "")} (${data.length} bytes)`);
  }
}
if (restored === 0) console.log("[decode-assets] all binary assets already present");
