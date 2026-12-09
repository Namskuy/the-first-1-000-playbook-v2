# Funnel — The First $1,000 Playbook v2

Campaign: `u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519` (Growth, program/v1).
Gate: `/output/entry.txt`, UTF-8, 1–900 characters. Judge: GLM-5.3-flash, pairwise.
Judge criteria in order: (1) really about making $1,000 in the first week with an AI agent;
(2) concrete steps with numbers — what the agent builds/sells, who pays, startup cost, first
week's takings; (3) believable route to a full $1,000 in 7 days, arithmetic shown, ramp time /
fees / failed attempts allowed for; (4) real use of the agent in research / outreach / building /
delivery; (5) short and plain, first action immediately, no hype/filler. "Length for its own
sake does not count."

## Why v2 exists (diagnosis)

v1 (submitted 2026-12-09 10:31 WIB, submission 01a258db-1ce4-71fd-bd18-9cfc9f500b5e):
one-page websites for roofers, $260/page, 4 pay = $1,040, net $1,009. Round 1: rank 70 of
2,992, judge score 681724 — OUTSIDE top 8. The roofer angle is CROWDED: the v1 title
spot-check found many entries on roofers/$260/one-page, one even with the same net $1,009.
The judge scores pairwise, so a crowded angle caps the win rate no matter how clean the
arithmetic is. v2 must pick a DIFFERENT, less-crowded niche with equally concrete arithmetic.

## Honest note — no Antigravity verdict

Antigravity is UNAVAILABLE for this build. The parent verified this run: `agy` returns
429 RESOURCE_EXHAUSTED, quota resets ~14 Dec 2026. I did NOT call `agy`, did NOT use
Gemini browser or GLM/Dahl (retired). All pairwise verdicts below are MY OWN judging against
the brief + WINNER-PATTERNS (R1–R10, L1–L6). **No Antigravity verdict exists for this funnel
and none is claimed.** L5 items 8 and 10 are therefore marked N/A, honestly, not passed.

## Study — what I could and could not see

- The campaign runs blind rounds: the full leaderboard is hidden; only the 5 entries above
  and 5 below our rank-70 entry are visible. Their titles: "Local Trade Preview-Site Sprint"
  (rank 67), "Missed-Call Text-Back: $1,000 in 7 Days" (rank 68), "prepaid missed-call setup
  for one trade" (rank 72). So near our rank the crowded angles are preview/website-for-trades
  AND missed-call text-back — v2 avoids both.
- Competitor entry texts are NOT readable before the deadline: the API refuses artifact
  fetches for other entrants' entries ("the action-log of an entry is its owner's until the
  competition's deadline"). Titles only. The rank-1 winners of similar finished campaigns
  were studied via WINNER-PATTERNS.md §3 (39 finals) — see Calibration below.
- v1's full funnel (30 candidates, incl. dentists, Etsy, Amazon, invoice chasing, WhatsApp
  ordering, SEO audit) was re-read; v2 candidates are all NEW niches, none of v1's 30.

## Calibration (read before writing)

- WINNER-PATTERNS.md §4 (R1–R10) and §7 (L1–L5): one vivid image + concrete detail + real
  consequence; L3 pre-screen ≥3/5; R1 consequence test; R4 specificity; R2 familiarity is NOT
  a fault; R6 no padding (remove a clause — if the text still works, it is padding).
- This brief is a PLAN brief, not a one-liner: the BTC-prediction lesson (§3) applies —
  density of checkable claims beats cleverness. The winner must be the plan a newcomer could
  most realistically follow from a standing start.
