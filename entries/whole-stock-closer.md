# The whole stock, then closer

**Job:** choose, find the way. **Feels:** exact, playful. **Moves:** one short scene, by hand.
**In one line:** show everything you have in one view. The thing people press grows with its picture and its facts, and closing puts them back in the same place.

## What you see
- **Works for the idea, Shoe Finder.** About seventy small shoes stand in one field. Press one and the field itself grows until that shoe is large. Its neighbors stay pale at the edges. Name, price and Buy appear, and a small map with a dot shows the place. The zoom takes about 0.8 s (measured).
- **Works, SeatGeek (an app).** The plan of the hall stays at the top. Press a section and it lights up on the plan with its price. The list below shows only that section. The whole never leaves.
- **Works for the way in and back, Stripe Press.** Books lie in a pile. The pressed one lifts and turns until its cover faces you, in about 0.77 s (measured). It is the same book, and its title can be read before it rests. Closing puts it back into the same gap. But that takes about 0.97 s (measured), and the title and buttons leave first.
- **Fails, Shoe Finder again.** In the full view a shoe is too small for a finger, and there are no names or prices. While it moves, shoes pass behind the shop's name and make it hard to read.
- **Half works, Rooms (an app).** Many small rooms lie side by side. One opens, and when it closes you are back among its neighbors. But in the field the rooms have no names, and the open one shows nothing of where you were.

## Why it works
A shop window tells you in one second what kind of shop it is and how much there is. Pages of twelve hide that. Because the thing you chose grows out of its own place, you do not have to learn the way back.

## Use it when
You have about 9 to 80 things that people choose by eye: tiles, plants, prints, fabrics, plots, tables, seats. You have a good picture of each, all cut the same way.

## Do not use it when
- People know the name of what they want. Give them a search field.
- There are fewer than nine. Show them large. See `same-place-new-variety`.
- The pictures look alike when small. Then words must sort them.

## Laptop and phone
- **Phone (seen):** the whole fits the width, and the next step is always at the same place below. Our advice: show no more than about 40 at once, or check that the first view stays under 500 KB. Beyond that, sort them into named groups.
- **Laptop (not seen):** our advice is the wall on one side, and the chosen thing's facts on the other. Do not cover the wall.

## Time
Go closer in 0.35 to 0.45 s. Go back a little faster. Name, price and the way back can be read when the thing lands, not after. These limits are our advice.

## Less movement
No growing. The close view may come with a short fade. Keep the small plan, which then does all the work.

## Weight
Medium. One grid, scaled with `transform`. Small pictures first. Load the large one on the press, and show the small one until it is there. Each thing also needs a link or button of its own, so that keys and search engines can reach it.

## Make it yours
1. How does your stock stand in real life? A wall, a rack, a field, a shelf. That is the whole view.
2. What order would you use there? Keep it, because the order helps people find things.
3. What do people ask for next, once they hold one? Put that beside it. Every fact from the wall, above all the price, comes along.

Three far-apart answers: a tree nursery shows its field from above. A theater shows its seats. A yarn shop shows its shelf, by thickness from left to right.

## Card: yes or no
1. **Stop.** Can each thing in the full view be pressed with a finger, at least 44 px?
2. **Stop.** When you are close, can you see where you are in the whole, and return in one press to the same place, with the keyboard focus on the thing you left?
3. Does the first view tell a stranger how much there is?
4. When the pressed thing lands, is it the same picture, with name and price already readable?
5. Does the full view help people who read names, and can you go to the next thing without going back?

## Look closer
- Demo, ours. Save it, then open it in a browser: [whole-stock-closer.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/whole-stock-closer.html)
- Sites and recordings, only if the words are not enough: [sources/whole-stock-closer.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/whole-stock-closer.md)
- **Goes with:** `show-where-you-are` for long pages, `confirm-where-the-hand-is` when the chosen one goes to the basket.
