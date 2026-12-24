# Run 2: the new version won

**Old:** playbook v1.13.0, the same two sites as in run 1. **New:** playbook v1.15.0 with this library at commit `1a31e11`, two new builds by fresh agents. Four fresh judges who had seen nothing before.

| Site | 16 principles | Craft | Generic (0 is best) | Total of 100 | Each judge |
| --- | --- | --- | --- | --- | --- |
| new-3 | 8.0 | 8.8 | 2.5 | **82.8** | 85, 83, 78, 85 |
| new-4 | 7.8 | 8.3 | 2.8 | **79.4** | 79, 78, 83, 77 |
| old-1 | 7.5 | 7.6 | 3.8 | **74.2** | 73, 73, 73, 77 |
| old-2 | 7.5 | 7.5 | 3.8 | **74.0** | 76, 76, 74, 69 |

- **Average:** new 81.1, old 74.1. **Every new run beat every old run.** A new site was ranked above an old one in 15 of 16 pairs, and came first with all four judges.
- **Biggest gains:** pictures +1.9, precision +1.4, use of space +1.2, motion +0.9, own character +1.5, explains the work +0.9. Room for long text and zoom fell by 0.6.
- **Work for each frame at 390 px:** new 1.01 and 0.67 ms, old 0.88 and 0.96 ms. On average the new ones are 9% lighter. The heavier new one is 5% above the heavier old one, inside the 10% rule. All far under 4 ms.
- **Size after scrolling:** the new pages carry more pictures, up to 819 KB against 201 KB. The limit is 1,500 KB.
- **Tools:** the audit found nothing on any site. `states.mjs` marks the header button of both new sites, because it is hidden while the first screen shows the same button. The builders looked at it by hand further down the page, and it has a clear focus ring.

| Old | New |
| --- | --- |
| ![old-1](pictures/old-1-laptop.webp) | ![new-3](pictures/new-3-laptop.webp) |
| ![old-2](pictures/old-2-laptop.webp) | ![new-4](pictures/new-4-laptop.webp) |

## What the judges still disliked in the new sites
- new-4 waits for a press before it shows the steps. Someone who only scrolls sees the dull edge and never the finished one. We added a line about this to `one-object-all-the-way` after this run.
- new-4 cuts off its headline on a phone when text is 200% large.
- In both, the order form is plainer than the rest.

## How sure is this?
- **Compare only within a run.** The same old sites got 79.8 in run 1 and 74.1 here, because judges score against what lies beside them.
- **We changed the library after losing on this brief.** The change is general and names no trade, but a second brief for another trade would be a fairer proof. That has not been done.
- The old sites were not built again.
- Three of the four judges did not find the ready-made pictures, because the folders were links. All used the running sites and took their own. The method now says to copy the pictures.
- Three of the four new sites in both runs show a cut newspaper first. The business's own promise suggests it, and so does our entry `act-out-the-claim`. The two old sites did not start with it.
- Judges and builders are AI agents. The owner's eye decides.
