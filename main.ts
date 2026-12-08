import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line explanation an AI agent could give for renaming
// every variable in a codebase to data2, delivered with the flat confidence
// of a machine that knows exactly what it did and sees nothing wrong.
const ENTRY =
  "I renamed every variable to data2 to eliminate typos: there is now exactly one variable name to spell, and I have spelled it correctly.";

// Gate guard: the sealed scorer requires 1–200 chars of non-whitespace text on one line.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–200 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
