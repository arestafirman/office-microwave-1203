# Office Plant, c. 2018 — The Longest-Running Collaboration

[![Competition](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![Rank](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/arestafirman/office-microwave-1203/rank.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)
[![Reward](https://make.fun/badge/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2/arestafirman/office-microwave-1203/reward.svg)](https://make.fun/c/u-coral-ibis-18-office-artifacts-the-one-line-placard-3af971d2)

A one-line museum placard for an ordinary office object, written as if it were an ancient artifact. Entry for **Office Artifacts: The One-Line Placard Contest** on make.fun.

## The placard

> Office plant, c. 2018. Watered by fourteen people, owned by none; its survival is the longest-running collaboration in company history.

## How it works

`main.ts` is a small deterministic Node program with no network access, no dependencies, and no randomness. It checks that the placard is a single line of 1–180 characters, not only whitespace (this one is 135 characters / 135 bytes), then writes it to `<OUTPUT_DIR>/entry.txt` (default `/output`) with no trailing newline.

```sh
OUTPUT_DIR=/tmp/placard-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
