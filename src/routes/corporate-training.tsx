import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarClock,
  ChevronRight,
  Cog,
  Factory,
  Globe2,
  HeartPulse,
  LineChart,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { LeadForm } from "@/components/site/LeadForm";
import { TrustBand } from "@/components/site/TrustBand";
import { LogoCloud } from "@/components/site/LogoCloud";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/corporate-training")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Corporate Training & Consulting — ANEXAS for Enterprises" },
      { name: "description", content: "Custom curricula, on-site delivery, Six Sigma deployments and executive cohorts across India and the GCC. Book a discovery call." },
      { property: "og:title", content: "Corporate Training — ANEXAS" },
      { property: "og:description", content: "For L&D, Quality and Transformation leaders. Measurable ROI, not attendance certificates." },
      { property: "og:url", content: "/corporate-training" },
    ],
    links: [{ rel: "canonical", href: "/corporate-training" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      {/* Hero — LinkedIn-ad style */}
      <section className="relative overflow-hidden gradient-navy text-primary-foreground">
        <div className="absolute inset-0 -z-0 opacity-[0.08] [background-image:radial-gradient(oklch(1_0_0/0.6)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80">
              <Building2 className="h-3.5 w-3.5 text-gold" /> For enterprise L&D, quality & transformation leaders
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              Enterprise capability building that pays for itself in the first quarter.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/75">
              We partner with L&D, Quality and Transformation leaders at Fortune-listed enterprises
              to design programmes that move business metrics — not just NPS.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#discovery" className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground hover:opacity-95">
                Book a discovery call <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/success-stories" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
                See client outcomes
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/60">Led by <span className="font-semibold text-gold">Amitabh Saxena</span> — Master Black Belt · PMP · CPHQ · 20+ years</p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Recent client outcomes</p>
              <ul className="mt-4 divide-y divide-white/10">
                {[
                  { org: "Middle East hospital group", stat: "31% ↓ patient wait time" },
                  { org: "Fortune 500 IT services", stat: "USD 4.2M savings — 1 year" },
                  { org: "GCC national oil major", stat: "1,200 engineers upskilled" },
                  { org: "Global BFSI leader", stat: "97% PMP first-attempt pass" },
                ].map((c) => (
                  <li key={c.org} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm text-white/80">{c.org}</span>
                    <span className="text-right text-sm font-semibold text-white">{c.stat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TrustBand />

      {/* Business challenges */}
      <section className="container-page mt-24">
        <p className="eyebrow">Business challenges we solve</p>
        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">The gap between training and business outcomes.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "L&D that doesn't move metrics", d: "Courses run, badges issued, no measurable business impact." },
            { t: "Quality programmes stuck at pilot", d: "Green Belts trained but Black Belt bench and MBB coaching missing." },
            { t: "PMO maturity plateau", d: "PMP holders in seats, but delivery consistency remains variable." },
            { t: "Accreditation gaps in healthcare", d: "JCI or NABH readiness stalled — need quality leadership at scale." },
            { t: "Data & AI talent shortage", d: "Business teams stuck on Excel while data teams sit in silos." },
            { t: "Executive alignment", d: "CXO cohorts needed to shape enterprise-wide operational excellence." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-border/70 bg-card p-6">
              <Target className="h-5 w-5 text-gold" />
              <p className="mt-3 font-display text-lg font-semibold text-foreground">{c.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Training + Consulting Solutions */}
      <section className="container-page mt-24 grid gap-12 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/70 bg-card p-8">
          <p className="eyebrow">Training solutions</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Custom cohorts, on-site or virtual</h2>
          <ul className="mt-6 space-y-3 text-sm text-foreground/85">
            {["Six Sigma Yellow → MBB deployments", "PMP & PgMP executive bootcamps", "CPHQ hospital cohorts", "Power BI & Python for business teams", "Applied AI / ML for enterprise leaders", "Executive & CXO immersives"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <ChevronRight className="h-4 w-4 text-primary" /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl gradient-navy p-8 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Consulting solutions</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white">Deployment, not just training</h2>
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            {["Enterprise Six Sigma deployment", "Lean transformation & VSM engagements", "PMO maturity & governance design", "Healthcare accreditation (JCI / NABH) readiness", "Data & AI operating-model design", "Change management & culture"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <ChevronRight className="h-4 w-4 text-gold" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries */}
      <section className="container-page mt-24">
        <p className="eyebrow">Industries served</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Where we've built capability</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: HeartPulse, t: "Healthcare & Hospitals" },
            { icon: Factory, t: "Manufacturing & Energy" },
            { icon: LineChart, t: "BFSI & Financial Services" },
            { icon: Cog, t: "IT Services & Consulting" },
            { icon: Briefcase, t: "Government & Public Sector" },
            { icon: Globe2, t: "Aviation, Retail & FMCG" },
          ].map((x) => (
            <div key={x.t} className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5">
              <x.icon className="h-5 w-5 text-gold" />
              <span className="font-display text-base font-semibold text-foreground">{x.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Client logos */}
      <section className="container-page mt-24">
        <LogoCloud label="Corporate clients across India and the GCC" />
      </section>

      {/* Case studies */}
      <section className="container-page mt-24">
        <p className="eyebrow">Case studies</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Proof, in numbers</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { org: "Tertiary hospital · KSA", stat: "31%", d: "Reduction in ED patient wait time via Lean flow redesign (12-week engagement)." },
            { org: "Fortune 500 IT services", stat: "USD 4.2M", d: "Annualised savings across 42 Six Sigma projects — 18-month deployment." },
            { org: "National oil major · GCC", stat: "1,200", d: "Engineers upskilled to Green Belt in 9 months across 6 refineries." },
          ].map((c) => (
            <div key={c.org} className="rounded-2xl border border-border/70 bg-card p-6">
              <span className="text-xs font-semibold text-gold">{c.org}</span>
              <p className="mt-3 font-display text-4xl font-semibold text-foreground">{c.stat}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology */}
      <section className="container-page mt-24">
        <p className="eyebrow">Training methodology</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">A 4-phase engagement model</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            { n: "01", t: "Diagnose", d: "Business-outcome workshop, capability audit, target KPIs." },
            { n: "02", t: "Design", d: "Cohort structure, curriculum tailoring, project pipeline." },
            { n: "03", t: "Deliver", d: "Live cohorts, live mentoring, tollgate reviews." },
            { n: "04", t: "Sustain", d: "MBB coaching bench, ROI dashboard, alumni activation." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-border/70 bg-card p-6">
              <span className="font-display text-3xl font-bold text-foreground/25">{s.n}</span>
              <p className="mt-2 font-display text-lg font-semibold text-foreground">{s.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROI */}
      <section className="container-page mt-24">
        <div className="rounded-3xl border border-border/70 bg-secondary/40 p-10 md:p-14">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">ROI</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">Every cohort ships a business case.</h2>
              <p className="mt-4 text-muted-foreground">Each learner leaves with a live project and a validated financial impact — reviewed by an MBB and your finance team.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: BarChart3, k: "5–12×", v: "Median ROI within 12 months" },
                { icon: Sparkles, k: "80%+", v: "Learner engagement — live" },
                { icon: ShieldCheck, k: "100%", v: "MBB-reviewed capstones" },
                { icon: Users, k: "500K+", v: "Learners trained lifetime" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl bg-background p-5 shadow-sm">
                  <s.icon className="h-5 w-5 text-gold" />
                  <p className="mt-3 font-display text-2xl font-semibold text-foreground">{s.k}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Amitabh */}
      <section className="container-page mt-24">
        <div className="grid gap-10 rounded-3xl gradient-navy p-8 text-primary-foreground md:p-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="grid aspect-square w-full max-w-xs place-items-center rounded-2xl bg-white/10 font-display text-6xl font-semibold text-white">AS</div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Founder & Master Trainer</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white md:text-4xl">Amitabh Saxena</h2>
            <p className="mt-4 text-white/75">Advises transformation offices at Fortune-listed enterprises. Personally reviews every corporate engagement — from proposal to sustain phase.</p>
          </div>
        </div>
      </section>

      {/* Discovery call form */}
      <section id="discovery" className="mt-24">
        <div className="container-page">
          <div className="grid gap-10 rounded-[2rem] border border-border/70 bg-card p-8 md:p-14 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Discovery call</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">Let's scope your programme in 30 minutes.</h2>
              <p className="mt-4 text-muted-foreground">Tell us about your team and objectives. We'll send a scoped proposal — cohort structure, timeline, investment and ROI model — within 48 hours.</p>
              <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                {["NDA on request", "No obligation", "Global delivery"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><CalendarClock className="h-4 w-4 text-primary" /> {x}</li>
                ))}
              </ul>
            </div>
            <LeadForm />
          </div>
        </div>
      </section>

      <CtaSection eyebrow="Speak to enterprise" title="Ready to build capability at scale?" body="Book a discovery call with our enterprise team." />
    </SiteChrome>
  );
}