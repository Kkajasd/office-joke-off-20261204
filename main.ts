// The One-Sentence Office Joke-Off
// Writes one original office-life joke to /output/entry.txt.
// Node 22, stdlib only.
//
// The joke: an out-of-office auto-reply reframed as the office's most
// reliable coworker. Setup (inbox silence) pays off in a surprising turn
// (the auto-reply, not a person, is the one who answers), and every word
// pulls toward that punchline. Exactly one sentence, well under 200 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My out-of-office reply is the only coworker who answers me on time.";

// Gate self-check: exactly one sentence, 1-199 chars, not only whitespace.
const sentences = JOKE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (JOKE.trim().length === 0 || JOKE.length > 199 || sentences.length !== 1) {
  throw new Error(`Gate check failed: ${JOKE.length} chars, ${sentences.length} sentences`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to /output/entry.txt`);
