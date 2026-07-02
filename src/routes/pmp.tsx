import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Clock,
  MonitorPlay,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { LeadForm } from "@/components/site/LeadForm";
import { TrustBand } from "@/components/site/TrustBand";
import { TestimonialsStrip } from "@/components/site/TestimonialsStrip";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/pmp")({
  component: Page,
  head: () => ({
    meta: [
      { title: "PMP Certification Bootcamp — ANEXAS" },
      { name: "description", content: "A PMI-aligned executive PMP bootcamp with 95%+ first-attempt success rate. Live-led. Mock-exam intensive. India, GCC and online." },
      { property: "og:title", content: "PMP Certification — ANEXAS" },
      { property: "og:description", content: "PMI-aligned bootcamp with 95%+ first-attempt success rate. Live-led. Mock-exam intensive." },
      { property: "og:url", content: "/pmp" },
    ],
    links: [{ rel: "canonical", href: "/pmp" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      {/* Executive hero */}
      <section className="relative overflow-hidden gradient-navy text-primary-foreground">
        <div className="absolute inset-0 -z-0 opacity-[0.06] [background-image:radial-gradient(oklch(1_0_0/0.6)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" /> PMI-aligned · 35 contact hours
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              PMP for professionals who intend to <span className="text-gradient-gold">lead programs</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/75">
              Live-led executive bootcamp. Predictive, agile and hybrid — mapped to the current PMI
              Exam Content Outline. 95%+ first-attempt success across India, the GCC and online.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold" /> 5 weekends</span>
              <span className="inline-flex items-center gap-1.5"><MonitorPlay className="h-4 w-4 text-gold" /> Live · Online + on-site</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-gold" /> Monthly cohorts</span>
              <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold text-gold" /> 4.9/5</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#lead" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground hover:opacity-95">
                Reserve executive seat <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://wa.me/919008665253" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                Talk to PMP advisor
              </a>
            </div>
          </div>
          <aside id="lead" className="lg:col-span-5">
            <LeadForm />
          </aside>
        </div>
      </section>

      <TrustBand />

      {/* Salary progression */}
      <section className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Salary progression</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">
              PMP is the highest-ROI project management credential — globally.
            </h2>
            <p className="mt-4 text-muted-foreground">
              PMI's own compensation survey shows a 33% median salary premium for PMP holders vs.
              non-certified peers. In India and the GCC the gap is often larger.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { role: "Project Coordinator", range: "₹6–10 LPA" },
              { role: "Project Manager", range: "₹15–28 LPA" },
              { role: "Sr. Project Manager", range: "₹28–48 LPA" },
              { role: "Programme Director", range: "₹50–95 LPA" },
            ].map((s) => (
              <div key={s.role} className="rounded-2xl border border-border/70 bg-card p-6">
                <Briefcase className="h-5 w-5 text-gold" />
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.role}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-foreground">{s.range}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PMI alignment */}
      <section className="container-page mt-24">
        <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm md:p-12">
          <p className="eyebrow">PMI alignment</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">100% mapped to the current PMI Exam Content Outline</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { d: "42%", t: "People", body: "Leading teams, conflict, coaching, virtual collaboration." },
              { d: "50%", t: "Process", body: "Predictive · agile · hybrid delivery, planning, execution." },
              { d: "8%", t: "Business Environment", body: "Strategy, compliance, benefits realisation." },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl bg-secondary p-6">
                <p className="font-display text-4xl font-semibold text-foreground">{s.d}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary">{s.t}</p>
                <p className="mt-3 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="container-page mt-24 grid gap-10 lg:grid-cols-2">
        {[
          { t: "35 PMI contact hours certificate", d: "Fulfil the PMP eligibility requirement — issued the day you complete the bootcamp." },
          { t: "8 full-length mock exams", d: "Timed, adaptive and reviewed with your instructor. Our alumni score 15+ points above their first attempt after mocks." },
          { t: "Exam application coaching", d: "We help you write, review and submit your PMI application — including experience narratives." },
          { t: "Lifetime alumni access", d: "Free re-attendance of any future PMP cohort until you clear the exam. Plus updates when PMI changes the ECO." },
        ].map((x) => (
          <div key={x.t} className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-6">
            <BadgeCheck className="mt-0.5 h-6 w-6 flex-none text-gold" />
            <div>
              <p className="font-display text-lg font-semibold text-foreground">{x.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Trainer */}
      <section className="container-page mt-24">
        <div className="grid gap-10 rounded-3xl border border-border/70 bg-secondary/40 p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.14_0.04_260)] font-display text-6xl font-semibold text-primary-foreground">AS</div>
          </div>
          <div className="lg:col-span-8">
            <p className="eyebrow">Lead instructor</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">Amitabh Saxena, PMP · MBB</h2>
            <p className="mt-4 text-muted-foreground">Two decades of Fortune-listed programme delivery. Board-level advisor to transformation offices in India and the GCC. Every ANEXAS PMP cohort is personally facilitated or reviewed by him.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Users, k: "8,400+", v: "PMP alumni" },
                { icon: Target, k: "95%+", v: "First-attempt pass" },
                { icon: TrendingUp, k: "33%", v: "Median PMP pay premium" },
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

      <TestimonialsStrip
        eyebrow="PMP alumni"
        title="From bootcamp to boardroom"
        items={[
          { quote: "The mock exams broke me down and rebuilt me. Cleared on the first attempt with above-target on all domains.", name: "James O'Neill", role: "Programme Director · Dubai" },
          { quote: "The best PMP prep I've seen in 15 years of L&D — because Amitabh actually runs programmes for a living.", name: "Vikas Sharma", role: "Head of PMO · Bengaluru" },
          { quote: "Application coaching alone was worth the fee. Passed at first attempt while running a live transformation.", name: "Layla Kassab", role: "Sr. Project Manager · Doha" },
        ]}
      />

      <section className="container-page mt-24">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground">PMP questions, answered</h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {[
            { q: "Am I eligible for the PMP exam?", a: "Bachelor's degree + 36 months of leading projects + 35 contact hours (we provide these). Alternatively, high-school diploma + 60 months of experience." },
            { q: "How long does the bootcamp run?", a: "5 weekends of intensive live sessions plus 4–6 weeks of mock exams and mentoring." },
            { q: "Are corporate cohorts available?", a: "Yes — private cohorts of 12+ can be delivered on-site across India and the GCC." },
            { q: "Do you cover Agile and hybrid delivery?", a: "Fully. 50% of the current PMI ECO is process, blending predictive, agile and hybrid." },
          ].map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border/70 bg-card p-5 open:shadow-elevated">
              <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-semibold text-foreground marker:hidden">
                {f.q}
                <span className="mt-0.5 text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaSection eyebrow="Enrol · PMP" title="Book a PMP strategy call" body="15 minutes. Eligibility check, application coaching preview and cohort dates." />
    </SiteChrome>
  );
}