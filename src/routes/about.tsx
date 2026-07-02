import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  Building2,
  Compass,
  Eye,
  Globe2,
  Heart,
  Milestone,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { TrustBand } from "@/components/site/TrustBand";
import { LogoCloud } from "@/components/site/LogoCloud";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/about")({
  component: Page,
  head: () => ({
    meta: [
      { title: "About ANEXAS — Two Decades of Global Capability Building" },
      { name: "description", content: "The ANEXAS story: founded by Master Trainer Amitabh Saxena. Two decades. 500,000+ professionals. 30+ countries. Fortune-listed enterprises." },
      { property: "og:title", content: "About ANEXAS" },
      { property: "og:description", content: "The story of a global academy built by a Master Trainer for professionals who intend to lead." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

const TIMELINE = [
  { y: "2003", t: "The founding", d: "Amitabh Saxena leaves Fortune-listed consulting to start ANEXAS — with a single Six Sigma cohort in Bengaluru." },
  { y: "2007", t: "First enterprise deployment", d: "Six Sigma programme deployed across an Indian IT major. First measurable USD-million client saving." },
  { y: "2011", t: "GCC expansion", d: "Dubai and Riyadh offices open. Healthcare quality practice launched with CPHQ." },
  { y: "2015", t: "500th cohort", d: "ANEXAS crosses 100,000 professionals trained across 12 countries." },
  { y: "2019", t: "Digital delivery", d: "Live-online cohorts launched. Arabic delivery introduced across MENA." },
  { y: "2022", t: "Data & AI practice", d: "Data Science, ML and Applied AI added to catalogue for enterprise cohorts." },
  { y: "2026", t: "Today", d: "500,000+ professionals trained. 30+ countries. Fortune-listed enterprise partnerships." },
];

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Our story"
        title={<>Built by a <span className="text-gradient-gold">Master Trainer</span>, for professionals who intend to lead.</>}
        subtitle="ANEXAS is a boutique global academy founded in 2003 by Amitabh Saxena — Master Black Belt, PMP, CPHQ — with one belief: certification is only valuable when it changes what you can do on Monday morning."
        primaryCta={{ label: "Meet the founder", href: "#founder" }}
        secondaryCta={{ label: "Awards & accreditations", href: "/awards" }}
      />

      <TrustBand />

      {/* Founder story */}
      <section id="founder" className="container-page mt-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="grid aspect-[4/5] w-full place-items-center rounded-3xl bg-gradient-to-br from-primary to-[oklch(0.14_0.04_260)] font-display text-8xl font-semibold text-primary-foreground">AS</div>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Founder & Master Trainer</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Amitabh Saxena</h2>
            <p className="mt-4 text-muted-foreground">
              Amitabh spent his early career deploying Six Sigma inside Fortune-listed enterprises,
              watching brilliant professionals stall because the training they received did not
              match the problems they faced. ANEXAS was built to fix exactly that.
            </p>
            <p className="mt-3 text-muted-foreground">
              Today, more than 500,000 professionals — from graduate engineers to hospital CEOs —
              have learned quality, project management, healthcare quality, data and AI through
              programmes he designed and personally facilitates.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              {["Master Black Belt", "PMP", "CPHQ", "NAHQ Member", "IASSC-aligned faculty"].map((x) => (
                <span key={x} className="rounded-full border border-border bg-background px-3 py-1 font-medium text-foreground/70">{x}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision / Mission */}
      <section className="container-page mt-24 grid gap-6 md:grid-cols-2">
        {[
          { icon: Eye, t: "Our vision", d: "To be the global academy the world's professionals choose when they intend to lead — regardless of where they were born or trained." },
          { icon: Target, t: "Our mission", d: "Deliver certification and capability programmes that translate into measurable career and business outcomes, always led by practitioners, always live." },
          { icon: Heart, t: "Our values", d: "Rigour over shortcuts. Mentors over recordings. Business outcomes over vanity metrics. Learners over funnels." },
          { icon: Compass, t: "Our promise", d: "Every learner leaves with a real project delivered — reviewed and signed off by a Master Black Belt." },
        ].map((x) => (
          <div key={x.t} className="rounded-3xl border border-border/70 bg-card p-8">
            <x.icon className="h-6 w-6 text-gold" />
            <p className="mt-4 font-display text-2xl font-semibold text-foreground">{x.t}</p>
            <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
          </div>
        ))}
      </section>

      {/* Timeline */}
      <section className="container-page mt-24">
        <p className="eyebrow">Our journey</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Two decades. One trajectory.</h2>
        <div className="mt-12 relative before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-border md:before:left-1/2">
          <ol className="space-y-10">
            {TIMELINE.map((t, i) => (
              <li key={t.y} className={`grid gap-4 md:grid-cols-2 md:items-center ${i % 2 === 1 ? "md:[&>:first-child]:order-2" : ""}`}>
                <div className={i % 2 === 1 ? "md:pl-12" : "md:pr-12 md:text-right"}>
                  <p className="font-display text-4xl font-semibold text-gold">{t.y}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-foreground">{t.t}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{t.d}</p>
                </div>
                <div className="relative flex items-center md:justify-center">
                  <span className="grid h-10 w-10 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-elevated">
                    <Milestone className="h-4 w-4" />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership */}
      <section className="container-page mt-24">
        <p className="eyebrow">Leadership</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">The team behind the academy</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { n: "Amitabh Saxena", r: "Founder & Master Trainer", i: "AS" },
            { n: "Head of Corporate", r: "Enterprise engagements · India", i: "HC" },
            { n: "Head of GCC", r: "MENA operations · Dubai", i: "HG" },
          ].map((p) => (
            <div key={p.n} className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-secondary font-display text-xl font-semibold text-foreground">{p.i}</div>
              <p className="mt-4 font-display text-lg font-semibold text-foreground">{p.n}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.r}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Global presence */}
      <section className="container-page mt-24">
        <p className="eyebrow">Global presence</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Delivering across 30+ countries</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {["India", "UAE", "KSA", "Qatar", "Oman", "Kuwait", "Bahrain", "Egypt", "USA", "UK", "Singapore", "Australia"].map((c) => (
            <div key={c} className="flex items-center gap-2 rounded-xl border border-border/70 bg-card px-4 py-3">
              <Globe2 className="h-4 w-4 text-gold" /> <span className="text-sm font-medium text-foreground">{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-24">
        <LogoCloud label="Corporate clients across India and the GCC" />
      </section>

      <CtaSection eyebrow="Work with ANEXAS" title="Two decades of consulting DNA — put to work for your team." body="Whether you're a professional or an enterprise, we'd love to speak." />
    </SiteChrome>
  );
}