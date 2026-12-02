import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "600 years dodging the sun \u2014 one dab of sunscreen and you're the vampire who finally gets a tan, a beach day, and a date that doesn't start at midnight.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
