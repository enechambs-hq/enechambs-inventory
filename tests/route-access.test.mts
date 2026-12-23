import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { isPublicPath } from '../src/lib/route-access.ts';

test('/login and /setup-password are public', () => {
  for (const path of ['/login', '/setup-password', '/login/', '/setup-password/anything']) {
    assert.equal(isPublicPath(path), true, path);
  }
});

test('prefix lookalikes and encoded tricks are NOT public', () => {
  for (const path of ['/login-extra', '/loginx', '/login.html', '/setup-password-2', '/setup-passwordx', '/Login', '/login%2F..%2Finventory', '/%6Cogin']) {
    assert.equal(isPublicPath(path), false, path);
  }
});

test('every other route, including "/", requires the staff token', () => {
  for (const path of ['/', '/dashboard', '/inventory', '/sales', '/expenses', '/categories', '/suppliers', '/stock-alerts', '/reports', '/purchases', '/customers', '/users', '/activity', '/anything-else']) {
    assert.equal(isPublicPath(path), false, path);
  }
});

test('src/proxy.ts decides with isPublicPath and still redirects to /login', () => {
  const source = readFileSync(new URL('../src/proxy.ts', import.meta.url), 'utf8');
  assert.match(source, /!token && !isPublicPath\(pathname\)/);
  assert.match(source, /NextResponse\.redirect\(new URL\(signInUrl\(\{ returnTo: /);
  assert.match(source, /api\//); // matcher still excludes API routes (they enforce their own checks)
});
