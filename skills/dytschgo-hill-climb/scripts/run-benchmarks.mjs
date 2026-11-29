import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { arch, platform, release } from 'node:os';
import path from 'node:path';

const digest = data => createHash('sha256').update(data).digest('hex');
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const positiveInteger = value => Number.isSafeInteger(value) && value > 0;

function repositoryState(cwd) {
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  return {
    revision: git('rev-parse', 'HEAD'),
    clean: git('status', '--porcelain', '--untracked-files=no').length === 0,
  };
}

function fixtureHashes(root, fixtures) {
  return fixtures.map(({ file, sha256 }) => {
    const resolved = realpathSync(path.resolve(root, file));
    const relative = path.relative(root, resolved);
    if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
      throw new Error(`Fixture escapes the repository: ${file}`);
    }
    if (digest(readFileSync(resolved)) !== sha256) throw new Error(`Fixture hash mismatch: ${file}`);
    return { file, sha256 };
  });
}

function readManifest(bytes) {
  const manifest = JSON.parse(bytes);
  if (!manifest || !nonempty(manifest.scoringVersion) || !nonempty(manifest.environment)
      || !Array.isArray(manifest.fixtures) || !Array.isArray(manifest.benchmarks)
      || manifest.benchmarks.length === 0) {
    throw new Error('Supply scoringVersion, environment, fixtures, and at least one benchmark.');
  }
  for (const fixture of manifest.fixtures) {
    if (!nonempty(fixture?.file) || path.isAbsolute(fixture.file) || !/^[a-f0-9]{64}$/.test(fixture.sha256)) {
      throw new Error('Each fixture needs a relative file path and its SHA-256 hash.');
    }
  }
  const ids = new Set();
  for (const benchmark of manifest.benchmarks) {
    const { id, command, args, unit, repeats, timeoutMs, direction, threshold } = benchmark ?? {};
    if (!nonempty(id) || ids.has(id) || !nonempty(command) || !nonempty(unit)
        || !Array.isArray(args) || !args.every(value => typeof value === 'string')
        || !positiveInteger(repeats) || !positiveInteger(timeoutMs) || timeoutMs > 2_147_483_647
        || !['at-most', 'at-least'].includes(direction) || !Number.isFinite(threshold)) {
      throw new Error(`Invalid benchmark: ${id ?? '(missing ID)'}`);
    }
    ids.add(id);
  }
  return manifest;
}

function runBenchmark(root, benchmark) {
  const { id, command, args, unit, repeats, timeoutMs, direction, threshold } = benchmark;
  const samples = [];
  for (let repeat = 1; repeat <= repeats; repeat++) {
    const child = spawnSync(command, args, { cwd: root, encoding: 'utf8', timeout: timeoutMs, killSignal: 'SIGKILL' });
    if (child.error || child.status !== 0) {
      samples.push({ repeat, error: child.error?.code ?? child.signal ?? `exit ${child.status}` });
      continue;
    }
    const output = child.stdout.trim();
    const value = Number(output);
    if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(output) || !Number.isFinite(value)) {
      samples.push({ repeat, error: 'Expected one finite number on stdout.' });
      continue;
    }
    samples.push({ repeat, value });
  }
  const result = { id, unit, direction, threshold, samples };
  if (samples.some(sample => 'error' in sample)) return { ...result, status: 'incomplete' };

  const values = samples.map(sample => sample.value).sort((a, b) => a - b);
  const middle = Math.floor(values.length / 2);
  const median = values.length % 2 ? values[middle] : values[middle - 1] / 2 + values[middle] / 2;
  const pass = direction === 'at-most' ? median <= threshold : median >= threshold;
  return { ...result, median, status: pass ? 'pass' : 'fail' };
}

try {
  const [manifestPath, expectedRevision, ...extra] = process.argv.slice(2);
  if (!manifestPath || !expectedRevision || extra.length) {
    throw new Error('Usage: node run-benchmarks.mjs <manifest.json> <full-commit-sha>');
  }
  const bytes = readFileSync(manifestPath);
  const manifest = readManifest(bytes);
  const root = realpathSync(execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim());
  const start = repositoryState(root);
  if (start.revision !== expectedRevision || !start.clean) {
    throw new Error('Check out the given full commit SHA with a clean tracked working tree.');
  }
  const fixtures = fixtureHashes(root, manifest.fixtures);
  const startedAt = new Date().toISOString();
  const benchmarks = manifest.benchmarks.map(benchmark => runBenchmark(root, benchmark));
  let invalidReason;
  try {
    const end = repositoryState(root);
    if (end.revision !== start.revision || !end.clean) throw new Error('Tracked checkout changed during the run.');
    fixtureHashes(root, fixtures);
  } catch (error) {
    invalidReason = error.message;
  }
  console.log(JSON.stringify({
    revision: start.revision,
    scoringVersion: manifest.scoringVersion,
    manifestSha256: digest(bytes),
    startedAt,
    environment: { declared: manifest.environment, platform: platform(), arch: arch(), release: release(), node: process.version },
    fixtures,
    valid: !invalidReason,
    invalidReason,
    benchmarks,
  }, null, 2));
  if (invalidReason || benchmarks.some(benchmark => benchmark.status !== 'pass')) process.exitCode = 1;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
