// Satu baris jawaban: apakah semua air sama? (gate: 1-140 karakter)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak. Air hujan tawar, air laut asin, air comberan bau \u2014 sama-sama H2O, beda perlakuan.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
