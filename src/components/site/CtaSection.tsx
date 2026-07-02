import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import { LeadForm } from "./LeadForm";

export function CtaSection({
  eyebrow = "Book a free consultation",
  title = "Ready to take the next step?",
  body = "Speak with a senior advisor. Get a personalised career roadmap, syllabus and cohort dates.",
}: {
  eyebrow?: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="mt-24">
      <div className="container-page">
        <div className="grid gap-10 rounded-[2rem] gradient-navy p-8 text-primary-foreground md:p-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {title}
            </h2>
            <p className="mt-4 max-w-lg text-white/70">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+919008665253"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-gold-foreground hover:opacity-95"
              >
                <Phone className="h-4 w-4" /> Call now
              </a>
              <a
                href="https://wa.me/919008665253"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Book consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/60">
              Founder & Master Trainer — <span className="font-semibold text-gold">Amitabh Saxena</span>
            </p>
          </div>
          <div className="lg:col-span-6">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}