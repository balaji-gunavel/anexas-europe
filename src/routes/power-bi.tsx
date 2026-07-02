import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Clock, Database, LayoutDashboard, MonitorPlay, Users } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/power-bi")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Power BI for Professionals — ANEXAS" },
      { name: "description", content: "Enterprise dashboards, DAX modelling and executive reporting with Power BI. Live-led cohort by ANEXAS." },
      { property: "og:title", content: "Power BI Certification — ANEXAS" },
      { property: "og:description", content: "Build dashboards, DAX and executive reporting that leaders actually use." },
      { property: "og:url", content: "/power-bi" },
    ],
    links: [{ rel: "canonical", href: "/power-bi" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Power BI · Live cohort"
        title={<>The Power BI cohort <span className="text-gradient-gold">business leaders actually deploy.</span></>}
        subtitle="Move from chart-making to executive dashboards that drive decisions. DAX, data modelling, storytelling and enterprise deployment — live-led."
        meta={[
          { icon: Clock, label: "6 weeks · live" },
          { icon: MonitorPlay, label: "Live online" },
          { icon: LayoutDashboard, label: "Real dashboards" },
          { icon: Users, label: "Cohort of 25" },
        ]}
        outcomes={[
          "Design end-to-end dashboards that CXOs actually use.",
          "Master DAX from CALCULATE to time-intelligence.",
          "Model data with proper star schemas — no more one-table hacks.",
          "Deploy, share and govern reports across an enterprise.",
          "Build the portfolio pieces to change your data role.",
          "Understand row-level security and workspace governance.",
        ]}
        modules={[
          { title: "Foundations & Power Query", items: ["Get, transform, load", "Query folding", "Data profiling"] },
          { title: "Data modelling", items: ["Star schema", "Relationships", "Calculated columns vs measures"] },
          { title: "DAX in depth", items: ["CALCULATE deep dive", "Time intelligence", "Iterators & context"] },
          { title: "Visual storytelling", items: ["Dashboard IA", "Executive design patterns", "Accessibility"] },
          { title: "Deployment", items: ["Workspaces", "Row-level security", "Deployment pipelines"] },
          { title: "Capstone project", items: ["Real business scenario", "Executive review", "Portfolio-ready dashboard"] },
        ]}
        audience={[
          "Business analysts and finance professionals moving to BI",
          "Data engineers/analysts adding DAX depth",
          "Business leaders responsible for reporting quality",
          "Consultants building client dashboards",
        ]}
        toolsOrTopics={[
          { title: "Power BI Desktop & Service", body: "Every session is live-hands-on in the actual tool, not slides." },
          { title: "DAX Studio & Tabular Editor", body: "Learn how professional Power BI teams actually work." },
          { title: "Real datasets", body: "Retail, BFSI and manufacturing datasets — not toys." },
          { title: "Executive templates", body: "You leave with dashboard templates a CFO would sign off." },
        ]}
        salary={[
          { role: "BI Analyst", range: "₹8–14 LPA" },
          { role: "BI Consultant", range: "₹15–25 LPA" },
          { role: "BI Lead", range: "₹25–40 LPA" },
          { role: "Head of BI", range: "₹45–75 LPA" },
        ]}
        faqs={[
          { q: "Do I need SQL to join?", a: "Comfort with Excel is enough. SQL basics are covered in module 01." },
          { q: "Do I get a certificate?", a: "Yes — an ANEXAS Power BI Practitioner certificate plus digital badge for LinkedIn." },
          { q: "Are corporate cohorts available?", a: "Yes, private cohorts for 10+ can be delivered on-site or virtually." },
          { q: "What if I miss a live session?", a: "All sessions are recorded and available for lifetime access." },
        ]}
      />
    </SiteChrome>
  );
}