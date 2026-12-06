import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Miso: he fell into miso soup as a kitten, and every room he enters still smells faintly of dashi and poor decisions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
