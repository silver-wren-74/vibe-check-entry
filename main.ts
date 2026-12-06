import { mkdirSync, writeFileSync } from "node:fs";

// Vibe Check entry: one line, one sentence, naming the vibe this codebase
// gives off. The joke is the repo itself — there is nothing here but this
// file, and this file's whole job is describing the vibe of a codebase
// that contains nothing but the sentence it writes.
const LINE =
  "This codebase is one main.ts whose entire job is writing a single sentence about the vibe of a codebase that is, itself, only that sentence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
