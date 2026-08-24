"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("detailforge-cookie-consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("detailforge-cookie-consent", "accepted");
    setVisible(false);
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
                We use cookies to improve your experience. By continuing to browse, you agree to our{" "}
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
