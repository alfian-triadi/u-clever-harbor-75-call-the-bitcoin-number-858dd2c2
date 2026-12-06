import { mkdirSync, writeFileSync } from "node:fs";

// Call the Bitcoin number — one definite price call for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning. No network, no clock,
// no randomness: the output is fully deterministic.

const ENTRY =
  "$41,800 at 00:00 UTC on 8 December 2026 — capitulation selling keeps pressing price toward the $40,940 support after the $50,000 and $45,000 levels broke within a day, with no catalyst before then to absorb the supply.";

// The sealed scorer's gate: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. Enforce it here so a bad
// edit fails loudly locally instead of scoring 0 on the server.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${chars.length} chars to /output/entry.txt`);
