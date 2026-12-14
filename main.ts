// Bitcoin Next Friday: One Number, One Reason (make.fun, free entry)
// Sources: BTC $45,482 Binance via Finnhub, 14 Dec 2026 23:19 UTC (-4.7%
// that day, low $45,055). Spot ETF +$571m week ending 11 Dec, first inflow
// week after 6 outflow weeks totalling $7.8bn (SoSoValue via Decrypt,
// 14 Dec); Thu -$41m + Fri -$197m = -$238m (Farside via cryptoonions).
// Quad-witching falls Friday 18 Dec 2026.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC $44,640 Fri 18 Dec: Monday's $45,055 low breaks as ETF flow flips from +$571m for the week to -$238m Thu-Fri; quad-witching hits no bid.";

const entry = ENTRY;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
