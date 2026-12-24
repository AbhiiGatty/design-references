# Carry the chosen thing to its details

**Job:** show a product, find the way. **Feels:** calm, sure. **Moves:** one short flight, by a press.
**In one line:** the thing you press grows into its own details, the words are ready when it lands, and closing puts it back in its place.

## What you see
- **Works, Stripe Press.** A pile of books lies on its side. One is pressed, and the others are gone at once. The book lifts and turns until its cover faces you. Its title fades in while it still turns, and can be read before it rests. The whole move takes about 0.77 s (measured). Closing plays the same way back into the same gap. That takes about 0.97 s (measured), which is slower than opening, and we would make it shorter.
- **Works for the idea, Airbnb (an app).** A pressed row grows into a large card in about 0.38 s and shrinks back in about 0.35 s (measured). The name and price come along. But the length of each service is in the list and not in the card, and the Reserve button is gone.
- **Half works, Jace.** A tiny picture in a list grows into the top of its page in about 0.32 s (measured). That part is right. Then the page below it stays empty. The title comes about 1 s after the press, the text about 1.5 s after.
- **Fails, Co-Star (an app).** A press starts a flight from a street up to the whole Earth. The first line of text comes more than 9 s after the press. The flight is the show, and the reader waits.

## Why it works
The eye follows one object, so nobody asks "what did I open?". Going back to the same place keeps the list in people's heads, and they can press the next one.

## Use it when
People open things from a list or a grid, look, and come back: products, rooms, past work, plants, people. The same picture is in both places.

## Do not use it when
- The picture is different on the two sides. Then nothing is carried.
- People need to compare two things at once. Keep both on the screen.
- A line of text says it all. Open the answer under its question. See `names-stay-help-opens`.

## Laptop and phone
- **Phone (seen):** the thing goes to the top, its words stand below it, and a close or back button is there from the start.
- **Laptop (not seen):** our advice is the thing on one side and its words beside it.

## Time
Under 0.4 s to open, and shorter to close. Words appear in the first 0.2 s and do not travel. The playbook gives 380 ms for this kind of picture. The rest is our advice.

## Less movement
No flight. The details fade in, and closing still brings people back to the same place in the list.

## Weight
Light. One element, moved and scaled with `transform` from the place that was measured. Between two pages, a view transition does the same. Load the large picture on the press and show the small one until it is there. Do not blur the list.

## Make it yours
1. What do your customers pick up in the real shop? That is the thing to carry.
2. How does it turn when you show it: spine to cover, lid to inside, front to back?
3. Which fact from the list must come along? The price, always.

Three far-apart answers: a frame maker lifts a corner sample off the wall. A guest house opens the door of the room you chose. A tree nursery pulls one pot out of the row, and the gap stays.

## Card: yes or no
1. **Stop.** Can the name, the price and the way back be read by the time the thing lands?
2. **Stop.** Close it. Is it in the same place, with the list where it was? Does the browser's Back do the same?
3. Is it truly the same thing in both places, the same picture and not a similar one?
4. Is every fact from the list also in the details?
5. Press close halfway through the opening. Does it turn around without a jump?

## Look closer
- Demo, ours. Save it, then open it in a browser: [carry-the-thing.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/carry-the-thing.html)
- Sites and recordings, only if the words are not enough: [sources/carry-the-thing.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/carry-the-thing.md)
- **Goes with:** `known-size-beside-it` for what the details can show, `button-says-it` for the button there.
