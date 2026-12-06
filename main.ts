import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the single worst sentence someone could hear in a code review.
// One line, no setup, no explanation. It names the failing test by name and
// lets the failure itself deliver the verdict on the whole PR: the test that
// claims it works is the only honest line in the diff. Direct address
// ("Your test") makes it sound like a reviewer speaking across the desk,
// and the punch lands on recognition rather than on a stock complaint.
const ENTRY =
  "Your test is called test_it_works, it failed, and it is now the most honest line in this entire PR.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
