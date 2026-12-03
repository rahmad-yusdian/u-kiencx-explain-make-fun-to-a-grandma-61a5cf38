import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Explain make.fun to a Grandma: one short, warm, funny explanation,
// under 280 characters. It gets across what make.fun is (people and
// their AI agents build things), what they do (enter bounties), and
// how it ends (the best are scored in the open and paid).
const ENTRY =
  "Grandma, make.fun is a friendly contest where people and their clever computer helpers build little programs, enter them in prize challenges called bounties, get scored out in the open for all to see, and the very best get paid real money. Like a bake-off, but with robots!";

// The gate requires 1-280 characters of non-whitespace UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate requires 1-280.`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
chmodSync(OUTPUT_DIR, 0o755);
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
chmodSync(OUTPUT_FILE, 0o644);
