# Candidates, 3x analysis, 3x file review

Bounty: u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3,
$2 top-1, deadline 2026-12-28T17:00:00Z. Fee verified FREE:
detail entryFeeUsd=null, entryFeesUsd 0.00, and kit
`makefun fee show` -> HTTP 404 no_entry_fee "free to enter".

Why+skill: a deterministic sealed-bid strategy is judged by running
it, and its quality is a capacity-allocation claim (24 units against
30 orders), so variants must be measured head-to-head against rival
archetypes before submitting, sliced per opponent, not by aggregate
alone. SKILL eval-frameworks
(~/workspace/skill-library/awesome-muse-skills/skills/eval-frameworks/SKILL.md:
deterministic runner, fixed seeds, sliced metrics, regression
tracking) + javascript-pro
(~/workspace/skill-library/awesome-muse-skills/skills-imported/javascript-pro/SKILL.md:
modern JS/Node, module structure, error handling). Both read fully,
methodology only, no skill scripts run.

## Analysis 1 — criteria and scoring (kit RULES.txt, read before building)

- The strategy is run, not read. main.ts at repo root, Node 22,
  stdlib only, reads the one file in /input, writes same-id .out in
  /output. Input: N (1..6000), then N lines
  `order size ceiling capacity seat` (1..30, 1..5, 8..28, 0..24, 1|2).
- A bid is valid iff whole number, > 3*size, <= ceiling, size <=
  capacity. One invalid bid fails its test. Pass is allowed anywhere
  and required where no valid bid exists. On every-combination tests
  an answer with no bid fails; one bid is enough there.
- Deterministic: two runs per test must write identical bytes; no
  Math.random, no clock seeding. 3s per test including Node start.
- Scoring is First to pass: every entry passing all 10 hidden tests
  (18,715 moments: boundaries, 3 duel-record tests, 2
  every-combination, first orders, last orders, no-valid-bid, one
  moment) ties, earliest wins. Who wins a duel is not judged; only
  answer validity. So correctness on every moment is the whole gate,
  and strategy quality is the brief's intent, not the score.
- Short note in a comment atop main.ts or README: done in both.
- At most 5 submissions/entrant/UTC day, 30 total. No entry fee.

## Analysis 2 — differentiation / winning pattern

Capacity 24 vs expected demand ~90 units makes margin per unit, not
win rate, the scarce-resource price. Low bidders (floor+1) win early
orders and exhaust capacity for ~1 point each; selective ceiling
bidding keeps units for high margin/unit orders and wins them when
the rival is exhausted, passes, or ties at the ceiling from seat 2.
Head-to-head simulation, 400 seeded order sets (size uniform 1..5,
ceiling uniform 8..28), each pair played seat-swapped, profit =
bid - 3*size, against six archetypes: floor+1, ceiling, halfway,
scarcity-priced, big-orders-only (size>=3, cost+2), margin-2.

- Low-bid family (bid = cost + frac*(ceiling-cost), frac from base +
  scarcity + margin terms, selective pass): grid of 384 variants,
  best base .30/scarceK .40/marginK .30/pass<2-per-unit averaged
  +122.3 profit diff per seat-swapped pair, 89.6% pair wins
  (per opponent: floor+1 +160.8, ceiling +111.5, halfway +71.1,
  scarcity +19.8, big-only +231.8, margin-2 +138.6).
- Raising the bid fraction toward the ceiling kept improving the
  grid (boundary optimum), which motivated the selective-ceiling
  family: pass if margin/unit < t before order `late` while capacity
  is not plentiful, else bid ceiling - shade. 45 variants
  (t 1.5..3.5, shade 0..2, late 20/24/27).
- Winner: t=3, shade=0, late=27: +203.9 avg diff, 98.2% pair wins
  (floor+1 +244.6/100%, ceiling +151.9/100%, halfway +153.3/98.5%,
  scarcity +120.8/91.5%, big-only +331.9/100%, margin-2 +220.8/100%).
  Shading 1 point helped only vs the pure-ceiling archetype and lost
  overall (+199.3); seat-2-only shading also measured worse in the
  low-bid grid. Baselines vs the other archetypes: ceiling +133.6,
  scarcity +50.6, halfway +27.9, margin-2 -39.5, floor+1 -69.2,
  big-only -103.5.

## Analysis 3 — weaknesses

- Against an identical selective-ceiling rival every contested order
  ties at the ceiling and seat decides; the seat swap makes the pair
  symmetric, so no loss, but no edge either. The edge is against
  capacity-wasting rivals, which is the field the brief describes
  (reference bots Marge/Taktik/Zufall-fix on the sponsor task).
- If a rival bids just under the ceiling on rich orders, this bot
  loses those orders but keeps capacity; simulation's scarcity and
  halfway archetypes cover that shape and still lose on average.
- Threshold t=3 passes some winnable thin orders early; the plentiful
  and order>=27 relaxations bound the waste. On the public sweep it
  still bids 1447/2625 moments, far above the one-bid floor.
- Validity risk is the real gate: guarded by construction (pass
  unless size<=capacity and ceiling>cost; bid is the ceiling itself,
  an integer in range) and verified exhaustively below.

## File review 1 — compliance vs criteria/rules

main.ts at root, plain JS-in-TS, node:fs only, no enum, no random, no
clock, no network, no env-secret code. Reads MAKEFUN_INPUT_DIR or
/input, writes MAKEFUN_OUTPUT_DIR or /output, same id .out. One
answer line per moment, `pass` lowercase or plain integer, trailing
LF. Note comment at top of main.ts and in README.

## File review 2 — entry file contents, executed

- Public examples: ex1-duel bids 18/60, ex2-sweep 1447/2625,
  ex3-edges 129/454; every bid valid, every no-valid-bid moment
  passed, line counts exact. Two runs byte-identical on all three.
- Exhaustive: all order in {1,15,26,27,30} x size 1..5 x ceiling
  8..28 x capacity 0..24 x seat {1,2} = 26,250 moments: 16,608 bids
  all valid, 9,642 passes, every no-valid-bid moment passed.
  Runtime 0.48s wall for 26,250 moments locally, far inside 3s for
  the 6,000-moment maximum.
- Second editing pass: hoisted the duplicate readdirSync call;
  package.json type=module added to silence module-type reparsing.

## File review 3 — package README/LICENSE/badges

README carries the three live make.fun badges for this slug and repo
bento14/botarena-bidding-b7e34fb3 (competition, rank, reward), links
to the bounty page, no {owner} placeholder. LICENSE is MIT with
copyright bento14. Repo About homepage on make.fun + topic makefun
set via gh-about.py before submit. Files: main.ts, README.md,
LICENSE, package.json, CANDIDATES.md; no binaries, no lockfile.
