"use client";

import { motion } from "motion/react";
import {
  Heart,
  Swords,
  Pickaxe,
  TrendingUp,
  Shield,
  Target,
  Users,
  Zap,
  Trophy,
  Gem,
  Timer,
  Crown,
} from "lucide-react";
import type { ReactNode } from "react";

interface Feature {
  icon: ReactNode;
  title: string;
  description: string;
}

interface GamemodeDetail {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  description: string;
  features: Feature[];
  accentColor: string;
  gradientFrom: string;
}

const gamemodeDetails: GamemodeDetail[] = [
  {
    id: "lifesteal",
    badge: "Most Popular",
    badgeColor: "bg-rose/10 text-rose border-rose/20",
    title: "Lifesteal SMP",
    subtitle: "The Best Minecraft Lifesteal Server — Steal Hearts or Die Trying",
    description:
      "SarLabs Lifesteal SMP redefines Minecraft survival PvP. Every kill steals a heart from your opponent and adds it to your health bar. Lose all your hearts and face a server ban until the next season. With custom enchants, craftable heart items, and a player-driven economy, our Lifesteal server delivers the highest-stakes Minecraft SMP experience you can find.",
    features: [
      {
        icon: <Heart className="h-5 w-5" />,
        title: "Heart Stealing Mechanic",
        description:
          "Kill players to permanently steal their hearts. Stack up to 20 hearts or craft heart items to trade and bank your health safely.",
      },
      {
        icon: <Swords className="h-5 w-5" />,
        title: "Custom Enchants & Gear",
        description:
          "Over 30 custom enchantments add depth to Minecraft PvP combat. Build unique loadouts with abilities like Lifesteal, Venom, and Ragnarok.",
      },
      {
        icon: <Users className="h-5 w-5" />,
        title: "Clans & Alliances",
        description:
          "Form clans, claim territory, and wage war against rival factions. Coordinated clan PvP earns bonus rewards each season.",
      },
      {
        icon: <Trophy className="h-5 w-5" />,
        title: "Seasonal Leaderboards",
        description:
          "Compete for the top spot on kill, heart, and wealth leaderboards. Season winners earn exclusive tags and store rewards.",
      },
    ],
    accentColor: "text-rose",
    gradientFrom: "from-rose/5",
  },
  {
    id: "gens",
    badge: "Top Grind",
    badgeColor: "bg-peach/10 text-peach border-peach/20",
    title: "Generators (Gens)",
    subtitle: "Best Minecraft Gens Server — Build Your Generator Empire",
    description:
      "Our Minecraft Generators server is built for players who love the grind. Place generators on your island, watch them produce resources automatically, sell for in-game currency, and reinvest into higher-tier gens. With over 50 generator tiers, a prestige system, and a fully player-driven economy, SarLabs Gens is the most complete gen server available.",
    features: [
      {
        icon: <Pickaxe className="h-5 w-5" />,
        title: "50+ Generator Tiers",
        description:
          "Start with cobblestone generators and progress through coal, iron, gold, diamond, emerald, and beyond into rare custom tiers worth millions.",
      },
      {
        icon: <TrendingUp className="h-5 w-5" />,
        title: "Prestige & Rebirth",
        description:
          "Reset your progress for permanent multiplier boosts. Each prestige level unlocks new generator tiers and exclusive perks.",
      },
      {
        icon: <Gem className="h-5 w-5" />,
        title: "Player Economy & Trading",
        description:
          "Trade generators, sell resources on the auction house, and manipulate the market. The richest players dominate the leaderboard.",
      },
      {
        icon: <Zap className="h-5 w-5" />,
        title: "Automated Sell Systems",
        description:
          "Set up auto-sell chests and hoppers to maximize your income while AFK. Optimize your island layout for peak efficiency.",
      },
    ],
    accentColor: "text-peach",
    gradientFrom: "from-peach/5",
  },
  {
    id: "battleroyale",
    badge: "High Stakes",
    badgeColor: "bg-lavender/10 text-lavender border-lavender/20",
    title: "Hoplite Battle Royale",
    subtitle: "Minecraft Battle Royale — Drop In, Gear Up, Fight to the Death",
    description:
      "Hoplite is SarLabs' original Minecraft Battle Royale gamemode. Up to 60 players drop into hand-crafted arenas, scavenge tiered loot, and fight inside a shrinking world border. With skill-based matchmaking, ranked seasons, and solo/duo/squad modes, Hoplite delivers a competitive BR experience built for Minecraft PvP players.",
    features: [
      {
        icon: <Target className="h-5 w-5" />,
        title: "Skill-Based Matchmaking",
        description:
          "Our ELO-based ranking system ensures fair matches. Climb from Bronze to Champion and compete against players at your skill level.",
      },
      {
        icon: <Shield className="h-5 w-5" />,
        title: "Tiered Loot & Supply Drops",
        description:
          "Common, rare, epic, and legendary loot tiers. Supply drops mid-match contain the best gear — fight for them or avoid the chaos.",
      },
      {
        icon: <Timer className="h-5 w-5" />,
        title: "Fast-Paced Matches",
        description:
          "Matches last 10–15 minutes with an aggressive border shrink. No camping, no stalling — pure Minecraft PvP action from drop to finish.",
      },
      {
        icon: <Crown className="h-5 w-5" />,
        title: "Ranked Seasons & Rewards",
        description:
          "Earn ranked points for wins and kills. Each season brings new maps, exclusive cosmetics, and leaderboard prizes.",
      },
    ],
    accentColor: "text-lavender",
    gradientFrom: "from-lavender/5",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const featureVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut" as const,
    },
  }),
};

export default function GamemodeDetails() {
  return (
    <div className="space-y-32">
      {gamemodeDetails.map((mode, modeIndex) => (
        <motion.section
          key={mode.id}
          id={mode.id}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className={`relative rounded-3xl border border-card-border bg-gradient-to-br ${mode.gradientFrom} to-transparent p-8 sm:p-12`}
        >
          {/* Badge */}
          <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${mode.badgeColor} mb-6`}
          >
            {mode.badge}
          </span>

          {/* Heading */}
          <h2
            className={`text-3xl font-bold tracking-tight sm:text-4xl ${mode.accentColor} mb-2`}
          >
            {mode.title}
          </h2>
          <h3 className="text-lg font-medium text-foreground/80 mb-4">
            {mode.subtitle}
          </h3>
          <p className="max-w-3xl text-muted leading-relaxed mb-10">
            {mode.description}
          </p>

          {/* Feature Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {mode.features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i}
                variants={featureVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex gap-4 rounded-xl border border-card-border/50 bg-card/40 p-5"
              >
                <div
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-card ${mode.accentColor}`}
                >
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      ))}
    </div>
  );
}
