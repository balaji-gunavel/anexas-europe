import { useState } from "react";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid work email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(20),
  interest: z.string().min(1, "Select a program"),
});

const programs = [
  "Six Sigma",
  "CPHQ (Healthcare)",
  "PMP",
  "Power BI",
  "Python / Data Science",
  "AI & Machine Learning",
  "Corporate Training",
];

export function LeadForm({ variant = "card" }: { variant?: "card" | "inline" }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 700));
    setStatus("done");
  };

  if (status === "done") {
    return (
      <div
        className={`${
          variant === "card" ? "rounded-2xl border border-border/60 bg-card p-8 shadow-elevated" : ""
        } text-center`}
      >
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent">
          <CheckCircle2 className="h-6 w-6 text-primary" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
          Thank you — we'll be in touch shortly.
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          A senior advisor will contact you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        variant === "card"
          ? "rounded-2xl border border-border/60 bg-card p-6 shadow-elevated md:p-8"
          : ""
      }
      noValidate
    >
      {variant === "card" && (
        <div className="mb-5">
          <p className="eyebrow">Free consultation</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
            Speak with a program advisor
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Career roadmap · syllabus · cohort dates · corporate pricing.
          </p>
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Full name" name="name" error={errors.name} />
        <Field label="Work email" name="email" type="email" error={errors.email} />
        <Field label="Phone / WhatsApp" name="phone" type="tel" error={errors.phone} />
        <div>
          <label className="text-xs font-medium text-foreground/80">Program</label>
          <select
            name="interest"
            defaultValue=""
            className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
          >
            <option value="" disabled>
              Select a program
            </option>
            {programs.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p className="mt-1 text-xs text-destructive">{errors.interest}</p>
          )}
        </div>
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-navy px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elevated transition-opacity hover:opacity-95 disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Request a callback"}
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        By submitting you agree to be contacted by ANEXAS. We respect your privacy.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-foreground/80">{label}</label>
      <input
        name={name}
        type={type}
        className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/20"
        placeholder={label}
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}