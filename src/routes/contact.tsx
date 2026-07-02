import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/contact")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Contact ANEXAS — India, UAE, KSA, Qatar, Oman & Online" },
      { name: "description", content: "Reach ANEXAS in Bengaluru, Dubai, Riyadh, Doha and Muscat. WhatsApp, phone, email, or book a free 15-minute consultation." },
      { property: "og:title", content: "Contact ANEXAS" },
      { property: "og:description", content: "Reach our global offices or book a free 15-minute consultation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const OFFICES = [
  { city: "Bengaluru", role: "Global HQ", addr: "HSR Layout, Bengaluru 560102", phone: "+91 9008 665 253", email: "info@anexas.net" },
  { city: "Dubai", role: "GCC Office", addr: "Business Bay, Dubai", phone: "+971 50 000 0000", email: "uae@anexas.net" },
  { city: "Riyadh", role: "KSA Office", addr: "Olaya District, Riyadh", phone: "+966 50 000 0000", email: "ksa@anexas.net" },
  { city: "Doha", role: "Qatar Office", addr: "West Bay, Doha", phone: "+974 3000 0000", email: "qa@anexas.net" },
];

const FAQS = [
  { q: "What are your business hours?", a: "India: 9 AM – 8 PM IST · GCC: 9 AM – 6 PM GST · Monday to Saturday. WhatsApp is monitored 7 days a week." },
  { q: "How quickly do you respond?", a: "Within one business day for all form submissions. Usually within a few hours during working hours." },
  { q: "Do you deliver corporate cohorts on-site?", a: "Yes — across India, the GCC and select global locations. Book a discovery call to scope." },
  { q: "Can I book a consultation before enrolling?", a: "Yes. Every learner is offered a free 15-minute advisor call before enrolment." },
];

