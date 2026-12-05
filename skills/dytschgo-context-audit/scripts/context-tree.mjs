import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

function git(repo, ...args) {
  return execFileSync('git', ['-C', repo, ...args], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    env: { ...process.env, GIT_NO_REPLACE_OBJECTS: '1' },
  });
}

function candidate(path) {
  return /\.(?:md|mdc|markdown|rst|adoc|txt)$/i.test(path)
    || /(?:^|\/)(?:AGENTS(?:\.override)?|CLAUDE|GEMINI|\.cursorrules|\.windsurfrules)$/i.test(path)
    || /(?:^|\/)(?:skills|rules|instructions|prompts)\//i.test(path);
}

function tree(repo, ref) {
  const commit = git(repo, 'rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`).trim();
  const entries = new Map();
  for (const row of git(repo, 'ls-tree', '-rlz', commit).split('\0').filter(Boolean)) {
    const tab = row.indexOf('\t');
    const [mode, type, object, size] = row.slice(0, tab).trim().split(/\s+/);
    const path = row.slice(tab + 1);
    entries.set(path, { path, mode, type, object, bytes: size === '-' ? null : Number(size), candidate: candidate(path) });
  }
  return { commit, entries };
}

function verify(repo, allowance, refs) {
  const paths = JSON.parse(readFileSync(allowance, 'utf8'));
  if (!Array.isArray(paths) || paths.some(path => typeof path !== 'string' || !path)) {
    throw new Error('Expected a JSON array of exact repository-relative treatment paths');
  }
  const allowed = new Set(paths);
  const [full, ...others] = refs.map(ref => tree(repo, ref));
  const seen = new Set(full.entries.keys());
  const differences = [];
  const comparisons = [];
  for (const arm of others) {
    const changed = [];
    for (const path of new Set([...full.entries.keys(), ...arm.entries.keys()])) {
      seen.add(path);
      const before = full.entries.get(path);
      const after = arm.entries.get(path);
      if (before?.object === after?.object && before?.mode === after?.mode) continue;
      changed.push(path);
      const regularBlob = entry => entry?.mode === '100644' || entry?.mode === '100755';
      if (!allowed.has(path) || [before, after].some(entry => entry && !regularBlob(entry))
          || (before && after && before.mode !== after.mode)) {
        differences.push({ commit: arm.commit, path });
      }
    }
    comparisons.push({ commit: arm.commit, changed });
  }
  const unknownPaths = paths.filter(path => !seen.has(path));
  const ok = differences.length === 0 && unknownPaths.length === 0;
  return { ok, base: full.commit, comparisons, differences, unknownPaths };
}

try {
  const [command, repo, ...args] = process.argv.slice(2);
  if (command === 'inventory' && repo && args.length <= 1) {
    const { commit, entries } = tree(repo, args[0] ?? 'HEAD');
    console.log(JSON.stringify({ commit, files: [...entries.values()] }, null, 2));
  } else if (command === 'verify' && repo && args.length === 4) {
    const [allowance, ...refs] = args;
    const result = verify(repo, allowance, refs);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ok) process.exitCode = 1;
  } else {
    throw new Error('Usage: context-tree.mjs inventory <repo> [ref] | verify <repo> <allowed-paths.json> <full-ref> <domain-ref> <minimal-ref>');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
