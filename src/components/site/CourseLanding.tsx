import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  LineChart,
  MonitorPlay,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { LeadForm } from "./LeadForm";
import { TrustBand } from "./TrustBand";
import { TestimonialsStrip } from "./TestimonialsStrip";
import { CtaSection } from "./CtaSection";

export type CourseLandingProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  meta: { icon: React.ComponentType<{ className?: string }>; label: string }[];
  outcomes: string[];
  modules: { title: string; items: string[] }[];
  audience: string[];
  toolsOrTopics: { title: string; body: string }[];
  salary?: { role: string; range: string }[];
  faqs: { q: string; a: string }[];
};

export function CourseLanding(p: CourseLandingProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.95_0.03_85_/_0.4),transparent_70%)]" />
        <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {p.eyebrow}
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {p.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{p.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-foreground/80">
              {p.meta.map((m) => (
                <span key={m.label} className="inline-flex items-center gap-1.5">
                  <m.icon className="h-4 w-4 text-gold" /> {m.label}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#enrol"
                className="inline-flex items-center gap-2 rounded-full gradient-navy px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elevated"
              >
                Enrol now <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919008665253"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary"
              >
                Chat on WhatsApp
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
                <span className="ml-1 font-medium text-foreground">4.9/5</span>
              </div>
              <span>·</span>
              <span>Led by Master Trainer Amitabh Saxena</span>
            </div>
          </div>

          <aside id="enrol" className="lg:col-span-5">
            <LeadForm />
          </aside>
        </div>
      </section>

      <TrustBand />

      {/* Outcomes */}
      <section className="container-page mt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">What you gain</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Outcomes designed for career acceleration
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {p.outcomes.map((o) => (
              <li
                key={o}
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-primary" />
                <span className="text-sm text-foreground/85">{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Salary strip (optional) */}
      {p.salary && p.salary.length > 0 && (
        <section className="container-page mt-24">
          <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm md:p-12">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Salary trajectory</p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
                  Certification-linked earning potential
                </h2>
              </div>
              <TrendingUp className="hidden h-10 w-10 text-gold md:block" />
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.salary.map((s) => (
                <div key={s.role} className="rounded-2xl bg-secondary p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {s.role}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold text-foreground">
                    {s.range}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curriculum */}
      <section className="container-page mt-24">
        <p className="eyebrow">Curriculum</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          A structured learning roadmap
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {p.modules.map((m, i) => (
            <div
              key={m.title}
              className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
            >
              <span className="text-xs font-semibold text-gold">
                Module {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                {m.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {m.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-3.5 w-3.5 flex-none text-primary/70" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Audience + Tools */}
      <section className="container-page mt-24 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Who this is for</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
            Built for professionals who intend to lead
          </h2>
          <ul className="mt-6 space-y-3">
            {p.audience.map((a) => (
              <li key={a} className="flex items-start gap-3 text-sm text-foreground/85">
                <GraduationCap className="mt-0.5 h-4 w-4 flex-none text-primary" />
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {p.toolsOrTopics.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm"
              >
                <BadgeCheck className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-base font-semibold text-foreground">
                  {t.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer spotlight */}
      <section className="container-page mt-24">
        <div className="grid gap-10 rounded-3xl border border-border/70 bg-secondary/40 p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.14_0.04_260)] font-display text-6xl font-semibold text-primary-foreground">
              AS
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="eyebrow">Founder & Master Trainer</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">
              Amitabh Saxena
            </h2>
            <p className="mt-4 text-muted-foreground">
              Master Black Belt, PMP, CPHQ and one of Asia's most sought-after quality and
              transformation trainers. Two decades of Fortune-listed consulting engagements poured
              back into every ANEXAS classroom.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Users, k: "500K+", v: "Learners mentored" },
                { icon: LineChart, k: "USD 100M+", v: "Client savings delivered" },
                { icon: MonitorPlay, k: "1,200+", v: "Live cohorts led" },
              ].map((s) => (
                <div key={s.v} className="rounded-xl border border-border/70 bg-background p-4">
                  <s.icon className="h-4 w-4 text-gold" />
                  <p className="mt-2 font-display text-lg font-semibold text-foreground">{s.k}</p>
                  <p className="text-xs text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialsStrip />

      {/* FAQs */}
      <section className="container-page mt-24">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {p.faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border/70 bg-card p-5 open:shadow-elevated"
            >
              <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-semibold text-foreground marker:hidden">
                {f.q}
                <span className="mt-0.5 text-lg leading-none text-muted-foreground group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaSection
        eyebrow="Talk to an advisor"
        title="Ready to enrol or need a corporate cohort?"
        body="Free 15-minute consultation. Personalised roadmap. Corporate pricing available for teams of 5+."
      />
    </>
  );
}

export const defaultCourseMeta = [
  { icon: Clock, label: "12 weeks · live cohort" },
  { icon: MonitorPlay, label: "Live online + on-site" },
  { icon: CalendarDays, label: "Weekend & weekday batches" },
  { icon: Users, label: "Cohort of 25 max" },
];