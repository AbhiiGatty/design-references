# The whole stock, then closer

**Job:** choose, find the way. **Feels:** exact, playful. **Moves:** one short scene, by hand.
**In one line:** show everything you have in one view. Let people go closer without leaving it, and always show where they are.

## What you see
- **Works for the idea, Shoe Finder.** About sixty small shoes stand in one field. Press one and the field itself grows until that shoe is large. Its neighbors stay pale at the edges. Name, price and Buy appear, and a small map with a dot shows the place. The zoom takes about 0.8 s (measured).
- **Works, SeatGeek (an app).** The plan of the hall stays at the top. Press a section and it lights up on the plan with its price. The list below shows only that section. The whole never leaves.
- **Works for a long page, Steve Jobs Archive.** A press shrinks the page into a narrow strip with the chapters beside it, filled in up to your place. Press a picture in the strip and the page grows back at that picture.
- **Fails, Shoe Finder again.** In the full view a shoe is too small for a finger, and there are no names or prices. While it moves, shoes pass over the shop's name.
- **Half works, Rooms (an app).** Many small rooms lie side by side. One opens, and when it closes you are back among its neighbors. But the rooms have no names, and the open one shows nothing of where you were.

## Why it works
A shop window tells you in one second what kind of shop it is and how much there is. Pages of twelve hide that. Because the thing you chose grows out of its own place, you do not have to learn the way back.

## Use it when
You have about 15 to 80 things that people choose by eye: tiles, plants, prints, fabrics, plots, tables, seats. You have a good picture of each, all cut the same way.

## Do not use it when
- People know the name of what they want. Give them a search field.
- There are fewer than about ten. Show them large. See `same-place-new-variety`.
- The pictures look alike when small. Then words must sort them.

## Laptop and phone
- **Phone (seen):** the whole fits the width, and the next step is always at the same place below.
- **Laptop (not seen):** our advice is the wall on one side, and the chosen thing's facts on the other. Do not cover the wall.

## Time
Go closer in 0.35 to 0.45 s. Go back a little faster. Change the words at once. These limits are our advice.

## Less movement
Show the close view at once. Keep the small plan, which then does all the work.

## Weight
Medium. One grid, scaled with `transform`. Small pictures first, the large one only when chosen. Each thing also needs a link or button of its own, so that keys and search engines can reach it.

## Make it yours
1. How does your stock stand in real life? A wall, a rack, a field, a shelf. That is the whole view.
2. What order would you use there? Keep it, because the order helps people find things.
3. What do people ask for next, once they hold one? Put that beside it.

Three far-apart answers: a tree nursery shows its field from above. A theater shows its seats. A yarn shop shows its shelf, by thickness from left to right.

## Card: yes or no
1. **Stop.** Can each thing in the full view be pressed with a finger, at least 44 px?
2. **Stop.** When you are close, can you see where you are in the whole, and return in one press to the same place?
3. Does the first view tell a stranger how much there is?
4. Can you go to the next one without going back?
5. Does the full view help people who read names, not only those who look?

## Look closer
- Demo, ours. Save it, then open it in a browser: [whole-stock-closer.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/whole-stock-closer.html)
- Sites and recordings, only if the words are not enough: [sources/whole-stock-closer.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/whole-stock-closer.md)
- **Goes with:** `show-where-you-are` for long pages, `carry-the-thing` when the chosen one moves to the basket.
