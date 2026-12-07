// Self-check against a running server: sign up, sign in, read the session, sign out.
// Usage: npm run dev (other terminal), then npm run smoke. Prints the test email so it can be removed.
import 'dotenv/config';
import assert from 'node:assert/strict';

const BASE = process.env.BETTER_AUTH_URL ?? 'http://localhost:4000';
const ORIGIN = process.env.WEB_ORIGIN ?? 'http://localhost:3000';
const email = `smoke-${Date.now()}@example.com`;
const password = 'smoke-test-password-123';

const call = async (path: string, init: RequestInit = {}, cookie = '') => {
  const res = await fetch(`${BASE}/api/auth${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...(cookie && { Cookie: cookie }) },
  });
  const cookies = res.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
  const body = await res.json().catch(() => null);
  return { res, body, cookies };
};

const signUp = await call('/sign-up/email', { method: 'POST', body: JSON.stringify({ name: 'Smoke Test', email, password }) });
assert.equal(signUp.res.status, 200, `sign-up failed: ${JSON.stringify(signUp.body)}`);

const dupe = await call('/sign-up/email', { method: 'POST', body: JSON.stringify({ name: 'Smoke Test', email, password }) });
assert.notEqual(dupe.res.status, 200, 'duplicate email was accepted');

const wrong = await call('/sign-in/email', { method: 'POST', body: JSON.stringify({ email, password: 'wrong-password-1' }) });
assert.equal(wrong.res.status, 401, 'wrong password was accepted');

const signIn = await call('/sign-in/email', { method: 'POST', body: JSON.stringify({ email, password }) });
assert.equal(signIn.res.status, 200, `sign-in failed: ${JSON.stringify(signIn.body)}`);
assert.ok(signIn.cookies.includes('session_token'), 'no session cookie set');

const session = await call('/get-session', {}, signIn.cookies);
assert.equal(session.body?.user?.email, email, 'session does not return the user');

const signOut = await call('/sign-out', { method: 'POST', body: '{}' }, signIn.cookies);
assert.equal(signOut.res.status, 200, 'sign-out failed');

const after = await call('/get-session', {}, signIn.cookies);
assert.equal(after.body, null, 'session still valid after sign-out');

console.log(`auth smoke test passed (test user: ${email})`);
