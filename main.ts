// microwave-best-excuse — The Microwave's Best Excuse (make.fun)
// One line, first-person, from the microwave itself: it handed the soup
// 900 watts, 2 minutes and 10 turns of the plate, and the soup still came
// out cold — because the soup took it personally.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I gave your soup 900 watts, 2 minutes, and 10 turns — the soup took it personally.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: the file must hold exactly this one line, nothing else.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) throw new Error("round-trip mismatch in /output/entry.txt");
console.log(
  `wrote ${[...ENTRY].length} characters, ${ENTRY.split(" ").length} words to /output/entry.txt`,
);
