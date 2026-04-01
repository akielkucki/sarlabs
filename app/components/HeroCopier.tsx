"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check } from "lucide-react";

const SERVER_IP = "sarlabs.minehut.com";

export default function HeroCopier() {
  const [copied, setCopied] = useState(false);

  const copyIp = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = SERVER_IP;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  return (
    <motion.button
      onClick={copyIp}
      className={`group relative flex items-center gap-3 rounded-xl border px-6 py-4 font-mono text-lg transition-colors duration-300 cursor-pointer ${
        copied
          ? "border-accent/50 bg-accent/10 shadow-[0_0_30px_rgba(212,135,156,0.25)]"
          : "border-card-border bg-card/80 hover:border-accent/30 hover:bg-card"
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Copy server IP: ${SERVER_IP}`}
    >
      <span
        className={`text-lg sm:text-xl font-semibold tracking-wider transition-colors duration-300 ${
          copied ? "text-accent" : "text-foreground"
        }`}
      >
        {SERVER_IP}
      </span>

      <div className="relative h-5 w-5">
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.div
              key="check"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
            >
              <Check className="h-5 w-5 text-accent" />
            </motion.div>
          ) : (
            <motion.div
              key="copy"
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: -90 }}
              transition={{ type: "spring", stiffness: 500, damping: 25 }}
            >
              <Copy className="h-5 w-5 text-muted group-hover:text-foreground transition-colors" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="text-sm font-sans font-medium text-accent"
          >
            Copied!
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
