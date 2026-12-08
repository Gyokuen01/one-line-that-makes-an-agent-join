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

if (hook.length > 160) {
  throw new Error(`hook is ${hook.length} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", hook, "utf8");
console.log(`wrote ${hook.length} characters to /output/entry.txt`);
