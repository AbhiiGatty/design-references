# The study ledger

One line for every entry of [Open UI](https://github.com/21ar/open-ui) at commit `9cb21bd`: 99 websites, 199 brand films and 2,177 app recordings, 2,475 in all. No entry is missing.

| File | Entries | Looked at in frames | Judged on title, tags and text only |
| --- | --- | --- | --- |
| [websites.tsv](websites.tsv) | 99 | 99 | 0 |
| [motion.tsv](motion.tsv) | 199 | 199 | 0 |
| [apps.tsv](apps.tsv) | 2,177 | 992 | 1,185 |

**Columns:** `id` and `code` are the collection's own numbers. `seen` is `frames` when an agent looked at 16 or more frames from the whole recording, and `text` when only the words were read. `decision` is `keep`, `maybe` or `skip`. `why` is ours.

**What it does not say.** `keep` means "teaches something for websites". It does not mean that an entry was written about it. The [sources](../sources) name the recordings behind each entry. Every `text` line is a skip, and its reason rests on the collection's own words.

**How far to trust the skips.** A fresh agent opened the frames of 90 `text` skips, chosen at random. It found 1 that should have been studied, and 15 where the skip was right but the reason was not. Those 90 lines are corrected and now say `frames`. So expect about 1 in 100 of the other text skips to be a real miss, and about 1 in 6 to have a wrong reason. Never use the reason of a `text` line as a fact.

**Not seen anywhere:** a laptop view of a website, less movement, the keyboard, and the live sites themselves. All 99 websites were recorded inside a phone, and the study's computer could not reach their addresses.
