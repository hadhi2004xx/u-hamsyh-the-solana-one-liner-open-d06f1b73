import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single pitch line for Solana, 1 to 200 characters, no newline. The pitch names something real the network does well (fast, near-free settlement) in plain words an outsider can follow, with no coin, price or promised return.
const line = "Solana settles a payment before your card reader finishes thinking about it, for less than the cost of the receipt it prints.";

// Gate self-check: only UTF-8 text of 1 to 200 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a line the
// gate would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
