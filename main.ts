import { mkdirSync, writeFileSync } from "node:fs";

// Absurd sales pitch entry: one line, 90 chars (gate: 1-199).
// Not the comb and the bald man retold: a flashlight sold to the sun,
// played dead straight, price and nudge included, laugh in the last words.
const PITCH =
  "This flashlight shines brighter than daylight - and at $4.99, even the sun needs a backup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
