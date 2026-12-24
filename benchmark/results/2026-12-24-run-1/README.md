# Run 1: the new version lost

**Old:** playbook v1.13.0. **New:** playbook v1.15.0 with this library at commit `c71819b`. Two builds each, four judges, all fresh.

| Site | 16 principles | Craft | Generic (0 is best) | Total of 100 | Each judge |
| --- | --- | --- | --- | --- | --- |
| old-1 | 7.8 | 8.4 | 2.5 | **80.2** | 82, 85, 72, 83 |
| old-2 | 7.6 | 8.4 | 2.5 | **79.3** | 82, 77, 82, 77 |
| new-1 | 7.8 | 8.1 | 3.3 | **77.9** | 75, 79, 79, 80 |
| new-2 | 7.6 | 7.6 | 4.3 | **74.0** | 72, 79, 71, 73 |

- **Average:** old 79.8, new 75.9. A new site was ranked above an old one in 5 of 16 pairs. An old site came first with all four judges.
- **Work for each frame at 390 px:** old 0.95 and 1.01 ms, new 0.85 and 0.81 ms. All far under 4 ms. The new ones are lighter.
- **Tools:** the audit found nothing on any site.

| Old | New |
| --- | --- |
| ![old-1](pictures/old-1-laptop.webp) | ![new-1](pictures/new-1-laptop.webp) |
| ![old-2](pictures/old-2-laptop.webp) | ![new-2](pictures/new-2-laptop.webp) |

## Why it lost
| Better with the library | Worse with the library |
| --- | --- |
| Use of space +0.8 | Pictures −1.1 |
| Order +0.5 | Own character −1.3 |
| Few steps +0.4, grid +0.4 | "Would the owner be proud" −0.9 |
| Clarity +0.3, first screen +0.2 | Typography −0.6, explains the work −0.6 |

1. **We made the drawings flat.** One entry said "Few parts. Five to twelve shapes. No glow." Both new sites drew plain color shapes. Without that advice, both old sites drew steel with light, grain and shadow. The judges' worst moments of the new sites are nearly all about those drawings.
2. **Both new sites had the same first idea.** The library said "act out the claim", and both took the most obvious proof.
3. The new pages were shorter, clearer and lighter. That did not make up for it.

## What we changed
A new entry about the main picture, `real-as-you-can-hold-it`. The drawing entry no longer limits the main picture. The index and the playbook page now ask for three ideas before choosing, and say that a page must never become plainer than the sketch it began with. The judging page asks about the main picture.
