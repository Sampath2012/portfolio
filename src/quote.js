// The made-up price book and rules behind the quote demo. The MCP server explains the same rules.
export const PRICES = { machine: 40000, care: 1200, beans: 2500 }; // rupees; care and beans are per machine per month

export function priceQuote({ qty, term, extra, beans }) {
  const volume = qty >= 10 ? 12 : qty >= 5 ? 8 : 0;
  const long = term === 36 ? 10 : term === 24 ? 5 : 0;
  const care = qty >= 5;
  const lines = [[`${qty} × coffee machine`, qty * PRICES.machine * (1 - volume / 100)]];
  if (care) lines.push([`Care plan, ${term} months`, qty * PRICES.care * term * (1 - long / 100)]);
  if (beans) lines.push([`Bean subscription, ${term} months`, qty * PRICES.beans * term * (1 - long / 100)]);
  const subtotal = lines.reduce((sum, [, n]) => sum + n, 0);
  if (extra) lines.push([`Extra discount, ${extra}%`, (-subtotal * extra) / 100]);
  const rules = [];
  if (volume) rules.push(["Price rule", `${volume}% volume discount for ${qty} machines`]);
  if (care) rules.push(["Product rule", "care plan added for 5 or more machines"]);
  if (long && (care || beans)) rules.push(["Price rule", `${long}% off monthly items for ${term} months`]);
  const approval = extra > 20 ? "needs a manager, then a director" : extra > 10 ? "needs a manager" : "approved automatically";
  return { lines, rules, approval, total: subtotal * (1 - extra / 100) };
}

export const ruleBook = [
  ["Volume price rule", "5 to 9 machines get 8% off the machine price. 10 or more get 12%."],
  ["Bundle product rule", "Orders of 5 or more machines must include the care plan, so it is added automatically."],
  ["Term price rule", "Monthly items get 5% off for 24 months and 10% off for 36 months."],
  ["Approval rule", "An extra discount above 10% needs a manager. Above 20% it also needs a director."],
];
