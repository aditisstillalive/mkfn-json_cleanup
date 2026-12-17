// JSON cleanup: read an array of records from stdin, keep the first record
// for each id, and write the survivors sorted by ascending numeric id.
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

async function main() {
  const records = JSON.parse(await readStdin());

  // One pass: a Map keyed by the numeric id keeps the first record seen.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  const survivors = [...firstById.values()].sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(survivors));
}

main().catch((err) => {
  process.stderr.write(err?.stack ?? String(err));
  process.exitCode = 1;
});
