import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import test from 'node:test';

const script = fileURLToPath(new URL('../skills/dytschgo-context-audit/scripts/context-tree.mjs', import.meta.url));

test('inventories exact Git blob sizes and rejects non-treatment changes', t => {
  const root = mkdtempSync(join(tmpdir(), 'context-tree-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const repo = join(root, 'repo');
  const allowance = join(root, 'paths.json');
  mkdirSync(repo);
  const git = (...args) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trim();
  const write = (path, text) => writeFileSync(join(repo, path), text);
  const commit = message => {
    git('add', '-A');
    git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
      '-c', 'commit.gpgsign=false', 'commit', '-qm', message);
    return git('rev-parse', 'HEAD');
  };
  const run = (command, ...args) => spawnSync(process.execPath, [script, command, repo, ...args], { encoding: 'utf8' });

  git('init', '-q');
  git('config', 'core.autocrlf', 'false');
  mkdirSync(join(repo, '.cursor', 'rules'), { recursive: true });
  write('AGENTS.md', 'Mäßige Hinweise\n');
  write('.cursor/rules/a b.mdc', 'Domain\n');
  write('app.js', 'export const answer = 1;\n');
  const full = commit('full');
  write('AGENTS.md', 'Minimal\n');
  const domain = commit('domain');
  rmSync(join(repo, '.cursor/rules/a b.mdc'));
  const minimal = commit('minimal');

  const inventory = run('inventory', full);
  assert.equal(inventory.status, 0, inventory.stderr);
  const { files } = JSON.parse(inventory.stdout);
  assert.equal(files.find(file => file.path === 'AGENTS.md').bytes, Buffer.byteLength('Mäßige Hinweise\n'));
  assert.equal(files.find(file => file.path === '.cursor/rules/a b.mdc').candidate, true);
  assert.equal(files.find(file => file.path === 'app.js').candidate, false);

  writeFileSync(allowance, JSON.stringify(['AGENTS.md', '.cursor/rules/a b.mdc']));
  const valid = run('verify', allowance, full, domain, minimal);
  assert.equal(valid.status, 0, valid.stderr);
  assert.equal(JSON.parse(valid.stdout).ok, true);

  write('app.js', 'export const answer = 2;\n');
  const contaminated = commit('changed code');
  const invalid = run('verify', allowance, full, domain, contaminated);
  assert.equal(invalid.status, 1);
  assert.deepEqual(JSON.parse(invalid.stdout).differences.map(item => item.path), ['app.js']);

  git('update-index', '--chmod=+x', 'AGENTS.md');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
    '-c', 'commit.gpgsign=false', 'commit', '-qm', 'changed mode');
  const invalidMode = run('verify', allowance, full, domain, 'HEAD');
  assert.equal(invalidMode.status, 1);
  assert.ok(JSON.parse(invalidMode.stdout).differences.some(item => item.path === 'AGENTS.md'));
});