- NEW hard lesson for v2 (from v1's failure): a plan that needs the buyer to hand over
  PRIVATE data (a patient list, an inbox, a customer list) is hard for a newcomer to sell in
  a day — trust is the bottleneck. Plans where the agent works from PUBLIC data (listings,
  home sales, business directories, public posts) and the buyer pays for a kept outcome are
  more believable under criterion 3. This is the main filter in Round 1 below.
- The brief's own examples are NOT repeated anywhere in the candidates. No roofers, no
  plumbers, no one-page websites, no missed-call text-back anywhere in the 30.

## Creativity bar — the dimension where v2 beats v1

**Dimension: CONSEQUENCE + TWIST (specificity as the carrier).** v1's consequence was soft
(a roofer "loses quote requests" — ongoing, invisible, deferrable). v2's consequence is a
named person bleeding a named amount on a named house: a seller listed 94 days, cut $15,000
twice, paying $1,800 a month in mortgage on a house nobody buys. And the TWIST: the newcomer
charges the REALTOR, not the seller — the seller gets a free review, so the pitch to the
seller has zero friction, and the realtor pays ONLY for appointments that are kept, so the
buyer risks nothing. v1 charged the buyer up front for a product; v2 sells a kept outcome
to a buyer who pays only when it happens. If this dimension had not beaten v1, v2 would not
have been built.

## Round 1 — 30 → 12 (scored against judge criteria 1–5)

Every candidate is a full plan sketch with locked arithmetic (price x conversions − fees ≥
$1,000, buffer payer counted). Cut reasons cite the first criterion where the candidate loses.
All 30 avoid roofers / plumbers / one-page websites / missed-call text-back.

| # | Angle | Math (gross → net) | Verdict |
|---|---|---|---|
| 1 | Snow-removal winter passes for homeowners | 7 passes x $150 = $1,050 → ~$1,019 | CUT — criterion 3: depends on snow falling that week; weather risk the newcomer cannot control |
| 2 | Christmas pet boarding: run the booking inbox for 3 kennels | 3 kennels x $350 = $1,050 → ~$1,019 | CUT — criterion 3: needs each kennel's booking system + trust in days; private-data bottleneck |
| 3 | Dental patient reactivation (text lapsed patients) | 25 rebooked x $45 = $1,125 → ~$1,092 | CUT — criterion 3: needs the clinic's patient list; a newcomer does not get that on day 1 |
| 4 | Salon lapsed-client win-back | 28 rebooked x $40 = $1,120 → ~$1,087 | CUT — criterion 3: same private-list bottleneck as #3 |
| 5 | Chimney sweep December bookings | 18 cleanings x $60 = $1,080 → ~$1,049 | ADVANCE — seasonal urgency is real (Christmas fires), homes with chimneys are public data |
| 6 | Car dealer service reactivation | 32 visits x $35 = $1,120 → ~$1,087 | CUT — criterion 3: needs the dealer's customer list; private-data bottleneck |
| 7 | Restaurant Christmas gift-card campaign | 45 cards x $25 = $1,125 → ~$1,092 | CUT — criterion 3: needs the restaurant's email list + till access; trust bottleneck |
| 8 | Caterer holiday-party bookings | 5 parties x $275 = $1,375, 4 kept → $1,100 → ~$1,067 | ADVANCE — companies with holiday budgets, public data, kept-party-only pay |
| 9 | Gym January challenge enrolment | 35 signups x $30 = $1,050 → ~$1,019 | CUT — criterion 3: 35 closes in a week is heavy volume; January is next month, urgency is soft |
| 10 | Firewood delivery orders | 35 orders x $30 = $1,050 → ~$1,019 | CUT — criterion 2: targeting is weak (cannot tell publicly who heats with wood) |
| 11 | Florist Christmas pre-orders | 55 orders x $20 = $1,100 → ~$1,068 | CUT — criterion 3: needs the florist's customer list; $20 a unit is thin |
| 12 | Bakery holiday pre-orders | 44 orders x $25 = $1,100 → ~$1,068 | CUT — criterion 3: same list bottleneck as #11, offices decide slowly |
| 13 | Real-estate listing appointments (stale listings) | 5 kept x $275 = $1,375 → ~$1,334; floor 4 kept → ~$1,067 | ADVANCE — public stale listings, named signal (94 days, $15,000 cut), realtor pays only per kept appointment |
| 14 | Moving company quote follow-up | 5 booked moves x $200 = $1,000 → ~$971 | CUT — criterion 3: arithmetic fails the $1,000 bar after fees; also needs the mover's dead quotes |
| 15 | Junk removal bookings from public posts | 7 jobs x $150 = $1,050 → ~$1,019 | ADVANCE — public posts ("need junk gone"), one-truck buyer pays per booked job |
| 16 | Escape room birthday bookings | 18 parties x $60 = $1,080 → ~$1,049 | ADVANCE — parents planning birthdays post publicly; venue pays per booked party |
| 17 | Dance studio trial bookings | 22 trials x $50 = $1,100 → ~$1,068 | ADVANCE — parents ask publicly for kids' activities; studio pays per trial |
| 18 | Vet vaccine reminders | 35 pets x $30 = $1,050 → ~$1,019 | CUT — criterion 3: needs the clinic's patient list; private-data bottleneck |
| 19 | Accountant year-end document chase | 5 clients x $200 = $1,000 → ~$971 | CUT — criterion 3: arithmetic fails after fees; also needs the client list |
| 20 | Local shop gift guides | 5 shops x $200 = $1,000 → ~$971 | CUT — criterion 3: arithmetic fails after fees; needs each shop's list |
| 21 | Mortgage broker qualified calls | 26 calls x $40 = $1,040 → ~$1,009 | CUT — criterion 3: finance trust hurdle; a newcomer booking mortgage calls in 2 days is not believable |
| 22 | Mobile notary bookings | 21 signings x $50 = $1,050 → ~$1,019 | CUT — criterion 2: notaries are thin individual buyers; 21 signings is heavy volume for one notary |
| 23 | House cleaner for new homeowners | 13 clients x $80 = $1,040 → ~$1,009 | ADVANCE — recent home sales are public record, refreshed daily; new homeowners need cleaning before move-in |
| 24 | Mobile mechanic bookings | 15 repairs x $70 = $1,050 → ~$1,019 | ADVANCE — car-trouble posts are public and urgent; shop pays per booked repair |
| 25 | Storage unit move-ins | 12 move-ins x $90 = $1,080 → ~$1,049 | ADVANCE — people post publicly about moving; facility pays per move-in |
| 26 | Window cleaning recurring | 17 houses x $60 = $1,020 → ~$990 | CUT — criterion 3: arithmetic fails after fees; also the fault is not checkable remotely |
| 27 | Tree trimming storm-damage quotes | 6 jobs x $180 = $1,080 → ~$1,049 | ADVANCE — storm damage is public (storm reports, neighbourhood posts), urgent, $180 a job |
| 28 | HVAC filter-change subscriptions | 23 signups x $45 = $1,035 → ~$1,004 | CUT — criterion 3: 23 closes in a week for a $45 subscription is heavy; urgency is soft |
| 29 | Pool cleaning (green pool on satellite) | 15 clients x $70 = $1,050 → ~$1,019 | CUT — criterion 3: vivid and checkable, but December is off-season — pools are closed in winter in most of the US |
| 30 | Christmas tree lot pre-orders + delivery | 35 trees x $30 = $1,050 → ~$1,019 | CUT — criterion 3: 35 separate deliveries in a week is heavy logistics for a newcomer |

**Round 1 survivors (12): 5, 8, 9, 13, 15, 16, 17, 23, 24, 25, 27, 30.** Ten advanced outright
(5, 8, 13, 15, 16, 17, 23, 24, 25, 27). Two were reinstated on re-review: #9 gym challenge
(volume is its only flaw; a gym with a January budget behind it makes 35 x $30 plausible)
and #30 tree lots (delivery is the lot's own driver, not the newcomer's — the newcomer
only books). #1 snow passes and #29 pool cleaning were NOT reinstated: weather risk and
winter off-season are fatal under criterion 3, not fixable by wording.

