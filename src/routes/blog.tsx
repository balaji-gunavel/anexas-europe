import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Flame, Search } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CtaSection } from "@/components/site/CtaSection";

export const Route = createFileRoute("/blog")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Insights — Quality, Healthcare, Project & AI Perspectives" },
      { name: "description", content: "Long-form articles from ANEXAS Master Trainers on Lean Six Sigma, healthcare quality, project leadership, data and AI." },
      { property: "og:title", content: "ANEXAS Insights & Blog" },
      { property: "og:description", content: "Long-form perspectives on capability building, quality and career strategy." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

type Post = {
  title: string;
  slug: string;
  category: string;
  minutes: number;
  excerpt: string;
  popular?: boolean;
  featured?: boolean;
  gradient: string;
};

const POSTS: Post[] = [
  { title: "Why 60% of Six Sigma projects fail before Analyze — and how to prevent it", slug: "#", category: "Six Sigma", minutes: 8, excerpt: "The single most common failure isn't statistics — it's a weak Define phase. A practitioner's field guide.", featured: true, gradient: "from-[oklch(0.35_0.15_60)] to-[oklch(0.2_0.06_258)]" },
  { title: "CPHQ vs. LSSGB for hospital quality leaders — which comes first?", slug: "#", category: "Healthcare", minutes: 6, excerpt: "A frank comparison and a career-stage-based recommendation for hospital quality professionals.", popular: true, gradient: "from-[oklch(0.55_0.13_220)] to-[oklch(0.22_0.06_258)]" },
  { title: "The PMP exam in 2026 — what really changed and what didn't", slug: "#", category: "PMP", minutes: 5, excerpt: "A no-nonsense breakdown of the current PMI ECO, from a trainer who's taught 8,000+ PMPs.", popular: true, gradient: "from-[oklch(0.5_0.13_28)] to-[oklch(0.2_0.06_258)]" },
  { title: "Building an internal Six Sigma bench: 4 things Fortune 500 quality heads do differently", slug: "#", category: "Corporate", minutes: 9, excerpt: "Insights from 12 enterprise deployments across India and the GCC.", gradient: "from-[oklch(0.6_0.14_140)] to-[oklch(0.25_0.08_260)]" },
  { title: "How to introduce Power BI to a business team that lives in Excel", slug: "#", category: "Data", minutes: 4, excerpt: "A 30-day rollout template you can steal.", gradient: "from-[oklch(0.7_0.16_75)] to-[oklch(0.3_0.1_50)]" },
  { title: "Applied AI for enterprise leaders — the 5 use-cases actually worth piloting", slug: "#", category: "AI", minutes: 7, excerpt: "Cutting the hype from the deployable in enterprise AI adoption.", gradient: "from-[oklch(0.45_0.2_305)] to-[oklch(0.22_0.06_258)]" },
  { title: "JCI accreditation — a 12-month readiness plan for tertiary hospitals", slug: "#", category: "Healthcare", minutes: 11, excerpt: "A month-by-month readiness plan drawn from real hospital engagements.", gradient: "from-[oklch(0.6_0.14_220)] to-[oklch(0.22_0.06_258)]" },
  { title: "The Black Belt project template our alumni actually reuse", slug: "#", category: "Six Sigma", minutes: 5, excerpt: "Downloadable structure with tollgate checklists.", gradient: "from-[oklch(0.35_0.15_60)] to-[oklch(0.2_0.06_258)]" },
];

const CATS = ["All", "Six Sigma", "Healthcare", "PMP", "Data", "AI", "Corporate"];

function Page() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = useMemo(
    () => POSTS.filter((p) => (cat === "All" || p.category === cat) && (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())),
    [q, cat],
  );

  const featured = POSTS.find((p) => p.featured);
  const popular = POSTS.filter((p) => p.popular);

  return (
    <SiteChrome>
      <section className="border-b border-border/70">
        <div className="container-page py-16 md:py-20">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Insights</p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                Perspectives from the front line of capability building.
              </h1>
              <p className="mt-4 text-muted-foreground">
                Long-form pieces from Amitabh Saxena and the ANEXAS faculty on quality, healthcare,
                project leadership, data and AI.
              </p>
            </div>
            <label className="relative block w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search insights"
                className="h-11 w-full rounded-full border border-input bg-card pl-10 pr-4 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
              />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  cat === c ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground/70 hover:bg-secondary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured hero article */}
      {featured && (
        <section className="container-page mt-14">
          <a href={featured.slug} className={`grid overflow-hidden rounded-3xl border border-border/70 bg-card lg:grid-cols-2`}>
            <div className={`relative aspect-video lg:aspect-auto bg-gradient-to-br ${featured.gradient}`}>
              <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(oklch(1_0_0/0.8)_1px,transparent_1px)] [background-size:22px_22px]" />
              <span className="absolute left-6 top-6 rounded-full bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-foreground">Featured</span>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{featured.category}</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">{featured.title}</h2>
              <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
              <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" /> {featured.minutes} min read
                <span>·</span>
                <span>By Amitabh Saxena</span>
              </div>
            </div>
          </a>
        </section>
      )}

      {/* Popular reads */}
      {popular.length > 0 && (
        <section className="container-page mt-16">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-gold" />
            <p className="eyebrow">Popular reads</p>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {popular.map((p) => (
              <PostCard key={p.title} p={p} />
            ))}
          </div>
        </section>
      )}

      {/* Latest / filtered */}
      <section className="container-page mt-16">
        <p className="eyebrow">Latest articles</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PostCard key={p.title} p={p} />
          ))}
        </div>
      </section>

      <CtaSection eyebrow="Newsletter" title="One long-form piece a fortnight — no fluff." body="Subscribe to receive frameworks, teardown case studies and cohort notes." />
    </SiteChrome>
  );
}

function PostCard({ p }: { p: Post }) {
  return (
    <a href={p.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all hover:-translate-y-0.5 hover:shadow-elevated">
      <div className={`relative aspect-[16/9] bg-gradient-to-br ${p.gradient}`}>
        <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(oklch(1_0_0/0.7)_1px,transparent_1px)] [background-size:20px_20px]" />
        <span className="absolute left-5 top-5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
        <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.minutes} min read</span>
          <ArrowUpRight className="h-4 w-4 text-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </a>
  );
}