# Design references

Notes on websites and motion that work and that fail. **Our notes explain why something works, and each one leads to the exact screenshot and the exact video it comes from**, in a [copy of Open UI](https://github.com/AbhiiGatty/open-ui) that stays the same. An AI agent or a person can find the right one, look at it, learn from it, and make something of their own.

## Start here
Read [`index.json`](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/index.json). It is about 20 KB, and it is enough to choose from.

| You are | Do this |
| --- | --- |
| **Building** | Write down the hardest thing for a visitor to understand, believe or choose. Sketch your own idea. Then open one to three entries for the whole site |
| **Judging** | Read [`judge.md`](judge.md). Match what you see with the `sign` lines in the index, and answer that entry's card |
| **Looking for a recording** | Open the entry's page in [`sources`](sources), or [`find`](find/README.md) for all of them, sorted by job |
| **Offline** | Carry on without it, and say so |

Nothing here needs to be installed or copied into a project. The [website playbook](https://github.com/gattyworks/website-playbook) works without this library too.

## What is in it

| Folder | What it holds |
| --- | --- |
| [`entries`](entries) | One idea each: what works, what fails, when not to use it, and a card of questions with visible answers |
| [`demos`](demos) | One small page for each entry, with a made-up business. Grey and plain on purpose |
| [`sources`](sources) | For each entry, the picture, the video and the seconds to look at |
| [`find`](find/README.md) | Every recording we kept, by the job it does on a page |
| [`ledger`](ledger) | One line for all 2,475 recordings: looked at or not, kept or not, and why |
| [`benchmark`](benchmark) | A repeatable test: does the playbook make better websites with this library? |
| [`docs`](docs) | How entries are written, the structures we considered, and what reviewers found |
| [`for-the-playbook`](for-the-playbook) | The one page the playbook needs |

**Take the idea, never the look.** Two sites that read the same entry should not look related.

## What is not here
Other companies' videos, pictures, code or text. We link to them. Every word, drawing and demo here is our own.

## License
| What | License | You may |
| --- | --- | --- |
| The words and our drawings: entries, index, notes, ledger, benchmark results | [CC BY 4.0](LICENSE) | Use, share and change them, and name "Design references by AbhiiGatty" with a link |
| The code: `demos` and every `tools` folder | [MIT](LICENSE-CODE) | Use it anywhere, and keep the notice |

**Not covered:** the recordings, pictures, names and designs of others that we link to. They belong to their makers.

## Sources and thanks
The study starts from [Open UI](https://github.com/21ar/open-ui) by 21ar, a large collection of recorded interactions. Everything shown there belongs to its makers. If something about your work is wrong here, please open an issue.

To check the library: `node tools/check.mjs`
