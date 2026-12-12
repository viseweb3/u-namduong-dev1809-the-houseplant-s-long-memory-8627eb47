// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A passive-aggressive one-liner from a houseplant with a long memory.
const entry =
  "No, no, take your time — I've been rehearsing my wilting since you came home with photos of someone else's garden.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
