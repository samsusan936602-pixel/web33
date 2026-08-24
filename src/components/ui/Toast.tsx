"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, XCircle, Info } from "lucide-react";
import { useCartStore } from "@/lib/store";

export default function Toast() {
  const { toasts, removeToast } = useCartStore();

  return (
    <div className="fixed top-20 right-4 z-[90] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="bg-white shadow-lg rounded-lg p-3 pr-4 flex items-center gap-2 pointer-events-auto cursor-pointer min-w-[250px]"
            onClick={() => removeToast(toast.id)}
          >
            {toast.type === "success" && <CheckCircle size={20} className="text-green-500 flex-shrink-0" />}
            {toast.type === "error" && <XCircle size={20} className="text-red-500 flex-shrink-0" />}
            {toast.type === "info" && <Info size={20} className="text-blue-500 flex-shrink-0" />}
            <p className="text-sm font-medium">{toast.message}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
