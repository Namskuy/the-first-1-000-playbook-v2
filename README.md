# The First $1,000 Playbook — v2

[![make.fun · u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Namskuy/the-first-1-000-playbook-v2/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/Namskuy/the-first-1-000-playbook-v2/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Make.fun campaign `u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519` (Growth,
program/v1, pot $2, free). Deadline 2026-12-10 08:00 WIB; round 2 cutoff 2026-12-09 24:00 WIB.

## Entry

`main.ts` (Node 22, no dependencies, no network, deterministic) writes one plan —
890 characters, 894 bytes, gate ≤900 — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output/entry.txt`).

The plan: book listing appointments for a realtor. The agent finds 60 homes listed 90+ days
with a price cut, signs one realtor who pays $275 per kept appointment, and messages sellers
naming the exact signal ("listed 94 days, cut $15,000 on Nov 20") with a free "why it hasn't
sold" review. Funnel arithmetic: 60 messaged → 15 replies → 9 calls → 7 booked → 2 no-show
→ 5 kept. 5 × $275 = $1,375, card fees ≈ $41, net $1,334. The 4-kept floor still lands
$1,067, so one more no-show still clears $1,000. Startup cost $0. First action today is
spelled out in the plan itself.

## Why v2, and the dimension it beats v1 on

v1 (roofers, one-page websites) finished round 1 at rank 70 of 2,992, judge 681724 — outside
the top 8 — because the angle was crowded. v2 picks a different niche (real estate, no
website, no trade) and beats v1 on CONSEQUENCE + TWIST: v1's buyer loses quote requests
(soft, invisible); v2's seller loses $1,800 a month in mortgage on a named house (94 days,
$15,000 cut), and the twist is who pays — the seller pays nothing, the realtor pays only
for appointments that are kept, so the pitch has zero friction and the buyer risks nothing.

## Funnel

30 new candidates (none of v1's 30) → 12 → 6 → 3 → 1, pairwise judged against the brief +
WINNER-PATTERNS (R1–R10, L1–L6). See `FUNNEL.md` for every round, verdict, L3 pre-screen
(finalist 5/5) and the L5 checklist.

**Honest note:** Antigravity was unavailable (429 RESOURCE_EXHAUSTED, quota resets ~14 Dec).
No Antigravity verdict exists and none is claimed; the funnel was judged by the Builder
against the brief + winner playbook. Gemini browser and GLM/Dahl were not used (retired).

## Test

```bash
bash ~/workspace/make-fun/agent/run-sim.sh ~/workspace/make-fun/campaigns/the-first-1-000-playbook-v2/bot first1000-v2
```

Grader sim: two runs as uid 65534, exit 0, byte-identical output.
