import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft: a battery at 3% watching its owner waste the last of it.
const line =
  "I am at three percent and you just opened the front camera to check whether you still look tired today. You do. We both do.";

const words = line.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`line has ${words.length} words, limit is 25`);
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`line has ${line.length} characters, gate is 1-200`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${words.length} words, ${line.length} chars)`);
