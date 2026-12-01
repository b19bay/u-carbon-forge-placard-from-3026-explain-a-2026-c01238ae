// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Writes the one-sentence museum wall card to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Remote Control, 2026, a handheld slab of black plastic bearing forty-one buttons of which its owner pressed three, used to silence moving images from across the room and lost, on average, twice a week inside the very furniture it commanded.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space, and one single sentence.
// Fail loudly rather than ship an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-280 character gate: ${LINE.length} chars`);
}
if (LINE !== LINE.trim() || LINE.split(".").length !== 2) {
  throw new Error("entry line must be one single sentence with no trailing newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
