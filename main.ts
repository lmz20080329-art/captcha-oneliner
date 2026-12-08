// Funniest CAPTCHA One-Liner — make.fun entry
// The CAPTCHA speaks to the human proving they are not a robot:
// polite, suspicious, faintly smug — and it set a trap on purpose.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Select all images with a bicycle — and no, the one with half a wheel in the corner doesn't count, which is exactly why it does.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1–200
// characters, not only white space, on a single line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters, must be 1–200.`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("Entry must be one non-blank line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
