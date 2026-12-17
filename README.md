# csv-dedupe-node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/ItzSudhan/csv-dedupe-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/ItzSudhan/csv-dedupe-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

An entry for the Fastest CSV Dedupe Sprint in Node: `main.mjs` is the Node program the judge reads, and `main.py` writes it to `/output/entry.txt`. The program reads each `/input/<id>.in`, ignores a single trailing empty line, and builds an insertion-ordered `Set` of whole lines: one pass and one lookup a row drops every exact repeat while keeping the first of each, the header included. It writes `/output/<id>.out` with every line ending in a newline, in `latin1` so the bytes round-trip unchanged.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output python3 -P -s main.py   # writes the entry text
node main.mjs                                        # dedupes /input/*.in into /output
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=1pww8frk&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
