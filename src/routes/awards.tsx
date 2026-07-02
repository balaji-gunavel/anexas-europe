import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Landmark,
  Newspaper,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { TrustBand } from "@/components/site/TrustBand";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/awards")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Awards, Accreditations & Recognitions — ANEXAS" },
      { name: "description", content: "International accreditations, industry memberships, media recognitions and awards earned across two decades of ANEXAS." },
      { property: "og:title", content: "Awards & Accreditations — ANEXAS" },
      { property: "og:description", content: "The credentials behind our credential — accreditations, memberships and recognition." },
      { property: "og:url", content: "/awards" },
    ],
    links: [{ rel: "canonical", href: "/awards" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Recognition"
        title={<>Awards, accreditations & <span className="text-gradient-gold">recognition</span>.</>}
        subtitle="The credentials behind our credential — earned across two decades of building capability with Fortune-listed enterprises and global bodies."
        primaryCta={{ label: "Corporate clients", href: "/success-stories" }}
        secondaryCta={{ label: "About ANEXAS", href: "/about" }}
      />

      <TrustBand />

      {/* Awards timeline */}
      <section className="container-page mt-24">
        <p className="eyebrow">Awards timeline</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">Two decades of recognition</h2>
        <div className="mt-10 grid gap-4">
          {[
            { y: "2024", t: "Global Training Excellence Award — MENA L&D Summit" },
            { y: "2022", t: "Best Corporate Training Company · India — IEA Awards" },
            { y: "2020", t: "Excellence in Healthcare Quality Training — CPHQ Faculty Recognition" },
            { y: "2018", t: "Top 10 Six Sigma Consulting Partners — Asia" },
            { y: "2015", t: "Master Trainer of the Year (Amitabh Saxena) — Industry L&D Forum" },
            { y: "2011", t: "GCC Expansion Recognition — Dubai Chamber of Commerce" },
          ].map((a) => (
            <div key={a.y} className="flex items-center gap-6 rounded-2xl border border-border/70 bg-card p-6">
              <span className="font-display text-3xl font-semibold text-gold">{a.y}</span>
              <div className="h-8 w-px bg-border" />
              <div className="flex flex-1 items-center gap-3">
                <Trophy className="h-4 w-4 text-primary" />
                <p className="text-sm font-medium text-foreground">{a.t}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations grid */}
      <section className="container-page mt-24">
        <p className="eyebrow">International accreditations</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Aligned to the standards that matter</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, n: "IASSC-aligned" },
            { icon: ShieldCheck, n: "CSSC-aligned" },
            { icon: BadgeCheck, n: "PMI R.E.P. tradition" },
            { icon: BadgeCheck, n: "NAHQ curriculum-mapped" },
            { icon: Landmark, n: "MSME registered" },
            { icon: Landmark, n: "ISO 9001:2015" },
            { icon: Award, n: "Dubai KHDA aware" },
            { icon: Award, n: "Saudi TVTC engagements" },
          ].map((a) => (
            <div key={a.n} className="rounded-2xl border border-border/70 bg-card p-6 text-center">
              <a.icon className="mx-auto h-6 w-6 text-gold" />
              <p className="mt-3 font-display text-base font-semibold text-foreground">{a.n}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Memberships */}
      <section className="container-page mt-24 grid gap-10 lg:grid-cols-2">
        <div className="rounded-3xl border border-border/70 bg-card p-8">
          <p className="eyebrow">Industry memberships</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-foreground">Where we belong</h2>
          <ul className="mt-6 space-y-3 text-sm text-foreground/85">
            {["National Association for Healthcare Quality (NAHQ)", "Project Management Institute (PMI)", "American Society for Quality (ASQ)", "Institute of Industrial & Systems Engineers"].map((m) => (
              <li key={m} className="flex items-center gap-3"><BadgeCheck className="h-4 w-4 text-gold" /> {m}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl gradient-navy p-8 text-primary-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Media mentions</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-white">Featured in</h2>
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            {["The Economic Times · quality leadership feature", "Gulf News · GCC L&D coverage", "Business Standard · Six Sigma at scale", "Khaleej Times · healthcare quality"].map((m) => (
              <li key={m} className="flex items-center gap-3"><Newspaper className="h-4 w-4 text-gold" /> {m}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Certificates */}
      <section className="container-page mt-24">
        <p className="eyebrow">Certificates</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Some of our issued credentials</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Six Sigma Black Belt", "CPHQ Prep Completion", "PMP 35 Contact Hours", "Power BI Practitioner", "Data Science Nanodegree", "Applied AI Certificate"].map((c) => (
            <div key={c} className="aspect-[4/3] rounded-2xl border border-border/70 bg-gradient-to-br from-[oklch(0.98_0.02_85)] to-card p-6">
              <div className="flex h-full flex-col justify-between">
                <BookOpen className="h-6 w-6 text-gold" />
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Certificate of completion</p>
                  <p className="mt-1 font-display text-lg font-semibold text-foreground">{c}</p>
                  <p className="mt-2 text-[10px] text-muted-foreground">Issued by ANEXAS Global Academy · signed by Amitabh Saxena</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection eyebrow="Recognition, translated" title="Learn with an academy the industry trusts." body="Explore certifications or talk to our team about a corporate partnership." />
    </SiteChrome>
  );
}