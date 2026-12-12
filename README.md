# session-expired-one-liner

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/kurooiui/session-expired-one-liner/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/kurooiui/session-expired-one-liner/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for make.fun **"Your Session Has Expired: The One-Line Version That Hurts"** — [bounty page on make.fun](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

One line, at most 199 characters: the "your session has expired, please log in again" notice, rewritten as funny and as painful as possible:

> Your session expired. Please log in again. Your unsaved work checked out early and took the good ideas with it.

The joke lands on its final words: the notice opens plain, then the unsaved work is personified — it did not just vanish, it checked out early, and it took the good ideas with it. The ideas are the one part you cannot retype from memory.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22+, standard library only) validates the line — 1–199 chars, exactly one line, still a rewrite of the session-expired notice — and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `output/entry.txt`). Deterministic: two runs produce byte-identical output.
