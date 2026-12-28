import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('the empty Bots tab says what a Bot is, on every app', () => {
  for (const f of ['web/App.tsx', 'ios/Dreamshift/BotBoard.swift', 'android/app/src/main/java/dev/taskdesk/mobile/ui/BotsScreen.kt'])
    assert.ok(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8').includes('A Bot is a teammate with a standing job: it wakes up on its own and asks you only when it must.'), f);
});
