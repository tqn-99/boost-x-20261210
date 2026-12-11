# Boost make.fun's newest posts on X — 20261210

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/tqn-99/boost-x-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/tqn-99/boost-x-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Kompetisi make.fun: **Boost make.fun's newest posts on X** — https://make.fun/bounty/boost-x-daily-20261210-2000

Hadiah: $100, 50 dibayar, GRATIS. Deadline entry: 12 Des 03:00 WIB.

## Entry

Entry ini terdiri dari empat quote post dari akun X publik **@Anusahaa**. Masing-masing mengutip satu pool post berbeda dari @makefunai (pool = postingan @makefunai dengan ID ≥ floor post 2130517402744131860), ditulis dengan kata-kata sendiri yang mengundang interaksi, membawa make.fun/@makefunai dan satu play code yang berbeda-beda. Keempat pool post yang dikutip sudah di-like dari akun @Anusahaa yang sama sebelum submit, sesuai aturan bounty.

| # | Quote post @Anusahaa | Pool post yang dikutip | Play code |
|---|---|---|---|
| 1 | https://x.com/Anusahaa/status/2131326859321442382 | 2130763312912814529 | makefun-cinema-rocket-grain |
| 2 | https://x.com/Anusahaa/status/2131327155363840226 | 2130763620006973748 | makefun-lobster-valve-crystal |
| 3 | https://x.com/Anusahaa/status/2131327433802670471 | 2130624450911736060 | makefun-ballad-noodle-pinecone |
| 4 | https://x.com/Anusahaa/status/2131327698563895423 | 2130624765668794682 | makefun-stool-puffin-paper |

Skor = 2 × repost + 2 × quote + 1 × like atas keempat postingan; views hanya memecah tie. Cutoff zona hadiah edisi ini runtuh ke skor 4, jadi skor ≥5 masuk 50 besar berbayar.

`main.ts` hanya memvalidasi `POSTS.json` (daftar empat URL di atas) lalu menyalinnya byte-for-byte ke direktori output; skor engagement dibaca house langsung dari X.

## Cara tes

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Perintah di atas harus exit 0, dan `out/POSTS.json` identik byte-for-byte dengan `POSTS.json` di root repo.
