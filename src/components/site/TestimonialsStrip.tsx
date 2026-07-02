import { Star } from "lucide-react";

const defaults = [
  {
    quote:
      "The Six Sigma Black Belt with ANEXAS was the single most valuable investment of my career. The mentorship on my capstone project alone paid back the fee ten times over.",
    name: "Rahul Menon",
    role: "Sr. Quality Manager, BFSI · Bengaluru",
  },
  {
    quote:
      "As a hospital CEO, I needed a CPHQ partner that understood JCI and NABH deeply. ANEXAS delivered — 42 of our leaders certified in one cohort.",
    name: "Dr. Fatima Al-Rashid",
    role: "CEO, Tertiary Care Hospital · Riyadh",
  },
  {
    quote:
      "Their PMP cohort is unlike any bootcamp I've seen. Live, intense, and taught by practitioners. Cleared on first attempt.",
    name: "James O'Neill",
    role: "Programme Director · Dubai",
  },
];

export function TestimonialsStrip({
  title = "What our alumni say",
  eyebrow = "Testimonials",
  items = defaults,
}: {
  title?: string;
  eyebrow?: string;
  items?: { quote: string; name: string; role: string }[];
}) {
  return (
    <section className="container-page mt-24">
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="hidden items-center gap-1 md:flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold text-gold" />
          ))}
          <span className="ml-2 text-sm text-muted-foreground">4.9 / 5 · 12,400+ reviews</span>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((t) => (
          <figure
            key={t.name}
            className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/85">
                "{t.quote}"
              </blockquote>
            </div>
            <figcaption className="mt-6 border-t border-border/70 pt-4">
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}