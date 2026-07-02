import { createFileRoute } from "@tanstack/react-router";
import { Clock, Factory, MonitorPlay, Users, Workflow, Wrench } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/lean")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Lean Certification — ANEXAS" },
      { name: "description", content: "Lean fundamentals, Value Stream Mapping and Kaizen for operational excellence. Live-led certification." },
      { property: "og:title", content: "Lean Certification — ANEXAS" },
      { property: "og:description", content: "Lean for operational excellence — practitioner track." },
      { property: "og:url", content: "/lean" },
    ],
    links: [{ rel: "canonical", href: "/lean" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Lean · Live cohort"
        title={<>Lean for professionals who lead <span className="text-gradient-gold">operational excellence.</span></>}
        subtitle="Value Stream Mapping, kaizen, standard work and shop-floor coaching. Live-led by practitioners with 20+ years of Fortune-listed deployment experience."
        meta={[
          { icon: Clock, label: "4 weeks · live" },
          { icon: MonitorPlay, label: "Live · Online" },
          { icon: Factory, label: "Shop-floor ready" },
          { icon: Users, label: "Cohort of 25" },
        ]}
        outcomes={[
          "Lead your first Value Stream Mapping event confidently.",
          "Facilitate kaizen bursts and gemba walks.",
          "Implement standard work and visual management.",
          "Diagnose the 8 wastes and quantify their cost.",
          "Build a project charter for a real Lean pilot.",
          "Prepare for Lean Six Sigma Green Belt.",
        ]}
        modules={[
          { title: "Lean thinking", items: ["History & principles", "5 principles of Lean", "Toyota Production System"] },
          { title: "8 wastes & value", items: ["Identify waste", "Value-adding vs non-value", "Cost quantification"] },
          { title: "Value Stream Mapping", items: ["Current-state", "Future-state", "Implementation plan"] },
          { title: "Kaizen & standard work", items: ["Kaizen events", "Standard work", "Visual management"] },
          { title: "Capstone", items: ["Live project charter", "VSM of your process", "Roadmap"] },
        ]}
        audience={[
          "Operations professionals",
          "Quality coordinators & engineers",
          "Supply chain and manufacturing leaders",
          "Aspiring Six Sigma Green Belts",
        ]}
        toolsOrTopics={[
          { title: "VSM templates", body: "Current-state and future-state templates you can reuse." },
          { title: "Kaizen playbook", body: "Facilitator playbook for kaizen bursts." },
          { title: "Standard work library", body: "Sample standard work sheets across industries." },
          { title: "Bridge to Six Sigma", body: "Direct pathway into our LSSGB cohort." },
        ]}
        faqs={[
          { q: "Is this the same as Six Sigma?", a: "No — Lean focuses on waste & flow, Six Sigma on variation. Lean Six Sigma combines both." },
          { q: "Manufacturing only?", a: "No — Lean applies to services, healthcare, IT and back-office equally." },
          { q: "Certificate?", a: "ANEXAS Lean Practitioner certificate with digital badge." },
          { q: "Can I upgrade to LSSGB?", a: "Yes — 100% of Lean tuition is credited toward our Green Belt cohort." },
        ]}
      />
    </SiteChrome>
  );
}