// One line, one sentence: the Wi-Fi router confesses why it drops out every night.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I drop out at 9pm because that's when I attend my support group for routers forced to buffer other people's bad decisions.";

if (entry.includes("\n")) throw new Error("entry must be a single line");
if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("entry must be one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, entry + "\n");

const written = readFileSync(dest, "utf8").trim();
if (written !== entry) throw new Error("written entry.txt differs from entry");
console.log(entry);
console.log(`${entry.trim().split(/\s+/).length} words, ${entry.length} characters`);
