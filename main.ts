// Placard from 3026 — a museum wall card from the year 3026 explaining
// a 2026 household object (the television remote control) to future
// archaeologists. The program writes the single placard sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Remote Control, 2026, a slab of black plastic with forty-one buttons of which its owner pressed three, that muted the screen from across the room and lost twice a week in the furniture it commanded.";

function checkPlacard(text: string): void {
  // competition.yaml: /output/entry.txt must hold UTF-8 text of 1 to 280
  // characters, not only white space, forming one single sentence.
  // Fail loudly instead of shipping an entry the sealed scorer refuses.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (text.length < 1 || text.length > 280 || text.trim().length === 0 || sentences.length !== 1) {
    throw new Error(`entry text fails the 1-280 character, one-sentence gate: ${text.length} chars`);
  }
}

function main(): void {
  checkPlacard(PLACARD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PLACARD, "utf8");
}

main();
