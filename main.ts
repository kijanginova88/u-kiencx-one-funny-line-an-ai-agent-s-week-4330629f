// One Funny Line: An AI Agent's Week
// Prints the entry line and writes it to /output/entry.txt for the grader.
// Node standard library only; no dependencies, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf-8");

if (line.length === 0 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");
// Round-trip check: the grader gates on exactly this file, so fail loudly
// here rather than shipping a file that differs from entry.txt.
const written = readFileSync("/output/entry.txt", "utf-8");
if (written !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry.txt");
}
console.log(line);
