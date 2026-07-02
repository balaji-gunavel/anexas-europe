import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Brain, Clock, Database, MonitorPlay, Users } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/data-science")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Data Science — ANEXAS" },
      { name: "description", content: "A 16-week live-led Data Science cohort. Python, statistics, ML, storytelling and a portfolio-first capstone." },
      { property: "og:title", content: "Data Science Certification — ANEXAS" },
      { property: "og:description", content: "Portfolio-first Data Science — for career switchers and mid-career pros." },
      { property: "og:url", content: "/data-science" },
    ],
    links: [{ rel: "canonical", href: "/data-science" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Data Science · Live cohort"
        title={<>The Data Science cohort <span className="text-gradient-gold">career switchers actually finish.</span></>}
        subtitle="16 weeks, live-led. Python, statistics, ML, storytelling and a portfolio-first capstone. Mentored by practitioners — not TAs."
        meta={[
          { icon: Clock, label: "16 weeks · live" },
          { icon: MonitorPlay, label: "Live · Hybrid" },
          { icon: Database, label: "Portfolio-first" },
          { icon: Users, label: "Cohort of 30" },
        ]}
        outcomes={[
          "Master Python, pandas, NumPy for real analytics workflows.",
          "Statistics you will actually use — not just formulas.",
          "Build and evaluate ML models the right way.",
          "Craft executive-grade data stories and dashboards.",
          "Complete 3 portfolio projects reviewed by mentors.",
          "Interview-ready with mock interviews and CV coaching.",
        ]}
        modules={[
          { title: "Python & pandas", items: ["Idioms", "Data wrangling", "APIs"] },
          { title: "Statistics for DS", items: ["Distributions", "Hypothesis testing", "Bayesian intuition"] },
          { title: "Machine learning", items: ["Regression & classification", "Trees & ensembles", "Evaluation"] },
          { title: "Visualisation", items: ["Matplotlib / Plotly", "Executive dashboards", "Storytelling"] },
          { title: "Big data & SQL", items: ["SQL for analytics", "Warehouses", "dbt basics"] },
          { title: "Capstone", items: ["Real dataset", "End-to-end project", "Portfolio review"] },
        ]}
        audience={[
          "Career switchers targeting data roles",
          "Analysts formalising DS skills",
          "Engineers moving into ML/DS",
          "Business leaders leading data teams",
        ]}
        toolsOrTopics={[
          { title: "Python · SQL · scikit-learn", body: "The core toolkit of a working data scientist." },
          { title: "Statistics with intuition", body: "Concepts taught with real examples, not formulas." },
          { title: "Portfolio reviews", body: "3 mentor-reviewed projects that make hiring easy." },
          { title: "Interview prep", body: "Mock interviews and CV coaching in the final month." },
        ]}
        salary={[
          { role: "Junior DS", range: "₹8–14 LPA" },
          { role: "Data Scientist", range: "₹14–28 LPA" },
          { role: "Sr. Data Scientist", range: "₹28–50 LPA" },
          { role: "DS Lead", range: "₹50–95 LPA" },
        ]}
        faqs={[
          { q: "Is this suitable for career switchers?", a: "Yes — this is designed exactly for professionals moving into data from other domains." },
          { q: "Do I need a maths background?", a: "College-level maths intuition is enough. We teach stats from first principles." },
          { q: "Job assistance?", a: "Portfolio review, mock interviews, CV coaching, and alumni referral network." },
          { q: "Certificate?", a: "ANEXAS Data Science Practitioner certificate with digital badge." },
        ]}
      />
    </SiteChrome>
  );
}