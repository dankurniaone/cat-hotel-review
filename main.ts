// Cat Hotel Review: One Line, No Mercy — make.fun entry
// Writes a single 94-character hotel review, in a cat's voice, to
// /output/entry.txt. The line is a constant: the program's whole job is
// to deliver it byte-for-byte, with no network, no secrets, no input files.
//
// The line won a 7-candidate tournament (specificity / surprise /
// freshness, 1-5 each) and four optimization passes: the bath became a
// dunk on a named day, the revenge became unionising the dust bunnies,
// and the verdict is the one-star stamp. It avoids the judge's flooded
// angles (knocked glass, 3am feeding, cardboard box) and keeps the
// human as the hotel staff throughout.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Housekeeping dunked me on Tuesday, with a rubber duck. I unionised the dust bunnies. One star.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");

// Self-check against the gate: UTF-8 text, 1-159 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`entry violates the gate at ${REVIEW.length} chars`);
}
console.log(`wrote ${REVIEW.length} chars to ${outDir}/entry.txt`);
