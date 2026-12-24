# Say yes where the hand is

**Job:** confirm. **Feels:** exact, warm. **Moves:** small, under half a second.
**In one line:** the thing that was pressed says yes. Then the page shows where it went, repeats the facts, and leaves a way back.

## What you see
- **Works, Opal (an app).** People tap an invite code to copy it. The code's own row of letter tiles turns into the word COPIED in about 0.55 s (measured). It stays for about a second, then the code comes back. The eye never has to move.
- **Works, Family (an app).** Three pictures are picked for the trash. The same three stand in a drawn bin, and the button says "Trash 3 Collectibles". Small text says they can be recovered later. After the press they sink, and the list comes back with two left. The text about recovery is too pale.
- **Half works, Shop (an app).** A small copy of the photo drops to the cart sign. The button turns to a tick and "Added to cart", and a bar offers the checkout. But the photo lands more than a second before the button says yes, and the bar covers part of that button.
- **Fails, CRED (an app).** A large sign turns green with a tick, by itself, while the button below still says "Activate Face ID". Nothing has been activated.
- **Fails, Unsplash (an app).** A photo was sent and is "now being reviewed". Paper confetti falls across these words for the whole recording, about 12 s. The party is bigger than the news.

## Why it works
After a press, people look at their finger. An answer there needs no search. A small copy that travels answers the next question, "where is it now?". The repeated facts let people catch a mistake while it is still cheap.

## Use it when
Someone adds, copies, saves, books, sends or removes something.

## Do not use it when
- The answer is not known yet. Use `wait-where-it-lands` first.
- The press opens a new page. Then that page is the answer, and its first line repeats the facts.
- The result is plain to see, such as a switch that has moved. Add nothing.

## Laptop and phone
- **Phone (seen):** the answer stands on the button or in the same row. A finger can cover it, so let it stay for about a second.
- **Laptop (not seen):** our advice is the same place. A message in a far corner is easy to miss.

## Time
Answer within 0.1 s when you can. A flight to the cart takes 0.4 to 0.5 s, once. These numbers are our advice.

## Less movement
No flight. The word changes, and the thing is simply in its new place.

## Weight
Nothing to speak of. One copied picture moved with `transform`. Hold the space for both words, so that nothing jumps. Tell screen readers once, with `role="status"`.

## Make it yours
1. Where does the thing go in the real shop? A shelf, a tray, a diary, a hook. Draw that place, and leave it visibly empty before.
2. Which facts would you repeat aloud at the counter? Day, size, name, price.
3. What is the way back, in one word? "Take out", "Undo", "Change the day".

Three far-apart answers: a hairdresser writes the name into the free line of the diary. A tool library hangs the drill on your hook. A choir puts your voice on an empty chair in the row.

## Card: yes or no
1. **Stop.** Is "yes" shown only after it is true?
2. **Stop.** Cover all but the pressed thing and what is right beside it. Can you still tell that it worked?
3. Can you point to where the thing is now?
4. Are the facts repeated, so that a wrong day or size is noticed?
5. Is there a way back in sight, or a plain word that there is none?

## Look closer
- Demo, ours. Save it, then open it in a browser: [confirm-where-the-hand-is.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/confirm-where-the-hand-is.html)
- Sites and recordings, only if the words are not enough: [sources/confirm-where-the-hand-is.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/confirm-where-the-hand-is.md)
- **Goes with:** `wait-where-it-lands` for the moment before, `button-says-it` for the words on the button.
