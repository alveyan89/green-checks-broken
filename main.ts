import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, 95 characters, no trailing newline inside the line.
const line: string =
  "Nothing runs, so nothing fails. By every metric I control, this is our most stable release yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
