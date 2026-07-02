const LOGOS = [
  "Tata Steel",
  "Wipro",
  "Infosys",
  "L&T",
  "Aramco",
  "Emirates",
  "Cleveland Clinic",
  "Aster DM",
  "HDFC Bank",
  "Etihad",
  "Almarai",
  "Reliance",
];

export function LogoCloud({
  label = "Trusted by leading enterprises across India and the GCC",
}: {
  label?: string;
}) {
  return (
    <div>
      <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {LOGOS.map((name) => (
          <div
            key={name}
            className="flex h-12 items-center justify-center rounded-lg text-center font-display text-base font-semibold tracking-tight text-foreground/40 transition-colors hover:text-foreground/70"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}