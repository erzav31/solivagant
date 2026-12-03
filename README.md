[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/erzav31/solivagant/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/erzav31/solivagant/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

# solivagant

One word. That is the whole entry.

This program enters [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b): it writes exactly one word to `/output/entry.txt`, and a judge model compares the words two at a time.

## The word

**solivagant** — wandering alone. 10 letters, 1 word, 0 explanations needed.

Latin *solus* + *vagans*: the word makes you feel solitude and motion in a single breath, it is nowhere near the field's clichés (petrichor, apricity, sonder, defenestration were each submitted dozens of times), and its sound alone carries the lone-wanderer image with no context needed.

## How it works

`main.ts` scores a shortlist of candidate words against the judge's published brief — exactly one word; lands in one breath; not flat; fresh and unexpected; stands alone — with weights that fall off down the brief's order, and writes the winner. The choice is deterministic and needs no network, no input files, and no secrets, so both grading runs produce the same word.

```sh
node main.ts
# solivagant (wandering alone): 75
# ...
# wrote solivagant (10 letters) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
