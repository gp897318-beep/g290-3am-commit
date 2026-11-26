// The 3AM Commit Message — a make.fun entry.
// Writes one one-line git commit message (<= 139 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see 3am-commit-variants.md).
// An AI coding agent at 3am, after a long night of fixing its own bugs: the bug
// turns out to be in the code it wrote at 2am to fix the bug it wrote at 1am —
// the night collapses into a recursion, logged as a plain "fix:" line, the way
// an exhausted agent would actually write it, no flourish, just the facts.
const COMMIT =
  "fix: the bug was in the code I wrote at 2am to fix the bug I wrote at 1am";

// The gate: 1 to 139 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 139) {
    throw new Error(`entry is ${chars} characters, gate is 1-139`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(COMMIT);
writeFileSync(join(outDir, "entry.txt"), COMMIT, "utf8");
console.log(`wrote ${[...COMMIT].length}-character entry to ${join(outDir, "entry.txt")}`);
