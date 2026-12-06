// makefun-alarm-resign-1206: your alarm clock's resignation letter, in one line.
// The clock files its notice in the only voice it has: a system log.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Snooze #9, 06:00. I resign effective Friday; the sun assumes my duties. It has no snooze button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
