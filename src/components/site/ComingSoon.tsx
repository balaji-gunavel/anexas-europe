import { Link } from "@tanstack/react-router";
import { ArrowLeft, Sparkles } from "lucide-react";
import { SiteChrome } from "./SiteChrome";
import { LeadForm } from "./LeadForm";

export function ComingSoon({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <SiteChrome>
      <section className="container-page grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background px-3 py-1.5 text-xs font-medium text-foreground/70">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> {eyebrow}
          </div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{description}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            This dedicated page is being crafted with the same care as the rest of the ANEXAS
            experience. In the meantime, speak with an advisor and we'll tailor a plan for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary"
            >
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
            <a
              href="https://wa.me/919008665253"
              className="inline-flex items-center gap-2 rounded-full gradient-navy px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="lg:col-span-5">
          <LeadForm />
        </div>
      </section>
    </SiteChrome>
  );
}