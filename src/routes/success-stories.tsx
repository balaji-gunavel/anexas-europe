import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Building2, PlayCircle, Quote, Star, TrendingUp } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { TrustBand } from "@/components/site/TrustBand";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/success-stories")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Success Stories — Careers & Enterprises Transformed by ANEXAS" },
      { name: "description", content: "Career transformations, corporate case studies, video testimonials and certification achievements from the ANEXAS alumni community." },
      { property: "og:title", content: "Success Stories — ANEXAS" },
      { property: "og:description", content: "Stories from professionals and enterprises transformed through ANEXAS." },
      { property: "og:url", content: "/success-stories" },
    ],
    links: [{ rel: "canonical", href: "/success-stories" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Success stories"
        title={<>The proof isn't in the badge — it's in the <span className="text-gradient-gold">career move.</span></>}
        subtitle="500,000+ professionals. Fortune-listed enterprises. Two decades of career transformations and business outcomes."
      />

      <TrustBand />

      {/* Video testimonials */}
      <section className="container-page mt-24">
        <p className="eyebrow">Video testimonials</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Alumni · in their own words</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { n: "Rahul Menon", r: "Sr. Quality Manager · Bengaluru", c: "Six Sigma Black Belt" },
            { n: "Dr. Fatima Al-Rashid", r: "CEO · Riyadh", c: "Hospital Cohort · CPHQ" },
            { n: "James O'Neill", r: "Programme Director · Dubai", c: "PMP" },
          ].map((v) => (
            <div key={v.n} className="group overflow-hidden rounded-3xl border border-border/70 bg-card">
              <div className="relative aspect-video bg-gradient-to-br from-primary to-[oklch(0.14_0.04_260)]">
                <PlayCircle className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-white/90 transition-transform group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">{v.c}</span>
              </div>
              <div className="p-5">
                <p className="font-display text-lg font-semibold text-foreground">{v.n}</p>
                <p className="mt-1 text-xs text-muted-foreground">{v.r}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Career transformations */}
      <section className="container-page mt-24">
        <p className="eyebrow">Career transformations</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Before → After</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { n: "Priya Ramanathan", before: "Quality Coordinator · ₹8 LPA", after: "Head of Quality · ₹28 LPA", cert: "CPHQ" },
            { n: "Ankit Sharma", before: "Sr. Analyst · ₹14 LPA", after: "Six Sigma BB · Consulting · ₹34 LPA", cert: "Six Sigma BB" },
            { n: "Layla Kassab", before: "Sr. PM · AED 240K", after: "Programme Director · AED 420K", cert: "PMP" },
            { n: "Vikas Sharma", before: "PMO Lead · ₹22 LPA", after: "Head of PMO · ₹52 LPA", cert: "PMP + MBB" },
          ].map((c) => (
            <div key={c.n} className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-semibold text-foreground">{c.n}</p>
                <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">{c.cert}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-secondary p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Before</p>
                  <p className="mt-1 text-sm text-foreground/80">{c.before}</p>
                </div>
                <div className="rounded-xl bg-primary text-primary-foreground p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gold">After</p>
                  <p className="mt-1 text-sm">{c.after}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Corporate success stories */}
      <section className="container-page mt-24">
        <p className="eyebrow">Corporate success stories</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Case studies</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { org: "Fortune 500 IT services", k: "USD 4.2M", d: "Saved via Lean Six Sigma across 42 projects — 18-month deployment." },
            { org: "Tertiary hospital · KSA", k: "31%", d: "Reduction in ED patient wait time via Lean flow redesign." },
            { org: "National oil major · GCC", k: "1,200", d: "Engineers upskilled to Green Belt in 9 months." },
            { org: "Global BFSI leader", k: "97%", d: "PMP first-attempt pass across enterprise cohort." },
            { org: "Aviation major · MENA", k: "40%", d: "Turnaround time compression on ramp operations." },
            { org: "FMCG · India", k: "USD 900K", d: "Waste reduction across two flagship manufacturing units." },
          ].map((c) => (
            <div key={c.org} className="rounded-2xl border border-border/70 bg-card p-6">
              <Building2 className="h-5 w-5 text-gold" />
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{c.org}</p>
              <p className="mt-1 font-display text-3xl font-semibold text-foreground">{c.k}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              <a href="#" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                Read case study <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Written testimonials */}
      <section className="container-page mt-24">
        <p className="eyebrow">Written testimonials</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">More voices from the community</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Cleared PMP on first attempt. Application coaching alone was worth the fee.",
            "Our hospital's JCI survey moved forward six months thanks to this cohort.",
            "As a mid-career switcher into data, I finally understood ML in an applied way.",
            "Live cohorts, real mentors — no marketplace vibes. Rare in this category.",
            "Best CPHQ prep I've seen. The mocks were tougher than the real exam.",
            "Two decades of consulting DNA — you can feel it in every session.",
          ].map((q, i) => (
            <figure key={i} className="rounded-2xl border border-border/70 bg-card p-6">
              <Quote className="h-6 w-6 text-gold" />
              <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">"{q}"</blockquote>
              <figcaption className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-3 w-3 fill-gold text-gold" />)}
                <span className="ml-2">Verified alumni</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Certification achievements */}
      <section className="container-page mt-24">
        <div className="rounded-3xl bg-gradient-to-br from-[oklch(0.98_0.03_85)] to-card p-10 md:p-14">
          <p className="eyebrow">Certification achievements</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Across every programme</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "500K+", v: "Certifications issued" },
              { k: "95%+", v: "PMP first-attempt pass" },
              { k: "90%+", v: "CPHQ first-attempt pass" },
              { k: "12,400+", v: "5-star reviews" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl bg-background p-5 shadow-sm">
                <TrendingUp className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-2xl font-semibold text-foreground">{s.k}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection eyebrow="Your story next" title="Ready to write your own success story?" body="Speak with a program advisor — we'll help you pick the right certification and cohort." />
    </SiteChrome>
  );
}