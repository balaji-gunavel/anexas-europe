import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, Phone, CalendarClock } from "lucide-react";

export function StickyCta() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show || closed) return null;

  return (
    <div className="fixed bottom-5 left-5 z-30 hidden max-w-sm items-center gap-3 rounded-2xl border border-border/60 bg-background/95 p-3 pr-4 shadow-elevated backdrop-blur md:flex">
      <button
        onClick={() => setClosed(true)}
        className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:bg-secondary"
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <div className="grid h-10 w-10 place-items-center rounded-xl gradient-navy text-primary-foreground">
        <CalendarClock className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-foreground">Talk to a program advisor</p>
        <p className="text-xs text-muted-foreground">Free 15-min consultation · India & GCC</p>
      </div>
      <div className="flex items-center gap-2">
        <a
          href="tel:+919008665253"
          className="grid h-9 w-9 place-items-center rounded-full border border-border text-foreground hover:bg-secondary"
          aria-label="Call"
        >
          <Phone className="h-4 w-4" />
        </a>
        <Link
          to="/contact"
          className="rounded-full gradient-navy px-3 py-2 text-xs font-semibold text-primary-foreground"
        >
          Book
        </Link>
      </div>
    </div>
  );
}