// Keeps the library small, linked and in our own words. Installs nothing. node tools/check.mjs [--online]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
const root = new URL("..", import.meta.url).pathname, read = (f) => readFileSync(join(root, f), "utf8"), bad = [], say = (file, what) => bad.push(`${file}: ${what}`);
const base = "https://raw.githubusercontent.com/AbhiiGatty/design-references/main/", fork = "https://raw.githubusercontent.com/AbhiiGatty/open-ui/9cb21bdeb84792eefdb07a08a99145890113c048/";
const index = JSON.parse(read("index.json")), ids = index.entries.map((e) => e.id);
if (statSync(join(root, "index.json")).size > 60_000) say("index.json", "over 60 KB");
if (new Set(ids).size !== ids.length) say("index.json", "an id is there twice");
for (const e of index.entries) for (const key of ["id", "idea", "job", "feels", "moves", "have", "sign", "not", "unlike"]) if (e[key] === undefined || e[key] === "") say("index.json", `${e.id} has no ${key}`);
for (const e of index.entries) {
  for (const j of e.job) if (!index.words.job.includes(j)) say("index.json", `${e.id}: "${j}" is not in the job list`);
  for (const f of e.feels) if (!index.words.feels.includes(f)) say("index.json", `${e.id}: "${f}" is not in the feels list`);
  for (const folder of ["demos", "sources"]) if (!existsSync(join(root, folder, e.id + (folder === "demos" ? ".html" : ".md")))) say("index.json", `${e.id} has nothing in ${folder}`);
}
for (const file of readdirSync(join(root, "demos"))) if (file.endsWith(".html") && statSync(join(root, "demos", file)).size > 7_000) say(file, "the demo is over 7 KB");
const parts = ["## What you see", "## Why it works", "## Use it when", "## Do not use it when", "## Laptop and phone", "## Time", "## Less movement", "## Weight", "## Make it yours", "## Card: yes or no", "## Look closer"];
for (const file of readdirSync(join(root, "entries"))) {
  const id = file.replace(/\.md$/, ""), text = read("entries/" + file);
  if (!ids.includes(id)) say(file, "is not in index.json");
  if (Buffer.byteLength(text) > 6_000) say(file, `is ${Buffer.byteLength(text)} bytes, over 6 KB`);
  let last = -1;
  for (const part of parts) { const at = text.indexOf(part); if (at < 0) say(file, `has no "${part}"`); else if (at < last) say(file, `"${part}" is out of order`); last = Math.max(at, last); }
  if (!/\*\*Fails/.test(text)) say(file, "shows nothing that fails");
  if (!/\*\*Stop/.test(text)) say(file, "has no Stop question");
  if (text.includes(fork)) say(file, "links to a recording. That belongs in sources/");
  for (const [, other] of text.matchAll(/`([a-z]+(?:-[a-z]+)+)`/g)) if (!ids.includes(other) && !/^(clip-path|will-change|scroll-snap|aria-|view-transition|prefers-|content-|object-|background-|stroke-|scroll-|offset-|font-|min-|max-|grid-|animation-|requestIdle)/.test(other)) say(file, `names "${other}", which is not an entry`);
}
for (const id of ids) if (!existsSync(join(root, `entries/${id}.md`))) say("index.json", `${id} has no file`);
const files = execFileSync("git", ["-C", root, "ls-files", "-co", "--exclude-standard"], { encoding: "utf8" }).trim().split("\n").filter((f) => existsSync(join(root, f)));
let size = 0;
const links = new Set();
for (const file of files) {
  size += statSync(join(root, file)).size;
  if (/\.(mp4|webm|mov|gif)$/.test(file)) say(file, "is a clip. Link to it");
  if (!/\.(md|html|json|mjs|tsv)$/.test(file) || file.startsWith("benchmark/results")) continue;
  const text = read(file);
  if (/[\u2014]/.test(text)) say(file, "has an em dash");
  if (/^(entries|demos|sources)\//.test(file) || file === "index.json") if (/\bkni(fe|ves)\b|sharpen|\bblades?\b|whetstone|scissors/i.test(text)) say(file, "names the benchmark's trade, which would make the benchmark unfair");
  for (const [url] of text.matchAll(/https:\/\/raw\.githubusercontent\.com\/AbhiiGatty\/[^\s)"'`<>]+/g)) links.add(file + " " + url);
}
if (size > 25_000_000) say("the repository", "is over 25 MB");
const ask = {};
for (const line of links) {
  const [file, url] = line.split(" ");
  if (/[{]/.test(url)) continue;
  if (url.startsWith(base) && !existsSync(join(root, url.slice(base.length)))) say(file, "links to nothing: " + url);
  if (!url.startsWith(base) && !url.startsWith(fork)) say(file, "links to a recording at another commit: " + url);
  if (process.argv.includes("--online") && url.length > fork.length && url.startsWith(fork)) (ask[url] ??= []).push(file);
}
// Sixteen at a time, each address once.
const queue = Object.keys(ask);
await Promise.all(Array.from({ length: 16 }, async () => {
  for (let url; (url = queue.pop());) { let r; for (let tries = 0; tries < 3 && !r?.ok; tries++) r = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) }).catch(() => null); if (!r?.ok) say(ask[url][0], `answers ${r?.status ?? "nothing"}: ` + url); }
}));
console.log(`${ids.length} entries, index ${statSync(join(root, "index.json")).size} bytes, all files ${Math.round(size / 1000)} KB, ${links.size} links`);
for (const line of bad) console.log("LOOK  " + line);
if (bad.length) process.exitCode = 1; else console.log("ok");
