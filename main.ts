import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// One sentence of advice for someone starting over: begin with the
// smallest real thing you touch every day, not the whole life at once.
const line =
  "Start with the drawer you open every day, not the life you want someday.";

if (line.length === 0 || line.length > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${line.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, line, "utf8");
