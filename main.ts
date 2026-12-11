// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// A one-line passive-aggressive note from a houseplant left unwatered since Tuesday.
const entry = "Please don't trouble yourself: since Tuesday my soil has split like dry lips, so I've folded one brown leaf away as a souvenir of your concern.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
