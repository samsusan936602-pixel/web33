"use client";

import { motion } from "framer-motion";
import { Sparkles, Shield, Truck, Wrench } from "lucide-react";

export default function HeroAnimation() {
  const floatingIcons = [
    { Icon: Sparkles, delay: 0, x: "8%", y: "15%" },
    { Icon: Shield, delay: 0.5, x: "85%", y: "20%" },
    { Icon: Truck, delay: 1, x: "12%", y: "70%" },
    { Icon: Wrench, delay: 1.5, x: "80%", y: "75%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {floatingIcons.map(({ Icon, delay, x, y }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay, duration: 0.8 }}
          className="absolute"
          style={{ left: x, top: y }}
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay, ease: "easeInOut" }}
          >
            <Icon size={48} className="text-[var(--color-accent)]" strokeWidth={1.5} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
