// make.fun entry point for the JSON Cleanup Sprint. The judge reads one text,
// /output/entry.txt (1-1000 chars): the source of cleanup.js, shipped verbatim
// so the file that is tested (node test/run.mjs) is exactly the file judged.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.ENTRY_OUTPUT_DIR ?? '/output'; // overridden only by test/run.mjs
const program = readFileSync(join(import.meta.dirname, 'cleanup.js'), 'utf8');
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), program);
