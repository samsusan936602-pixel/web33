"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}
function isAcknowledged() {
  try { return !!localStorage.getItem("chriszelvora-storage-notice"); } catch { return false; }
}
export default function CookieBanner() {
  const [dismissed, setDismissed] = useState(false);
  const acknowledged = useSyncExternalStore(subscribe, isAcknowledged, () => true);
  const visible = !dismissed && !acknowledged;

  const handleAccept = () => {
    try { localStorage.setItem("chriszelvora-storage-notice", "accepted"); } catch {}
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-[80] bg-[var(--color-primary)] text-white p-4 shadow-2xl"
        >
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-white/80">
                We use browser storage for your cart and local account. Read our{" "}
                <Link href="/policies/cookie" className="underline text-[var(--color-accent)]">
                  Cookie Policy
                </Link>
                .
              </p>
              <button
                onClick={handleAccept}
                className="btn-accent text-sm whitespace-nowrap"
              >
                Got it
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
