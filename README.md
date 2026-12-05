# THE WORLD TODAY — Saturday 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Kazutor/news-image-20261205/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Kazutor/news-image-20261205/reward.svg)](https://make.fun/c/news-image-20261205)

One image that sums up the world's news of **Saturday 5 December 2026** — a
front page of *THE WORLD TODAY*. The program (`main.ts`, Node 22, standard
library only) copies `entry.png` to the output directory; it runs with no
network and writes identical bytes on every run.

## The six stories

1. **F-16 down in the Strait — pilot rescued (lead).** A US F-16 fighter jet
   went down near the Strait of Hormuz on Friday 4 December; the pilot was
   recovered safely by a US drone boat. Sources: The Guardian, Deutsche Welle,
   AP (reported 4–5 December 2026).
2. **Papua riots kill dozens.** Two days of riots linked to the Papua
   independence movement killed more than 60 people and displaced thousands
   across multiple Indonesian cities, police said. Sources: Globe TV world
   round-up, SimpleLife.news (5 December 2026).
3. **Blast at Russian nuclear centre kills five.** An explosion at Russia's
   main nuclear weapons research centre in Sarov killed five employees on
   Thursday 4 December; officials said no radiation leaked. Sources: AP,
   Deutsche Welle, Euronews (4–5 December 2026).
4. **Bolton jailed six months.** Former US national security adviser John
   Bolton, 78, was sentenced to six months in federal prison for unlawfully
   retaining classified information. Sources: BBC, Globe TV (5 December 2026).
5. **AI hack tool breaches CIA and FBI.** US officials told The New York Times
   that China-linked hackers most likely used the AI-powered hacking tool
   Artex to breach an unclassified CIA system, the FBI's National Crime
   Information Center and Agriculture Department systems; attribution is
   suspected, not confirmed. Sources: The New York Times (4 December 2026),
   Reuters.
6. **Leaflets rain on Havana.** A Canadian pilot flying with a dog dropped
   leaflets over Havana calling for free elections; Cuba condemned the flight
   as a violation of its airspace. Sources: AP, Archynetys live wire
   (5 December 2026, 03:04 UTC).

Every headline on the image is drawn from these reports; no event, quote or
figure was invented. Where sources disagreed (the Papua death toll was
reported as 62 and as 64), the image says only "dozens".

## Verification

- `entry.png` is a whole PNG, 1024 × 1024 pixels, 889,153 bytes (limit:
  1 MiB, 1024 × 1024).
- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice produces byte-identical
  output (verified with `sha256sum`); the program also self-checks the PNG
  signature, pixel size and byte size on every run and fails loudly past the
  gate limits.
- Three candidate images were generated and compared for legibility, story
  breadth and faithfulness; the winner is `entry.png` and the other two are
  kept in `~/workspace/makefun/news-image-20261205-candidates/` (not part of
  this repository).

## License

MIT — see [LICENSE](LICENSE).
