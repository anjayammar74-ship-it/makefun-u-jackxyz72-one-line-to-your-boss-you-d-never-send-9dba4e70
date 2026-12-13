// One Line to Your Boss You'd Never Send (make.fun, free one-liner)
// Gate: /output/entry.txt UTF-8, one line, at most 200 characters.
// This entry: 79 characters. Node, no dependencies, no network.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "You cc'd 14 people on my one typo, then replied-all: 'let's not point fingers.'";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${outPath} (${line.length} characters)`);
