# Wait where the answer will land

**Job:** wait, confirm. **Feels:** honest, steady. **Moves:** small, and it ends.
**In one line:** show the waiting in the exact place and size of the result, with one true word beside it. Then turn it into the result.

## What you see
- **Works, Uncommon.** Boxes, labels and heading stay. Soft shapes appear inside each box and become clear one by one, about 0.4 s each. Nothing jumps, and each finished box is a small sign of progress.
- **Works, Teamtailor (a brand film).** The two brackets of the logo turn slowly as a waiting sign. Beside them a status word changes in about 0.35 s (measured).
- **Half works, Super Random.** A spinner stands exactly where the new picture will appear, and the choices stay visible. But the old picture is taken away first, so for about 2 s (measured) there is nothing to look at.
- **Fails, Collins.** The old view fades before the new one is ready. The area is empty in the middle of the change.

## Why it works
The visitor learns where to look before there is something to see. Because the space is already held, nothing moves when the answer comes. The word turns "is it broken?" into "it is still checking".

## Use it when
Something takes longer than about half a second: sending a form, finding times, working out a price, loading pictures.

## Do not use it when
- The answer is ready. Never add a wait to look busy.
- It is a page change. Let the page load.
- The playbook's own table already picks a loader. This entry is only about its place, its word and its end.

## Laptop and phone
- **Phone (seen):** the place of the result must be on the screen when the wait begins. If it is above or below, bring people to it first.
- **Laptop (not seen):** our advice is the same place, not a layer over the page.

## Time
Under 0.4 s show nothing. After that, change the word only when the state changes. Turn into the result in 0.2 to 0.35 s. The first number is the playbook's rule. The last is our advice.

## Less movement
Keep the place and the word. Leave out the turning.

## Weight
Nothing to speak of. One element, `opacity` and `transform`. Do not animate blur. Put a tiny soft copy under the sharp picture and fade.

## Make it yours
1. Name what is truly happening, in the words of the trade: "Looking for a free table", "Weighing your box".
2. Use a part of your own mark or tool as the sign.
3. Decide the end first. The button becomes the receipt, the empty chair becomes the booked chair.

## Card: yes or no
1. Does the waiting stand where the result will be?
2. Does the page keep its height from start to end?
3. Is every status word true?
4. Do old results stay, a little faded, until new ones are ready?
5. If it fails, does the same place say so, and what to do next?

Five yes: keep it. No to 3 or 5: fix it before anything else.

## Look closer
- Demo, ours: [wait-where-it-lands.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/wait-where-it-lands.html)
- Sites: [unc.mn](https://unc.mn), [superrandom.studio](https://superrandom.studio), [wearecollins.com](https://wearecollins.com). They may have changed since.
- Recordings, only if the words are not enough: [Uncommon](https://raw.githubusercontent.com/AbhiiGatty/open-ui/9cb21bdeb84792eefdb07a08a99145890113c048/library/by-app/Uncommon/appsites/044-uncommon-image-generating-blur-animation/video.mp4) (site 044, 0.5 MB), [Super Random Studio](https://raw.githubusercontent.com/AbhiiGatty/open-ui/9cb21bdeb84792eefdb07a08a99145890113c048/library/by-app/Super%20Random%20Studio/appsites/015-super-random-studio-venn-diagram-swipe-to-generate-interaction/video.mp4) (site 015, 0.4 MB), [Collins](https://raw.githubusercontent.com/AbhiiGatty/open-ui/9cb21bdeb84792eefdb07a08a99145890113c048/library/by-app/Collins/appsites/011-collins-tab-icon-animation/video.mp4) (site 011, 1.2 MB), [Teamtailor](https://raw.githubusercontent.com/AbhiiGatty/open-ui/9cb21bdeb84792eefdb07a08a99145890113c048/library/by-app/Teamtailor/motion/153-teamtailor/video.mp4) (film 153, 0.7 MB)
