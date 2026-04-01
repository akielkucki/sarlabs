import Navbar from "./components/Navbar";
import HeroCopier from "./components/HeroCopier";
import PlayerCount from "./components/PlayerCount";
import GamemodeCards from "./components/GamemodeCards";
import GamemodeDetails from "./components/GamemodeDetails";
import StoreCTA from "./components/StoreCTA";
import Footer from "./components/Footer";
import Image from "next/image";

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src="/hero.jpg"
        alt="SarLabs Minecraft server — ethereal landscape with stepped pyramid"
        className="object-cover"
        fill
        preload
        sizes="100vw"
      />
      {/* Dark gradient overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      <div className="absolute inset-0 bg-background/30" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-16">
          <HeroBackground />

          <div className="relative z-10 flex flex-col items-center gap-8 text-center">
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block text-foreground drop-shadow-lg">
                Survive. Grind.
              </span>
              <span className="block bg-gradient-to-r from-rose via-accent to-lavender bg-clip-text text-transparent animate-gradient drop-shadow-lg">
                Dominate.
              </span>
            </h1>

            <p className="max-w-xl text-lg text-foreground/80 sm:text-xl drop-shadow-md">
              Join the ultimate Minecraft network featuring Lifesteal, Gens, and
              high-stakes Battle Royale.
            </p>

            <HeroCopier />
            <PlayerCount />
          </div>
        </section>

        {/* Gamemodes Overview */}
        <section
          id="gamemodes"
          className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
        >
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Choose Your Path
            </h2>
            <p className="mt-3 text-muted">
              Three unique Minecraft gamemodes. One legendary server network.
            </p>
          </div>

          <GamemodeCards />
        </section>

        {/* Detailed Gamemode Sections (keyword-rich) */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <GamemodeDetails />
        </section>

        {/* Store CTA Section */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <StoreCTA />
        </section>
      </main>

      <Footer />
    </>
  );
}
