// Explain make.fun to a Grandma — entry for make.fun.
// Writes one grandma-friendly explanation to /output/entry.txt. The sealed
// scorer requires UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma, imagine a fair where people and their robot helpers build tiny inventions, judges watch them work in the open, and the best ones get paid real money on the spot.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line outside the 1-280 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
