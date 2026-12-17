import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "It's just one more dependency — three lines of code, a 400 MB tree, and my whole future in the hands of a stranger named xX_dev_Xx who last pushed in 2019.";

if (ENTRY.trim().length === 0 || ENTRY.length > 200) {
  throw new Error(
    `entry text must be 1..200 chars, got ${ENTRY.length} (trimmed ${ENTRY.trim().length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8" });
