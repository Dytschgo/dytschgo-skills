# Runnable benchmark manifest

Reuse the project runner if reproducible. Otherwise use [run-benchmarks.mjs](../scripts/run-benchmarks.mjs). Review commands and use an authorized environment with safe fixtures. Save results with the scorecard outside the tracked checkout.

```json
{
  "scoringVersion": "1",
  "environment": "Node 24, local smoke test",
  "fixtures": [],
  "benchmarks": [
    {
      "id": "runner-smoke",
      "command": "node",
      "args": ["-p", "1"],
      "unit": "count",
      "repeats": 3,
      "timeoutMs": 10000,
      "direction": "at-least",
      "threshold": 1
    }
  ]
}
```

Replace the example with real workloads and map unique IDs to criteria. Use nonempty strings, a string array for `args`, positive integers for `repeats` and `timeoutMs` (up to 2147483647 ms), and a finite `threshold`. Set `direction` to `at-most` or `at-least`. Pin fixtures with `{ file, sha256 }` entries using repository-relative paths and lowercase hexadecimal SHA-256 hashes.

Commands run from the Git root. Document setup and warmup. Each repeat must exit 0 within `timeoutMs` and print one finite number to stdout.

```sh
node /path/to/skill/scripts/run-benchmarks.mjs /path/to/manifest.json <full-commit-sha> > /path/to/results.json
```

Run the same manifest on clean baseline and candidate checkouts under equivalent conditions. The runner checks the commit, tracked files, and fixture hashes before and after. It records those inputs, the manifest hash, scoring version, environment, samples, errors, and threshold verdicts. Incomplete benchmarks omit the median. Failure, incomplete samples, and checkout or fixture drift produce a nonzero exit. Retain all results and manual evidence, then apply the reviewed rubric.
