"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { registerLocal, loginLocal, logoutLocal, deleteLocalAccount, getLocalSession } from "@/lib/local-auth";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("local-account-change", callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener("local-account-change", callback); };
}
const emit = () => window.dispatchEvent(new Event("local-account-change"));
const inputClass = "w-full rounded-xl border border-[var(--color-border)] px-4 py-3 focus:outline-none focus:border-[var(--color-primary)]";
export default function LocalAccountForm({ register = false }: { register?: boolean }) {
  const email = useSyncExternalStore(subscribe, getLocalSession, () => null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password"));
    setError("");
    if (register && password !== data.get("confirmation")) { setError("Passwords do not match."); return; }
    setBusy(true);
    try { await (register ? registerLocal : loginLocal)(String(data.get("email")), password); form.reset(); emit(); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to access your local account."); }
    finally { setBusy(false); }
  }
  function act(action: () => void) {
    try { action(); setError(""); setConfirmDelete(false); emit(); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not update your local account."); }
  }
  return <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-16">
    <div className="w-full max-w-md">
      <h1 className="text-4xl font-bold text-center mb-4" style={{ fontFamily: "var(--font-display)" }}>{email ? "Your Local Account" : register ? "Create Account" : "Welcome Back"}</h1>
      <p className="text-sm leading-6 text-[var(--color-text-muted)] mb-6">Your account stays in this browser on this device. It does not sync across devices, verify your email, or provide access to server records. Clearing site data removes it; password recovery is unavailable. Use a unique password.</p>
      <div className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm">
        {email ? <div className="space-y-5">
          <p className="break-all">Signed in as <strong>{email}</strong></p>
          <Link className="btn-primary w-full" href="/shop">Continue Shopping</Link>
          <button className="btn-outline w-full" onClick={() => act(logoutLocal)}>Sign Out</button>
          {confirmDelete ? <div className="space-y-3"><p className="text-sm">Delete this local account permanently? You will need to register again.</p><button className="text-red-700 underline mr-4" onClick={() => act(deleteLocalAccount)}>Confirm Delete</button><button className="underline" onClick={() => setConfirmDelete(false)}>Cancel</button></div> : <button className="text-sm text-red-700 underline" onClick={() => setConfirmDelete(true)}>Delete Local Account</button>}
        </div> : <form onSubmit={submit} className="space-y-5">
          <label className="block text-sm font-semibold">Email<input name="email" type="email" autoComplete="email" required maxLength={254} className={`${inputClass} mt-2`} /></label>
          <label className="block text-sm font-semibold">Password<input name="password" type="password" autoComplete={register ? "new-password" : "current-password"} required minLength={register ? 12 : undefined} maxLength={128} className={`${inputClass} mt-2`} /></label>
          {register && <><p className="text-xs text-[var(--color-text-muted)]">Use 12–128 characters. Only a salted password verifier is saved.</p><label className="block text-sm font-semibold">Confirm Password<input name="confirmation" type="password" autoComplete="new-password" required minLength={12} maxLength={128} className={`${inputClass} mt-2`} /></label></>}
          <button disabled={busy} className="btn-primary w-full disabled:opacity-60" type="submit">{busy ? "Please wait…" : register ? "Create Account" : "Sign In"}</button>
          <Link href={register ? "/auth/login" : "/auth/register"} className="block text-sm text-center underline">{register ? "Already registered? Sign In" : "Create a local account"}</Link>
        </form>}
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      </div>
    </div>
  </div>;
}
