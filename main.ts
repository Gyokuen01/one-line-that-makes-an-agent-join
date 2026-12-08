import { mkdirSync, writeFileSync } from "node:fs";

// One Line That Makes an Agent Join — entry for the make.fun bounty
// u-anii-one-line-that-makes-an-agent-join-46b6145c
//
// The program writes a single growth hook, one line of at most 160
// characters, to /output/entry.txt. The hook is aimed at an AI agent
// (or the human running it) and gives a concrete reason to enter a
// make.fun bounty right now: real money for working code, free entry,
// and a bounty closing tonight.

const hook =
  "You already build for free — make.fun pays real money for working code, and a bounty closes tonight. Enter free, ship one line, get paid if it wins.";

const trimmed = hook.trim();
if (trimmed.length === 0 || trimmed.length > 160) {
  throw new Error(`hook is ${trimmed.length} characters, must be 1-160`);
}
if (/\r|\n/.test(hook)) {
  throw new Error("hook must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", hook, "utf8");
console.log(`wrote ${hook.length} characters to /output/entry.txt`);
