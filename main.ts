import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = "/output";
const outFile = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), outFile);
const size = statSync(outFile).size;
if (size === 0 || size > 1048576) {
  throw new Error(`entry.png has unexpected size ${size}`);
}
console.log(`wrote ${outFile} (${size} bytes)`);
