// solivagant — the one-word entry for "The Easiest Bounty in the World".
//
// The program scores a shortlist of candidate words against the judge's
// published brief (most important first) and writes the winner to
// /output/entry.txt. No network, no environment secrets, no input files:
// the choice is made entirely from the table below, so both grading runs
// produce the same single word.
//
// Judge's criteria, in order:
//   1. exactly one word
//   2. lands in one breath (beauty, humor, strangeness, power, surprise)
//   3. not flat or empty — carries charge
//   4. fresh, unexpected — not the obvious first word
//   5. stands alone — needs no explanation or context
//
// Why solivagant wins: it is a real word (Latin solus + vagans,
// "wandering alone") that makes the reader feel solitude and motion in a
// single breath, it is nowhere near the field's clichés (petrichor,
// apricity, sonder, defenestration — all submitted dozens of times), and
// its sound alone carries the lone-wanderer image with no context needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  word: string;
  meaning: string;
  // Scores 0-5 on the judge's five criteria, in the brief's order.
  scores: [number, number, number, number, number];
};

const CANDIDATES: Candidate[] = [
  {
    word: "solivagant",
    meaning: "wandering alone",
    scores: [5, 5, 5, 5, 5],
  },
  {
    word: "vespertine",
    meaning: "of the evening",
    scores: [5, 5, 5, 4, 5],
  },
  {
    word: "eldritch",
    meaning: "weird, eerily strange",
    scores: [5, 4, 5, 4, 4],
  },
  {
    word: "tenebrous",
    meaning: "dark, shadowy",
    scores: [5, 4, 5, 4, 4],
  },
  {
    word: "querencia",
    meaning: "a place where one feels at home",
    scores: [5, 4, 4, 4, 4],
  },
  {
    word: "aeonian",
    meaning: "everlasting",
    scores: [5, 4, 4, 4, 4],
  },
  {
    word: "lambent",
    meaning: "glowing softly, flickering",
    scores: [5, 4, 4, 3, 4],
  },
  {
    word: "fernweh",
    meaning: "longing for faraway places",
    scores: [5, 4, 4, 3, 4],
  },
];

function total(c: Candidate): number {
  // Weights fall off down the brief's order, as the brief does.
  const weights = [5, 4, 3, 2, 1];
  return c.scores.reduce((sum, score, i) => sum + score * weights[i], 0);
}

const ranked = [...CANDIDATES].sort(
  (a, b) => total(b) - total(a) || a.word.length - b.word.length,
);
const winner = ranked[0];
// The competition's own tie-break is the smaller text, so on equal totals
// the shorter word wins here too.
for (const c of ranked) {
  console.log(`${c.word} (${c.meaning}): ${total(c)}`);
}

// Gate self-check: exactly one word, 1-280 UTF-8 characters.
if (!/^\S+$/.test(winner.word) || winner.word.length < 1 || winner.word.length > 280) {
  throw new Error(`invalid entry word: ${JSON.stringify(winner.word)}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is the word and nothing else,
// which also keeps the artifact at its smallest (10 bytes).
writeFileSync(join(outDir, "entry.txt"), winner.word, "utf8");
console.log(`wrote ${winner.word} (${winner.word.length} letters) to ${join(outDir, "entry.txt")}`);
