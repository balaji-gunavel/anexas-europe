import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  HeartPulse,
  Hospital,
  MonitorPlay,
  ShieldCheck,
  Stethoscope,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { LeadForm } from "@/components/site/LeadForm";
import { TrustBand } from "@/components/site/TrustBand";
import { TestimonialsStrip } from "@/components/site/TestimonialsStrip";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/cphq")({
  component: Page,
  head: () => ({
    meta: [
      { title: "CPHQ Certification for Healthcare Quality Leaders — ANEXAS" },
      { name: "description", content: "NAHQ-aligned CPHQ preparation from the region's most trusted faculty. Hospital cohorts across India, UAE, Saudi Arabia, Qatar and Oman." },
      { property: "og:title", content: "CPHQ Certification — ANEXAS" },
      { property: "og:description", content: "NAHQ-aligned prep. Hospital-focused. Live cohorts across MENA. Led by Master Trainer Amitabh Saxena." },
      { property: "og:url", content: "/cphq" },
    ],
    links: [{ rel: "canonical", href: "/cphq" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <section className="relative overflow-hidden bg-gradient-to-br from-[oklch(0.98_0.02_220)] via-background to-background">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-medical/30 bg-white/70 px-3 py-1.5 text-xs font-medium text-medical backdrop-blur">
              <HeartPulse className="h-3.5 w-3.5" /> Certified Professional in Healthcare Quality
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              The certification hospital quality leaders trust.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              ANEXAS is the region's most trusted CPHQ faculty. NAHQ-aligned prep, hospital-first
              case studies, and cohorts inside JCI-accredited institutions across the GCC and India.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-foreground/80">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-medical" /> 8 weeks</span>
              <span className="inline-flex items-center gap-1.5"><Hospital className="h-4 w-4 text-medical" /> Hospital cohorts</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-medical" /> NAHQ blueprint</span>
              <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold text-gold" /> 4.9/5</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#lead" className="inline-flex items-center gap-2 rounded-full gradient-navy px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elevated">
                Book my CPHQ seat <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://wa.me/919008665253" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary">
                Talk to healthcare advisor
              </a>
            </div>
          </div>
          <aside id="lead" className="lg:col-span-5">
            <LeadForm />
          </aside>
        </div>
      </section>

      <TrustBand />

      {/* Hospital partners */}
      <section className="container-page mt-20">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Cohorts inside leading hospital systems
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
          {["Cleveland Clinic", "Aster DM", "Apollo", "Manipal", "King Faisal", "NMC Royal"].map((n) => (
            <div key={n} className="grid h-14 place-items-center text-center font-display text-sm font-semibold text-foreground/50">
              {n}
            </div>
          ))}
        </div>
      </section>

      {/* Healthcare career progression */}
      <section className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Career progression</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">
              CPHQ opens the leadership track in healthcare quality.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From Quality Coordinator to Director of Quality — CPHQ is the credential JCI-accredited
              hospitals list first when hiring quality leaders across India and the GCC.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ol className="space-y-3">
              {[
                { role: "Quality Coordinator", detail: "Entry → mid role · patient safety, audits, indicators" },
                { role: "Quality Manager", detail: "Mid → senior · JCI/NABH surveys, RCA, risk management" },
                { role: "Head of Quality", detail: "Senior · department leadership, board reporting" },
                { role: "Director of Quality / CQO", detail: "Executive · system-wide governance, patient safety strategy" },
              ].map((s, i) => (
                <li key={s.role} className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-5">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-medical/10 font-display text-sm font-semibold text-medical">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-foreground">{s.role}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Certification value */}
      <section className="container-page mt-24">
        <div className="rounded-3xl bg-gradient-to-br from-[oklch(0.24_0.06_258)] to-[oklch(0.35_0.08_220)] p-8 text-primary-foreground md:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Certification value</p>
          <h2 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Why CPHQ, and why now</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: BadgeCheck, t: "NAHQ credential", d: "The only globally recognised certification exclusively for healthcare quality professionals." },
              { icon: TrendingUp, t: "30–45% pay lift", d: "Median compensation lift within 18 months of certification in India and the GCC." },
              { icon: Building2, t: "Preferred by JCI hospitals", d: "Directly listed as pre-requisite by hospital groups pursuing JCI or NABH accreditation." },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl bg-white/[0.06] p-6 backdrop-blur">
                <x.icon className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-lg font-semibold text-white">{x.t}</p>
                <p className="mt-1 text-sm text-white/70">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="container-page mt-24">
        <p className="eyebrow">Curriculum</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">NAHQ exam blueprint · fully covered</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Quality Leadership & Integration", items: ["Strategic planning", "Governance & policy", "Change leadership"] },
            { t: "Performance & Process Improvement", items: ["PDSA · Lean · Six Sigma in healthcare", "Indicator design", "Benchmarking"] },
            { t: "Population Health & Care Transitions", items: ["Care coordination", "Health equity", "Community health"] },
            { t: "Health Data Analytics", items: ["Data collection & validation", "Statistical analysis", "Dashboards & reporting"] },
            { t: "Patient Safety", items: ["RCA & FMEA", "High-reliability organisations", "Safety culture assessment"] },
            { t: "Regulatory & Accreditation", items: ["JCI · NABH · CBAHI", "Survey readiness", "Corrective action planning"] },
          ].map((m) => (
            <div key={m.t} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              <Stethoscope className="h-5 w-5 text-medical" />
              <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{m.t}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {m.items.map((it) => <li key={it} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-none text-medical" /> {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Trainer */}
      <section className="container-page mt-24">
        <div className="grid gap-10 rounded-3xl border border-border/70 bg-secondary/40 p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-gradient-to-br from-medical to-primary font-display text-6xl font-semibold text-primary-foreground">AS</div>
          </div>
          <div className="lg:col-span-8">
            <p className="eyebrow">Faculty</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">Amitabh Saxena — Master Trainer</h2>
            <p className="mt-4 text-muted-foreground">
              Master Black Belt, CPHQ and PMP. Has personally trained more than 12,000 healthcare
              quality professionals across MENA. Consulting engagements include JCI accreditation
              readiness at multiple tertiary care hospitals.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["CPHQ", "MBB", "PMP", "NAHQ member", "JCI reviewer network"].map((t) => (
                <span key={t} className="rounded-full border border-border bg-background px-3 py-1 font-medium text-foreground/70">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialsStrip
        eyebrow="Healthcare voices"
        title="Trusted by hospital quality leaders"
        items={[
          { quote: "Cleared CPHQ on first attempt. The mock exams were harder than the real thing — exactly what I needed.", name: "Ms. Priya Ramanathan", role: "Quality Manager · Chennai" },
          { quote: "We enrolled 42 leaders as a hospital cohort. ROI showed up in our next JCI mock survey.", name: "Dr. Fatima Al-Rashid", role: "CEO · Riyadh" },
          { quote: "As a physician moving to quality, I needed the vocabulary and frameworks. ANEXAS delivered both.", name: "Dr. Ahmed Nasser", role: "Consultant Physician · Doha" },
        ]}
      />

      {/* FAQs */}
      <section className="container-page mt-24">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground">Common questions</h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {[
            { q: "Am I eligible to sit for CPHQ?", a: "You need at least 2 years of experience in healthcare quality. We help you evaluate your eligibility during your advisory call." },
            { q: "Is this recognised by JCI-accredited hospitals?", a: "Yes. CPHQ is the credential most JCI-track hospitals list first when hiring quality leaders in the GCC." },
            { q: "Can my hospital sponsor a private cohort?", a: "Absolutely — private cohorts of 15+ can be delivered on-site, with case studies tailored to your unit." },
            { q: "What is the exam pass rate for ANEXAS learners?", a: "We consistently deliver 90%+ first-attempt success across our public and hospital cohorts." },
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

      <CtaSection eyebrow="Enrol · CPHQ" title="Book a CPHQ advisory call" body="15 minutes. Get eligibility check, next cohort dates and hospital-cohort pricing." />
    </SiteChrome>
  );
}