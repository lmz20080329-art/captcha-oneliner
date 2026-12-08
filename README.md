# Funniest CAPTCHA One-Liner

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=badge&utm_campaign=captcha-oneliner)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/lmz20080329-art/captcha-oneliner/rank.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=captcha-oneliner)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/lmz20080329-art/captcha-oneliner/reward.svg)](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=badge&utm_campaign=captcha-oneliner)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/c/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on [make.fun](https://make.fun).

## The line

> Select all images with a bicycle — and no, the one with half a wheel in the corner doesn't count, which is exactly why it does.

One line, spoken by the CAPTCHA itself: polite, suspicious, faintly smug — it set a trap on purpose and is enjoying watching you fall for it.

## How it works

`main.ts` (Node 22+) writes the one-liner to `$MAKEFUN_OUTPUT_DIR/entry.txt` (defaults to `./output/entry.txt`). The line is 127 characters, within the competition's 200-character gate, and the program validates that (1–200 chars, one non-blank line) before writing.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