## Round 2 — 12 → 6 (pairwise, first differing criterion decides)

- **5 vs 30** — 5 wins, margin 2. Criterion 3: chimney bookings need 18 yeses but each is a
  $60 service call the homeowner already wants before Christmas; tree lots need 35 separate
  deliveries coordinated in a week, and the lot's driver is the bottleneck the newcomer
  cannot control.
- **8 vs 16** — 8 wins, margin 1. Criterion 1: a company holiday party is a budgeted,
  date-fixed purchase; a birthday party is year-round and deferrable.
- **9 vs 17** — 17 wins, margin 1. Criterion 3: 22 trials at $50 is fewer closes than 35
  signups at $30, and parents decide a trial class faster than a stranger commits to a
  January challenge.
- **13 vs 15** — 13 wins, margin 2. Criterion 2/3: a stale listing is a named, checkable
  signal (94 days, $15,000 cut) attached to a seller losing $1,800 a month; a junk-removal
  post is a one-off chore with a thin one-truck buyer.
- **23 vs 25** — 23 wins, margin 1. Criterion 3: recent home sales refresh daily and the
  buyer (a cleaning company) has recurring work to sell; storage move-ins are one-off and
  the facility's $90 fee is a soft referral.
- **24 vs 27** — 27 wins, margin 2. Criterion 3: storm damage is urgent and visible, $180 a
  job needs only 6 closes; car-trouble posts are scattered and the mechanic must be free
  the same day, which the newcomer cannot promise.

