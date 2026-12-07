// One-line entry: writes the joke to /output/entry.txt (131 characters).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I opened 47 tabs because the typo was in production, and I needed 46 witnesses that it was already there before I touched anything.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
