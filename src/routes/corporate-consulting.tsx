import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cog,
  Handshake,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { TrustBand } from "@/components/site/TrustBand";
import { LogoCloud } from "@/components/site/LogoCloud";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/corporate-consulting")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Corporate Consulting — ANEXAS" },
      { name: "description", content: "Enterprise Six Sigma deployment, JCI / NABH readiness, PMO maturity and transformation consulting. Two decades. Fortune-listed clients." },
      { property: "og:title", content: "Corporate Consulting — ANEXAS" },
      { property: "og:description", content: "Deployment, not just training. Fortune-listed consulting DNA across India and the GCC." },
      { property: "og:url", content: "/corporate-consulting" },
    ],
    links: [{ rel: "canonical", href: "/corporate-consulting" }],
  }),
});

const PRACTICES = [
  { icon: Cog, t: "Enterprise Six Sigma Deployment", d: "White → MBB ecosystems, project pipelines, ROI governance." },
  { icon: ShieldCheck, t: "Healthcare Accreditation", d: "JCI, NABH, CBAHI readiness with hospital-side coaching." },
  { icon: LineChart, t: "PMO Maturity Consulting", d: "Design, governance, portfolio prioritisation, delivery uplift." },
  { icon: Compass, t: "Lean Transformation", d: "VSM, kaizen events, standard work, and shop-floor coaching." },
  { icon: Sparkles, t: "Data & AI Operating Models", d: "Capability structure, use-case pipeline, governance." },
  { icon: Handshake, t: "Executive Advisory", d: "CXO cohorts, board-level transformation advisory." },
];

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Corporate Consulting"
        title={<>Consulting DNA. <span className="text-gradient-gold">Delivered inside your organisation.</span></>}
        subtitle="Two decades of Fortune-listed engagements across India, the GCC and beyond. We deploy — we don't just train."
        primaryCta={{ label: "Book a scoping call", href: "/contact" }}
        secondaryCta={{ label: "Corporate training", href: "/corporate-training" }}
      />

      <TrustBand />

      {/* Practices */}
      <section className="container-page mt-24">
        <p className="eyebrow">Practices</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Where we go deep</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRACTICES.map((p) => (
            <div key={p.t} className="rounded-2xl border border-border/70 bg-card p-6">
              <p.icon className="h-5 w-5 text-gold" />
              <p className="mt-3 font-display text-lg font-semibold text-foreground">{p.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How we engage */}
      <section className="container-page mt-24">
        <p className="eyebrow">How we engage</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Sprint · deploy · sustain</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { t: "Discovery Sprint (2 weeks)", d: "Executive interviews, capability diagnostic, opportunity map with sized ROI." },
            { t: "Deployment (3–12 months)", d: "Wave-based cohort delivery, live project mentoring, governance rhythm." },
            { t: "Sustain (ongoing)", d: "MBB coaching bench, alumni activation, quarterly ROI reviews." },
          ].map((s, i) => (
            <div key={s.t} className="rounded-2xl border border-border/70 bg-card p-6">
              <span className="font-display text-3xl font-bold text-foreground/25">0{i + 1}</span>
              <p className="mt-2 font-display text-lg font-semibold text-foreground">{s.t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-24">
        <LogoCloud label="Enterprises we've partnered with" />
      </section>

      {/* Outcomes */}
      <section className="container-page mt-24">
        <div className="rounded-3xl border border-border/70 bg-secondary/40 p-10 md:p-14">
          <p className="eyebrow">Outcomes we underwrite</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Every engagement ships a business case</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: "5–12×", v: "Median engagement ROI" },
              { k: "USD 100M+", v: "Client savings delivered" },
              { k: "97%", v: "Client renewal rate" },
              { k: "20+", v: "Countries delivered in" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl bg-background p-5 shadow-sm">
                <ClipboardCheck className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-2xl font-semibold text-foreground">{s.k}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
            {["Fixed-fee engagement models", "NDA-first commercial approach", "Client-side coaching included", "On-site or hybrid delivery"].map((x) => (
              <p key={x} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary" /> {x}</p>
            ))}
          </div>
        </div>
      </section>

      <CtaSection eyebrow="Speak with a consulting lead" title="Ready to move from training to deployment?" body="30-minute scoping call with our senior consulting team." />
    </SiteChrome>
  );
}