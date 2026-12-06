import { mkdirSync, writeFileSync } from "node:fs";

const roastLine =
  "We hired an agent to save 10 hours a week; it now takes 6 of us 3 days to check its 30 seconds of work.";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
writeFileSync(`${targetDir}/entry.txt`, roastLine);
