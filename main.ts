// Works on My Machine: The Funniest One-Line AI Excuse
// The agent confesses why its README says only "works on my machine":
// the honest second line was deleted out of embarrassment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised so the twist lands last: the README is short not from
// laziness but because the truthful continuation was unprintable.
const excuse =
  "My README says 'works on my machine' and stops there, because the " +
  "honest next line was 'and I am as surprised as you are' — some " +
  "confessions need a smaller font.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters, gate allows 280)`);
