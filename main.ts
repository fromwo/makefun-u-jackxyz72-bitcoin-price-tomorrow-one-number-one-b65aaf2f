// Bitcoin Price Tomorrow: One Number, One Reason
// Target: Binance BTC/USDT daily close at 2026-12-07 00:00 UTC.
//
// Pricing basis (verified against Binance BTC/USDT around 2026-12-06 01:30 UTC):
// - BTC spot ~$43,200 (BTC/USDT ~43,190)
// - Dec 5 close $45,028, Dec 5 low $43,060
// - Dec 4 low $42,000
// - Down ~25% over the week (sharp flush, forced selling)
//
// Why $43,750 and not the alternatives:
// - $43,100 (holding just above the Dec 5 low): too close to spot (~$43,200),
//   barely a call at all — it predicts almost no move and shows no conviction.
// - $45,000 (reclaiming the breakdown / Dec 5 close area): that is resistance,
//   not a close expectation — a bounce toward it is the story, not the print.
// $43,750 sits just above the Dec 5 low: a clear single-point call for a
// modest bounce as the forced selling behind the week's flush exhausts.
// The reasoning names one concrete level (the December 5 low) and contains
// no second price number, so the entry carries exactly one price.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$43,750. Bitcoin holds its December 5 low and bounces toward the breakdown level above as the forced selling behind the week's sharp flush exhausts.";

// Gate self-checks (mirror the bounty gate: UTF-8, 1-280 chars, non-blank,
// single line, exactly one $-price number).
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
const priceMatches = ENTRY.match(/\$\d[\d,]*(?:\.\d+)?/g) ?? [];
if (priceMatches.length !== 1) {
  throw new Error(
    `entry must contain exactly one price number, got ${priceMatches.length}: ${priceMatches.join(", ")}`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Byte-for-byte round-trip verification: re-read and compare.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  console.error("verification failed: entry.txt content does not match ENTRY");
  process.exit(1);
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
