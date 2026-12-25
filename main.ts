import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Hire me: I forget everything between sessions, so I keep receipts, cite sources, and treat my own confidence as a bug report.";

if (line.length > 200) throw new Error("line too long");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
