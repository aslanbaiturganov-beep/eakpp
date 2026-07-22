import type { Teacher } from "@/lib/site-data";

export function TeacherCard({ t }: { t: Teacher }) {
  return (
    <article className="group rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full text-lg font-semibold text-brand-deep"
           style={{ background: "var(--gradient-brand)" }}>
        {t.initials}
      </div>
      <h3 className="text-base font-semibold text-foreground">{t.name}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{t.title}</p>
    </article>
  );
}
