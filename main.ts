// The Funniest Gym Excuse — writes one line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "Can't go today — I already did cardio: my heart raced reading the gym's 'we miss you' email, and I had to sit down to recover from it.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(EXCUSE);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE + "\n", "utf8");
const bytes = Buffer.byteLength(EXCUSE, "utf8");
console.log(`wrote ${[...EXCUSE].length} characters (${bytes} UTF-8 bytes) to ${outPath}`);
