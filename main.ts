// Defend Your Weirdest Food Combo in One Line: one line, 1 to 199 characters.
// The default here is pineapple on pizza, the combo every entrant reaches for
// first. This moves away from it with a reason tied to the defence itself:
// fries in soft-serve is defended not by taste alone but by contrast logic
// (salt sharpens sweet, hot sharpens cold), and the line reframes the part
// everyone apologises for — the soggy fry — as the prize. A defence that
// turns the weakest point into the selling point is harder to argue with
// than a defence that just says "trust me, it's good".
// Three-question check: could this belong to another project? No — it is a
// defence of one specific food combo. Is it what most people would make
// first? No — the first pick is pineapple on pizza. One sentence why it
// fits: it defends the combo with real contrast logic and turns its weakest
// point, the soggy fry, into the prize.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fries in soft-serve. Salt makes sweet taste sweeter, hot makes cold taste colder, and the soggy fry at the end is the prize, not a mistake.";
// Gate: 1 to 199 characters — this line is 139 characters.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
