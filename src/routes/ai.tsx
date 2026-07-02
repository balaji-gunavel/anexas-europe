import { createFileRoute } from "@tanstack/react-router";
import { Bot, Brain, Clock, Cpu, MonitorPlay, Users } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/ai")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Applied Artificial Intelligence — ANEXAS" },
      { name: "description", content: "LLMs, RAG, agents and enterprise AI deployment patterns — a live cohort for professionals and leaders." },
      { property: "og:title", content: "Applied AI Certification — ANEXAS" },
      { property: "og:description", content: "AI for enterprise leaders — beyond the hype." },
      { property: "og:url", content: "/ai" },
    ],
    links: [{ rel: "canonical", href: "/ai" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Applied AI · Live cohort"
        title={<>Applied AI for professionals who ship, <span className="text-gradient-gold">not just prompt.</span></>}
        subtitle="LLMs, RAG, agents and enterprise deployment patterns. Built for engineers, product leaders and analysts who need AI systems that actually work in production."
        meta={[
          { icon: Clock, label: "10 weeks · live" },
          { icon: MonitorPlay, label: "Live online" },
          { icon: Bot, label: "Agents & LLMs" },
          { icon: Users, label: "Cohort of 25" },
        ]}
        outcomes={[
          "Design and deploy production-grade LLM applications.",
          "Build RAG systems with proper evaluation loops.",
          "Ship agents that use tools, memory and safety guardrails.",
          "Choose the right model, provider and cost pattern for the job.",
          "Understand fine-tuning vs. RAG vs. prompt engineering — deeply.",
          "Present AI use-case ROI to enterprise leadership.",
        ]}
        modules={[
          { title: "LLM foundations", items: ["Transformers 101", "Model families", "Pricing & tokens"] },
          { title: "Prompt engineering", items: ["Techniques", "Structured outputs", "Testing prompts"] },
          { title: "RAG systems", items: ["Chunking & indexing", "Vector DBs", "Evaluation"] },
          { title: "Agents & tools", items: ["ReAct & tool calling", "Memory patterns", "Guardrails"] },
          { title: "Deployment", items: ["Cost & latency", "Observability", "Safety & compliance"] },
          { title: "Capstone", items: ["Enterprise use-case", "Working prototype", "ROI story"] },
        ]}
        audience={[
          "Engineers moving into AI product work",
          "Product managers building AI features",
          "Analysts and consultants advising AI adoption",
          "Enterprise leaders scoping AI initiatives",
        ]}
        toolsOrTopics={[
          { title: "Model-agnostic", body: "Work with OpenAI, Anthropic, Gemini, and open models." },
          { title: "LangGraph / LangChain patterns", body: "Applied — not framework worship." },
          { title: "Evaluation-first", body: "Every project ships with an eval harness." },
          { title: "Ethics & safety", body: "Bias, privacy, hallucination handling — for real teams." },
        ]}
        faqs={[
          { q: "Do I need to be a programmer?", a: "Basic Python helps. Non-coders can join the leadership track for the same cohort." },
          { q: "Is this different from ML?", a: "Yes — this is applied AI / LLM systems. See the Machine Learning cohort for the ML fundamentals." },
          { q: "Are corporate cohorts available?", a: "Yes, and highly recommended — case studies use your enterprise context." },
          { q: "What do I leave with?", a: "A working AI prototype, an ROI story and a certificate signed by Amitabh Saxena." },
        ]}
      />
    </SiteChrome>
  );
}