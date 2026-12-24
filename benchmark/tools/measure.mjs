// Measures the finished sites and takes their pictures. Installs nothing. Needs Node 22 and Chrome (set CHROME if it is not found).
// node measure.mjs --playbook <playbook folder> --out <folder> [--rounds 5] [--only pictures|tools|frames] A=http://localhost:4201 B=http://localhost:4202
// Use one playbook folder for every site, so one ruler measures all of them. Run "frames" alone, on a quiet computer.
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const args = process.argv.slice(2), take = (name, other) => { const i = args.indexOf(name); return i < 0 ? other : args.splice(i, 2)[1]; };
const playbook = take("--playbook"), out = take("--out", "."), rounds = Number(take("--rounds", 5)), only = take("--only", "");
const sites = args.map((a) => [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)]).filter(([name, url]) => name && /^http/.test(url));
if (!playbook || !sites.length) { console.error("Usage: node measure.mjs --playbook <folder> --out <folder> A=<address> B=<address>"); process.exit(2); }
const scripts = resolve(playbook, "skills/apply/scripts"), { launch } = await import(pathToFileURL(join(scripts, "chrome.mjs")));
const wait = (ms) => new Promise((done) => setTimeout(done, ms)), middle = (list) => [...list].sort((a, b) => a - b)[list.length >> 1];
const tool = (name, ...rest) => new Promise((done) => execFile(process.execPath, [join(scripts, name), ...rest], { maxBuffer: 1e8 }, (error, stdout, stderr) => done(stdout + (stdout ? "" : stderr))));
const run = (name) => !only || only === name;
mkdirSync(out, { recursive: true });

if (run("pictures")) for (const [name, url] of sites) {
  mkdirSync(join(out, name), { recursive: true });
  const browser = await launch();
  try {
    for (const [kind, width, height, scale] of [["phone", 390, 844, 2], ["laptop", 1440, 900, 1]]) {
      const page = await browser.newPage();
      await page.size(width, height, scale, width < 500);
      await page.goto(url);
      await wait(3000);
      const save = async (file, more = {}) => writeFileSync(join(out, name, file), Buffer.from((await page.call("Page.captureScreenshot", { format: "webp", quality: 72, ...more })).data, "base64"));
      await save(`${kind}-first.webp`);
      // One screen at a time, the way a visitor sees it. A single tall picture hides pinned and arriving parts.
      const tall = await page.run(() => { document.documentElement.style.scrollBehavior = "auto"; return document.documentElement.scrollHeight; });
      let n = 0;
      for (let y = 0; y < tall - 10 && n < 24; y += Math.round(height * .9)) {
        await page.run((y) => scrollTo(0, y), y);
        await wait(1100);
        await save(`${kind}-${String(++n).padStart(2, "0")}.webp`);
      }
      await page.run(() => scrollTo(0, 0));
      await wait(500);
      await save(`${kind}-page.webp`, { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.min(tall, 14000), scale: kind === "phone" ? .5 : .6 } });
    }
  } finally { await browser.close(); }
  console.log("pictures", name);
}

if (run("tools")) for (const [name, url] of sites) {
  mkdirSync(join(out, name), { recursive: true });
  const audit = await tool("audit.mjs", url, "--json", join(out, name, "audit.json"));
  writeFileSync(join(out, name, "audit.txt"), audit);
  writeFileSync(join(out, name, "states.txt"), await tool("states.mjs", url, "--out", join(out, name)));
  writeFileSync(join(out, name, "speed.txt"), await tool("speed.mjs", url));
  const count = (text, level) => (text.match(new RegExp("\\[" + level + "\\]", "g")) ?? []).length;
  console.log("tools", name, "audit high", count(audit, "high"), "medium", count(audit, "medium"), "low", count(audit, "low"));
}

if (run("frames")) {
  // The sites take turns, and each round starts with a different one.
  const times = Object.fromEntries(sites.map(([name]) => [name, []]));
  for (let r = 0; r < rounds; r++) for (let i = 0; i < sites.length; i++) {
    const [name, url] = sites[(i + r) % sites.length], text = await tool("smooth.mjs", url, "--rounds", "1", "--width", "390"), ms = text.match(/^This\s+([\d.]+) ms/m);
    if (ms) times[name].push(Number(ms[1])); else console.log("no number for", name, text.slice(0, 200));
  }
  const result = Object.fromEntries(Object.entries(times).map(([name, list]) => [name, { middle: middle(list), least: Math.min(...list), most: Math.max(...list), all: list }]));
  writeFileSync(join(out, "frames.json"), JSON.stringify(result, null, 1));
  console.log(result);
}
