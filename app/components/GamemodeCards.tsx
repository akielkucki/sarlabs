"use client";

import { motion } from "motion/react";
import { Heart, Pickaxe, Shield } from "lucide-react";
import type { ReactNode } from "react";

interface Gamemode {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  color: string;
  bgColor: string;
  borderHover: string;
  shadowHover: string;
}

const gamemodes: Gamemode[] = [
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Lifesteal SMP",
    description:
      "The most intense Minecraft Lifesteal experience. Kill players to steal their hearts — lose them all, and you're eliminated. Custom enchants, clans, and a ruthless economy make every fight count.",
    features: [
      "Heart-stealing PvP combat",
      "Custom enchants & abilities",
      "Clan wars & alliances",
      "Weekly leaderboard resets",
    ],
    color: "text-rose",
    bgColor: "bg-rose/10",
    borderHover: "hover:border-rose/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(232,93,117,0.15)]",
  },
  {
    icon: <Pickaxe className="h-8 w-8" />,
    title: "Gens (Generators)",
    description:
      "Build the ultimate tycoon empire on our Minecraft Gens server. Place generators, upgrade tiers, automate your farm, and climb the richest leaderboard. The grind never stops.",
    features: [
      "50+ generator tiers",
      "Automated sell systems",
      "Player-driven economy",
      "Prestige & rebirth system",
    ],
    color: "text-peach",
    bgColor: "bg-peach/10",
    borderHover: "hover:border-peach/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(212,165,116,0.15)]",
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: "Hoplite Battle Royale",
    description:
      "Fast-paced Minecraft Battle Royale with a unique twist. Drop into hand-crafted arenas, scavenge for loot, and fight to be the last player standing. Skill-based matchmaking keeps every match competitive.",
    features: [
      "Shrinking world border",
      "Loot tiers & supply drops",
      "Skill-based matchmaking",
      "Solo, duo & squad modes",
    ],
    color: "text-lavender",
    bgColor: "bg-lavender/10",
    borderHover: "hover:border-lavender/40",
    shadowHover: "hover:shadow-[0_0_30px_rgba(139,124,200,0.15)]",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export default function GamemodeCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {gamemodes.map((mode, i) => (
        <motion.article
          key={mode.title}
          custom={i}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          whileHover={{ scale: 1.03 }}
          className={`group relative rounded-2xl border border-card-border bg-card/60 p-8 backdrop-blur-sm transition-all duration-300 ${mode.borderHover} ${mode.shadowHover}`}
        >
          <div
            className={`mb-4 inline-flex rounded-xl ${mode.bgColor} p-3 ${mode.color}`}
          >
            {mode.icon}
          </div>
          <h3 className="mb-3 text-xl font-bold text-foreground">
            {mode.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-muted">
            {mode.description}
          </p>
          <ul className="space-y-1.5">
            {mode.features.map((feature) => (
              <li
                key={feature}
                className={`flex items-center gap-2 text-xs ${mode.color}`}
              >
                <span className="inline-block h-1 w-1 rounded-full bg-current" />
                <span className="text-muted">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  );
}
