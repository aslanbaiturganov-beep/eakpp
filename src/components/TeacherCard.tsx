import type { Teacher } from "@/lib/site-data";

export function TeacherCard({ t }: { t: Teacher }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5">
      <span
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: "var(--gradient-accent)" }}
      />
      {t.photo ? (
        <img
          src={t.photo}
          alt={`Портрет: ${t.name}`}
          loading="lazy"
          className="mb-4 h-20 w-20 rounded-full object-cover object-[50%_12%] ring-2 ring-brand-light"
        />
      ) : (
        <div
          className="mb-4 flex h-20 w-20 items-center justify-center rounded-full text-lg font-semibold text-brand-deep"
          style={{ background: "var(--gradient-brand)" }}
        >
          {t.initials}
        </div>
      )}
      <h3 className="text-base font-semibold text-foreground">{t.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{t.title}</p>
    </article>
  );
}
