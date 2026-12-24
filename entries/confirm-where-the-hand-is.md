# Wait and answer where the hand is

**Job:** wait, confirm. **Feels:** exact, warm. **Moves:** small, under half a second.
**In one line:** the place that was pressed waits with one true word, then says yes or no. Then the page shows where the thing went, repeats the facts, and leaves a way back.

## What you see
- **Half works while waiting, Bevel (an app).** A drawn battery without a level, and real labels with a blank bar where each number will be. No false zero is shown. But when the numbers come at about 3.9 s, the loading card leaves and everything below jumps up.
- **Fails while waiting, Must (an app).** While a series' page loads it says 0 want, 0 watching, 0 reviews. A moment later it says 7524, 5237 and 412. The match says "n/a" in the same second, so the page could have been honest.
- **Works, Opal (an app).** People tap an invite code to copy it. The code's own letter tiles turn into the word COPIED in about 0.55 s (measured). The eye never has to move. It stays for about a second, which is short.
- **Works, Family (an app).** Three pictures are picked for the trash. The same three stand in a drawn bin, and the button says "Trash 3 Collectibles". Small text says they can be recovered later, but it is too pale.
- **Half works, Shop (an app).** A small copy of the photo drops to the cart sign. But it lands more than a second before the button says "Added to cart".
- **Fails, CRED (an app).** A sign turns green with a tick, by itself, while the button below still says "Activate Face ID". Nothing has been activated.

## Why it works
After a press, people look at their finger. If the answer comes there, nobody has to search. A true word turns "is it broken?" into "it is still asking". The repeated facts let people catch a mistake while it is cheap.

## Use it when
Someone adds, copies, books, sends or removes something, or a page has to fetch a price, a date or a list.

## Do not use it when
- The answer is there at once. Never add a wait to look busy.
- The press opens a new page. Then its first line is the answer.
- The result is plain to see, such as a switch that has moved. Add nothing.
- The request cannot be met. Use `no-that-helps`.

## Laptop and phone
- **Phone (seen):** the answer stands on the button or in the same row, not in a far corner.
- **Laptop (not seen):** our advice is the same place, not a layer over the page.

## Time
Under 0.4 s show no waiting sign. That is the playbook's rule. "Copied" stays about two seconds. A flight to the cart takes 0.4 to 0.5 s, once. That last number is our advice.

## Less movement
No flight and no turning sign. The word changes, and the thing is in its new place.

## Weight
Nothing to speak of. Hold the space for every word and for the result, so that nothing jumps. Tell screen readers once, with `role="status"`.

## Make it yours
1. Name what is truly happening, in the words of the trade: "Asking the kitchen", "Weighing your box".
2. Where does the thing go in the real shop? A shelf, a tray, a hook. Draw that place and leave it visibly empty before.
3. Decide the end twice: what does this place say when the answer is yes, and when it is no?
4. What is the way back, in one word? "Take out", "Undo", "Change the day".

Three far-apart answers: a hairdresser writes the name into the free line of the diary. A tool library hangs the drill on your hook. A courier shows the blank line on the label, then the address.

## Card: yes or no
1. **Stop.** Is every word and number true at every moment, with a blank and never a zero for what is not known?
2. **Stop.** Make it fail. Does the same place say so, and what to do next?
3. Cover all but the pressed thing and what is right beside it. Can you still tell what happened?
4. Can you see where the thing is now, with its facts repeated?
5. Is there a way back in sight, or a plain word that there is none?

## Look closer
- Demo, ours. Save it, then open it in a browser: [confirm-where-the-hand-is.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/confirm-where-the-hand-is.html)
- Sites and recordings, only if the words are not enough: [sources/confirm-where-the-hand-is.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/confirm-where-the-hand-is.md)
- **Goes with:** `no-that-helps` for a request you cannot meet, `button-says-it` for the words on the button.
