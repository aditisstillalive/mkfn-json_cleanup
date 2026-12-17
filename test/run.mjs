// Test runner: fixtures, a large randomized input against a naive reference,
// the 1000-character gate, and the main.ts entry writing /output/entry.txt.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { cases } from './cases.mjs';

const root = join(dirname(new URL(import.meta.url).pathname), '..');
const program = join(root, 'cleanup.js');
let failures = 0;

function run(input) {
  const started = process.hrtime.bigint();
  const res = spawnSync('node', [program], { input, encoding: 'utf8', maxBuffer: 1 << 30 });
  const ms = Number(process.hrtime.bigint() - started) / 1e6;
  return { ...res, ms };
}

function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
  if (!ok) failures++;
}

for (const [name, input, expected] of cases) {
  const { stdout, stderr, status } = run(input);
  const ok = status === 0 && stdout === expected && stderr === '';
  check(name, ok, ok ? '' : `\n  got:  ${JSON.stringify(stdout)}\n  want: ${JSON.stringify(expected)}\n  ${stderr}`);
}

// Naive reference: first occurrence by linear scan, BigInt comparison.
function reference(records) {
  const seen = new Set();
  const kept = records.filter((r) => !seen.has(r.id) && seen.add(r.id));
  return kept.sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : BigInt(a.id) > BigInt(b.id) ? 1 : 0));
}

const N = 300_000;
const ids = [];
for (let i = 0; i < N; i++) {
  const r = Math.random();
  ids.push(
    r < 0.05 ? Number.MAX_SAFE_INTEGER - Math.floor(Math.random() * 50)
    : r < 0.1 ? Number.MIN_SAFE_INTEGER + Math.floor(Math.random() * 50)
    : Math.floor(Math.random() * 200_000) - 100_000,
  );
}
const records = ids.map((id, i) => ({ id, seq: i, tag: `r${i % 97}`, nested: { even: i % 2 === 0 } }));
const bigInput = JSON.stringify(records);
const big = run(bigInput);
check(
  `randomized ${N} records (${(bigInput.length / 1e6).toFixed(1)} MB)`,
  big.status === 0 && big.stdout === JSON.stringify(reference(records)),
  `${big.ms.toFixed(0)} ms`,
);

const source = readFileSync(program, 'utf8');
check('entry text within gate (1..1000 chars)', source.trim().length > 0 && [...source].length <= 1000, `${[...source].length} chars`);

const outDir = mkdtempSync(join(tmpdir(), 'entry-'));
const entry = spawnSync('node', [join(root, 'main.ts')], { env: { ...process.env, ENTRY_OUTPUT_DIR: outDir }, encoding: 'utf8' });
const written = entry.status === 0 ? readFileSync(join(outDir, 'entry.txt'), 'utf8') : null;
check('main.ts writes cleanup.js verbatim to entry.txt', written === source, entry.stderr.trim());

console.log(failures ? `${failures} failing` : 'all passing');
process.exit(failures ? 1 : 0);
