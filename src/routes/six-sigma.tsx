import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Gift,
  MonitorPlay,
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

export const Route = createFileRoute("/six-sigma")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Lean Six Sigma Certification (Yellow → MBB) — ANEXAS" },
      { name: "description", content: "The globally recognised Six Sigma roadmap — Yellow, Green, Black and Master Black Belt. Live-led by Master Trainer Amitabh Saxena. Free Yellow Belt workshop." },
      { property: "og:title", content: "Lean Six Sigma Certification — ANEXAS" },
      { property: "og:description", content: "Yellow → MBB roadmap with real project mentorship. Live-led. Globally accredited. Free Yellow Belt workshop." },
      { property: "og:url", content: "/six-sigma" },
    ],
    links: [{ rel: "canonical", href: "/six-sigma" }],
  }),
});

const BELTS = [
  { belt: "Yellow Belt", tag: "Free Workshop", tagStyle: "bg-gold text-gold-foreground", duration: "2-day intensive", price: "Complimentary", desc: "Foundation in DMAIC, process thinking and the language of quality. Ideal first step for professionals and hiring teams.", topics: ["DMAIC overview", "Process mapping basics", "7 QC tools intro", "Team charter"] },
  { belt: "Green Belt", tag: "Most Popular", tagStyle: "bg-primary text-primary-foreground", duration: "6 weekends", price: "Certification cohort", desc: "Lead departmental projects. Build the statistical toolkit that most Green Belts in industry are actually missing.", topics: ["Full DMAIC playbook", "Minitab hands-on", "Hypothesis testing", "Live capstone project"] },
  { belt: "Black Belt", tag: "Advanced", tagStyle: "bg-secondary text-secondary-foreground", duration: "10 weekends", price: "Certification cohort", desc: "Cross-functional transformation. Statistical rigour. Financial validation. Coaching Green Belts.", topics: ["DoE & Regression", "MSA & Cp/Cpk", "Change management", "Enterprise capstone"] },
  { belt: "Master Black Belt", tag: "Leadership", tagStyle: "border border-border text-foreground", duration: "Fellowship", price: "Application only", desc: "Deploy Six Sigma at enterprise scale. Coach Black Belts. Shape strategy. Consulting-track credential.", topics: ["Deployment strategy", "Program governance", "Coach & mentor BBs", "Client-facing consulting"] },
];

