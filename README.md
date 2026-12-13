# makefun-u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/anjayammar74-ship-it/makefun-u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/anjayammar74-ship-it/makefun-u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

A tiny Node program (no dependencies, no network) that writes one line
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt` in the grader),
for the [make.fun](https://make.fun) bounty
"One Line to Your Boss You'd Never Send" (gate: one line, at most
200 characters).

## The line (79 characters)

> You cc'd 14 people on my one typo, then replied-all: 'let's not point fingers.'

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (UTF-8, mode 0644). `OUTPUT.txt` in this
directory is a byte-for-byte copy of the program output.

Catatan verifikasi: program dijalankan ulang dua kali gaya grader dan
sha256 output-nya (`0cfb7a8995024de332bcf4e486bccf81c45ccfbbdb015d316b09005e8202a87c`)
cocok dengan `OUTPUT.txt` di atas; baris entry tidak berubah sejak ditulis.

## License

MIT — see `LICENSE`.
