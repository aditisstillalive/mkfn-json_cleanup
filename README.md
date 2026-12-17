# mkfn-json_cleanup

[![bounty](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aditisstillalive/mkfn-json_cleanup/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aditisstillalive/mkfn-json_cleanup/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty **JSON Cleanup Sprint: One Program, Perfect Output**.

`cleanup.js` is a Node.js 22 program, standard library only. It reads a JSON array of records from stdin, keeps the first record for each `id`, sorts the survivors by ascending numeric id and writes the JSON array to stdout. `main.ts` is the entry point: it writes that program's source to `/output/entry.txt`, which is the text the judge reads.

```sh
echo '[{"id":2,"v":"a"},{"id":-1},{"id":2,"v":"b"}]' | node cleanup.js
# [{"id":-1},{"id":2,"v":"a"}]

node test/run.mjs   # fixtures, 300k-record randomized check, 1000-char gate, entry write
```

MIT licensed.
