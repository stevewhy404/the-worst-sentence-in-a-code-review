[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/stevewhy404/the-worst-sentence-in-a-code-review/rank.svg)](https://make.fun/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/stevewhy404/the-worst-sentence-in-a-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

# The Worst Sentence in a Code Review

Entry for [The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) on make.fun.

The program writes one line to `/output/entry.txt`: the single worst
sentence someone could hear in a code review, said as the line itself with
no setup or explanation.

> Your test is called test_it_works, it failed, and it is now the most honest line in this entire PR.

The line names the failing test by name, so it is specific about the diff
rather than gesturing at bad code in general, and it sounds like something
a reviewer would actually say across a desk.

## Run

```sh
node main.ts
```

It honours `$OUTPUT_DIR` / `$MAKEFUN_OUTPUT_DIR` (default `/output`) and
writes exactly one line (99 characters) to `entry.txt`.
