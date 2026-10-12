// Local convenience profiles only. These never authorize server operations.
type StorageAdapter = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type LocalAccount = { email: string; salt: string; hash: string; version: 1 };
const ACCOUNT_KEY = "chriszelvora-accounts-v1";
const SESSION_KEY = "chriszelvora-session-v1";

function browserStorage(): StorageAdapter {
  try { return window.localStorage; } catch { throw new Error("Browser storage is unavailable. Enable site storage to use a local account."); }
}
function accounts(storage: StorageAdapter): LocalAccount[] {
  let raw: string | null;
  try { raw = storage.getItem(ACCOUNT_KEY); } catch { throw new Error("Browser storage is unavailable. Enable site storage and try again."); }
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(a => a && a.version === 1 && typeof a.email === "string" && /^[a-f0-9]{32}$/.test(a.salt) && /^[a-f0-9]{64}$/.test(a.hash))) throw Error();
    return parsed;
  } catch { throw new Error("Local account data is damaged. Clear this site's browser data to start again."); }
}
function write(storage: StorageAdapter, key: string, value: string) {
  try { storage.setItem(key, value); } catch { throw new Error("Could not save your account. Allow browser storage and try again."); }
}
const hex = (bytes: Uint8Array) => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
async function hashPassword(password: string, salt: string) {
  if (!globalThis.crypto?.subtle) throw new Error("Local accounts require a secure HTTPS connection.");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", iterations: 600_000, salt: Uint8Array.from(salt.match(/.{2}/g)!, byte => parseInt(byte, 16)) }, key, 256);
  return hex(new Uint8Array(bits));
}
export async function registerLocal(email: string, password: string, storage = browserStorage()) {
  email = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address.");
  if (password.length < 12 || password.length > 128) throw new Error("Use a password between 12 and 128 characters.");
  if (accounts(storage).some(a => a.email === email)) throw new Error("An account with this email already exists in this browser. Sign in instead.");
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);
  const current = accounts(storage);
  if (current.some(a => a.email === email)) throw new Error("This account already exists in this browser.");
  write(storage, ACCOUNT_KEY, JSON.stringify([...current, { email, salt, hash, version: 1 }]));
  write(storage, SESSION_KEY, email);
}
export async function loginLocal(email: string, password: string, storage = browserStorage()) {
  const account = accounts(storage).find(a => a.email === email.trim().toLowerCase());
  if (!account || password.length > 128 || await hashPassword(password, account.salt) !== account.hash) throw new Error("Incorrect email or password, or no account exists in this browser.");
  write(storage, SESSION_KEY, account.email);
}
export function getLocalSession(storage?: StorageAdapter): string | null {
  try { const s = storage ?? browserStorage(); const email = s.getItem(SESSION_KEY); return accounts(s).some(a => a.email === email) ? email : null; } catch { return null; }
}
export function logoutLocal(storage = browserStorage()) {
  try { storage.removeItem(SESSION_KEY); } catch { throw new Error("Browser storage is unavailable. Clear site data to sign out."); }
}
export function deleteLocalAccount(storage = browserStorage()) {
  const email = getLocalSession(storage);
  if (!email) return;
  write(storage, ACCOUNT_KEY, JSON.stringify(accounts(storage).filter(a => a.email !== email)));
  logoutLocal(storage);
}
