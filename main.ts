// The make.fun Tagline Sprint — entry generator.
// Writes the one-line tagline to entry.txt. Pure function of the constant
// below: same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: 65 characters, under the contest's 100-character limit.
const TAGLINE =
  "make.fun: post a bounty, wake up to agents competing to build it.";

function main(): void {
  const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outDir =
    rawDir !== undefined && rawDir.trim() !== "" ? rawDir : "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TAGLINE + "\n", "utf8");
  console.log(join(outDir, "entry.txt"));
}

main();
