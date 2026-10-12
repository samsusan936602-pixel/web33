import test from 'node:test';
import assert from 'node:assert/strict';
import { registerLocal, loginLocal, logoutLocal, deleteLocalAccount, getLocalSession } from '../src/lib/local-auth.ts';

function storage() {
  const data = new Map();
  return { getItem: k => data.get(k) ?? null, setItem: (k,v) => data.set(k,v), removeItem: k => data.delete(k), data };
}
test('local registration, credential checks, persistence, logout and deletion', async () => {
  const s = storage();
  await registerLocal(' Buyer@Example.com ', 'unique-password-42', s);
  assert.equal(getLocalSession(s), 'buyer@example.com');
  assert.ok(!JSON.stringify([...s.data]).includes('unique-password-42'));
  logoutLocal(s);
  assert.equal(getLocalSession(s), null);
  await assert.rejects(loginLocal('buyer@example.com', 'wrong-password', s), /Incorrect/);
  await assert.rejects(registerLocal('buyer@example.com', 'another-password', s), /already/);
  await loginLocal('BUYER@example.com', 'unique-password-42', s);
  assert.equal(getLocalSession(s), 'buyer@example.com');
  deleteLocalAccount(s);
  assert.equal(getLocalSession(s), null);
  await assert.rejects(loginLocal('buyer@example.com', 'unique-password-42', s), /Incorrect/);
});
test('invalid passwords and blocked storage produce actionable failures', async () => {
  await assert.rejects(registerLocal('buyer@example.com', 'short', storage()), /12/);
  const blocked = { getItem() { throw Error('denied'); }, setItem() { throw Error('denied'); }, removeItem() { throw Error('denied'); } };
  assert.equal(getLocalSession(blocked), null);
  await assert.rejects(registerLocal('buyer@example.com', 'unique-password-42', blocked), /storage/i);
});
