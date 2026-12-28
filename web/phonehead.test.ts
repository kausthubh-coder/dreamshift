import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('a chat header on a phone: Later, Archive and ⋯; the server browser and both panels are in the menu', () => {
  const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
  const chat = readFileSync(new URL('./Chat.tsx', import.meta.url), 'utf8');
  const shown = [...css.matchAll(/\.phone \.chat-actions > (\.[\w-]+) \{ display: inline-grid/g)].map((m) => m[1]);
  assert.deepEqual(shown, ['.head-compact', '.head-menu']);
  for (const run of ['onServerBrowser', 'onTogglePanel', 'onToggleSidePanel']) assert.match(chat, new RegExp(`icon: I\\.\\w+, label: tr\\("[^"]+"\\), run: props\\.${run} \\}`));
});
