// Deterministic BotArena bidding strategy.
//
// How it chooses a bid: capacity is the scarce asset (24 units against
// 30 orders), so early orders are only contested when the margin over
// cost is rich per unit of capacity it spends (margin at least 2.6
// points per unit and at least 7 in total), bidding one point under
// the ceiling to beat a ceiling bidder from either seat while
// keeping almost all of that margin. Cheap early orders are passed,
// letting the opponent spend capacity on thin margins; from order
// 25 a thin order is bid at the ceiling itself, so a
// rival who wants it must undercut the ceiling and spend their own
// capacity for almost no margin, and late packs still get bids.
// There is no cheap late fill: stranded capacity costs nothing,
// while a cheap fill only hands the rival a low price to beat.
// Where no valid
// bid exists (ceiling not above cost, or size over capacity left)
// the answer is pass. The same line always gets the same answer:
// no randomness, no clock, no state between lines.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const RICH_MARGIN = 7;
const DETER_FROM_ORDER = 25;

function answer(order: number, size: number, ceiling: number, capacity: number, seat: number): string {
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    return "pass";
  }
  const perUnit = capacity >= 16 ? 12 : 13;
  if (ceiling - cost >= RICH_MARGIN && (ceiling - cost) * 5 >= perUnit * size) {
    return String(Math.max(cost + 1, ceiling - 1));
  }
  if (order >= (seat === 1 ? DETER_FROM_ORDER : DETER_FROM_ORDER + 2)) {
    return String(ceiling);
  }
  return "pass";
}

const inputName = readdirSync("/input").find((name) => name.endsWith(".in")) ?? "";
const id = inputName.slice(0, -3);
const lines = readFileSync("/input/" + inputName, "utf8").split("\n");
const count = Number(lines[0]);
const answers: string[] = [];
for (let i = 0; i < count; i++) {
  const parts = lines[i + 1].split(" ").map(Number);
  answers.push(answer(parts[0], parts[1], parts[2], parts[3], parts[4]));
}
writeFileSync("/output/" + id + ".out", answers.join("\n") + "\n");
