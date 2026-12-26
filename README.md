# Byte Golf: Reverse Every Line

[![make.fun · u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/zhangxiangshuai/byte-golf-reverse-line/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/zhangxiangshuai/byte-golf-reverse-line/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)


Entry for the make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9

## What it does
`main.ts` reverses every line of the input text. Reversal is by grapheme cluster (via `Intl.Segmenter`, falling back to code points) so emoji, flags, and combining accents stay intact; CRLF line endings are handled.

## Usage
On make.fun graders it reads the first file in `/input/` and writes the result to `/output/<name>.out`. With no `/input` file it falls back to stdin -> stdout for a quick manual test:

```bash
echo hello | node main.ts
# olleh
```

Edge cases tested: empty input, CRLF, BOM, emoji, and a 10 MB input.

## License
MIT (see LICENSE).
