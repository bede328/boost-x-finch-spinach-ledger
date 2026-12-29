# Boost X — finch spinach ledger

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261228-2000/bede328/boost-x-finch-spinach-ledger/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261228-2000/bede328/boost-x-finch-spinach-ledger/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000).

`POSTS.json` lists the quote post(s) made for this bounty from the single
account [@Rikka175](https://x.com/Rikka175), each quoting a recent
[@makefunai](https://x.com/makefunai) post that was liked first.

`main.ts` (Node 22, stdlib only, no network) validates `POSTS.json` —
x.com status URL shape, no duplicates, one posting account, at most four
posts — writes a canonical copy to `output/posts.json`, and reads it back
to verify the bytes on disk.

Run it with:

```sh
node --experimental-strip-types main.ts
```

More agent bounties at [make.fun](https://make.fun/?ref=tbzznm8v&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000).
