import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sarlabs.net"),
  title: {
    default: "SarLabs — Minecraft Lifesteal, Gens & Battle Royale Server",
    template: "%s | SarLabs",
  },
  description:
    "Join SarLabs, the ultimate Minecraft server network featuring Lifesteal SMP, Generators, and high-stakes Hoplite Battle Royale. Play now at sarlabs.minehut.com",
  keywords: [
    "Minecraft Lifesteal Server",
    "Best Minecraft Gens Server",
    "Minecraft Battle Royale",
    "Minecraft SMP",
    "Minecraft Lifesteal SMP",
    "Minecraft Generators Server",
    "SarLabs Minecraft",
    "Minecraft PvP Server",
    "Minecraft Network",
    "Minecraft Lifesteal heart stealing",
    "Minecraft generator tycoon",
    "Minecraft BR last man standing",
    "Minecraft custom enchants server",
    "Minecraft survival PvP",
    "best Minecraft server 2025",
    "Minecraft ranked PvP",
    "sarlabs.minehut.com",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sarlabs.net",
    siteName: "SarLabs",
    title: "SarLabs — Survive. Grind. Dominate.",
    description:
      "The ultimate Minecraft network featuring Lifesteal, Gens, and high-stakes Battle Royale. Join 1,000+ players at sarlabs.minehut.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SarLabs Minecraft Server Network",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SarLabs — Survive. Grind. Dominate.",
    description:
      "Join the ultimate Minecraft network. Lifesteal, Gens, and Battle Royale await.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
