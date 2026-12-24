// Makes one folder for one building agent: a playbook without its history, the brief, a site with the starter, and task.md.
// node setup.mjs --playbook <clone of website-playbook> --tag v1.15.0 --to <empty folder> --port 4201 --chrome <path to Chrome> [--with <this repository> [--branch <name>]]
// --with adds for-the-playbook/ to a playbook that does not hold it yet. --branch makes it read a branch that is not merged.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
const args = process.argv.slice(2), take = (name) => { const i = args.indexOf("--" + name); return i < 0 ? undefined : args[i + 1]; };
const [clone, tag, port, chrome] = ["playbook", "tag", "port", "chrome"].map(take), to = resolve(take("to") ?? ""), library = take("with"), branch = take("branch"), here = new URL("..", import.meta.url).pathname;
if (!clone || !tag || !take("to") || !port || !chrome) { console.error("Usage: see the top of this file."); process.exit(2); }
if (existsSync(to) && readdirSync(to).length) { console.error(to + " is not empty."); process.exit(1); }
const book = join(to, "playbook"), site = join(to, "site"), skill = join(book, "skills/apply"), read = (f) => readFileSync(f, "utf8");
mkdirSync(book, { recursive: true });
execFileSync("tar", ["x", "-C", book], { input: execFileSync("git", ["-C", clone, "archive", tag], { maxBuffer: 1e9 }) });
if (library && !existsSync(join(skill, "references/references.md"))) {
  const put = (file, before, text) => { const path = join(skill, file), old = read(path); if (!old.includes(before)) throw Error(`${file} has no "${before}"`); writeFileSync(path, old.replace(before, text + before)); };
  const lines = read(join(library, "for-the-playbook/skill-lines.md"));
  let page = read(join(library, "for-the-playbook/references.md"));
  if (branch) page = page.replaceAll("design-references/main/", `design-references/${branch}/`).replace("**Index:**", `Some addresses in the library say \`main\`. Until it is merged, read \`${branch}\` in place of \`main\`.\n\n**Index:**`);
  writeFileSync(join(skill, "references/references.md"), page);
  put("SKILL.md", "## Between two sections", lines.match(/---\n\n(## Ideas[^]*?)\n\n---/)[1] + "\n\n");
  put("references/02-identity.md", "4. Show the owner two or three", lines.match(/^4\. Write down.*$/m)[0] + "\n5. ");
  put("references/10-reviews.md", "## The 15 criteria", lines.match(/^Then go through the questions.*$/m)[0] + "\n\n");
  const path = join(skill, "references/02-identity.md");
  writeFileSync(path, read(path).replace("5. 4. Show", "5. Show"));
}
const below = (file) => read(join(here, file)).split(/^---$/m).slice(1).join("---").trim() + "\n";
writeFileSync(join(to, "brief.md"), below("brief.md"));
writeFileSync(join(to, "task.md"), below("build-prompt.md").replaceAll("<PLAYBOOK>", book).replaceAll("<BRIEF>", join(to, "brief.md")).replaceAll("<SITE>", site).replaceAll("<CHROME>", resolve(chrome)).replaceAll("<PORT>", port));
cpSync(join(skill, "starter"), site, { recursive: true });
const git = (...a) => execFileSync("git", ["-C", site, "-c", "user.name=owner", "-c", "user.email=owner@example.com", ...a]);
git("init", "-q"); git("add", "-A"); git("commit", "-qm", "Start from the starter");
console.log(`Ready: ${to}\nTell a fresh agent: Your task is written in ${join(to, "task.md")}. Read it and do it completely.`);
