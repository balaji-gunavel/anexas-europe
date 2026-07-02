import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Globe2,
  GraduationCap,
  LineChart,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import heroImg from "@/assets/hero-executives.jpg";
import { SiteChrome } from "@/components/site/SiteChrome";
import { LogoCloud } from "@/components/site/LogoCloud";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { property: "og:url", content: "/" },
    ],
  }),
});

function Home() {
  return (
    <SiteChrome>
      <Hero />
      <TrustBar />
      <section className="container-page mt-20">
        <LogoCloud />
      </section>
      <GlobalReach />
      <FeaturedCourses />
      <WhyAnexas />
      <CorporateSolutions />
      <LearningJourney />
      <SuccessStories />
      <TrainerSpotlight />
      <UpcomingWorkshops />
      <Testimonials />
      <InsightsTeaser />
      <CtaBand />
    </SiteChrome>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.95_0.03_85_/_0.5),transparent_70%)]" />
      <div className="container-page grid gap-12 pt-16 pb-20 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            The global academy for working professionals
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-[4.5rem]">
            Executive-grade certification. <br />
            <span className="text-foreground/60">Enterprise-grade</span>{" "}
            <span className="text-gradient-gold">outcomes.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            ANEXAS partners with Fortune-listed enterprises and 500,000+ professionals across
            India, the Middle East and beyond to deliver globally recognised certifications in
            Six Sigma, Healthcare Quality, Project Management, Data & AI.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/corporate-training"
              className="inline-flex items-center gap-2 rounded-full gradient-navy px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elevated hover:opacity-95"
            >
              Book a discovery call
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              Explore certifications
            </Link>
          </div>
          <dl className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-border/70 pt-8 sm:grid-cols-4">
            {[
              { k: "500K+", v: "Professionals trained" },
              { k: "20+", v: "Years of excellence" },
              { k: "30+", v: "Countries served" },
              { k: "4.9/5", v: "Learner rating" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-2xl font-semibold text-foreground md:text-3xl">
                  {s.k}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-border/60 shadow-elevated">
              <img
                src={heroImg}
                alt="Senior executives collaborating in a modern boardroom"
                width={1920}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden max-w-xs rounded-2xl border border-border/60 bg-background/95 p-4 shadow-elevated backdrop-blur sm:block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-accent">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Internationally accredited
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    IASSC · CSSC · PMI aligned · NAHQ recognised
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -right-3 top-8 hidden rounded-2xl border border-border/60 bg-background/95 px-4 py-3 shadow-elevated backdrop-blur md:block">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <Star className="h-4 w-4 fill-gold text-gold" />
                <Star className="h-4 w-4 fill-gold text-gold" />
                <Star className="h-4 w-4 fill-gold text-gold" />
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span className="ml-1 text-muted-foreground">Verified reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust bar ---------- */
function TrustBar() {
  const items = [
    { icon: Users, label: "500,000+ professionals trained" },
    { icon: Award, label: "20+ years of excellence" },
    { icon: Globe2, label: "Recognised across the Middle East" },
    { icon: ShieldCheck, label: "International accreditations" },
  ];
  return (
    <section className="border-y border-border/70 bg-[oklch(0.98_0.008_250)]">
      <div className="container-page grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <it.icon className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground/80">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Global reach ---------- */
function GlobalReach() {
  const regions = [
    { name: "India", city: "Bengaluru HQ" },
    { name: "UAE", city: "Dubai · Abu Dhabi" },
    { name: "Saudi Arabia", city: "Riyadh · Jeddah" },
    { name: "Qatar", city: "Doha" },
    { name: "Oman", city: "Muscat" },
    { name: "Kuwait & Bahrain", city: "Full GCC coverage" },
  ];
  return (
    <section className="container-page mt-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Global footprint</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            One partner. <br /> Every market that matters.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From Bengaluru boardrooms to Riyadh giga-projects, ANEXAS delivers certification and
            capability programs in-person, virtual and hybrid — in English and Arabic.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {regions.map((r) => (
              <div
                key={r.name}
                className="group rounded-2xl border border-border/70 bg-card p-5 transition-all hover:border-foreground/30 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-foreground">
                    {r.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{r.city}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Featured courses ---------- */
function FeaturedCourses() {
  const courses = [
    {
      tag: "Most enrolled",
      title: "Lean Six Sigma",
      href: "/six-sigma",
      pitch: "White → Master Black Belt roadmap with real project mentorship.",
      audience: "Quality · Ops · Consulting",
    },
    {
      tag: "Healthcare",
      title: "CPHQ Certification",
      href: "/cphq",
      pitch: "The globally recognised credential for healthcare quality leaders.",
      audience: "Hospitals · JCI · NABH",
    },
    {
      tag: "Leadership",
      title: "PMP Certification",
      href: "/pmp",
      pitch: "PMI-aligned bootcamp with 95%+ first-attempt success rate.",
      audience: "Project · Program Managers",
    },
    {
      tag: "Data & AI",
      title: "Data Science & AI",
      href: "/data-science",
      pitch: "Python, ML, LLMs and Power BI — project-first, portfolio-ready.",
      audience: "Analysts · Engineers · PMs",
    },
  ];
  return (
    <section className="container-page mt-24">
      <SectionHeader
        eyebrow="Flagship programs"
        title="Certifications built for career-defining outcomes"
        cta={{ label: "All courses", href: "/courses" }}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {courses.map((c) => (
          <Link
            key={c.href}
            to={c.href}
            className="group flex flex-col justify-between rounded-3xl border border-border/70 bg-card p-6 transition-all hover:border-foreground/30 hover:shadow-elevated"
          >
            <div>
              <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                {c.tag}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.pitch}</p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted-foreground">
              <span>{c.audience}</span>
              <ArrowUpRight className="h-4 w-4 text-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- Why ANEXAS ---------- */
function WhyAnexas() {
  const points = [
    {
      icon: GraduationCap,
      title: "Master Black Belt mentorship",
      body: "Every cohort is led by certified MBBs and industry veterans — not screen-recorded lectures.",
    },
    {
      icon: LineChart,
      title: "Project-based learning",
      body: "Applied capstones on live business problems from healthcare, BFSI, energy and IT services.",
    },
    {
      icon: ShieldCheck,
      title: "Internationally accredited",
      body: "IASSC, CSSC, NAHQ-aligned and PMI-recognised curriculum reviewed each year.",
    },
    {
      icon: Building2,
      title: "Corporate consulting DNA",
      body: "Two decades of Fortune-listed consulting engagements poured back into every classroom.",
    },
  ];
  return (
    <section className="container-page mt-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Why ANEXAS</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-[2.75rem]">
            The difference between a course and a career move.
          </h2>
          <p className="mt-4 text-muted-foreground">
            We are not a marketplace of recorded videos. ANEXAS is a boutique global academy built
            for professionals who intend to lead.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl gradient-navy text-primary-foreground">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Corporate solutions ---------- */
function CorporateSolutions() {
  return (
    <section className="mt-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2rem] gradient-navy px-8 py-14 text-primary-foreground md:px-16 md:py-20">
          <div className="absolute inset-0 -z-0 opacity-[0.08] [background-image:radial-gradient(oklch(1_0_0/0.5)_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                For enterprises
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Corporate training & consulting <br className="hidden md:block" /> for the
                organisations shaping tomorrow.
              </h2>
              <p className="mt-5 max-w-2xl text-white/70">
                From single-team upskilling to enterprise-wide operational excellence programmes,
                ANEXAS partners with L&D, Quality and Transformation leaders to deliver measurable
                ROI — not attendance certificates.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Custom curriculum design",
                  "Onsite delivery across GCC",
                  "Six Sigma deployment consulting",
                  "Healthcare quality accreditation support",
                  "Executive & CXO cohorts",
                  "Impact dashboards & ROI reporting",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-gold" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/corporate-training"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-gold-foreground hover:opacity-95"
                >
                  Book a discovery call
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/success-stories"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  See client outcomes
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white/[0.06] p-6 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Recent engagements
                </p>
                <ul className="mt-4 divide-y divide-white/10">
                  {[
                    { org: "Middle East hospital group", stat: "31% reduction in patient wait time" },
                    { org: "Fortune 500 IT services", stat: "USD 4.2M savings via Lean Six Sigma" },
                    { org: "GCC national oil major", stat: "1,200 engineers upskilled in 9 months" },
                    { org: "Global BFSI leader", stat: "PMP cohort — 97% first-attempt pass" },
                  ].map((c) => (
                    <li key={c.org} className="flex items-center justify-between gap-4 py-4">
                      <span className="text-sm text-white/80">{c.org}</span>
                      <span className="text-right text-sm font-semibold text-white">{c.stat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Learning journey ---------- */
function LearningJourney() {
  const steps = [
    { n: "01", t: "Discover", d: "Advisor call to align program with career or business goals." },
    { n: "02", t: "Enrol", d: "Choose a cohort, financing or corporate sponsorship path." },
    { n: "03", t: "Learn", d: "Live cohorts led by Master Black Belts and industry practitioners." },
    { n: "04", t: "Apply", d: "Capstone project mentored on your live business problem." },
    { n: "05", t: "Certify", d: "Globally recognised credential — accredited and verifiable." },
  ];
  return (
    <section className="container-page mt-28">
      <SectionHeader eyebrow="The ANEXAS journey" title="Five deliberate steps. Measurable outcomes." />
      <ol className="mt-10 grid gap-4 md:grid-cols-5">
        {steps.map((s) => (
          <li
            key={s.n}
            className="rounded-2xl border border-border/70 bg-card p-5 transition-colors hover:border-foreground/30"
          >
            <span className="font-display text-xs font-semibold tracking-widest text-gold">
              STEP {s.n}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- Success stories ---------- */
function SuccessStories() {
  const stories = [
    {
      role: "VP Operations, BFSI",
      quote:
        "The Master Black Belt program didn't just teach me tools — it reshaped how I run the P&L.",
      person: "Rajiv M.",
      city: "Mumbai",
    },
    {
      role: "Director of Quality, Hospital Group",
      quote:
        "Our JCI reaccreditation was smoother than any cycle prior. ANEXAS' consulting was decisive.",
      person: "Dr. Layla A.",
      city: "Dubai",
    },
    {
      role: "Senior PM, Energy",
      quote:
        "Cleared PMP first attempt with a 90%+ score. The mock exams and mentorship were world-class.",
      person: "Ahmed K.",
      city: "Riyadh",
    },
  ];
  return (
    <section className="container-page mt-28">
      <SectionHeader
        eyebrow="Success stories"
        title="Careers reshaped, organisations transformed."
        cta={{ label: "Read all stories", href: "/success-stories" }}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {stories.map((s) => (
          <figure
            key={s.person}
            className="flex flex-col justify-between rounded-3xl border border-border/70 bg-card p-6"
          >
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold" />
              ))}
            </div>
            <blockquote className="mt-4 text-base leading-relaxed text-foreground">
              “{s.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-border/70 pt-4">
              <p className="text-sm font-semibold text-foreground">{s.person}</p>
              <p className="text-xs text-muted-foreground">
                {s.role} · {s.city}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Trainer spotlight ---------- */
function TrainerSpotlight() {
  return (
    <section className="container-page mt-28">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/60 shadow-elevated">
            <div className="absolute inset-0 gradient-navy" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.85_0.13_82_/_0.35),transparent_60%)]" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Master Trainer
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold">Dr. Anwar Shaikh</h3>
              <p className="mt-1 text-sm text-white/70">
                Master Black Belt · 25+ years · 100+ enterprise deployments across MENA & APAC
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="eyebrow">Trainer spotlight</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Learn from people who have <span className="text-gradient-gold">done the work.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            ANEXAS faculty are practising consultants — Master Black Belts, healthcare quality
            leaders, PMI-certified program directors and industry data scientists. Every cohort is
            taught, mentored and reviewed by them.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { k: "25+", v: "Average years of practice per lead trainer" },
              { k: "12+", v: "Industries covered — healthcare to energy" },
              { k: "100%", v: "Live-led cohorts, no pre-recorded core" },
              { k: "40+", v: "Enterprise deployments delivered" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-border/70 bg-card p-5">
                <p className="font-display text-2xl font-semibold text-foreground">{s.k}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Upcoming workshops ---------- */
function UpcomingWorkshops() {
  const workshops = [
    { date: "12 Jul", city: "Dubai", title: "Lean Six Sigma Green Belt", mode: "Live · In-person" },
    { date: "18 Jul", city: "Online", title: "Free CPHQ Masterclass", mode: "Live · Virtual" },
    { date: "26 Jul", city: "Riyadh", title: "PMP Executive Bootcamp", mode: "Live · In-person" },
    { date: "02 Aug", city: "Online", title: "AI for Business Leaders", mode: "Live · Virtual" },
  ];
  return (
    <section className="container-page mt-28">
      <SectionHeader
        eyebrow="Upcoming"
        title="Workshops, cohorts & free masterclasses"
        cta={{ label: "View calendar", href: "/courses" }}
      />
      <div className="mt-10 divide-y divide-border/70 rounded-3xl border border-border/70 bg-card">
        {workshops.map((w) => (
          <div
            key={w.title}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-6 p-5 md:p-6"
          >
            <div className="rounded-xl bg-accent px-3 py-2 text-center">
              <p className="font-display text-sm font-semibold text-primary">{w.date}</p>
              <p className="text-[10px] uppercase tracking-widest text-primary/70">{w.city}</p>
            </div>
            <div>
              <p className="font-display text-base font-semibold text-foreground md:text-lg">
                {w.title}
              </p>
              <p className="text-xs text-muted-foreground">{w.mode}</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
            >
              Register <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl border border-dashed border-gold/60 bg-[oklch(0.98_0.03_85)] p-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gold text-gold-foreground">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Free Yellow Belt certification — limited seats
            </p>
            <p className="text-xs text-muted-foreground">
              Kickstart your Six Sigma journey with a globally recognised entry credential.
            </p>
          </div>
        </div>
        <Link
          to="/six-sigma"
          className="rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-95"
        >
          Claim free seat
        </Link>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  return (
    <section className="container-page mt-28">
      <div className="rounded-[2rem] border border-border/70 bg-[oklch(0.98_0.008_250)] p-8 md:p-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">What clients say</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground md:text-4xl">
              A partner enterprises trust — and return to.
            </h2>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-9 w-9 rounded-full border-2 border-background bg-gradient-to-br from-accent to-gold"
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">4.9/5 across 2,300+ reviews</p>
            </div>
          </div>
          <div className="grid gap-4 lg:col-span-8 md:grid-cols-2">
            {[
              {
                q: "ANEXAS is our go-to partner for capability building across the GCC — the delivery quality is consistently exceptional.",
                p: "Chief HR Officer, Healthcare Group",
              },
              {
                q: "The Six Sigma deployment paid for itself in the first quarter. That's the ROI I bring to my board.",
                p: "COO, Manufacturing",
              },
              {
                q: "Their trainers speak our language — clinical, operational, financial. Rare combination.",
                p: "Director of Quality, Hospital",
              },
              {
                q: "We ran a 400-person PMP cohort with ANEXAS. Flawless execution, world-class outcomes.",
                p: "Head of L&D, IT Services",
              },
            ].map((t) => (
              <figure key={t.p} className="rounded-2xl border border-border/70 bg-card p-5">
                <blockquote className="text-sm leading-relaxed text-foreground">
                  “{t.q}”
                </blockquote>
                <figcaption className="mt-4 text-xs font-medium text-muted-foreground">
                  {t.p}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Insights ---------- */
function InsightsTeaser() {
  const posts = [
    {
      cat: "Six Sigma",
      title: "Why Lean Six Sigma still outperforms every ‘AI-first’ ops fad in 2026",
      read: "6 min read",
    },
    {
      cat: "Healthcare",
      title: "The CPHQ playbook: how MENA hospitals are winning JCI on first attempt",
      read: "8 min read",
    },
    {
      cat: "Leadership",
      title: "From manager to CXO: the four capabilities that separate the top 1%",
      read: "5 min read",
    },
  ];
  return (
    <section className="container-page mt-28">
      <SectionHeader
        eyebrow="Insights"
        title="Perspectives from the ANEXAS practice"
        cta={{ label: "Read the blog", href: "/blog" }}
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.title}
            to="/blog"
            className="group flex flex-col justify-between rounded-3xl border border-border/70 bg-card p-6 transition-all hover:border-foreground/30 hover:shadow-elevated"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                {p.cat}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                {p.title}
              </h3>
            </div>
            <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
              <span>{p.read}</span>
              <ArrowUpRight className="h-4 w-4 text-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */
function CtaBand() {
  return (
    <section className="container-page mt-28">
      <div className="grid gap-8 rounded-[2rem] border border-border/70 bg-card p-8 shadow-elevated md:p-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">Ready when you are</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Let's plan your next certification —{" "}
            <span className="text-gradient-gold">or your team's transformation.</span>
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            A senior advisor will walk you through career fit, syllabus, cohort options and — for
            enterprises — a tailored L&D proposal.
          </p>
          <ul className="mt-6 grid gap-2 text-sm text-foreground/80 sm:grid-cols-2">
            {[
              "Free 15-minute consultation",
              "Personalised program plan",
              "Cohort pricing & scholarships",
              "Corporate proposals within 48h",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

/* ---------- Shared: section header ---------- */
function SectionHeader({
  eyebrow,
  title,
  cta,
}: {
  eyebrow: string;
  title: string;
  cta?: { label: string; href: string };
}) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
      </div>
      {cta && (
        <Link
          to={cta.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary"
        >
          {cta.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
