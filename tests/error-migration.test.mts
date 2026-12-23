import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ERROR_KINDS } from '../src/lib/errors/app-error.ts';
import { normalizeError } from '../src/lib/errors/normalize.ts';

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// ── the panel cannot leak or retry unsafely (source-level, since the unit setup has no DOM) ──

test('LoadErrorPanel shows only the safe model, never status/stack, and gates retry through the model', () => {
  const source = read('src/components/errors/LoadErrorPanel.tsx');
  assert.doesNotMatch(source, /error\.status|\.stack|\.code\b|JSON\.stringify|fetch\(|axios|storeRequest/);
  assert.match(source, /panelModel\(/);
  assert.match(source, /model\.showRetry/);
  assert.match(source, /min-h-11/);
  assert.match(source, /role="alert"/);
});

test('unknown failures always normalise to the safe unexpected message', () => {
  for (const kind of ERROR_KINDS) assert.ok(kind);
  const e = normalizeError(new Error('password=hunter2 at /srv/x.ts:1:1'));
  assert.equal(e.kind, 'unexpected');
  assert.doesNotMatch(e.message, /hunter2|srv/);
});
