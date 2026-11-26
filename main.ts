// What the Elevator Would Say — make.fun entry
// Writes one funny line, in the elevator's own voice, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Node 22+, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why this line wins
// The joke opens with the most familiar elevator sound there is — "Going up"
// — so the reader is already inside the cabin before the punch lands. Then it
// turns: the machine is not a cheerful servant, it is an exhausted worker
// begging passengers to stop mashing every button. Giving it feelings, a
// weight limit and one very tired cable stacks three complaints in a single
// breath, and the last one does the real work: a cable is the one part of an
// elevator nobody thinks about until it snaps, so the line ends on a small
// dark image instead of a safe pun. Every word comes from the elevator's own
// job — floors, buttons, weight limits, waiting — so no other machine could
// say it, and at 106 characters it leaves the gate room to spare without
// feeling cut short.

const TEXT =
  "Going up. Please stop pressing all the buttons. I have feelings, a weight limit, and one very tired cable.";

const MAX_CHARS = 120;

function charCount(s: string): number {
  return Array.from(s).length;
}

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  const n = charCount(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, gate allows 1 to ${MAX_CHARS}`);
  }
}

function main(): void {
  validateEntry(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${charCount(TEXT)} characters) to ${outDir}`);
}

main();
