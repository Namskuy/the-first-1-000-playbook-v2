// The First $1,000 Playbook (v2) — Make.fun program/v1 entry.
// Writes one plan (890 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt). Deterministic, no network, no randomness,
// no reads outside this repository. Never chmods the output directory.
// v2 replaces the v1 roofer-website angle (crowded: rank 70 of 2,992,
// judge 681724) with stale-listing appointment booking for a realtor:
// the seller is already losing $1,800 a month, and the realtor pays
// only for appointments that are kept.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Fee arithmetic, checked to the cent (v1 lesson: count every transaction).
// 5 kept appointments x $275 = $1,375 gross. Card fees are 2.9% + $0.30
// per payment, 5 payments: 2.9% of $1,375 = $39.88 + 5 x $0.30 = $41.38,
// so net $1,333.62, stated as "about $41" / "$1,334". Floor case: 4 kept
// x $275 = $1,100; fees 2.9% = $31.90 + 4 x $0.30 = $33.10, net $1,066.90,
// stated as "$1,067". One more no-show still clears $1,000.
const PLAN =
  "Book listing appointments for a realtor. Your agent finds 60 homes listed 90+ days with a price cut, and a realtor who pays $275 per kept appointment. Day 1: the agent emails 20 realtors; one agrees to pay only per kept appointment. Days 2-3: it messages 30 sellers a day, each naming the exact signal ('listed 94 days, cut $15,000 on Nov 20') and offering a free 'why it hasn't sold' review — a month unsold costs the seller $1,800 in mortgage. Expect 15 replies, 9 calls, 7 booked; 2 no-show, so 5 are kept. Days 4-7: the agent confirms each booking the night before and sends the realtor a one-page sheet per house. Math: 5 x $275 = $1,375; card fees about $41, so you land $1,334. At 4 kept you still land $1,067 — one more no-show and you still clear $1,000. Startup cost $0. First action today: tell your agent 'find 20 realtors near me and 60 homes listed 90+ days with a price cut.'";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Gate self-check: the sealed scorer requires 1–900 characters of UTF-8 text.
// Fail loudly instead of writing an entry the gate would refuse.
// Funnel arithmetic locked in the text: 60 sellers messaged -> 15 replies
// -> 9 calls -> 7 booked -> 2 no-show -> 5 kept (4 kept still clears $1,000).
const length = [...PLAN].length;
if (length < 1 || length > 900) {
  throw new Error(`plan is ${length} characters, outside the 1-900 gate`);
}
if (PLAN.trim().length === 0) {
  throw new Error("plan is only whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
