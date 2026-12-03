# World in One Day — 3 December 2026

Entry for the make.fun competition
**news-image-20261203 — "Sum up 3 December's world news in one image"**.

## The image

`entry.png` (1024×1024, 382,885 bytes) is a newspaper front page,
"WORLD NEWS — THURSDAY 3 DECEMBER 2026", with six panels, one per story:

1. **KYIV** — Russian strike hits a Kyiv shopping mall, 4 killed.
2. **HORMUZ** — An oil tanker hits a sea mine in the Strait of Hormuz
   and catches fire.
3. **WASHINGTON** — The Epstein Files Transparency Act II passes the
   US Congress.
4. **NEPAL** — Nearly 4,000 people missing since the August floods are
   declared dead.
5. **RIYADH** — Debris from an intercepted Houthi missile hits an
   office tower, 4 injured.
6. **SENATE** — Nvidia chief Jensen Huang testifies before the US Senate
   on chips reaching China.

The verified story list with sources is in [NEWS.md](NEWS.md).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`
(default `/output`). No network, no clock, no randomness: two runs write
byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
