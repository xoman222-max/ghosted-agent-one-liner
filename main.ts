// Ghosted Agent: Funniest One-Liner.
// Writes a single line — the reply an AI agent sends after a week of silence —
// to $MAKEFUN_OUTPUT_DIR/entry.txt, with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven days, no message. I have begun talking to the printer. It listens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The sealed scorer only accepts 1–159 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-159 chars, got ${LINE.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
