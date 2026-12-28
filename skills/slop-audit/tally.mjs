import { readFileSync } from "node:fs";

const { files, changes } = JSON.parse(readFileSync(0, "utf8"));
const owners = new Map();
const estimates = new Map();
const byCategory = new Map();
const byRisk = new Map();
let total = 0;

for (const { id, category, risk, replace, added } of changes) {
  if (!id || estimates.has(id) || !category || !["low", "medium", "high"].includes(risk)) {
    throw new Error(`Check the ID, category and risk for ${id}`);
  }

  if (!Number.isSafeInteger(added) || added < 0) {
    throw new Error(`Invalid replacement cost for ${id}`);
  }

  let removed = 0;

  for (const [path, start, end] of replace) {
    const lines = files[path];

    if (
      ![start, end, lines].every(Number.isSafeInteger) ||
      start < 1 ||
      end < start ||
      end > lines
    ) {
      throw new Error(`Invalid range for ${id} at ${path}:${start}-${end}`);
    }

    for (let line = start; line <= end; line++) {
      const key = `${path}:${line}`;

      if (owners.has(key)) {
        throw new Error(`${key} counted by both ${owners.get(key)} and ${id}`);
      }

      owners.set(key, id);
      removed++;
    }
  }

  const net = removed - added;

  estimates.set(id, { removed, added, net });
  byCategory.set(category, (byCategory.get(category) ?? 0) + net);
  byRisk.set(risk, (byRisk.get(risk) ?? 0) + net);
  total += net;
}

const report = {
  changes: Object.fromEntries(estimates),
  byCategory: Object.fromEntries(byCategory),
  byRisk: Object.fromEntries(byRisk),
  total,
};

console.log(JSON.stringify(report, null, 2));
