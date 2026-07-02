import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Briefcase, Globe2, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/careers")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Careers at ANEXAS — Global Academy" },
      { name: "description", content: "Trainer, consulting and operations roles at ANEXAS across India and the GCC. Join a team building capability at global scale." },
      { property: "og:title", content: "Careers at ANEXAS" },
      { property: "og:description", content: "Trainer, consulting and operations roles across India and the GCC." },
      { property: "og:url", content: "/careers" },
    ],
    links: [{ rel: "canonical", href: "/careers" }],
  }),
});

const ROLES = [
  { t: "Master Black Belt · Faculty", loc: "Bengaluru · Hybrid", type: "Full-time" },
  { t: "PMP Lead Instructor", loc: "Dubai · Hybrid", type: "Full-time" },
  { t: "CPHQ Faculty — Healthcare", loc: "Riyadh · On-site", type: "Full-time" },
  { t: "Enterprise Sales · GCC", loc: "Dubai · On-site", type: "Full-time" },
  { t: "Learning Experience Designer", loc: "Bengaluru · Remote-friendly", type: "Full-time" },
  { t: "Cohort Success Manager", loc: "Bengaluru · Hybrid", type: "Full-time" },
];

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Careers"
        title={<>Build the academy that <span className="text-gradient-gold">builds the world's professionals.</span></>}
        subtitle="Join a team of practitioners, consultants and operators shaping how professionals across India and the GCC learn and lead."
        primaryCta={{ label: "See open roles", href: "#roles" }}
        secondaryCta={{ label: "About ANEXAS", href: "/about" }}
      />

      {/* Why here */}
      <section className="container-page mt-24">
        <p className="eyebrow">Why join</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Practitioner-first. Global by default.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: HeartHandshake, t: "Learners over funnels", d: "Every product decision starts with the learner, not the pipeline." },
            { icon: Globe2, t: "Global impact", d: "Alumni across 30+ countries — work you can point at." },
            { icon: Sparkles, t: "Mentored by a Master Trainer", d: "Amitabh Saxena personally mentors faculty and consulting hires." },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl border border-border/70 bg-card p-6">
              <x.icon className="h-5 w-5 text-gold" />
              <p className="mt-3 font-display text-lg font-semibold text-foreground">{x.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="container-page mt-24">
        <p className="eyebrow">Open roles</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Currently hiring</h2>
        <div className="mt-10 grid gap-3">
          {ROLES.map((r) => (
            <a key={r.t} href="#" className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card p-5 hover:border-foreground/30 hover:shadow-elevated">
              <div className="flex items-center gap-4">
                <Briefcase className="h-5 w-5 text-gold" />
                <div>
                  <p className="font-display text-lg font-semibold text-foreground">{r.t}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {r.loc}</span>
                    <span>·</span>
                    <span>{r.type}</span>
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-foreground">
                Apply <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Don't see your role? Write to <a href="mailto:careers@anexas.net" className="font-semibold text-foreground underline">careers@anexas.net</a>.
        </p>
      </section>

      <CtaSection eyebrow="Referral" title="Know someone great?" body="If you know a Master Black Belt, PMP instructor or CPHQ practitioner — we'd love an introduction." />
    </SiteChrome>
  );
}