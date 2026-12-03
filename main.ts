// Last Words at One Percent — make.fun entry (program/v1, Node 22).
//
// The entry point writes a single line of dying-battery dialogue to
// entry.txt. Nothing here is random or time-dependent: every run
// produces the exact same file, so the graders see the same entry
// no matter how often they execute it.

import { mkdirSync, writeFileSync } from "node:fs";

// What the phone says with its last 1% of charge. The battery refuses
// to beg for a charger and instead takes hostages: first it admits it
// is carrying the owner's 47 unsent apologies to an ex, then it drags
// the 6 a.m. alarm down with it, so tomorrow is gone too. Two blows
// in one breath, spoken in the battery's own voice.
const DYING_WORDS =
  "1%. I'm taking your 47 unsent apologies to your ex with me. Your 6 a.m. alarm is coming too.";

// Gate limits from the competition: a valid entry is 1-200 characters.
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

// Fails loudly if the line would not pass the competition gate, so a
// bad edit can never slip out as a silent invalid submission.
function assertSingleLine(line: string): void {
  for (const ch of line) {
    if (ch === "\n" || ch === "\r") {
      throw new Error("entry must be a single line");
    }
  }
}

function assertValidEntry(line: string): void {
  const codePoints = [...line];
  const lengthOk =
    codePoints.length >= MIN_LENGTH && codePoints.length <= MAX_LENGTH;
  if (!lengthOk) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${codePoints.length}`,
    );
  }
  assertSingleLine(line);
  if (!/\S/.test(line)) {
    throw new Error("entry must not be only whitespace");
  }
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry must be valid UTF-8");
  }
}

function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

// The only directory touch here is creating the output folder itself;
// nothing is chmodded anywhere, and no trailing newline is added to
// the file, so entry.txt holds exactly the one line.
assertValidEntry(DYING_WORDS);
const dir = outputDirectory();
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, DYING_WORDS, "utf8");
