"use client";

import { motion } from "motion/react";
import { Crown } from "lucide-react";

export default function StoreCTA() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-card-border bg-card/40">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent-glow)_0%,_transparent_70%)] opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--lavender-glow)_0%,_transparent_60%)] opacity-15" />

      <div className="relative px-6 py-16 sm:px-12 sm:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Support the Server, Unlock Perks
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted">
            Grab exclusive ranks, crate keys, and premium cosmetics from the
            SarLabs store. Your support keeps every gamemode running lag-free
            with fresh content updates.
          </p>

          <motion.a
            href="/store"
            className="relative inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-base font-bold text-background overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Shine sweep effect */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
            <Crown className="h-5 w-5 relative z-10" />
            <span className="relative z-10">Browse the Store</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
