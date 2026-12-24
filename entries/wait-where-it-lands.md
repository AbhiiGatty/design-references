# Wait where the answer will land

**Job:** wait, confirm. **Feels:** honest, steady. **Moves:** small, and it ends.
**In one line:** show the waiting in the exact place and size of the result, with one true word beside it. Then turn it into the result.

## What you see
- **Works, Bevel (an app).** The page stands there in its final shape: a drawn battery without a level, and real labels with a dash where each number will be. Then the numbers take the place of the dashes. No false zero is shown.
- **Half works, Uncommon.** The boxes keep their place and size. Soft shapes appear inside and become clear one by one, about 0.4 s each, so each finished box is a small sign of progress. But the old pictures leave first, and the boxes are empty for a moment.
- **Works, Teamtailor (a brand film).** The two brackets of the logo turn slowly as a waiting sign. Beside them a status word changes in about 0.35 s (measured).
- **Half works, Super Random.** A spinner stands exactly where the new picture will appear, and the choices stay visible. But the old picture is taken away first, so for about 2 s (measured) there is nothing to look at.
- **Fails, Must (an app).** While the page loads it shows zero reviews. People read a wrong fact.
- **Fails, Smallcase (an app).** About thirteen seconds of jokes, with no sign of progress and no end in sight.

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
3. Decide the end first. What does this place look like when the answer is yes, and when it is no?

Three far-apart answers: a restaurant shows the empty chair, then the taken one. A courier shows the blank line on the label, then the address. A clinic shows the day in its calendar, then a ring round it.

## Card: yes or no
1. **Stop.** Is every status word and every number true, with a blank and never a zero for what is not known?
2. **Stop.** Make it fail. Does the same place say so, and what to do next?
3. Does the waiting stand where the result will be, on the screen?
4. Does the page keep its height from start to end, at 320 px too?
5. Do old results stay, a little faded, until new ones are ready?

## Look closer
- Demo, ours. Save it, then open it in a browser: [wait-where-it-lands.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/wait-where-it-lands.html)
- Sites and recordings, only if the words are not enough: [sources/wait-where-it-lands.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/wait-where-it-lands.md)
- **Goes with:** `confirm-where-the-hand-is` for the moment after.
