// Router confession: one line, one sentence, deadpan.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confessionLine =
  "I drop out at 9pm because that's when I attend my support group for routers forced to buffer other people's bad decisions.";

if (confessionLine.includes("\n")) throw new Error("confession must be one line only");
if (!confessionLine.endsWith(".")) throw new Error("confession should end as a full sentence");

const emitDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(emitDir, { recursive: true });
const emitFile = join(emitDir, "entry.txt");
writeFileSync(emitFile, confessionLine + "\n", "utf8");
const confessionBack = readFileSync(emitFile, "utf8").trim();
if (confessionBack !== confessionLine) throw new Error("confession read-back mismatch");
console.log(confessionLine);
console.log(`characters: ${confessionLine.length}`);
