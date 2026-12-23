import assert from 'node:assert/strict';
import { test } from 'node:test';
import { businessDate, daysBefore, startOfBusinessMonth } from '../src/lib/business-date.ts';
import { toLocalPhone } from '../src/lib/phone.ts';
import { lockReceiptHtml } from '../src/lib/receipt-document.ts';

test('the business day turns over at midnight in Lagos, not in UTC', () => {
  assert.equal(businessDate(new Date('2026-11-30T22:59:00Z')), '2026-11-30');
  assert.equal(businessDate(new Date('2026-11-30T23:30:00Z')), '2026-12-01');
});

test('"This Month" starts on the 1st, including in the first hour of the 1st', () => {
  assert.equal(startOfBusinessMonth(new Date('2026-12-24T10:00:00Z')), '2026-12-01');
  assert.equal(startOfBusinessMonth(new Date('2026-11-30T23:30:00Z')), '2026-12-01');
});

test('counting days back crosses months and leap years', () => {
  assert.equal(daysBefore('2026-12-03', 7), '2026-11-26');
  assert.equal(daysBefore('2028-03-01', 1), '2028-02-29');
});

test('a saved customer phone becomes the 11 digits the sale form takes', () => {
  assert.equal(toLocalPhone('+2348031234567'), '08031234567');
  assert.equal(toLocalPhone('234 803 123 4567'), '08031234567');
  assert.equal(toLocalPhone('0803-123-4567'), '08031234567');
  assert.equal(toLocalPhone(null), '');
  // Not a valid number: left for the form to reject, never repaired into someone else's.
  assert.equal(toLocalPhone('+23408031234567'), '23408031234567');
});

test('the script ban comes before anything the receipt contains', () => {
  const page = lockReceiptHtml('<!DOCTYPE html><html><head><script>1</script></head></html>');
  assert.ok(page.indexOf('Content-Security-Policy') < page.indexOf('<script>'));
  assert.match(page, /default-src 'none'/);
  assert.doesNotMatch(page, /script-src/);
});
