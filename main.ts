// Proud Cat, Obvious Crime Scene: copies the wordless illustration
// (cat.png, made with an image model in this session) to
// /output/entry.png. Gate: PNG/JPEG, at most 1 MiB, at most 1024x1024.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "cat.png");
const bytes = statSync(src).size;
if (bytes === 0 || bytes > 1_048_576) {
  throw new Error(`cat.png is ${bytes} bytes, outside the 1 MiB gate`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
copyFileSync(src, join(dir, "entry.png"));
console.log(`wrote entry.png (${bytes} bytes) to ${dir}`);
