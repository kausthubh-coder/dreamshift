import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

test('the phone reply row leaves the outline to the text field', () => {
  const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
  const row = /\.phone \.chat-foot \.composer\s*\{([^}]*)\}/.exec(css)?.[1] ?? '';
  assert.match(row, /(?:^|;)\s*border:\s*0\s*;/, 'the phone row must reset the shared composer border');
});
