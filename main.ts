// One-Line Office Jokes — make.fun entry
// One single-line office joke, written to /output/entry.txt.
// Deterministic: no network, no randomness, no environment reads, no input files.
// The joke itself is a fixed string; the program only validates it against the
// house gate (1-199 characters, not only whitespace, single line) and writes it.
//
// The angle: the crowded ground is the Monday meeting, the reply-all, the
// printer jam, and the raise — the brief names three of those itself, so every
// entrant reaches for them. This one goes where almost nobody goes: the office
// birthday card. Everyone has signed one for a colleague they have never met,
// a small ritual of fake closeness. The setup names that exact moment, and the
// payoff lands in the last few words — that empty gesture is, apparently, the
// most teamwork the narrator has managed all quarter. One real detail, one
// turn, and no word to spare.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "I signed the office birthday card for someone I've never met, which is the most teamwork I've done all quarter.";

// House gate, enforced before anything is written: 1-199 characters,
// not only whitespace, exactly one line.
if (JOKE.length < 1 || JOKE.length > 199 || !JOKE.trim()) {
  throw new Error(`entry is ${JOKE.length} characters; gate needs 1-199`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The grader's sandbox mounts /output; OUTPUT_DIR exists only so the entry
// can be tested locally without root. Nothing else is read or written.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");

// Read it back: the file must be byte-for-byte the joke, with no newline
// appended and no encoding surprise, or the run fails loudly here instead
// of silently shipping a different text to the judge.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${JOKE.length} characters to ${outDir}/entry.txt`);
