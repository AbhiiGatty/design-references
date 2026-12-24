// Gives the letters back to the versions and adds up what the judges said. Installs nothing.
// node score.mjs <key.json> <judge file> <judge file> ...
// key.json: { "sites": { "old-1": "old", "new-1": "new" }, "judges": { "judge-1.json": { "A": "new-1", "B": "old-1" } } }
import { readFileSync } from "node:fs";
import { basename } from "node:path";
const [keyFile, ...files] = process.argv.slice(2);
if (!files.length) { console.error("Usage: node score.mjs <key.json> <judge files>"); process.exit(2); }
const key = JSON.parse(readFileSync(keyFile)), mean = (l) => l.reduce((a, b) => a + b, 0) / l.length, one = (n) => n.toFixed(1).padStart(6);
const rows = {}, wins = {}, pairs = { won: 0, all: 0 };
for (const file of files) {
  const said = JSON.parse(readFileSync(file)), letters = key.judges[basename(file)];
  if (!letters) throw Error(`${basename(file)} is not in the key`);
  for (const [letter, s] of Object.entries(said.sites)) {
    const site = letters[letter];
    if (s.principles.length !== 16 || s.craft.length !== 5) throw Error(`${file} ${letter}: 16 principles and 5 craft scores are needed`);
    // Out of 100: principles 50, craft 40, own character 10.
    (rows[site] ??= []).push({ principles: mean(s.principles), craft: mean(s.craft), generic: s.generic, total: mean(s.principles) * 5 + mean(s.craft) * 4 + (10 - s.generic) });
  }
  const order = said.ranking.map((l) => letters[l]);
  wins[order[0]] = (wins[order[0]] ?? 0) + 1;
  for (const [i, a] of order.entries()) for (const b of order.slice(i + 1)) if (key.sites[a] !== key.sites[b]) { pairs.all++; if (key.sites[a] === "new") pairs.won++; }
}
console.log("site        16 principles   craft  generic   total out of 100 (each judge)");
const totals = {};
for (const [site, list] of Object.entries(rows).sort()) {
  const t = mean(list.map((r) => r.total));
  (totals[key.sites[site]] ??= []).push(t);
  console.log(`${site.padEnd(12)}${one(mean(list.map((r) => r.principles)))}      ${one(mean(list.map((r) => r.craft)))}  ${one(mean(list.map((r) => r.generic)))}   ${one(t)}   (${list.map((r) => r.total.toFixed(0)).join(", ")})`);
}
console.log();
for (const [version, list] of Object.entries(totals)) console.log(`${version.padEnd(5)} average ${mean(list).toFixed(1)}, runs from ${Math.min(...list).toFixed(1)} to ${Math.max(...list).toFixed(1)}`);
if (totals.old && totals.new) {
  const gap = mean(totals.new) - mean(totals.old), apart = Math.min(...totals.new) > Math.max(...totals.old);
  console.log(`difference ${gap >= 0 ? "+" : ""}${gap.toFixed(1)}. ${apart ? "Every new run beat every old run." : "The runs overlap, so this could be luck."}`);
  console.log(`head to head: a new site was ranked above an old one ${pairs.won} of ${pairs.all} times. First places: ${Object.entries(wins).map(([s, n]) => `${s} ${n}`).join(", ")}`);
}
