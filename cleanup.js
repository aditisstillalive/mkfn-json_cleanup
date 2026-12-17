// JSON cleanup: read an array of records from stdin, keep the first record
// for each id, and write the survivors sorted by ascending numeric id.
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

// Compare rather than subtract: the gap between two safe integers can exceed 2^53.
function byNumericId(a, b) {
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

async function main() {
  const records = JSON.parse(await readStdin());

  // One pass: a Map keyed by the numeric id keeps the first record seen.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  const survivors = [...firstById.values()].sort(byNumericId);
  process.stdout.write(JSON.stringify(survivors));
}

main();
