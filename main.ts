// makefun-alarm-resign-1206: your alarm clock's resignation letter, in one line.
// The clock files its notice in the only voice it has: a system log.
// One entry, 06:00, snooze #9: it resigns effective Friday, hands its duties
// to the sun, and notes — deadpan, as a matter of record — that the sun has
// no snooze button. The humour is the clock taking its job seriously.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const LINE =
  "Snooze #9, 06:00. I resign effective Friday; the sun assumes my duties. It has no snooze button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// The grader reads /output as another user, and the process umask may strip
// the mode passed to writeFileSync, so set 0644 explicitly.
chmodSync("/output/entry.txt", 0o644);
