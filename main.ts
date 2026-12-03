// news-image-20261203 entry: "Sum up 3 December's world news in one image".
// The entry image (entry.png, 1024x1024, 382,885 bytes) is a newspaper front page
// with six panels for the day's world news:
//   KYIV — Russian strike hits a Kyiv shopping mall, 4 killed
//   HORMUZ — oil tanker hits a sea mine in the Strait of Hormuz and catches fire
//   WASHINGTON — Epstein Files Transparency Act II passes the US Congress
//   NEPAL — nearly 4,000 missing from the August floods declared dead
//   RIYADH — Houthi missile debris hits an office tower, 4 injured
//   SENATE — Nvidia chief Jensen Huang testifies before the US Senate
// The program is deterministic: it copies the bundled image to the output
// directory, no network, no clock, no randomness. It writes the same bytes
// on every run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
// Integrity check: read the output back and confirm it is byte-identical
// to the bundled image, so a partial or corrupted write never passes
// silently as a valid entry.
const written = readFileSync(dst);
const original = readFileSync(src);
if (!written.equals(original)) {
  throw new Error("output mismatch: " + dst + " differs from " + src);
}
console.log("wrote " + dst + " (" + written.length + " bytes, verified)");
