// SPDX-FileCopyrightText: 2024-2026 AskKim
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import { PLUGIN_MANIFEST } from '../dist/index.js';

const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('manifest matches package.json name and version', () => {
  assert.equal(PLUGIN_MANIFEST.packageName, pkg.name);
  assert.equal(PLUGIN_MANIFEST.version, pkg.version);
  assert.equal(PLUGIN_MANIFEST.defaultStatus, 'hidden');
});

test('all listed source files exist in src/plugin', () => {
  assert.equal(PLUGIN_MANIFEST.sourceFileCount, PLUGIN_MANIFEST.sourceFiles.length);
  for (const rel of PLUGIN_MANIFEST.sourceFiles) {
    assert.equal(fs.existsSync(new URL(`../src/plugin/${rel}`, import.meta.url)), true, rel);
  }
});
