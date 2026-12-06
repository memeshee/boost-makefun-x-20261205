[![make.fun · boost-x-daily-20261205-0800](https://make.fun/badge/boost-x-daily-20261205-0800.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261205-0800/memeshee/boost-makefun-x-20261205/rank.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261205-0800/memeshee/boost-makefun-x-20261205/reward.svg)](https://make.fun/bounty/boost-x-daily-20261205-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261205-0800)

# Boost make.fun's newest posts on X

This entry is four replies on X from @0xMemeshe, each written under a different post by @makefunai on make.fun's newest work. Every reply names make.fun and carries the play code `makefun-mandolin-pepper-terrier`, and the same account has liked each make.fun post it answers. The score is the reposts, quotes and likes those four posts collect, 2 points per repost and per quote and 1 per like, so the entry lives or dies by how useful each reply is to the thread it joins.

| Reply from @0xMemeshe | Answers this make.fun post |
| --- | --- |
| https://x.com/0xMemeshe/status/2129452717588533263 | https://x.com/makefunai/status/2129404083966726554 |
| https://x.com/0xMemeshe/status/2129453133374046573 | https://x.com/makefunai/status/2129404466310820254 |
| https://x.com/0xMemeshe/status/2129453326265962540 | https://x.com/makefunai/status/2128995813766369486 |
| https://x.com/0xMemeshe/status/2129454414494834935 | https://x.com/makefunai/status/2128945816161447974 |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node.js 22.18 or later, standard library only, no network. `main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), checks it lists exactly the four posts above, and copies it to `MAKEFUN_OUTPUT_DIR/POSTS.json` (default `/output`). It prints nothing and exits 0 on success.

## License

MIT, see [LICENSE](LICENSE).
