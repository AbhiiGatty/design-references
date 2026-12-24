# Find the exact recording

For when an entry is not enough and you want to see it yourself: "I need a pricing choice", so open `choose`. 336 recordings, sorted by the job they do on a page. Each has one line on what it teaches, its picture and its video, both at a fixed commit of the owner's copy of [Open UI](https://github.com/21ar/open-ui).

| Job | Recordings | File |
| --- | --- | --- |
| [First screens](first-screen.md) | 33 | 17 KB |
| [Explaining](explain.md) | 71 | 37 KB |
| [Showing a product](show-product.md) | 33 | 17 KB |
| [Comparing](compare.md) | 17 | 9 KB |
| [Choosing, and prices](choose.md) | 38 | 20 KB |
| [Proof](prove.md) | 21 | 11 KB |
| [Forms and questions](form.md) | 29 | 15 KB |
| [Finding the way](navigate.md) | 14 | 7 KB |
| [Waiting](wait.md) | 18 | 9 KB |
| [Success, errors and undo](confirm.md) | 26 | 14 KB |
| [From one page or view to the next](between-pages.md) | 9 | 5 KB |
| [Footers](footer.md) | 2 | 1 KB |
| [Character and brand](brand.md) | 11 | 5 KB |
| [Things to play with](play.md) | 3 | 2 KB |
| [Lists](list.md) | 11 | 6 KB |

**Look in this order.** The line. If no second is given, make the contact sheet below first. Then the picture, 40 to 720 KB. It is usually the first frame, so it may not show the point. Then one exact frame from the video, which most agents can look at even if they cannot play a film:

```sh
ffmpeg -ss 3.3 -i "<video address>" -frames:v 1 look.png
```

It takes a second or two and does not download the whole film. `3.3` is the second. The pages in [sources](../sources) name the best seconds for every recording that an entry uses. For the movement, the first 16 seconds in one picture:

```sh
ffmpeg -i "<video address>" -vf "fps=1,scale=360:-1,tile=4x4" -frames:v 1 sheet.png
```

Reading a file here costs more than an entry does. Read the index and an entry first.
