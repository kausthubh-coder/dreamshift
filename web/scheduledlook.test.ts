import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Scheduled in a narrow window: the job name has its own line and wraps', () => {
  const css = readFileSync(new URL('./css/scheduled.css', import.meta.url), 'utf8');
  const narrow = css.slice(css.indexOf('@container sched'));
  assert.match(narrow, /\.sch-job \{[^}]*grid-column: 1 \/ -1;/);
  assert.match(narrow, /\.sch-job \.tp-title \{[^}]*white-space: normal;/);
});
