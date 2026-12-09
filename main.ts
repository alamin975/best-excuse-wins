import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I set three reminders, but the first said 'don't panic yet,' so I obeyed that one perfectly until Thursday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
