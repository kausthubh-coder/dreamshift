import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Settings with no AI provider: the text starts where its button starts', () => {
  const css = (f: string) => readFileSync(new URL(`./css/${f}`, import.meta.url), 'utf8');
  assert.match(css('provider-cards.css'), /\.pcard-empty \{[^}]*flex-direction: column; align-items: flex-start;/);
  assert.match(css('settings-apple.css'), /\.settings \.pcard\.pcard-empty \.acct-note \{ text-align: left; \}/);
});
