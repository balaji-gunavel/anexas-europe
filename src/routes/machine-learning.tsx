import { createFileRoute } from "@tanstack/react-router";
import { Brain, Clock, LineChart, MonitorPlay, TestTube2, Users } from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { CourseLanding } from "@/components/site/CourseLanding";

export const Route = createFileRoute("/machine-learning")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Machine Learning — ANEXAS" },
      { name: "description", content: "Supervised, unsupervised, model evaluation and MLOps for real production. Live-led ML cohort." },
      { property: "og:title", content: "Machine Learning Certification — ANEXAS" },
      { property: "og:description", content: "Applied ML — from theory to production." },
      { property: "og:url", content: "/machine-learning" },
    ],
    links: [{ rel: "canonical", href: "/machine-learning" }],
  }),
});

function Page() {
  return (
    <SiteChrome>
      <CourseLanding
        eyebrow="Machine Learning · Live cohort"
        title={<>Machine Learning — <span className="text-gradient-gold">applied, evaluated, deployed.</span></>}
        subtitle="Supervised, unsupervised, model evaluation, MLOps and production patterns. Built to make you employable as an ML practitioner — not just certified."
        meta={[
          { icon: Clock, label: "10 weeks · live" },
          { icon: MonitorPlay, label: "Live online" },
          { icon: Brain, label: "Applied ML" },
          { icon: Users, label: "Cohort of 25" },
        ]}
        outcomes={[
          "Build production ML models — not just notebooks.",
          "Master model evaluation, bias-variance and calibration.",
          "Implement MLOps: tracking, versioning, deployment.",
          "Diagnose and fix real-world data leakage and drift.",
          "Communicate ML tradeoffs to business stakeholders.",
          "Build a portfolio of 3 shipped ML projects.",
        ]}
        modules={[
          { title: "Foundations", items: ["Statistics recap", "Linear & logistic regression", "Bias-variance"] },
          { title: "Trees & ensembles", items: ["Decision trees", "Random forests", "Gradient boosting"] },
          { title: "Unsupervised", items: ["Clustering", "PCA", "Anomaly detection"] },
          { title: "Deep learning intro", items: ["Neural nets basics", "PyTorch", "Transfer learning"] },
          { title: "MLOps", items: ["Experiment tracking", "Deployment", "Monitoring & drift"] },
          { title: "Capstone", items: ["End-to-end project", "Deployed model", "Portfolio README"] },
        ]}
        audience={[
          "Analysts moving into ML",
          "Software engineers adding ML skills",
          "Data scientists formalising production skills",
          "Consultants advising ML programmes",
        ]}
        toolsOrTopics={[
          { title: "scikit-learn + PyTorch", body: "Standard stack for classical + deep ML." },
          { title: "MLflow", body: "Experiment tracking done properly." },
          { title: "FastAPI + Docker", body: "Ship models as real services." },
          { title: "Kaggle-tier projects", body: "Real datasets, evaluated rigorously." },
        ]}
        faqs={[
          { q: "Do I need Python before this?", a: "Yes — comfort with Python & pandas. Our Python cohort is the recommended pre-req." },
          { q: "How is this different from AI?", a: "This is ML fundamentals & MLOps. Our Applied AI cohort focuses on LLMs and agents." },
          { q: "Are corporate cohorts available?", a: "Yes — including private cohorts with your own datasets." },
          { q: "Certificate?", a: "ANEXAS ML Practitioner certificate with digital badge." },
        ]}
      />
    </SiteChrome>
  );
}