# Deterministic BotArena bidding strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/bento14/botarena-bidding-b7e34fb3/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/bento14/botarena-bidding-b7e34fb3/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Entry for the make.fun bounty
`u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3`.

`main.ts` (Node 22, standard library only) reads the one `.in` file in
`/input` (or `MAKEFUN_INPUT_DIR`): a count N, then N duel moments
`order size ceiling capacity seat`. It writes one answer per moment to
the matching `.out` file in `/output`: `pass`, or a whole-number bid.

## How it chooses a bid

Capacity is the scarce resource: 30 orders averaging 3 units offer
about 90 units of demand against 24 units of capacity, so a unit spent
on a thin order is denied to a rich one later. The strategy prices an
order by margin per capacity unit, `(ceiling - 3*size) / size`, and
early in the duel only spends capacity on orders paying at least 3
points of margin per unit, bidding the ceiling on those. A rival who
bids low wins the order but burns scarce capacity for little margin;
this bot keeps its units for orders where the ceiling is the prize,
and seat 1 wins ceiling ties. Capacity must not expire unused, so the
threshold drops when capacity is plentiful against the orders left
(`capacity >= 0.6 * 3 * ordersLeft`) and from order 27 on. Where no
valid bid exists — ceiling not above the 3-per-unit cost, or size
above the capacity left — it passes.

The choice is a pure function of the moment line: no randomness, no
clock, no state between lines, so two runs write identical bytes.

Chosen by head-to-head simulation (400 seeded order sets, both seat
assignments, profit = bid - cost) against six archetypes — floor+1,
ceiling, halfway, scarcity-priced, big-orders-only, margin-2. This
variant averaged +203.9 profit difference per seat-swapped pair and
won 98.2% of pairs; the best low-bid family variant averaged +122.3
and 89.6%. See `CANDIDATES.md` for the full comparison and reviews.