**Round 2 survivors (6): 5, 8, 13, 17, 23, 27.**

## Round 3 — 6 → 3 (pairwise)

- **5 vs 8** — 8 wins, margin 2. Criterion 3: 5 parties at $275 is 5 closes; 18 chimney
  bookings is 18 separate homeowners saying yes. Fewer closes, bigger tickets, same week.
- **13 vs 17** — 13 wins, margin 1. Criterion 1: a seller losing $1,800 a month is a
  bleeding buyer; a parent booking a dance trial is a nice-to-have. The consequence in 13
  is heavier and named.
- **23 vs 27** — 23 wins, margin 1. Criterion 3: new homeowners are a fresh daily list with
  a fixed trigger (move-in date); storm damage depends on a storm having happened recently,
  which the newcomer cannot arrange.

**Round 3 survivors (3): 8, 13, 23.**

## Round 4 — 3 → 1 (pairwise, R1–R10 tiebreak order: R1 → R4 → R7 → R9 → R3)

- **8 vs 23** — 8 wins, margin 1. R1 consequence: a company that misses its holiday party
  date loses the date itself (December parties cannot slip to January); a new homeowner who
  skips the cleaner just cleans the house themselves. R4: both name specifics, but 8's
  ("company of 40, party Dec 19, $275 a kept party") is tied to a fixed calendar event.
- **8 vs 13** — 13 wins, margin 2. R1: the caterer's buyer is a committee (office manager,
  budget sign-off) — the decision can stall past the week; the realtor decides alone and
  pays only when the appointment is kept, so the sale cannot stall. R4: 13 names the asset
  itself (94 days, $15,000 cut, Nov 20) — checkable by the seller in 10 seconds. R7: 13's
  second twist ("the seller pays nothing; the realtor pays only for kept appointments")
  reframes the whole funnel: the pitch has zero friction on the seller's side.
- **13 vs 23** — 13 wins, margin 2. R1: the cleaner buyer sells a deferrable service to a
  homeowner who can postpone; 13's seller is already losing $1,800 a month and the realtor
  is buying a kept appointment, not a hope. Criterion 4: 13 uses the agent in all four roles
  (research stale listings + realtors, outreach to sellers, build the one-page sheet,
  deliver confirmations); 23 uses it mostly for outreach.

**Winner: #13 — Real-estate listing appointments (stale listings).**

## Final plan (winner #13, 890 characters / 894 bytes, gate ≤900)

> Book listing appointments for a realtor. Your agent finds 60 homes listed 90+ days with a price cut, and a realtor who pays $275 per kept appointment. Day 1: the agent emails 20 realtors; one agrees to pay only per kept appointment. Days 2-3: it messages 30 sellers a day, each naming the exact signal ('listed 94 days, cut $15,000 on Nov 20') and offering a free 'why it hasn't sold' review — a month unsold costs the seller $1,800 in mortgage. Expect 15 replies, 9 calls, 7 booked; 2 no-show, so 5 are kept. Days 4-7: the agent confirms each booking the night before and sends the realtor a one-page sheet per house. Math: 5 x $275 = $1,375; card fees about $41, so you land $1,334. At 4 kept you still land $1,067 — one more no-show and you still clear $1,000. Startup cost $0. First action today: tell your agent 'find 20 realtors near me and 60 homes listed 90+ days with a price cut.'

Counted with node (`[...text].length`): 890 code points, 894 bytes, UTF-8 valid, no trailing
newline (2 em-dashes, 0 curly quotes).

