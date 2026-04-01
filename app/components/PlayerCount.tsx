"use client";

import { motion } from "motion/react";

export default function PlayerCount() {
  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <motion.span
        className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <span>
        <span className="font-semibold text-foreground">1,204</span> Players
        Online
      </span>
    </div>
  );
}
