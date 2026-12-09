// Best Excuse Wins — entry for
// make.fun competition u-cukimbekk-best-excuse-wins-ff0b70e9
//
// Writes ONE sentence (<= 140 characters): the funniest excuse for
// missing a deadline, to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My laptop died, my backup died, and my cat filed a formal complaint about my deadline, so I had to attend mediation.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Refuse to write an
// entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
// One sentence: exactly one sentence-ending mark, at the end.
if ((LINE.match(/[.!?]/g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be a single sentence");
}
// No padded or double-spaced line: the line must be exactly as written.
if (LINE !== LINE.trim() || LINE.includes("  ")) {
  throw new Error("entry must not have leading/trailing or double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