function Page() {
  const [activeOffice, setActiveOffice] = useState(0);

  return (
    <SiteChrome>
      {/* Hero + quick contact strip */}
      <section className="border-b border-border/70">
        <div className="container-page py-14 md:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow">Contact</p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                Talk to a real human, in your timezone.
              </h1>
              <p className="mt-4 text-muted-foreground">
                From cohort dates to corporate proposals, we respond within one business day. Or —
                pick up the phone. Founder <span className="font-semibold text-foreground">Amitabh Saxena</span> personally reviews every enterprise enquiry.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a href="tel:+919008665253" className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 hover:border-foreground/30">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Phone className="h-5 w-5" /></span>
                  <div><p className="text-xs text-muted-foreground">Call now</p><p className="text-sm font-semibold text-foreground">+91 9008 665 253</p></div>
                </a>
                <a href="https://wa.me/919008665253" className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 hover:border-foreground/30">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[oklch(0.7_0.16_155)] text-white"><MessageCircle className="h-5 w-5" /></span>
                  <div><p className="text-xs text-muted-foreground">WhatsApp</p><p className="text-sm font-semibold text-foreground">Chat instantly</p></div>
                </a>
                <a href="mailto:info@anexas.net" className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 hover:border-foreground/30">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gold text-gold-foreground"><Mail className="h-5 w-5" /></span>
                  <div><p className="text-xs text-muted-foreground">Email</p><p className="text-sm font-semibold text-foreground">info@anexas.net</p></div>
                </a>
                <a href="#lead" className="flex items-center gap-3 rounded-2xl gradient-navy p-4 text-primary-foreground">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><CalendarClock className="h-5 w-5 text-gold" /></span>
                  <div><p className="text-xs text-white/70">Book</p><p className="text-sm font-semibold">Free 15-min consultation</p></div>
                </a>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <p className="text-xs text-muted-foreground">Follow us</p>
                {[Linkedin, Youtube, Instagram, Facebook].map((I, i) => (
                  <a key={i} href="#" className="grid h-8 w-8 place-items-center rounded-full border border-border text-foreground/70 hover:border-foreground/40 hover:text-foreground" aria-label="Social">
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Interactive Map + office switcher */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-elevated">
                <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[oklch(0.9_0.02_220)] via-[oklch(0.85_0.03_240)] to-[oklch(0.75_0.04_258)]">
                  {/* Stylised map dots */}
                  <svg viewBox="0 0 800 600" className="absolute inset-0 h-full w-full opacity-40">
                    <defs>
                      <pattern id="dots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                        <circle cx="1.5" cy="1.5" r="1" fill="oklch(0.35 0.08 258)" />
                      </pattern>
                    </defs>
                    <rect width="800" height="600" fill="url(#dots)" />
                  </svg>
                  {[
                    { x: "72%", y: "58%", label: "Bengaluru" },
                    { x: "58%", y: "45%", label: "Dubai" },
                    { x: "52%", y: "42%", label: "Riyadh" },
                    { x: "60%", y: "44%", label: "Doha" },
                  ].map((p, i) => (
                    <button
                      key={p.label}
                      onClick={() => setActiveOffice(i)}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: p.x, top: p.y }}
                      aria-label={p.label}
                    >
                      <span className={`relative grid h-3 w-3 place-items-center rounded-full ${activeOffice === i ? "bg-gold" : "bg-primary"}`}>
                        <span className={`absolute inline-flex h-full w-full rounded-full ${activeOffice === i ? "bg-gold" : "bg-primary"} opacity-60 animate-ping`} />
                      </span>
                      <span className={`absolute left-4 -top-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm ${activeOffice === i ? "bg-gold text-gold-foreground" : "bg-background text-foreground"}`}>{p.label}</span>
                    </button>
                  ))}
                </div>
                <div className="border-t border-border/70 p-6">
                  <p className="eyebrow">Selected office</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-foreground">{OFFICES[activeOffice].city} · {OFFICES[activeOffice].role}</p>
                  <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {OFFICES[activeOffice].addr}</span>
                    <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> {OFFICES[activeOffice].phone}</span>
                    <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> {OFFICES[activeOffice].email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offices grid */}
      <section className="container-page mt-20">
        <p className="eyebrow">Global offices</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Where you can meet us</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((o, i) => (
            <button
              key={o.city}
              onClick={() => setActiveOffice(i)}
              className={`text-left rounded-2xl border p-6 transition-all ${activeOffice === i ? "border-foreground/40 bg-secondary" : "border-border/70 bg-card hover:border-foreground/30"}`}
            >
              <p className="font-display text-xl font-semibold text-foreground">{o.city}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gold">{o.role}</p>
              <p className="mt-4 text-sm text-muted-foreground">{o.addr}</p>
              <p className="mt-1 text-sm text-foreground/85">{o.phone}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Hours + form + book consultation */}
      <section id="lead" className="container-page mt-20">
        <div className="grid gap-10 rounded-3xl border border-border/70 bg-card p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Book a consultation</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Free 15-minute advisor call</h2>
            <p className="mt-4 text-muted-foreground">Get a personalised roadmap, cohort dates and corporate pricing. We respond within one business day.</p>
            <div className="mt-6 rounded-2xl bg-secondary p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Business hours</div>
              <ul className="mt-3 space-y-1 text-sm text-foreground/85">
                <li>India · Mon–Sat · 9 AM – 8 PM IST</li>
                <li>GCC · Sun–Thu · 9 AM – 6 PM GST</li>
                <li>WhatsApp · 7 days a week</li>
              </ul>
            </div>
            <a href="tel:+919008665253" className="mt-6 inline-flex items-center gap-2 rounded-full gradient-navy px-5 py-3 text-sm font-semibold text-primary-foreground">
              Or call directly <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="lg:col-span-7">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="container-page mt-20">
        <p className="eyebrow">FAQs</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-foreground">Before you reach out</h2>
        <div className="mt-8 grid gap-3 lg:grid-cols-2">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border/70 bg-card p-5 open:shadow-elevated">
              <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-semibold text-foreground marker:hidden">
                {f.q}
                <span className="mt-0.5 text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-24" />
    </SiteChrome>
  );
}