# The benchmark

Does a new version of the website playbook make better websites? Run this after every playbook update. It takes one fixed brief, builds the same made-up business with the old and the new version, and lets fresh judges score both without knowing which is which.

## The rule
- The new version should score higher and look clearly better.
- **Work for each frame** while scrolling at 390 px: up to 10% more than the old version is fine. Up to 20% is fine only when it looks much better. **4 ms is the hard limit**, always.
- One run can be luck. Build at least twice with each version and report every run, not only the average.
- If the new version does not win, say so plainly, find out why, change it and run again. Never change the brief, the judges or the scores.

## Results so far
| Run | Old | New | Frame work | Result |
| --- | --- | --- | --- | --- |
| [1](results/2026-12-24-run-1/README.md) | v1.13.0: 80.2 and 79.3 | v1.15.0 and the first library: 77.9 and 74.0 | new is lighter | **The new version lost.** Our advice made its drawings flat |
| [2](results/2026-12-24-run-2/README.md) | the same sites: 74.2 and 74.0 | v1.15.0 and the changed library: 82.8 and 79.4 | new is lighter on average | **The new version won.** 15 of 16 pairs |

Scores of different runs do not compare. Judges score against what lies beside them.

## The files
| File | What it is |
| --- | --- |
| [brief.md](brief.md) | The business. It never changes. Agents get only the part below the line |
| [build-prompt.md](build-prompt.md) | The exact words for a building agent |
| [judge-prompt.md](judge-prompt.md) | The exact words for a judge |
| [tools/setup.mjs](tools/setup.mjs) | Makes the folder for one building agent |
| [tools/measure.mjs](tools/measure.mjs) | Pictures, audit, states, speed and work for each frame |
| [tools/score.mjs](tools/score.mjs) | Puts the judges' letters back to versions and adds up |
| [results/](results) | One folder for each run, with scores and small pictures |

## How to run it
1. **Fix the two versions** by tag, not by branch.
2. **Make a folder for each site.** Give it a name that says nothing, such as `a` or `b`. It gets the playbook without its history, the brief, a site with the plain starter, and `task.md`:
   ```sh
   node tools/setup.mjs --playbook <clone of website-playbook> --tag v1.15.0 --to <folder>/a --port 4201 --chrome <path to Chrome>
   ```
   Add `--with <this repository>` when the playbook does not hold the references page yet, and `--branch <name>` when the library is not merged.
3. **Start one fresh agent for each site** with the sentence the script prints. Same model, same effort, all at the same time. They must not see each other's folders or this repository's results.
4. **When all are finished**, build each site, serve it, and measure all of them with one playbook's tools, so one ruler measures everything:
   ```sh
   node tools/measure.mjs --playbook <new version> --out <folder> --only pictures A=http://localhost:4201 B=http://localhost:4202
   node tools/measure.mjs --playbook <new version> --out <folder> --only tools    A=... B=...
   node tools/measure.mjs --playbook <new version> --out <folder> --only frames   A=... B=...
   ```
   Run `frames` with nothing else on the computer. The sites take turns.
5. **Start at least three fresh judges** with `judge-prompt.md`. Each gets the letters in another order. Keep the key where they cannot see it. Copy the pictures into each judge's folder. Links to them were missed.
6. **Add up** with `node tools/score.mjs <key.json> <judge files>`. Save the key, the judges' files, the numbers and the pictures in `results/<date>-<old>-<new>/`.
7. **Look at the pictures yourself**, side by side, before you believe the scores.

## What it cannot say
The judges are AI agents, not customers. Two builds are few. It tests one kind of business. A win here means "better on this brief", and an owner's eye still decides.
