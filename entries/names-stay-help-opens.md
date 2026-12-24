# The names stay, the help opens

**Job:** choose, ask. **Feels:** calm, exact. **Moves:** small, by hand.
**In one line:** all the names are visible all the time. Only the chosen one opens a line of help. A safe one is already chosen.

## What you see
- **Works, Sudoku (an app).** Five levels from Easy to Master, each on its own row. Easy is already chosen and says whom it suits. Press another and it opens while the old one closes, in about 0.2 to 0.25 s (measured). The names keep their order, and the button below does not move. A line above says you can change it at any time.
- **Works for the shape, Skiper UI.** Six rows are joined in one card. The open row breaks away as a card of its own, with a gap above and below. So the shape shows what is open, without any color. It takes about 0.35 s (measured).
- **Fails, CRED (an app).** Four kinds of loan turn on a wheel. At most three names can be read, and the lower or upper ones are very pale. You must turn it to learn what there is.
- **Fails, Moods Faster (an app).** Five colored pills carry small shapes and no words. The name shows only after a press, so you must open them to find out what they mean.

## Why it works
People choose by comparing names. If a name is hidden, it is not a choice. Help for everything at once is a wall of text. Help for one thing, at the place you are looking, is easy to read. A safe start means that nobody can do it wrong.

## Use it when
There are about three to seven options, their order means something, and some people do not know the words: levels, packages, treatments, sizes of a job.

## Do not use it when
- People need all the explanations to decide. Show them all.
- You can show the result. Use `choice-shows-its-result`.
- One option costs more. Then do not choose it for them.
- There are only two. Write both out.

## Laptop and phone
- **Phone (seen):** one name on each row, and the main button on the same screen.
- **Laptop (not seen):** our advice is the same list, not wider than a line of text. Side by side, the open one would push the others around.

## Time
Open in 280 to 320 ms, close in about 220 ms. The old one closes while the new one opens. These are the playbook's times for things that open. The app above is quicker.

## Less movement
No sliding. A short fade may stay.

## Weight
Nothing to speak of. Real radio buttons, so the arrow keys work without extra code. Keep the help equally tall for each option, so the page below holds still.

## Make it yours
1. Use the words your customers use on the phone, not the names on your price list.
2. In the help, say whom it suits or what happens there. One sentence.
3. Which option would you give a stranger who said nothing? That is the safe one. Say that it can be changed.

Three far-apart answers: a swimming school asks what you can already do. A piano mover asks about the stairs. A dentist asks how worried you are, and says what the first visit is like for each answer.

## Card: yes or no
1. **Stop.** Can you read every name before you press anything?
2. **Stop.** Is the option chosen for you the safe one, and not the expensive one?
3. Without color, can you see which one is open?
4. Go through all of them. Do the button and the page below stay still?
5. Does each help line say whom it is for or what happens, in one sentence?

## Look closer
- Demo, ours. Save it, then open it in a browser: [names-stay-help-opens.html](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/demos/names-stay-help-opens.html)
- Sites and recordings, only if the words are not enough: [sources/names-stay-help-opens.md](https://raw.githubusercontent.com/AbhiiGatty/design-references/main/sources/names-stay-help-opens.md)
- **Goes with:** `one-question-one-frame` in a longer form, `button-says-it` for the last press.
