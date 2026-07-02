import { Link } from "@tanstack/react-router";
import {
  Linkedin,
  Youtube,
  Instagram,
  Facebook,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Download,
  CalendarClock,
  ArrowRight,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-[oklch(0.11_0.03_260)] text-[oklch(0.9_0.01_255)]">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold font-display text-lg font-bold text-gold-foreground">
                A
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold text-white">ANEXAS</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/50">
                  Global Academy
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              The global partner for professional certification and enterprise capability building —
              trusted by 500,000+ professionals and Fortune-listed organisations across India, the
              Middle East and beyond.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold" />
                <span>Bengaluru · Dubai · Riyadh · Doha</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-none text-gold" />
                <a href="mailto:info@anexas.net" className="hover:text-white">
                  info@anexas.net
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-none text-gold" />
                <a href="tel:+919008665253" className="hover:text-white">
                  +91 9008 665 253
                </a>
              </div>
            </div>
            <div className="mt-6 flex gap-2.5">
              {[Linkedin, Youtube, Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-gold hover:text-gold"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterCol
              title="Certifications"
              links={[
                { label: "Six Sigma", href: "/six-sigma" },
                { label: "CPHQ", href: "/cphq" },
                { label: "PMP", href: "/pmp" },
                { label: "Power BI", href: "/power-bi" },
                { label: "Python", href: "/python" },
              ]}
            />
            <FooterCol
              title="Corporate"
              links={[
                { label: "Corporate Training", href: "/corporate-training" },
                { label: "Corporate Consulting", href: "/corporate-consulting" },
                { label: "Industries", href: "/corporate-training" },
                { label: "Success Stories", href: "/success-stories" },
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                { label: "About", href: "/about" },
                { label: "Awards", href: "/awards" },
                { label: "Blogs", href: "/blog" },
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ]}
            />
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Get Started
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-white/75 hover:text-gold"
                  >
                    <CalendarClock className="h-3.5 w-3.5 text-gold" /> Book consultation
                  </Link>
                </li>
                <li>
                  <a
                    href="https://wa.me/919008665253"
                    className="inline-flex items-center gap-2 text-white/75 hover:text-gold"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-gold" /> WhatsApp us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-white/75 hover:text-gold"
                  >
                    <Download className="h-3.5 w-3.5 text-gold" /> Download brochure
                  </a>
                </li>
              </ul>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3"
              >
                <label className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
                  Newsletter
                </label>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="email"
                    placeholder="Work email"
                    className="h-9 w-full rounded-md border border-white/10 bg-transparent px-2.5 text-xs text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="grid h-9 w-9 flex-none place-items-center rounded-md bg-gold text-gold-foreground hover:opacity-95"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ANEXAS Consultancy. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
            <a href="#" className="inline-flex items-center gap-1.5 hover:text-white">
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link to={l.href} className="text-sm text-white/75 transition-colors hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}