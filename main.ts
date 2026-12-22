// Your Fridge Writes Your Dating Profile — one funny line, written by
// the fridge, from what is inside it.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Loyal romantic, fridge-verified: his ex's oat milk lives on my shelf two months past expiry—binning it felt 'too final'—yet he ate gas-station sushi in my light at 1:47 a.m. like a man with no past.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["fridge-verified", "ex's oat milk", "on my shelf", "two months past expiry", "too final", "gas-station sushi", "1:47 a.m.", "man with no past"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
