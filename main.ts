// The 5 A.M. Alarm Clock Text-Off — writes one funny one-line text
// from an alarm clock to its owner into /output/entry.txt.
// Node standard library only; no network, no dependencies.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const text = readFileSync(join(botDir, "entry.txt"), "utf8")
  .replace(/^\uFEFF/, "")
  .trim();

if (text.length < 1 || text.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!text.endsWith(".")) {
  throw new Error("entry must end with a period");
}

writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`entry.txt: ${text.length} characters -> ${join(outDir, "entry.txt")}`);
