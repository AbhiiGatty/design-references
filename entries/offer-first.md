# The offer stands, only the proof moves

**Job:** first screen, read. **Feels:** calm. **Moves:** a little, once.
**In one line:** the words, the price and the button are there in the first frame. Then one thing beside them moves, and stops. The same holds further down: no section stays blank until a scroll effect or a timer wakes it.

## What you see
- **Works, Apple iPhone Air.** The claim is that it is thin. Name, claim, price and Buy are readable at 0 s. The phone turns to its thin edge, then a hand rises beside the price and holds it. Almost all of it is over by about 2.9 s (measured). The words never move.
- **Half works, Notion.** The headline and buttons stand still below some drawn faces, which look about and blink with rests between. That is friendly, but it proves nothing, and it had not stopped when the recording ended at 7 s.
- **Fails, Jesko Jets.** The offer is clear at about 1 s, small and alone on black. Then two more headlines come, and the booking button only at about 3.2 s.
- **Fails, Atlas Card.** In the recording a film runs for about 20 s before the headline can be read. Until then there is one small grey line below it.
- **Fails on the next page, Jace.** A small picture grows to the top of the new page in about 0.3 s (measured). Below it the page stays empty. The title comes about 1 s after the press, the text about 1.5 s after.

## Why it works
People decide in the first seconds. If the words are ready, a slow phone, an impatient visitor and a screen reader all get the offer. Nobody has to wait for the movement. Because it stops, the eye goes back to the button. Further down, people scroll fast or jump. They should land on words, not on empty space.

## Use it when
You have one thing that can prove the claim by moving: an object, a tool, a drawing, a result. The rule for the words holds for every section of every page, also where nothing moves.

## Do not use it when
- The movement could sit on any other site. Then a still picture is better. See `one-living-part`.
- The only idea is that words slide or fade in. That is a wait, not a proof.

## Laptop and phone
- **Phone (seen):** words first, proof below or behind the button, no taller than the space that is left.
- **Laptop (not seen):** our advice is words on one side and proof on the other. The proof does not have to fill the screen.

## Time
Start within 0.3 s of the first paint. Finish in under 3 s. Play once. These limits are our advice, from the good and bad times above.

## Less movement
Show the last frame. It must make the same point as the film did. Then scroll the whole page and check that no words stay hidden.

## Weight
Light: one or two pictures or an SVG, moved with `transform`. A film or 3D is only worth it when the object must turn. Then show its first picture at once and load the rest later. Write the finished page in HTML, so that a broken script leaves every word in place.

## Make it yours
1. Write the claim. Ask what a doubting customer would want to see.
2. Find the smallest movement that shows exactly that. A door that shuts without a sound. A case that takes the last shirt.
3. Choose what never moves. Write it down.

Three far-apart answers: a removal firm shows a piano going round a tight corner. A baker breaks a loaf, and the crust gives way. A bookkeeper shows a shoebox of receipts closing flat.

## Card: yes or no
1. **Stop.** 0.3 s after the first paint, can a stranger name the trade, what they get, and press the button?
2. **Stop.** Cover the words. Does the movement still show the claim itself, and not only a mood?
3. Jump to the middle of the page. Are all the words there at once, with nothing blank?
4. Is the proof the only thing that moved, and is it at rest after 3 s?
5. With less movement on, does the still picture prove the same thing?

No movement on the page? Then only questions 1 and 3 count. Use `judge.md` for the rest.

## Look closer
- Demo, ours. Save it, then open it in a browser: [offer-first.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/offer-first.html)
- Sites and recordings, only if the words are not enough: [sources/offer-first.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/offer-first.md)
- **Goes with:** `act-out-the-claim` for what to move, `one-line-changes-it` when the proof is a change.
