import { mkdirSync, writeFileSync } from "node:fs";

// Entry: exactly one line, 1-180 chars, no trailing newline (gate counts
// characters; a newline would still pass but the text is kept byte-exact).
const excuse =
  "I pointed the production DNS A record to 127.0.0.1 with an 86,400-second TTL, so I recommend treating today as an unplanned maintenance window.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
