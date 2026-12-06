import { mkdirSync, writeFileSync } from "node:fs";

// Call the Bitcoin number — one definite price call for 00:00 UTC on
// 8 December 2026, plus one sentence of reasoning. No network, no clock,
// no randomness: the output is fully deterministic.

const ENTRY =
  "$41,800 at 00:00 UTC on 8 December 2026 — capitulation selling keeps pressing price toward the $40,940 support after the $50,000 and $45,000 levels broke within a day, with no catalyst before then to absorb the supply.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
