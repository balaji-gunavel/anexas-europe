import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, MonitorPlay, Search, Sparkles } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { TrustBand } from "@/components/site/TrustBand";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/courses")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Courses Directory — ANEXAS Global Academy" },
      { name: "description", content: "Browse ANEXAS certifications across Quality, Healthcare, Project Management, Data, AI and Cloud. Live cohorts led by Master Trainer Amitabh Saxena." },
      { property: "og:title", content: "Courses Directory — ANEXAS" },
      { property: "og:description", content: "Explore our full catalogue across Quality, Healthcare, Project Management, Data, AI and Cloud." },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
});

type Course = {
  title: string;
  href: string;
  category: string;
  pitch: string;
  mode: string;
  duration: string;
  featured?: boolean;
  gradient: string;
  monogram: string;
};

const COURSES: Course[] = [
  { title: "Lean Six Sigma", href: "/six-sigma", category: "Quality & Ops", pitch: "White → Master Black Belt roadmap with real project mentorship.", mode: "Live · Online · On-site", duration: "6–24 weeks", featured: true, gradient: "from-[oklch(0.35_0.15_60)] to-[oklch(0.2_0.06_258)]", monogram: "6σ" },
  { title: "CPHQ Healthcare", href: "/cphq", category: "Healthcare Quality", pitch: "NAHQ-aligned prep from the region's most trusted CPHQ faculty.", mode: "Live cohort", duration: "8 weeks", featured: true, gradient: "from-[oklch(0.55_0.13_220)] to-[oklch(0.22_0.06_258)]", monogram: "H" },
  { title: "PMP Certification", href: "/pmp", category: "Project Management", pitch: "PMI-aligned executive bootcamp — 95%+ first-attempt success.", mode: "Live · Online", duration: "5 weekends", featured: true, gradient: "from-[oklch(0.5_0.13_28)] to-[oklch(0.2_0.06_258)]", monogram: "P" },
  { title: "Power BI", href: "/power-bi", category: "Data & Analytics", pitch: "Build enterprise dashboards, DAX modelling and executive reporting.", mode: "Live · Online", duration: "6 weeks", gradient: "from-[oklch(0.7_0.16_75)] to-[oklch(0.3_0.1_50)]", monogram: "BI" },
  { title: "Python for Professionals", href: "/python", category: "Programming", pitch: "From syntax to automation, data pipelines and API building.", mode: "Live · Hybrid", duration: "8 weeks", gradient: "from-[oklch(0.5_0.13_220)] to-[oklch(0.25_0.08_260)]", monogram: "Py" },
  { title: "Artificial Intelligence", href: "/ai", category: "AI & ML", pitch: "Applied AI, LLMs, RAG and enterprise deployment patterns.", mode: "Live cohort", duration: "10 weeks", gradient: "from-[oklch(0.45_0.2_305)] to-[oklch(0.22_0.06_258)]", monogram: "AI" },
  { title: "Machine Learning", href: "/machine-learning", category: "AI & ML", pitch: "Supervised, unsupervised, MLOps and production model design.", mode: "Live cohort", duration: "10 weeks", gradient: "from-[oklch(0.55_0.16_150)] to-[oklch(0.2_0.06_258)]", monogram: "ML" },
  { title: "Data Science", href: "/data-science", category: "Data & Analytics", pitch: "End-to-end analytics — Python, statistics, ML, storytelling.", mode: "Live · Portfolio-first", duration: "16 weeks", gradient: "from-[oklch(0.5_0.15_190)] to-[oklch(0.22_0.06_258)]", monogram: "DS" },
  { title: "Lean Certification", href: "/lean", category: "Quality & Ops", pitch: "Lean fundamentals, VSM and kaizen for operational excellence.", mode: "Live · Online", duration: "4 weeks", gradient: "from-[oklch(0.6_0.14_140)] to-[oklch(0.25_0.08_260)]", monogram: "L" },
  { title: "Healthcare Certifications", href: "/healthcare", category: "Healthcare Quality", pitch: "NABH, JCI, patient safety and hospital quality programmes.", mode: "Live · Hospital cohorts", duration: "Varies", gradient: "from-[oklch(0.6_0.14_220)] to-[oklch(0.22_0.06_258)]", monogram: "+" },
  { title: "Cloud Certifications", href: "/cloud", category: "Cloud & Infra", pitch: "AWS · Azure · GCP practitioner and associate pathways.", mode: "Live · Lab-first", duration: "6–12 weeks", gradient: "from-[oklch(0.5_0.12_240)] to-[oklch(0.22_0.06_258)]", monogram: "☁" },
];

const CATEGORIES = ["All", "Quality & Ops", "Healthcare Quality", "Project Management", "Data & Analytics", "AI & ML", "Programming", "Cloud & Infra"];

function Page() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(
    () => COURSES.filter((c) => (cat === "All" || c.category === cat) && (c.title + c.pitch).toLowerCase().includes(query.toLowerCase())),
    [query, cat],
  );

  return (
    <SiteChrome>
      <section className="border-b border-border/70">
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Courses directory</p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                Every ANEXAS certification, in one place.
              </h1>
              <p className="mt-4 text-muted-foreground">
                Browse our full catalogue across Quality, Healthcare, Project Management, Data, AI
                and Cloud. Each course opens its own detailed landing page — cohort dates, syllabus
                and enrolment.
              </p>
            </div>
            <label className="relative block w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses"
                className="h-11 w-full rounded-full border border-input bg-card pl-10 pr-4 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  cat === c
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground/70 hover:bg-secondary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Link
              key={c.href}
              to={c.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border/70 bg-card transition-all hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <div className={`relative aspect-[16/10] w-full bg-gradient-to-br ${c.gradient}`}>
                <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(oklch(1_0_0/0.8)_1px,transparent_1px)] [background-size:20px_20px]" />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                    {c.category}
                  </span>
                  {c.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-foreground">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                  )}
                </div>
                <div className="absolute bottom-5 right-5 font-display text-5xl font-bold text-white/90">
                  {c.monogram}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.pitch}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MonitorPlay className="h-3.5 w-3.5 text-primary" /> {c.mode}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-primary" /> {c.duration}
                  </span>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                  View course
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No courses match your search.
          </p>
        )}
      </section>

      <div className="mt-24">
        <TrustBand />
      </div>
      <CtaSection />
    </SiteChrome>
  );
}