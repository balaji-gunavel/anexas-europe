import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Globe } from "lucide-react";

const courseLinks = [
  { label: "Six Sigma", href: "/six-sigma" },
  { label: "CPHQ (Healthcare)", href: "/cphq" },
  { label: "PMP", href: "/pmp" },
  { label: "Power BI", href: "/power-bi" },
  { label: "Python", href: "/python" },
  { label: "Artificial Intelligence", href: "/ai" },
  { label: "Machine Learning", href: "/machine-learning" },
  { label: "Data Science", href: "/data-science" },
  { label: "Cloud Certifications", href: "/cloud" },
];


export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors ${
        scrolled
          ? "border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-background/60 backdrop-blur"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg gradient-navy text-primary-foreground font-display text-lg font-bold">
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              ANEXAS
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
              Global Academy
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <button className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground">
              Courses <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-1 rounded-2xl border border-border/70 bg-popover p-3 shadow-elevated">
                {courseLinks.map((c) => (
                  <Link
                    key={c.href}
                    to={c.href}
                    className="rounded-lg px-3 py-2.5 text-sm text-foreground/80 hover:bg-secondary hover:text-foreground"
                  >
                    {c.label}
                  </Link>
                ))}
                <Link
                  to="/courses"
                  className="col-span-2 mt-1 flex items-center justify-between rounded-lg bg-secondary px-3 py-2.5 text-sm font-medium text-foreground"
                >
                  View all courses
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
          <NavLink to="/corporate-training">Corporate</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/awards">Awards</NavLink>
          <NavLink to="/success-stories">Success</NavLink>
          <NavLink to="/blog">Insights</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-medium text-muted-foreground hover:text-foreground"
            aria-label="Change language"
          >
            <Globe className="h-3.5 w-3.5" /> EN
          </button>
          <Link
            to="/contact"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
          >
            Talk to advisor
          </Link>
          <Link
            to="/corporate-training"
            className="rounded-full gradient-navy px-4 py-2 text-sm font-semibold text-primary-foreground shadow-elevated hover:opacity-95"
          >
            Book a demo
          </Link>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background lg:hidden">
          <div className="container-page space-y-1 py-4">
            {["/six-sigma", "/cphq", "/pmp", "/corporate-training", "/about", "/awards", "/blog", "/contact"].map(
              (href) => (
                <Link
                  key={href}
                  to={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary"
                >
                  {href.replace("/", "").replace("-", " ") || "Home"}
                </Link>
              ),
            )}
            <Link
              to="/corporate-training"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full gradient-navy px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Book a demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
      activeProps={{ className: "text-foreground" }}
    >
      {children}
    </Link>
  );
}