import { Users, Award, Globe2, ShieldCheck } from "lucide-react";

const items = [
  { icon: Users, k: "500,000+", v: "Professionals trained" },
  { icon: Award, k: "20+", v: "Years of excellence" },
  { icon: Globe2, k: "30+", v: "Countries served" },
  { icon: ShieldCheck, k: "12+", v: "International accreditations" },
];

export function TrustBand({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <section
      className={
        dark
          ? "gradient-navy text-primary-foreground"
          : "border-y border-border/70 bg-[oklch(0.98_0.008_250)]"
      }
    >
      <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4 md:py-12">
        {items.map((it) => (
          <div key={it.v} className="flex items-start gap-3">
            <span
              className={`grid h-10 w-10 flex-none place-items-center rounded-xl ${
                dark ? "bg-white/10 text-gold" : "bg-accent text-primary"
              }`}
            >
              <it.icon className="h-5 w-5" />
            </span>
            <div>
              <p
                className={`font-display text-xl font-semibold md:text-2xl ${
                  dark ? "text-white" : "text-foreground"
                }`}
              >
                {it.k}
              </p>
              <p className={`mt-0.5 text-xs ${dark ? "text-white/70" : "text-muted-foreground"}`}>
                {it.v}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}