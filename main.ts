// A Dog's One-Line Yelp Review (remake): one star for the treat jar.
// Dog logic drives the verdict: a promised snack, perfect sitting,
// and a human eating cheese instead. The punchline renames "later".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ Treat Jar: human shakes it, says 'later,' then eats " +
  "cheese standing at the fridge. I sat perfectly for nothing. " +
  "Later is just no in a nicer collar.";

const length = [...review].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (review.includes("\n")) {
  throw new Error("review must be one line");
}
for (const required of ["★☆☆☆☆", "Treat Jar", "cheese", "sat perfectly", "nicer collar"]) {
  if (!review.includes(required)) {
    throw new Error(`review must keep its dog logic: ${required}`);
  }
}

// Why this subject: the vacuum and the vet already crowd the field,
// so the remake reviews the treat jar instead. Its betrayal is pure
// dog economics -- a shaken jar is a promise, sitting is payment,
// and "later" spends that payment on the human's own cheese. The
// closing line re-reads the whole visit: the jar never said no
// outright, it dressed the refusal up and made the dog wait in it.
const betrayalBeats = ["shakes it", "later", "fridge", "sat perfectly"];
for (const beat of betrayalBeats) {
  if (!review.includes(beat)) {
    throw new Error(`review lost a betrayal beat: ${beat}`);
  }
}
if (!review.endsWith("nicer collar.")) {
  throw new Error("review must end on the collar punchline");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${[...review].length} characters`);
