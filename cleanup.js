// Reads a JSON array of records from stdin, keeps the first record per id,
// and writes the survivors sorted by ascending numeric id to stdout.
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

async function main() {
  const records = JSON.parse(await readStdin());

  // Map keys keep the numeric id; the first record seen for an id wins.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }

  const result = [...firstById.values()].sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(result));
}

main();
