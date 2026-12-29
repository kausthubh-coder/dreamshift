import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('a pick-several card draws no option dark before you pick it, on every app', () => {
  assert.match(read('web/Dock.tsx'), /dock-opt\$\{!multi && k === 0/);
  assert.match(read('ios/Dreamshift/Dock.swift'), /let first = !multi && idx == 0/);
  assert.match(read('android/app/src/main/java/dev/taskdesk/mobile/ui/Cards.kt'), /val first = !multi && k == 0/);
});
