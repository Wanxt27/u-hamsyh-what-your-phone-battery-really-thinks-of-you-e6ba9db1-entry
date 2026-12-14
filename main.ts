import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sharpened: cut every word that was only explaining the joke. What remains
// is the witness statement — one small, recognisable act, then the verdict.
const line =
  "At 3%, you open the front camera to see if you still look tired. You do. We both do now.";

function validate(text: string): { words: number; chars: number } {
  const trimmed = text.trim();
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const chars = trimmed.length;
  if (words === 0 || words > 25) {
    throw new Error(`word count ${words} is outside 1-25`);
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`character count ${chars} is outside the 1-200 gate`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be exactly one line");
  }
  return { words, chars };
}

const { words, chars } = validate(line);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${words} words, ${chars} chars)`);
