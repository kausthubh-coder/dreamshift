import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the demo bar is docked under the app at every width, never over the reply box', () => {
  const css = readFileSync(new URL('./css/demo-bar.css', import.meta.url), 'utf8');
  const wide = css.slice(0, css.indexOf('@media'));
  assert.doesNotMatch(css, /position: fixed/);
  assert.match(wide, /html\.demo:not\(\.practice\) body \{[^}]*flex-direction: column;/);
});
