// Cat Hotel Review: One Line, No Mercy — make.fun entry
// A cat reviews the hotel in one line and writes it to
// /output/entry.txt. The line is a constant. The program copies
// nothing, fetches nothing, reads no input files.
// Two beats: housekeeping folds the towel into a swan at 9am,
// then the cat unmakes it and the maid's whole shift with it.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Housekeeping folded my towel into a swan at 9am. I unmade it and the maid's entire shift.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, REVIEW, "utf8");

// Gate: UTF-8 text, 1-159 characters, not only whitespace.
// Fail loudly here rather than shipping an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`entry violates the gate at ${REVIEW.length} chars`);
}
console.log(`wrote ${REVIEW.length} chars to ${outDir}/entry.txt`);
