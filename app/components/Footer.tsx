import Link from "next/link";

const socialLinks = [
  { label: "Discord", href: "https://discord.gg/sarlabs" },
  { label: "Twitter", href: "https://twitter.com/sarlabs" },
  { label: "YouTube", href: "https://youtube.com/@sarlabs" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          {/* Logo */}
          <Link href="/" className="text-lg font-bold tracking-tight">
            <span className="text-accent">Sar</span>
            <span className="text-foreground">Labs</span>
          </Link>

          {/* Social Links */}
          <div className="flex gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-muted/60 hover:text-muted transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Copyright & Disclaimer */}
          <div className="space-y-2">
            <p className="text-xs text-muted/60">
              &copy; {new Date().getFullYear()} SarLabs. All rights reserved.
            </p>
            <p className="text-xs text-muted/40 max-w-md">
              Not an official Minecraft product. Not approved by or associated
              with Mojang or Microsoft.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
