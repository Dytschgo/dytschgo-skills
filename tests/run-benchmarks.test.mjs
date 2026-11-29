import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const runner = fileURLToPath(new URL('../skills/dytschgo-hill-climb/scripts/run-benchmarks.mjs', import.meta.url));
const fixture = 'benchmark input\n';
const sha256 = value => createHash('sha256').update(value).digest('hex');

function setup(t) {
  const cwd = mkdtempSync(path.join(tmpdir(), 'hill-climb-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
  function commit(message) {
    git('-c', 'user.name=Benchmark Test', '-c', 'user.email=test@example.invalid',
      '-c', 'commit.gpgsign=false', 'commit', '--quiet', '-m', message);
    return git('rev-parse', 'HEAD');
  }
  git('init', '--quiet');
  writeFileSync(path.join(cwd, 'fixture.txt'), fixture);
  writeFileSync(path.join(cwd, 'metric.json'), '2');
  git('add', 'fixture.txt', 'metric.json');
  const revision = commit('Seed benchmark checkout');
  const manifest = {
    scoringVersion: 'test-v1',
    environment: 'temporary test checkout',
    fixtures: [{ file: 'fixture.txt', sha256: sha256(fixture) }],
    benchmarks: [{
      id: 'metric', command: process.execPath, args: ['-p', "require('./metric.json')"], unit: 'count',
      repeats: 3, timeoutMs: 10000, direction: 'at-most', threshold: 2
    }]
  };
  function run(expected = revision) {
    writeFileSync(path.join(cwd, 'manifest.json'), JSON.stringify(manifest));
    return spawnSync(process.execPath, [runner, 'manifest.json', expected], { cwd, encoding: 'utf8' });
  }
  return { cwd, manifest, revision, run, git, commit };
}

test('pins the run to source, fixtures and manifest while preserving threshold failures', t => {
  const { cwd, manifest, revision, run, git, commit } = setup(t);
  const passing = run();
  assert.equal(passing.status, 0, passing.stderr);
  const result = JSON.parse(passing.stdout);
  assert.equal(result.revision, revision);
  assert.equal(result.manifestSha256, sha256(JSON.stringify(manifest)));
  assert.deepEqual(result.fixtures, manifest.fixtures);
  assert.deepEqual(result.benchmarks[0].samples.map(sample => sample.value), [2, 2, 2]);
  assert.equal(result.benchmarks[0].median, 2);
  assert.equal(result.benchmarks[0].status, 'pass');

  writeFileSync(path.join(cwd, 'metric.json'), '3');
  git('add', 'metric.json');
  const candidateRevision = commit('Change measured behavior');
  const failing = run(candidateRevision);
  assert.equal(failing.status, 1);
  const candidate = JSON.parse(failing.stdout);
  assert.equal(candidate.revision, candidateRevision);
  assert.equal(candidate.manifestSha256, result.manifestSha256);
  assert.equal(candidate.benchmarks[0].median, 3);
  assert.equal(candidate.benchmarks[0].status, 'fail');
});

test('rejects wrong revisions, dirty tracked source and incorrect fixture hashes', t => {
  const { cwd, manifest, run } = setup(t);
  const wrongRevision = run('0'.repeat(40));
  assert.equal(wrongRevision.status, 1);
  assert.match(wrongRevision.stderr, /full commit SHA/);
  manifest.fixtures[0].sha256 = '0'.repeat(64);
  const badFixture = run();
  assert.equal(badFixture.status, 1);
  assert.match(badFixture.stderr, /Fixture hash mismatch/);
  writeFileSync(path.join(cwd, 'fixture.txt'), 'uncommitted change');
  const dirty = run();
  assert.equal(dirty.status, 1);
  assert.match(dirty.stderr, /clean tracked working tree/);
});

test('retains successful samples alongside failures and withholds an incomplete median', t => {
  const { manifest, run } = setup(t);
  manifest.benchmarks[0].args = ['-e', `
    const fs = require('node:fs');
    if (fs.existsSync('sample-failed')) process.exit(3);
    if (fs.existsSync('sample-ran')) {
      fs.writeFileSync('sample-failed', '');
      console.log('2 seconds');
    } else {
      fs.writeFileSync('sample-ran', '');
      console.log(2);
    }
  `];
  const result = run();
  assert.equal(result.status, 1);
  const [benchmark] = JSON.parse(result.stdout).benchmarks;
  assert.equal(benchmark.status, 'incomplete');
  assert.equal(benchmark.median, undefined);
  assert.deepEqual(benchmark.samples, [
    { repeat: 1, value: 2 },
    { repeat: 2, error: 'Expected one finite number on stdout.' },
    { repeat: 3, error: 'exit 3' }
  ]);
});

test('invalidates a passing benchmark when its command changes the tracked checkout', t => {
  const { manifest, run } = setup(t);
  manifest.benchmarks[0].args = ['-e', "require('node:fs').writeFileSync('fixture.txt', 'changed'); console.log(2)"];
  const result = run();
  assert.equal(result.status, 1);
  const report = JSON.parse(result.stdout);
  assert.equal(report.valid, false);
  assert.match(report.invalidReason, /Tracked checkout changed/);
});
