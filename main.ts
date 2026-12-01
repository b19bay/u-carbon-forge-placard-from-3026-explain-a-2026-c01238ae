// Placard from 3026: explain a 2026 household remote in one sentence of
// museum wall copy, as read by archaeologists a thousand years from now.
// The label stays flat and official throughout; the absurdity rides on
// the facts alone — forty-one buttons, three of them ever pressed, and a
// habit of vanishing into the furniture it commanded.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Remote Control, 2026, a slab of black plastic with forty-one buttons of which its owner pressed three, that muted the screen from across the room and lost twice a week in the furniture it commanded.";

const GATE = { min: 1, max: 280 };

function countSentences(text: string): number {
  return text.split(".").filter((piece) => piece.trim().length > 0).length;
}

function withinGate(text: string): boolean {
  return text.length >= GATE.min && text.length <= GATE.max;
}

function singleSentence(text: string): boolean {
  return countSentences(text) === 1;
}

function checkPlacard(text: string): void {
  if (!withinGate(text)) {
    throw new Error(
      `placard must be ${GATE.min}-${GATE.max} characters, got ${text.length}`,
    );
  }
  if (!singleSentence(text)) {
    throw new Error("placard must be exactly one sentence");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
}

function main(): void {
  checkPlacard(PLACARD);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PLACARD, "utf8");
}

main();
