import { createFileRoute } from "@tanstack/react-router";
import { Clock, Cloud, MonitorPlay, ServerCog, ShieldCheck, Users } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/cloud")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Cloud Certifications — AWS · Azure · GCP — ANEXAS" },
      { name: "description", content: "Practitioner and Associate pathways for AWS, Azure and GCP. Lab-first, live-led cohorts." },
      { property: "og:title", content: "Cloud Certifications — ANEXAS" },
      { property: "og:description", content: "AWS · Azure · GCP practitioner and associate certifications." },
      { property: "og:url", content: "/cloud" },
    ],
    links: [{ rel: "canonical", href: "/cloud" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Cloud · Live cohort"
        title={<>Cloud certifications, built on <span className="text-gradient-gold">actual labs.</span></>}
        subtitle="AWS, Azure and GCP practitioner and associate pathways. Lab-first, live-led. Certification prep with real deployment experience — not slides."
        meta={[
          { icon: Clock, label: "6–12 weeks" },
          { icon: MonitorPlay, label: "Live + hands-on labs" },
          { icon: ServerCog, label: "AWS · Azure · GCP" },
          { icon: Users, label: "Cohort of 25" },
        ]}
        outcomes={[
          "Pass Practitioner and Associate certifications first attempt.",
          "Deploy real workloads across compute, storage and networking.",
          "Understand IAM, security and cost governance deeply.",
          "Design cloud-native architectures using best practices.",
          "Own a portfolio of deployed cloud projects.",
          "Ready for cloud engineering, architecture or DevOps roles.",
        ]}
        modules={[
          { title: "Cloud fundamentals", items: ["IaaS/PaaS/SaaS", "Regions & AZs", "Shared responsibility"] },
          { title: "Compute & storage", items: ["VMs & containers", "Object & block storage", "Databases"] },
          { title: "Networking", items: ["VPC / VNet", "Load balancing", "DNS & CDN"] },
          { title: "Identity & security", items: ["IAM", "Encryption", "Compliance"] },
          { title: "Cost & governance", items: ["Billing & budgets", "Tagging", "FinOps basics"] },
          { title: "Capstone", items: ["Deploy a real workload", "Cost & security review", "Certification exam prep"] },
        ]}
        audience={[
          "IT professionals moving to cloud",
          "Developers targeting cloud-native roles",
          "Solutions architects seeking certifications",
          "Ops engineers moving to DevOps",
        ]}
        toolsOrTopics={[
          { title: "AWS labs", body: "Real AWS console — deploy every architecture we teach." },
          { title: "Azure labs", body: "Azure Portal + CLI for practitioner and associate." },
          { title: "GCP labs", body: "Google Cloud Console for practitioner pathway." },
          { title: "Cert exam prep", body: "Mock exams for each certification track." },
        ]}
        faqs={[
          { q: "Which cloud should I start with?", a: "AWS is most in-demand globally; Azure often required in enterprises. We help you decide during your advisor call." },
          { q: "Are exam vouchers included?", a: "Exam fees are separate. We provide discount codes and full application support." },
          { q: "Do I need programming?", a: "Basic scripting helps. Not required for practitioner tracks." },
          { q: "Corporate cohorts?", a: "Yes — private cohorts of 15+ with cloud accounts provisioned by ANEXAS." },
        ]}
      />
    </SiteChrome>
  );
}