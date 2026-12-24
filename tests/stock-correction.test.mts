import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatChange, parseCount } from '../src/lib/stock-correction.ts';

test('zero is a real count but blank is not', () => {
  assert.equal(parseCount('0'), 0);
  assert.equal(parseCount(''), null);
  assert.equal(parseCount('  '), null);
});

test('counts take commas and up to 3 decimals, nothing else', () => {
  assert.equal(parseCount('1,250.5'), 1250.5);
  assert.equal(parseCount('.5'), 0.5);
  for (const bad of ['-1', '1.2345', '1e3', '2 bags', '.', '1.2.3']) assert.equal(parseCount(bad), null, bad);
});

test('the change is signed and free of rounding noise', () => {
  assert.equal(formatChange(10, 7.5), '-2.5');
  assert.equal(formatChange(0.1, 0.3), '+0.2');
});
