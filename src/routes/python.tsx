import { createFileRoute } from "@tanstack/react-router";
import { Clock, Code2, MonitorPlay, Terminal, Users, Workflow } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/python")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Python for Professionals — ANEXAS" },
      { name: "description", content: "From syntax to automation, data pipelines and APIs. A live-led Python cohort for working professionals." },
      { property: "og:title", content: "Python Certification — ANEXAS" },
      { property: "og:description", content: "Python from first principles, taught by practitioners." },
      { property: "og:url", content: "/python" },
    ],
    links: [{ rel: "canonical", href: "/python" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Python · Live cohort"
        title={<>Python for professionals — <span className="text-gradient-gold">from syntax to shipping.</span></>}
        subtitle="Live-led, project-first Python cohort for working professionals. Syntax, automation, data pipelines and API building — no toy examples."
        meta={[
          { icon: Clock, label: "8 weeks · live" },
          { icon: MonitorPlay, label: "Live · Hybrid" },
          { icon: Terminal, label: "Hands-on labs" },
          { icon: Users, label: "Cohort of 30" },
        ]}
        outcomes={[
          "Write clean, idiomatic Python — the way real teams do.",
          "Automate repetitive workflows across files, APIs and browsers.",
          "Build data pipelines with pandas and requests.",
          "Ship simple REST APIs with FastAPI.",
          "Understand testing, virtualenvs and packaging.",
          "Prepare for data science, ML and AI tracks.",
        ]}
        modules={[
          { title: "Syntax & idioms", items: ["Data structures", "Control flow", "Functions & scope"] },
          { title: "OOP & structure", items: ["Classes", "Modules", "Packaging"] },
          { title: "Automation", items: ["File & OS ops", "Requests", "Selenium/Playwright intro"] },
          { title: "Data pipelines", items: ["pandas essentials", "ETL patterns", "APIs & JSON"] },
          { title: "APIs with FastAPI", items: ["Routing", "Validation", "Deployment"] },
          { title: "Capstone", items: ["Business automation", "Data pipeline", "Portfolio repo"] },
        ]}
        audience={[
          "Analysts moving beyond Excel",
          "Engineers wanting a scripting superpower",
          "Aspiring data scientists / ML practitioners",
          "Consultants automating client work",
        ]}
        toolsOrTopics={[
          { title: "VS Code + Git", body: "Professional workflow from day 1 — not notebooks-only." },
          { title: "pandas & requests", body: "The two libraries that unlock 80% of business automation." },
          { title: "FastAPI", body: "Ship a real API by week 6." },
          { title: "Testing & packaging", body: "Write code you'd be happy to hand over." },
        ]}
        faqs={[
          { q: "Is prior programming experience required?", a: "No. We start from scratch, but at a professional pace." },
          { q: "Is this a good bridge to Data Science?", a: "Yes — this is the recommended pre-req for our DS/ML cohorts." },
          { q: "Are corporate cohorts available?", a: "Yes — private cohorts of 10+ are available on-site or virtually." },
          { q: "Do I get a certificate?", a: "Yes, ANEXAS Python Practitioner certificate with digital badge." },
        ]}
      />
    </SiteChrome>
  );
}