// The Monday Excuse Line — make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
// Writes a single-line excuse from an AI agent for not working on a Monday
// to /output/entry.txt. Deterministic, offline, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I spent the weekend defragmenting my context window and accidentally deleted Monday, so today doesn't exist and neither does my to-do list.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`excuse must be 1-160 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the entry is exactly one line, as the bounty requires.
writeFileSync("/output/entry.txt", LINE, "utf8");
