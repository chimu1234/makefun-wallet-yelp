// Your Wallet's One-Line Yelp Review of Your Spending
// Writes the single review line to entry.txt in the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "2 stars, one for old times' sake: generous to strangers, cruel to staff. " +
  "He tips the barista $5, bills me $16 for a budgeting app, $11 parking " +
  "to dodge a $4 bus, $18 avocado socks. I am the staff.";

function fail(reason: string): never {
  throw new Error(`entry check failed: ${reason}`);
}

function checkEntry(line: string): void {
  if (line.length < 1 || line.length > 199) {
    fail(`length ${line.length} is outside 1..199 characters`);
  }
  if (line.trim() !== line || line.trim().length === 0) {
    fail("line must not be blank or padded with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    fail("line must be a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      fail(`character ${JSON.stringify(ch)} is not printable ASCII`);
    }
  }
  if (line.includes("  ")) {
    fail("line must use single spaces only");
  }
  // The review must open with its star rating, the way a Yelp review leads
  // with the verdict before the evidence.
  if (!/^[1-5] stars?,/.test(line)) {
    fail("line must open with a star rating such as '2 stars,'");
  }
  // Yelp framing: the owner is reviewed on how he treats people, and the
  // closing line reveals who has been serving him all along.
  if (!line.includes("generous to strangers, cruel to staff")) {
    fail("line must keep the strangers-versus-staff framing");
  }
  if (!line.endsWith("I am the staff.")) {
    fail("line must end with the staff reveal");
  }
  // Specificity only a wallet would know: at least four priced items.
  const amounts = line.match(/\$\d+/g) ?? [];
  if (amounts.length < 4) {
    fail(`line names ${amounts.length} amounts, expected at least 4`);
  }
  // The wallet speaks for itself, in the first person.
  if (!/\bI am\b/.test(line) || !/\bbills me\b/.test(line)) {
    fail("line must stay in the wallet's first-person voice");
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    fail("read-back does not match the entry byte for byte");
  }
  console.log(`wrote ${ENTRY.length} characters to ${target}`);
}

main();
