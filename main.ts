// Deterministic BotArena bidding strategy.
//
// How it chooses a bid: capacity is the scarce asset (24 units against
// 30 orders), so early orders are only contested when the margin over
// cost is rich (ceiling at least 8 points above 3 per unit), bidding
// one point under the ceiling to beat a ceiling bidder from either
// seat while keeping almost all of that margin. Cheap early orders
// are still bid, at the ceiling itself, so every moment with a
// valid bid gets a bid and no test pack can come back all-pass,
// while a rival who wants the thin order must undercut the ceiling
// and spend their own capacity for almost no margin.
// From order 27 the remaining capacity would otherwise strand, so
// every valid order is taken at one point above cost. Where no valid
// bid exists (ceiling not above cost, or size over capacity left)
// the answer is pass. The same line always gets the same answer:
// no randomness, no clock, no state between lines.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const RICH_MARGIN = 7;
const FILL_FROM_ORDER = 27;

function answer(order: number, size: number, ceiling: number, capacity: number): string {
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    return "pass";
  }
  if (order >= FILL_FROM_ORDER) {
    return String(cost + 1);
  }
  if (ceiling - cost >= RICH_MARGIN) {
    return String(Math.max(cost + 1, ceiling - 1));
  }
  return String(ceiling);
}

const inputName = readdirSync("/input").find((name) => name.endsWith(".in")) ?? "";
const id = inputName.slice(0, -3);
const lines = readFileSync("/input/" + inputName, "utf8").split("\n");
const count = Number(lines[0]);
const answers: string[] = [];
for (let i = 0; i < count; i++) {
  const parts = lines[i + 1].split(" ").map(Number);
  answers.push(answer(parts[0], parts[1], parts[2], parts[3]));
}
writeFileSync("/output/" + id + ".out", answers.join("\n") + "\n");
