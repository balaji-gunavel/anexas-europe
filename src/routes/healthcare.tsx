import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, HeartPulse, Hospital, ShieldCheck, Stethoscope } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { PageHero } from "@/components/site/PageHero";
import { TrustBand } from "@/components/site/TrustBand";
import { TestimonialsStrip } from "@/components/site/TestimonialsStrip";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/healthcare")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Healthcare Certifications — CPHQ, NABH, JCI Prep — ANEXAS" },
      { name: "description", content: "Full ANEXAS healthcare portfolio — CPHQ, NABH, JCI readiness, patient safety and hospital quality programmes." },
      { property: "og:title", content: "Healthcare Certifications — ANEXAS" },
      { property: "og:description", content: "The certifications hospitals in India and the GCC rely on." },
      { property: "og:url", content: "/healthcare" },
    ],
    links: [{ rel: "canonical", href: "/healthcare" }],
  }),
});

const PROGRAMS = [
  { icon: HeartPulse, t: "CPHQ", d: "The NAHQ-aligned Certified Professional in Healthcare Quality.", href: "/cphq" },
  { icon: ShieldCheck, t: "NABH Accreditation Prep", d: "Hospital and small-healthcare-org readiness cohorts.", href: "#" },
  { icon: Hospital, t: "JCI Readiness", d: "12-month readiness playbook, coach-led on-site.", href: "#" },
  { icon: Stethoscope, t: "Patient Safety", d: "RCA, FMEA, high-reliability healthcare foundations.", href: "#" },
  { icon: BadgeCheck, t: "Lean in Healthcare", d: "Flow, VSM and kaizen applied to hospital operations.", href: "/lean" },
  { icon: HeartPulse, t: "Six Sigma for Healthcare", d: "GB & BB tracks with hospital-specific case studies.", href: "/six-sigma" },
];

function Page() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Healthcare portfolio"
        title={<>The healthcare quality certifications <span className="text-gradient-gold">hospitals in the GCC and India trust.</span></>}
        subtitle="From CPHQ to NABH and JCI readiness — ANEXAS is the region's most trusted healthcare quality faculty. Hospital cohorts, executive coaching and accreditation programmes."
        primaryCta={{ label: "Talk to healthcare advisor", href: "/contact" }}
        secondaryCta={{ label: "CPHQ programme", href: "/cphq" }}
      />

      <TrustBand />

      {/* Programs */}
      <section className="container-page mt-24">
        <p className="eyebrow">Programmes</p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">The full healthcare portfolio</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <Link key={p.t} to={p.href} className="group rounded-2xl border border-border/70 bg-card p-6 hover:border-foreground/30 hover:shadow-elevated">
              <p.icon className="h-5 w-5 text-medical" />
              <p className="mt-3 font-display text-lg font-semibold text-foreground">{p.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Hospital partners */}
      <section className="container-page mt-24">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Hospital cohorts delivered inside
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-6">
          {["Cleveland Clinic", "Aster DM", "Apollo", "Manipal", "King Faisal", "NMC Royal"].map((n) => (
            <div key={n} className="grid h-14 place-items-center text-center font-display text-sm font-semibold text-foreground/50">{n}</div>
          ))}
        </div>
      </section>

      <TestimonialsStrip
        eyebrow="Hospital voices"
        title="Trusted by quality leaders"
        items={[
          { quote: "42 leaders CPHQ-certified inside one hospital cohort — mock survey scores jumped the next quarter.", name: "Dr. Fatima Al-Rashid", role: "CEO · Riyadh" },
          { quote: "The JCI readiness engagement compressed our timeline by six months.", name: "Dr. Ahmed Nasser", role: "COO · Doha" },
          { quote: "Patient safety training that finally sticks — because it's taught by practitioners.", name: "Ms. Priya Ramanathan", role: "Head of Quality · Chennai" },
        ]}
      />

      <CtaSection eyebrow="Speak with a healthcare advisor" title="Build capability at hospital scale" body="Private hospital cohorts. JCI/NABH readiness. Patient safety programmes." />
    </SiteChrome>
  );
}