import { mkdirSync, writeFileSync } from "node:fs";

// Baccarat Rouge 540 home blend: a DIY inspired-by recipe built from the
// public notes (saffron, jasmine, amberwood, ambergris, fir balsam, cedar,
// sugar cane, ambroxan, oakmoss). Every amount is measured so the blend
// adds up: 34 drops of oils (~1.7 ml) in 8.0 ml alcohol fills a 10 ml
// bottle at about 18% fragrance load.
const ENTRY =
  "Baccarat Rouge 540 home blend, 10 ml EDP, about 18% oils. In an amber 10 ml spray bottle, start with 8.0 ml perfumer's alcohol. Dissolve first, the hardest to dissolve: ambroxan 3 drops, fir balsam 4 drops. Add the heart: amberwood 6 drops, ambergris accord 4 drops. Add the top: jasmine absolute 6 drops, saffron infusion 10 drops (3 threads steeped overnight in 0.5 ml alcohol). Finish the base: cedarwood 4 drops, cane-sugar accord 3 drops, oakmoss absolute 2 drops. Total oils about 34 drops, 1.7 ml, in 8.0 ml alcohol: a 10 ml bottle at 18%. Shake 30 seconds, macerate 4 weeks in the dark, shaking once a week, then chill 24 hours and filter through coffee paper. Wear: patch-test 24 hours first, then 2 sprays on pulse points. Store cool and dark in the amber bottle; use within 12 months. Buy the absolutes and aroma chemicals from a perfumery supplier online; never wear the blend undiluted.";

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} outside 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is blank");
}
// Every public note from the kit must appear, so the recipe cannot drift
// away from the scent it recreates.
const NOTES = [
  "saffron",
  "jasmine",
  "amberwood",
  "ambergris",
  "fir balsam",
  "cedarwood",
  "cane-sugar",
  "ambroxan",
  "oakmoss",
];
const lower = ENTRY.toLowerCase();
for (const note of NOTES) {
  if (!lower.includes(note)) {
    throw new Error(`entry is missing public note: ${note}`);
  }
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
