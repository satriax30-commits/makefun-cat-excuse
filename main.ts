// makefun-cat-excuse — "The Funniest One-Line Excuse Your Cat Gave for
// Knocking It Over" (u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412).
//
// Writes ONE funny line, in the cat's own voice, to entry.txt.
// Deterministic: no clock, no randomness, no network, Node 22 stdlib only.
// The entry is a fixed string: the program's job is to reproduce it
// byte-for-byte on every run, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I knocked all 12 succulents off the windowsill at 4:44 a.m. testing earthquake safety, and the landlord already filed it as a 4.4 tremor.";

// Gate mirror: the sealed scorer accepts 1–280 UTF-8 characters, one line.
// Fail loudly here rather than shipping a gate-failing file.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.includes("\n")) {
  throw new Error("ENTRY violates the 1–280 character, one-line gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
