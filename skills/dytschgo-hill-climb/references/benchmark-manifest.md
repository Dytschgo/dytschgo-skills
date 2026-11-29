# Runnable benchmark manifest

Reuse the project's benchmark runner if it can reproduce the required measurement. Otherwise use the bundled [Node runner](../scripts/run-benchmarks.mjs). Save the manifest and results with the scorecard. Review commands before execution and use an authorized environment with safe fixtures.

```json
{
  "scoringVersion": "1",
  "environment": "Node 24, isolated local checkout; smoke example",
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

Replace the smoke example with the product's real workloads. Use unique benchmark IDs and map them to scoring criteria. Declare the environment and setup needed for equivalent runs. Pin input files in `fixtures` with entries containing a repository-relative `file` and its lowercase `sha256`. Each command runs from the product Git root and must exit successfully and print one finite number per repeat. Handle setup, warmup, and workload selection in the benchmark command or the documented procedure.

```sh
node /path/to/skill/scripts/run-benchmarks.mjs /path/to/manifest.json <full-commit-sha> > /path/to/results.json
```

Use the exact manifest for clean baseline and candidate checkouts. Run it under equivalent conditions and save results outside the tracked checkout. The runner records the revision, manifest hash, scoring version, environment, fixture hashes, each sample or error, median, and threshold verdict. It exits nonzero for failures, incomplete samples, or an invalid checkout or fixture state. An incomplete metric has no median. Preserve all results, including failures. Keep manual judgments and raw artifacts the commands produce alongside the run. Apply the reviewed rubric to those results afterward.
