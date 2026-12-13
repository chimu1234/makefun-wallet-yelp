# Your Wallet's One-Line Yelp Review of Your Spending

![make.fun bounty](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)
![make.fun rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/chimu1234/makefun-wallet-yelp/rank.svg)
![make.fun reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/chimu1234/makefun-wallet-yelp/reward.svg)

Bounty: [Your Wallet's One-Line Yelp Review of Your Spending on make.fun](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

## The entry

> 2 stars, one for old times' sake: generous to strangers, cruel to staff. He tips the barista $5, bills me $16 for a budgeting app, $11 parking to dodge a $4 bus, $18 avocado socks. I am the staff.

196 characters, one line, inside the 1 to 199 character gate. The wallet keeps
one star for old times' sake, reviews its owner the way a Yelp reviewer rates
how a place treats people, itemizes four priced charges only a wallet would
know, and lands the reveal in the last four words: it is the staff.

Fifteen candidates were drafted and ranked before this one was picked and
revised; see `candidates.md` for the full list, the ranking, and the revision.

## How it runs

`main.ts` is a dependency-free Node 22 program. It checks the entry before
writing anything: length within 1 to 199 characters, a single line of
printable ASCII with single spaces, an opening star rating, the
strangers-versus-staff framing, at least four priced items, the wallet's
first-person voice, and the closing reveal. It then writes the line to
`entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the
file back to confirm it matches byte for byte. It writes nowhere else, so it
runs unchanged from a read-only directory.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

A reference copy of the line sits in `output/entry.txt`.
