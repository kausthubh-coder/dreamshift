import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Later on a phone: the chat name wraps and its time goes on the line under it', () => {
  const css = readFileSync(new URL('./css/later.css', import.meta.url), 'utf8');
  assert.match(css, /\.phone \.tp-row:has\(\.tp-act\) \.tp-title \{[^}]*white-space: normal;/);
  assert.match(css, /\.phone \.tp-row:has\(\.tp-act\) \.tp-when \{[^}]*flex-basis: 100%;/);
});
