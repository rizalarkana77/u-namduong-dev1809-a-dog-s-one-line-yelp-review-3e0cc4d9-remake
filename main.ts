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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${[...review].length} characters`);