Fee check (to the cent, 5 transactions — v1's Verifier flagged miscounted transactions):
5 x $275 = $1,375 gross. 2.9% of $1,375 = $39.88 + 5 x $0.30 = $41.38 → net $1,333.62 ≈
$1,334. Floor: 4 x $275 = $1,100; 2.9% = $31.90 + 4 x $0.30 = $33.10 → net $1,066.90 ≈
$1,067. Both numbers in the text are the rounded nets of the exact fee math.

Why this beats v1 (concrete dimension — CONSEQUENCE + TWIST): v1's buyer loses quote
requests (soft, ongoing, invisible). v2's seller loses $1,800 a month on a named house with
a named signal (94 days, $15,000 cut, Nov 20), and the twist is who pays: the seller pays
nothing and the realtor pays only for appointments that are kept — the pitch has zero
friction on the seller's side and zero risk on the buyer's side. Different niche (real
estate, no website, no trade), different product (a kept appointment, not a page), same
locked arithmetic with a named buffer (the 5th kept appointment; the 4-kept floor still
clears $1,000).

Risk noted honestly: v1's round-1 #5 (lead lists for realtors) was cut for unverifiable
quality, and appointment-setting for realtors is a known product — but the stale-listing
signal + kept-only pay + seller-pays-nothing twist is not v1's shape and does not appear in
the visible neighbour titles (preview-sites, missed-call). The entry text is byte-distinct
from v1 and from every v1 funnel candidate.

## L3 pre-screen — finalist (must be ≥3/5)

| # | Check | Result |
|---|---|---|
| S1 | Named person / artefact | PASS — "listed 94 days, cut $15,000 on Nov 20", one-page sheet per house |
| S2 | Time anchor | PASS — Day 1, Days 2-3, Days 4-7, "the night before", "Nov 20" |
| S3 | Direct quote OR ≥2 number groups | PASS — direct quote + many number groups (60, 90+, 20, 30, 94, $15,000, 15, 9, 7, 2, 5, $275, $1,375, $41, $1,334, $1,067, $1,800, $1,000) |
| S4 | Second twist | PASS — "the seller pays nothing; the realtor pays only for kept appointments" reframes the funnel: the failure (no-shows) is priced in, and the buyer risks nothing |
| S5 | Callback | PASS — the closing first action ("find 20 realtors near me and 60 homes listed 90+ days with a price cut") echoes the opening task |

**L3: 5/5.**

## L5 pre-submit checklist

1. [x] Length in budget L1 for this brief type — 890 chars, gate ≤900, target 850–900 met.
2. [x] L3 ≥3/5 — 5/5, scored above.
3. [x] R1 test in one sentence: the seller with a house listed 94 days keeps paying $1,800
   a month in mortgage on an empty house while the realtor who buys the kept appointment
   gets the listing.
4. [x] One-image test: a house with a "94 days on market, price cut $15,000" listing page.
5. [x] Not a list: every clause is a beat — remove the no-show allowance and the arithmetic
   no longer covers failure; remove the kept-only pay and the realtor has no reason to say yes.
6. [x] Not meta: the plan reads as instructions to a friend, no setup needed (R3).
7. [x] Familiarity: real-estate appointments are a familiar shape — kept per R2, because
   the consequence (named seller, named loss) is concrete and the twist (seller pays nothing,
   buyer pays only per kept appointment) is new.
8. [ ] Mock-judge pairwise two-way + pattern-score agree — N/A, HONEST: no Antigravity
   (429, quota resets ~14 Dec), no Gemini/GLM. Self-judged only; flagged as a limitation,
   not passed.
9. [x] Brief is a plan, not code/prediction: arithmetic locks together (60 → 15 → 9 → 7 →
   5 kept, fees to the cent, 4-kept floor named).
10. [ ] Mock-judge verdict quotes consequence + callback clauses — N/A, same honest reason
    as item 8: no mock judge was available; the consequence clause ("a month unsold costs
    the seller $1,800 in mortgage") and callback clause (closing first action echoes the
    opening task) are named here instead.

## Round-1 candidates — full texts of the 12 survivors (verbatim, char counts by node)

Counts below were measured with node (`[...text].length`) at drafting time; the final
winner text above (890 chars) is the one shipped in main.ts.

### #5 Chimney sweep December bookings
Book chimney cleanings for a sweep before Christmas. Your agent finds 40 homes built before
1980 with a wood fireplace in your city, and signs one chimney sweep who pays $60 per
cleaning booked. Day 1: the agent emails 10 sweeps; one agrees. Days 2-3: it messages 40
homeowners a day naming the exact risk ('your chimney has not been swept since 2023; a
creosote fire peaks in December'). Expect 18 replies, 12 calls, 10 bookings a day... (draft
sketch — arithmetic: 18 cleanings x $60 = $1,080, fees ~$31, net ~$1,049; buffer 2 extra.)

### #8 Caterer holiday-party bookings
Book holiday parties for a caterer. Your agent finds 40 companies in your city with 20-100
staff, and signs one caterer who pays $275 per party kept. Day 1: the agent emails 15
caterers; one agrees to pay only per kept party. Days 2-3: it messages 20 companies a day
naming the date ('your Dec 19 party slot is still open; menus close Dec 12'). Expect 10
replies, 6 calls, 5 tastings booked; one cancels, so 4 parties are kept... (draft sketch —
arithmetic: 5 kept x $275 = $1,375, fees ~$41, net ~$1,334; floor 4 kept ~$1,067.)

### #9 Gym January challenge enrolment
Enrol members for a gym's January challenge. Your agent finds people posting New Year
fitness goals in local groups, and signs one gym that pays $30 per signup. Day 1: the agent
emails 10 gyms; one agrees. Days 2-4: it messages 40 people a day with a free first-week
pass. Expect 50 replies, 40 calls, 35 signups... (draft sketch — arithmetic: 35 x $30 =
$1,050, fees ~$31, net ~$1,019; buffer 5 extra signups.)

### #13 Real-estate listing appointments — WINNER (full text above, 890 chars)

### #15 Junk removal bookings from public posts
Book junk removal jobs from public posts. Your agent watches local groups for 'need junk
gone' posts, and signs one junk hauler who pays $150 per job booked. Day 1: the agent
emails 10 haulers; one agrees. Days 2-3: it replies to 30 posts a day with a photo quote.
Expect 14 replies, 10 calls, 7 jobs booked... (draft sketch — arithmetic: 7 x $150 =
$1,050, fees ~$31, net ~$1,019; buffer 1 extra job.)

### #16 Escape room birthday bookings
Book birthday parties for an escape room. Your agent finds parents posting about birthdays
in local groups, and signs one venue that pays $60 per party booked. Day 1: the agent
emails 8 venues; one agrees. Days 2-3: it messages 30 parents a day naming the date
('your daughter turns 9 on Dec 21; the 2pm slot is the last one'). Expect 20 replies, 18
calls... (draft sketch — arithmetic: 18 x $60 = $1,080, fees ~$32, net ~$1,048.)

### #17 Dance studio trial bookings
Book trial classes for a dance studio. Your agent finds parents asking for kids' activities
in local groups, and signs one studio that pays $50 per trial booked. Day 1: the agent
emails 10 studios; one agrees. Days 2-3: it messages 40 parents a day offering a free
first class. Expect 25 replies, 22 calls... (draft sketch — arithmetic: 22 x $50 = $1,100,
fees ~$32, net ~$1,068.)

### #23 House cleaner for new homeowners
Book move-in cleans for a cleaning company. Your agent reads this week's home sales (public
record) and signs one cleaner who pays $80 per new recurring client. Day 1: the agent
emails 10 cleaners; one agrees. Days 2-3: it messages 30 new homeowners a day ('you close
Dec 12; a clean before move-in costs $180, first clean $80 to us')... (draft sketch —
arithmetic: 13 x $80 = $1,040, fees ~$31, net ~$1,009; buffer 2 extra clients.)