function Page() {
  return (
    <SiteChrome>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.95_0.03_85_/_0.4),transparent_70%)]" />
        <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              Lean Six Sigma · Yellow → Master Black Belt
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
              The Six Sigma certification <span className="text-gradient-gold">Fortune 500 quality leaders</span> chose first.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Live-led by Master Trainer Amitabh Saxena. IASSC & CSSC-aligned. Real capstone
              projects on your business problem. India · Dubai · Riyadh · Online cohorts.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-foreground/80">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold" /> 6 weekends (GB)</span>
              <span className="inline-flex items-center gap-1.5"><MonitorPlay className="h-4 w-4 text-gold" /> Live online + on-site</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-gold" /> New cohort every month</span>
              <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 fill-gold text-gold" /> 4.9/5 · 12,400+ reviews</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#lead" className="inline-flex items-center gap-2 rounded-full gradient-navy px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elevated">
                Reserve my seat <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#yellow" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary">
                <Gift className="h-4 w-4 text-gold" /> Free Yellow Belt workshop
              </a>
            </div>
          </div>
          <aside id="lead" className="lg:col-span-5">
            <LeadForm />
          </aside>
        </div>
      </section>

      <TrustBand />

      {/* Career growth */}
      <section className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Career growth</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">
              Six Sigma is the credential that hiring managers actually filter for.
            </h2>
            <p className="mt-4 text-muted-foreground">
              85% of Fortune 500 companies use Six Sigma. Certified Green and Black Belts are
              consistently among the top 10 highest-paid mid-career roles in India, the GCC and
              North America.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: BriefcaseBusiness, k: "3.4×", v: "Interview call-back rate for Black Belts (industry survey)" },
              { icon: TrendingUp, k: "+42%", v: "Median compensation lift within 24 months of GB certification" },
              { icon: Building2, k: "Top 12", v: "Global roles where Six Sigma is a listed pre-requisite" },
              { icon: Target, k: "USD 1M+", v: "Average annual savings a certified BB delivers per project" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-border/70 bg-card p-6">
                <s.icon className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-2xl font-semibold text-foreground">{s.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salary progression */}
      <section className="container-page mt-24">
        <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-sm md:p-12">
          <p className="eyebrow">Salary growth</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">
            Certification-linked earning potential
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { role: "Yellow Belt", range: "₹6–10 LPA · AED 90–140K" },
              { role: "Green Belt", range: "₹12–22 LPA · AED 180–280K" },
              { role: "Black Belt", range: "₹25–45 LPA · AED 320–480K" },
              { role: "Master Black Belt", range: "₹50–95 LPA · AED 600K+" },
            ].map((s) => (
              <div key={s.role} className="rounded-2xl bg-secondary p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.role}</p>
                <p className="mt-2 font-display text-xl font-semibold text-foreground">{s.range}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning roadmap - Belts */}
      <section id="yellow" className="container-page mt-24">
        <p className="eyebrow">Learning roadmap</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          Yellow → Green → Black → Master Black Belt
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A structured, stackable path. Each belt builds on the last with live mentorship, real
          project work, and international certification exams.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {BELTS.map((b, i) => (
            <div key={b.belt} className={`relative rounded-3xl border p-7 shadow-sm ${i === 0 ? "border-gold bg-gradient-to-br from-[oklch(0.98_0.03_85)] to-card" : "border-border/70 bg-card"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${b.tagStyle}`}>{b.tag}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">{b.belt}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{b.duration} · {b.price}</p>
                </div>
                <span className="font-display text-2xl font-bold text-foreground/30">0{i + 1}</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{b.desc}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-foreground/80">
                {b.topics.map((t) => (
                  <li key={t} className="inline-flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-none text-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum */}
      <section className="container-page mt-24">
        <p className="eyebrow">Curriculum</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">Inside the Black Belt cohort</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { m: "Module 01", t: "Define", items: ["Business case & VOC", "Project charter", "Stakeholder mapping"] },
            { m: "Module 02", t: "Measure", items: ["Data collection plan", "MSA & Gauge R&R", "Baseline Cp/Cpk"] },
            { m: "Module 03", t: "Analyze", items: ["Root cause analysis", "Hypothesis testing", "Regression basics"] },
            { m: "Module 04", t: "Improve", items: ["Design of Experiments", "Pilot & pilot-scale", "Financial validation"] },
            { m: "Module 05", t: "Control", items: ["SPC & control charts", "Standardisation", "Handover to process owner"] },
            { m: "Module 06", t: "Leadership", items: ["Coaching Green Belts", "Change management", "Program governance"] },
          ].map((s) => (
            <div key={s.m} className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              <span className="text-xs font-semibold text-gold">{s.m}</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">{s.t}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {s.items.map((it) => <li key={it} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-none text-primary" /> {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Trainer */}
      <TrainerBlock />

      {/* Projects */}
      <section className="container-page mt-24">
        <p className="eyebrow">Real projects</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">Capstones our alumni have delivered</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { org: "Global BFSI leader", stat: "USD 4.2M", d: "Loan disbursement cycle reduced from 11 to 4 days via DMAIC." },
            { org: "Tertiary hospital · KSA", stat: "31%", d: "Reduction in ED patient wait time using Lean flow redesign." },
            { org: "Fortune 500 IT services", stat: "97%", d: "Automation ticket compliance up from 62% — Green Belt project." },
          ].map((c) => (
            <div key={c.org} className="rounded-2xl border border-border/70 bg-card p-6">
              <span className="text-xs font-semibold text-gold">{c.org}</span>
              <p className="mt-3 font-display text-3xl font-semibold text-foreground">{c.stat}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certification & Companies */}
      <section className="container-page mt-24 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow">Certification</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Globally recognised & accredited</h2>
          <ul className="mt-6 space-y-3">
            {["IASSC & CSSC aligned examinations", "PMI PDUs for Black Belt & MBB tracks", "Digital badge for LinkedIn verification", "Lifetime alumni access to updates"].map((x) => (
              <li key={x} className="flex items-start gap-3 text-sm text-foreground/85">
                <BadgeCheck className="mt-0.5 h-4 w-4 flex-none text-gold" /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <p className="eyebrow">Companies hiring</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Where our alumni work</h2>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {["Tata Steel", "Wipro", "Infosys", "L&T", "Aramco", "Emirates", "Cleveland Clinic", "HDFC", "Almarai", "Reliance", "Etihad", "Aster DM"].map((n) => (
              <div key={n} className="grid h-14 place-items-center rounded-lg border border-border/70 bg-card text-center text-xs font-semibold text-foreground/60">
                {n}
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsStrip
        eyebrow="Alumni voices"
        title="From cohort to career move"
      />

      {/* FAQs */}
      <section className="container-page mt-24">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground">Frequently asked</h2>
        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          {[
            { q: "Is the Yellow Belt workshop really free?", a: "Yes — a 2-day live workshop with no card required. It is designed as your first exposure to Six Sigma thinking." },
            { q: "Do I need a maths or statistics background?", a: "No. We teach the statistical toolkit from first principles using Minitab. Comfort with Excel is enough to start." },
            { q: "Is this recognised internationally?", a: "Yes. Our curriculum is aligned to IASSC and CSSC standards and the digital badge is verifiable on LinkedIn." },
            { q: "How is the project evaluated?", a: "Your Master Black Belt mentor reviews charter, tollgates, statistical analysis and financial validation before certification." },
            { q: "Are corporate cohorts available?", a: "Yes — private cohorts of 15+ can be delivered on-site or virtually across India and the GCC." },
            { q: "What if I miss a live session?", a: "Every session is recorded and available for lifetime access. You can also attend the same session in another cohort." },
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

      <CtaSection eyebrow="Enrol · Six Sigma" title="Speak with a Six Sigma advisor" body="Get syllabus, next cohort dates and corporate pricing within one business day." />
    </SiteChrome>
  );
}

function TrainerBlock() {
  return (
    <section className="container-page mt-24">
      <div className="grid gap-10 rounded-3xl border border-border/70 bg-secondary/40 p-8 md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.14_0.04_260)] font-display text-6xl font-semibold text-primary-foreground">AS</div>
        </div>
        <div className="lg:col-span-8">
          <p className="eyebrow">Founder & Master Trainer</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">Amitabh Saxena</h2>
          <p className="mt-4 text-muted-foreground">Master Black Belt, PMP, CPHQ — one of Asia's most sought-after quality and transformation trainers. Two decades of Fortune-listed consulting engagements poured back into every ANEXAS Six Sigma cohort.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { icon: Users, k: "500K+", v: "Learners mentored" },
              { icon: ClipboardCheck, k: "USD 100M+", v: "Client savings delivered" },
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
  );
}