import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ext = path.resolve(__dirname, '..');
const repoRoot = path.resolve(ext, '..', '..');

/** SPDX licenses / expressions approved for bundled runtime dependencies in the VSIX. */
const APPROVED_LICENSES = new Set([
  'MIT',
  'ISC',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  '0BSD',
  'CC0-1.0',
  'Unlicense',
  'OFL-1.1',
  'CC-BY-4.0',
  'EPL-2.0',
  'EPL-2.0 OR GPL-3.0-or-later',
  'MPL-2.0',
  '(MPL-2.0 OR Apache-2.0)',
  'see text',
]);

interface LockPackage {
  version?: string;
  license?: string;
  dependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
}

function collectRuntimeLicenses(lockPackages: Record<string, LockPackage>): Map<string, string> {
  const workspaces = ['packages/core', 'packages/protocol', 'packages/renderer', 'packages/webview', 'packages/extension'];
  const queue: string[] = [];
  for (const ws of workspaces) {
    const pkg = JSON.parse(readFileSync(path.join(repoRoot, ws, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
    };
    for (const dep of Object.keys(pkg.dependencies ?? {})) {
      if (!dep.startsWith('@mermaid-animator/')) queue.push(dep);
    }
  }
  const visited = new Map<string, string>();
  while (queue.length > 0) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    const entry = lockPackages[`node_modules/${name}`];
    if (!entry) continue;
    visited.set(name, entry.license ?? 'see text');
    for (const transitive of Object.keys({ ...entry.dependencies, ...entry.optionalDependencies })) {
      if (!visited.has(transitive)) queue.push(transitive);
    }
  }
  return visited;
}

describe('packaged extension legal and compliance hygiene', () => {
  const manifest = JSON.parse(readFileSync(path.join(ext, 'package.json'), 'utf8')) as {
    license?: string;
    publisher?: string;
    capabilities?: { untrustedWorkspaces?: { supported?: string | boolean } };
  };
  const lock = JSON.parse(readFileSync(path.join(repoRoot, 'package-lock.json'), 'utf8')) as {
    packages: Record<string, LockPackage>;
  };
  const rootLicense = readFileSync(path.join(repoRoot, 'LICENSE'), 'utf8');
  const extLicense = readFileSync(path.join(ext, 'LICENSE'), 'utf8');
  const vscodeignore = readFileSync(path.join(ext, '.vscodeignore'), 'utf8');
  const buildScript = readFileSync(path.join(repoRoot, 'scripts', 'build.mjs'), 'utf8');

  it('declares consistent MIT license, publisher, and untrusted-workspace posture', () => {
    expect(manifest.license).toBe('MIT');
    expect(manifest.publisher).toBe('enbinario');
    expect(manifest.capabilities?.untrustedWorkspaces?.supported).toBe('limited');
    expect(rootLicense).toContain('MIT License');
    expect(rootLicense).toContain('Copyright (c) 2026 Jhon Tapia - enbinario.com');
    expect(extLicense).toBe(rootLicense);
    expect(vscodeignore).toContain('!LICENSE');
    expect(vscodeignore).toContain('!ThirdPartyNotices.txt');
  });

  it('allows only approved licenses across all runtime workspace dependencies', () => {
    const runtime = collectRuntimeLicenses(lock.packages);
    expect(runtime.size).toBeGreaterThan(20);
    for (const [dep, license] of runtime) {
      expect(APPROVED_LICENSES.has(license), `unapproved runtime license "${license}" for ${dep}`).toBe(true);
    }
  });

  it('configures ThirdPartyNotices.txt generation with EPL-2.0, MPL-2.0, Apache-2.0, CC-BY-4.0, and OFL-1.1 disclosures', () => {
    for (const required of [
      'Eclipse Public License 2.0',
      'https://github.com/kieler/elkjs',
      'Mozilla Public License 2.0',
      'https://github.com/Vanilagy/mediabunny/tree/v',
      'Apache-2.0 elected',
      'https://creativecommons.org/licenses/by/4.0/legalcode',
      'distributed unmodified',
      'SIL Open Font License 1.1',
    ]) {
      expect(buildScript, `missing notice text "${required}" in scripts/build.mjs`).toContain(required);
    }
    const noticesPath = path.join(ext, 'ThirdPartyNotices.txt');
    if (existsSync(noticesPath)) {
      const notices = readFileSync(noticesPath, 'utf8');
      const headerLines = notices.split('\n').filter((line) => /^[@a-z0-9._/-]+@[0-9][^ ]+ \(.+\)$/.test(line));
      expect(headerLines.length).toBeGreaterThan(20);
      for (const line of headerLines) {
        const match = /^(.+?) \((.+)\)$/.exec(line);
        expect(match, `unparseable notice index line: ${line}`).not.toBeNull();
        const [, pkgId, license] = match!;
        expect(APPROVED_LICENSES.has(license!), `unapproved bundled license "${license}" for ${pkgId}`).toBe(true);
      }
    }
  });
});
