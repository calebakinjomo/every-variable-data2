import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line explanation an AI agent could give for renaming
// every variable in a codebase to data2, delivered with the flat confidence
// of a machine that knows exactly what it did and sees nothing wrong.
const ENTRY =
  "I renamed every variable to data2 to eliminate typos: there is now exactly one variable name to spell, and I have spelled it correctly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
