// Deterministic BotArena bidding strategy.
//
// How it chooses a bid: capacity is the scarce resource. A duel offers
// 30 orders averaging 3 units each (about 90 units of demand) against
// only 24 units of capacity, so a unit spent on a thin order is a unit
// denied to a rich one later. The strategy therefore prices an order by
// its margin per capacity unit, (ceiling - 3*size) / size, and only
// spends capacity early on orders paying at least 3 points of margin
// per unit. On those it bids the ceiling: a rival who bids low wins the
// order but burns scarce capacity for little margin, while this bot
// keeps its units for orders where the ceiling itself is the prize, and
// seat 1 wins the tie when both bid the ceiling. Two relaxations stop
// capacity expiring unused: when the capacity left is plentiful against
// the orders remaining (capacity >= 0.6 * 3 * orders left), and from
// order 27 on, any order with a valid bid is bid at its ceiling.
// Where no valid bid exists (ceiling not above the 3-per-unit cost, or
// size above the capacity left) it passes, as the rules require.
// The choice is a pure function of the moment line: no randomness, no
// clock, no state between lines, so two runs write identical bytes.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const files = readdirSync(inDir);
const name = files.find((f) => f.endsWith('.in')) || files[0];
const text = readFileSync(inDir + '/' + name, 'utf8');

const lines = text.split('\n');
const count = parseInt(lines[0], 10);
const answers: string[] = [];

for (let i = 0; i < count; i++) {
  const parts = lines[i + 1].split(' ');
  const order = parseInt(parts[0], 10);
  const size = parseInt(parts[1], 10);
  const ceiling = parseInt(parts[2], 10);
  const capacity = parseInt(parts[3], 10);
  // parts[4] is the seat; the strategy bids the same from either seat,
  // since seat 1 already wins ceiling ties and shading down from seat 2
  // measured worse in head-to-head simulation.
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    answers.push('pass');
    continue;
  }
  const marginPerUnit = (ceiling - cost) / size;
  const ordersLeft = 31 - order;
  const plentiful = capacity >= 0.6 * 3 * ordersLeft;
  if (marginPerUnit < 3 && order < 27 && !plentiful) {
    answers.push('pass');
    continue;
  }
  answers.push(String(ceiling));
}

const outName = name.replace(/\.in$/, '.out');
writeFileSync(outDir + '/' + outName, answers.join('\n') + '\n');