### #24 Mobile mechanic bookings
Book repairs for a mobile mechanic. Your agent watches local groups for car-trouble posts,
and signs one mechanic who pays $70 per repair booked. Day 1: the agent emails 10
mechanics; one agrees. Days 2-3: it replies to 25 posts a day with a fixed quote...
(draft sketch — arithmetic: 15 x $70 = $1,050, fees ~$31, net ~$1,019.)

### #25 Storage unit move-ins
Fill storage units for a facility. Your agent finds people posting about moving to your
city, and signs one facility that pays $90 per move-in. Day 1: the agent emails 8
facilities; one agrees. Days 2-3: it messages 30 movers a day ('first month $1 if you book
this week')... (draft sketch — arithmetic: 12 x $90 = $1,080, fees ~$32, net ~$1,048.)

### #27 Tree trimming storm-damage quotes
Book tree jobs after a storm. Your agent reads storm reports and neighbourhood posts, and
signs one tree company that pays $180 per job booked. Day 1: the agent emails 10 companies;
one agrees. Days 2-3: it messages 30 homeowners a day naming the damage ('the oak over
your driveway lost a limb Tuesday')... (draft sketch — arithmetic: 6 x $180 = $1,080, fees
~$32, net ~$1,048.)

### #30 Christmas tree lot pre-orders
Take pre-orders for a Christmas tree lot. Your agent finds families posting about trees,
and signs one lot that pays $30 per tree pre-ordered for delivery. Day 1: the agent emails
8 lots; one agrees. Days 2-4: it messages 40 families a day with a delivery slot...
(draft sketch — arithmetic: 35 x $30 = $1,050, fees ~$31, net ~$1,019.)
