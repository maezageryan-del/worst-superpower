// Worst Superpower
// make.fun bounty: u-suroto-worst-superpower-461dcdbe
//
// Writes one line inventing the most useless superpower to
// /output/entry.txt. The line is a single line of at most 140 characters.
// No input is read; the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The superpower. 126 characters, one line, no trailing newline in
// the entry itself (the file ends after the final full stop). A top-tier
// power (freeze time) cancelled twice: it only works during the
// microwave's final beep, and the user is frozen too — so even that
// one second is wasted, and the hero of the scene is a person standing
// still next to a microwave. The heroic framing is the joke's second beat.
const REPLY =
  "I can freeze time, but only during the microwave's final beep — and I'm frozen too, so I just stand there, heroic and useless.";

function main(): void {
  // Guard the gate before writing: an entry must be one line of
  // 1-140 characters, not whitespace-only. Fail loudly instead of
  // shipping an invalid entry.
  if (
    REPLY.length < 1 ||
    REPLY.length > 140 ||
    REPLY.includes("\n") ||
    REPLY.trim().length === 0
  ) {
    throw new Error(
      `invalid entry: ${REPLY.length} chars, must be one line of 1-140 chars`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REPLY, "utf8");
}

main();
