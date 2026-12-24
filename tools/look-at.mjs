// Takes the pictures that judge.md asks for. Installs nothing. Needs Node 22, Chrome and the website playbook's chrome.mjs.
// node look-at.mjs <page address> --chrome <playbook>/skills/apply/scripts/chrome.mjs [--out <folder>]
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const args = process.argv.slice(2), take = (name, other) => { const i = args.indexOf(name); return i < 0 ? other : args.splice(i, 2)[1]; };
const chrome = take("--chrome"), out = take("--out", "."), url = args.find((a) => /^https?:|^file:/.test(a));
if (!chrome || !url) { console.error("Usage: node look-at.mjs <page address> --chrome <playbook>/skills/apply/scripts/chrome.mjs [--out <folder>]"); process.exit(2); }
const { launch } = await import(pathToFileURL(resolve(chrome))), wait = (ms) => new Promise((done) => setTimeout(done, ms));
mkdirSync(out, { recursive: true });
const browser = await launch();
try {
  for (const [kind, width, height] of [["phone", 390, 844], ["laptop", 1440, 900]]) for (const less of [false, true]) {
    const page = await browser.newPage(), save = async (name) => writeFileSync(join(out, `${kind}${less ? "-less-movement" : ""}-${name}.webp`), Buffer.from((await page.call("Page.captureScreenshot", { format: "webp", quality: 70 })).data, "base64"));
    await page.size(width, height, 1, width < 500);
    if (less) await page.media({ "prefers-reduced-motion": "reduce" });
    // Not the load event: a page can be painted long before it.
    page.goto(url).catch(() => {});
    for (let i = 0; i < 200; i++) { if (await page.run(() => location.href !== "about:blank" && performance.getEntriesByName("first-contentful-paint").length > 0).catch(() => false)) break; await wait(20); }
    await wait(less ? 1500 : 300);
    await save("1-at-0.3s");
    if (less) { await page.run(() => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, document.documentElement.scrollHeight / 2); }); await wait(100); await save("2-middle"); continue; }
    await wait(2700);
    await save("2-at-3s");
    await page.run(() => { document.documentElement.style.scrollBehavior = "auto"; scrollTo(0, document.documentElement.scrollHeight / 2); });
    await save("3-after-a-jump");
    for (let i = 0; i < 10; i++) { await page.run((i) => scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * i / 9), i); await wait(250); await save("stop-" + String(i).padStart(2, "0")); }
  }
} finally { await browser.close(); }
console.log("Pictures are in " + resolve(out) + ". Look at them yourself. Screenshots come about a tenth of a second late.");
