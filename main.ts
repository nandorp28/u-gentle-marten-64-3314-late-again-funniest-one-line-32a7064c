// Late Again: Funniest One-Line Excuse — make.fun entry (program/v1, Node 22).
// Writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The program's ONLY output is that file: it never writes beside itself,
// never touches the repo dir, and never removes the output dir (the grader
// runs non-root with a read-only repo mount).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My neighbour's wedding procession blocked my street at 8:10, and the groom's uncle made me dance for 40 minutes before he'd let my car through.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const entry = LINE;
  if (entry.length < 1 || entry.length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  // Tie-breaks favour fewer bytes, so report both counts for the record.
  console.log(
    `wrote ${entry.length} chars (${Buffer.byteLength(entry, "utf8")} bytes) to ${join(outDir, "entry.txt")}`,
  );
}

main();
