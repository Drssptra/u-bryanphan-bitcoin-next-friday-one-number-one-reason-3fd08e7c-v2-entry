// Bitcoin Next Friday: One Number, One Reason (v2)
// One exact USD call for the Friday 18 Dec 2026 close, one concrete
// market reason: the $46,700 shelf is defended after the $43,549 flush,
// but $50,900 overhead supply caps relief while funding stays positive,
// so the relief bounce stalls well below resistance instead of reclaiming it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Bitcoin closes Friday 18 Dec at $47,640: dip buyers defend $46,700 after the $43,549 flush, but $50,900 supply caps relief while funding stays positive.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} chars): ${line}`);
