# What the building agent is told

Give a fresh agent exactly this. Fill in the three folders. Change nothing else, and do not tell it that there is another version, a comparison or a judge.

---

Build a website by following a playbook.

- The playbook is in `<PLAYBOOK>`. Start with `skills/apply/SKILL.md` and follow it as written, with `skills/apply` as the skill folder. Read each reference when you reach its step.
- The brief is `<BRIEF>`. It is all you know about the business. The owner has said yes to it, cannot answer questions today, and leaves the design choices to you. Where the playbook says to ask or show the owner, decide yourself and write the decision down.
- Work in `<SITE>`. It already holds a copy of the playbook's starter. It is a new git repository.
- Steps that count here: 1, 2, 3, 5, 6, 7, 8, 9 and 10. Skip 4 (no blog: remove it) and 11 (nothing goes live).
- Chrome: set `CHROME=<CHROME>` for the playbook's tools. Use port `<PORT>` for your server (`node serve.mjs <PORT>`), and stop only your own server.
- There is no picture generator. Draw with SVG, CSS or canvas. You may use open fonts from npm packages such as `@fontsource`, copied into the site with their license. Add no other packages.
- Look at your own screenshots, at 390 and 1440 pixels, several times, and improve what you see. Do not stop at the first version that passes.
- Use only the playbook folder, the brief, the site folder and the public internet. Do not read other folders on this computer.
- Finish with `npm test` passing, the site built in `<SITE>/dist`, everything committed, and `docs/playbook.md` filled in.

Reply with: the idea of the design in two sentences, what moves and why, every reference you opened from the internet, the numbers from `smooth.mjs` and `speed.mjs`, and what you did not check.
