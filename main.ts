import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mercury retrograde says your Friday deploy will collapse by noon — the stars beg you to roll back, your manager says ship it and enjoy the weekend.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Exactly one line, no trailing newline: the string is written verbatim.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
