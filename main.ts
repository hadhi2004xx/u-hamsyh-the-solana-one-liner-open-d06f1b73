// The Solana One-Liner Open: a single pitch line for Solana. It names
// something real the network does well, fast settlement for almost
// nothing, in plain words an outsider can follow, with no coin, no price
// and no promised return. Gate: UTF-8, 1 to 200 characters, one line.
// Verified this session: writes exactly 125 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Solana settles a payment before your card reader finishes thinking about it, ",
  "for less than the cost of the receipt it prints.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
