import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  primaryCta = { label: "Book a consultation", href: "/contact" },
  secondaryCta,
  tone = "light",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tone?: "light" | "navy";
  children?: React.ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? "gradient-navy text-primary-foreground" : ""
      }`}
    >
      {!dark && (
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.95_0.03_85_/_0.4),transparent_70%)]" />
      )}
      <div className="container-page py-16 md:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
              dark
                ? "border-white/20 bg-white/5 text-white/80"
                : "border-border/70 bg-background/60 text-foreground/70 backdrop-blur"
            }`}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            {eyebrow}
          </div>
          <h1
            className={`mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl ${
              dark ? "text-white" : "text-foreground"
            }`}
          >
            {title}
          </h1>
          <p
            className={`mt-5 max-w-2xl text-lg leading-relaxed ${
              dark ? "text-white/75" : "text-muted-foreground"
            }`}
          >
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={primaryCta.href}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-elevated ${
                dark
                  ? "bg-gold text-gold-foreground hover:opacity-95"
                  : "gradient-navy text-primary-foreground hover:opacity-95"
              }`}
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold ${
                  dark
                    ? "border-white/25 text-white hover:bg-white/10"
                    : "border-border bg-background text-foreground hover:bg-secondary"
                }`}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          {children && <div className="mt-10">{children}</div>}
        </div>
      </div>
    </section>
  );
}