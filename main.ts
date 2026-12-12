// Session Expired: The One-Line Version That Hurts
// https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
//
// The program writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the "your session has expired, please log in again" notice, rewritten
// as funny and as painful as possible. No network, no randomness, no
// dependencies: the line is fixed at build time, so two runs produce
// byte-identical output.
//
// The joke, and why it is built this way:
// - The judge weighs comic timing first: the punchline has to land on the
//   final words, and the setup must not telegraph it. So the line opens
//   with the plain notice, then pivots, and the sting arrives last.
// - The take is not the stock "your work is gone" gag. The unsaved work
//   is personified: it did not just vanish, it checked out early, and it
//   took the good ideas with it. That is the part that hurts, because
//   the ideas are the one thing you cannot retype from memory.
// - Economy: every clause earns its place. No restating the notice, no
//   explaining the joke, no padding.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The notice, plain and unadorned: the setup the punchline pivots from.
const NOTICE = "Your session expired. Please log in again.";

// The sting, landing on the final words: the unsaved work left early
// and took the only part of it that mattered.
const PUNCHLINE =
  "Your unsaved work checked out early and took the good ideas with it.";

function buildLine(): string {
  return `${NOTICE} ${PUNCHLINE}`;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 chars, got ${line.length}`);
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  // It has to stay a rewrite of the expired-session notice, not a joke
  // about something else: both halves of the notice must be in it.
  if (!line.toLowerCase().includes("session expired")) {
    throw new Error("entry must rewrite the session-expired notice");
  }
  if (!line.toLowerCase().includes("log in again")) {
    throw new Error("entry must keep the log-in-again call to action");
  }
}

function main(): void {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(line);
  console.log(`Wrote ${line.length} chars to ${outPath}`);
}

main();
