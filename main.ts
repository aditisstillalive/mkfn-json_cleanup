// Entry point: writes the JSON cleanup program (cleanup.js) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? '/output'; // overridden only by test/run.mjs
const program = readFileSync(join(import.meta.dirname, 'cleanup.js'), 'utf8');
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), program);
