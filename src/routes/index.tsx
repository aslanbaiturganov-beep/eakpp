import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Users, MessagesSquare, Calendar, MapPin, Wallet, GraduationCap, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TeacherCard } from "@/components/TeacherCard";
import { teachers, formatCards } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ЕАКПП — Обучение когнитивно-поведенческой психотерапии" },
      {
        name: "description",
        content:
          "Курсы, супервизия и профессиональное сообщество КПТ. Программа «Основы КПТ: от теории к практике» с преподавателями-практиками.",
      },
      { property: "og:title", content: "ЕАКПП — Обучение когнитивно-поведенческой психотерапии" },
      {
        property: "og:description",
        content: "Доказательный подход в психотерапии. Программа 216 часов, 6 модулей, ведущие преподаватели.",
      },
    ],
  }),
  component: Home,
});

const formatIcons = [BookOpen, MessagesSquare, Users];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white/70 px-3 py-1 text-xs font-medium text-brand-deep backdrop-blur">
              Профессиональное сообщество · КПТ
            </span>
            <h1 className="mt-5 text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">
              Евразийская Ассоциация Когнитивно-Поведенческой Психотерапии
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Обучаем психологов, психотерапевтов и врачей доказательному подходу
              в психотерапии — от теории к практике.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-brand-deep hover:bg-brand-deep/90 text-primary-foreground">
                <Link to="/program">
                  Записаться на программу <ArrowRight className="ml-1" size={18} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-brand-deep/40 text-brand-deep hover:bg-brand-light/40">
                <Link to="/join">Узнать о вступлении</Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-8 rounded-[40%] blur-3xl opacity-60" style={{ background: "var(--gradient-brand)" }} />
            <div className="relative rounded-3xl border border-border bg-white/70 p-8 backdrop-blur-md shadow-[var(--shadow-soft)]">
              <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Ближайший поток</div>
              <div className="mt-3 text-2xl font-semibold text-foreground">Основы КПТ: от теории к практике</div>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3"><Calendar size={18} className="text-brand-deep shrink-0" /> Старт: 3–4 октября 2026 г.</li>
                <li className="flex gap-3"><BookOpen size={18} className="text-brand-deep shrink-0" /> 6 модулей: семинар + мастерская + интервизия</li>
                <li className="flex gap-3"><Wallet size={18} className="text-brand-deep shrink-0" /> 125 000 ₸ за один блок</li>
                <li className="flex gap-3"><MapPin size={18} className="text-brand-deep shrink-0" /> БЦ «Нурлытау», Алматы</li>
              </ul>
              <Button asChild className="mt-6 w-full bg-brand-deep hover:bg-brand-deep/90">
                <Link to="/program">Подробнее о программе</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Что такое КПТ */}
      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Метод</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Что такое КПТ</h2>
          </div>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Когнитивно-поведенческая психотерапия (КПТ) — одно из ведущих направлений
              современной краткосрочной психотерапии. В её основе идея, что причиной
              психологических трудностей служат дисфункциональные паттерны мышления и поведения.
            </p>
            <p>
              КПТ отличается ясностью подхода и научной обоснованностью: её эффективность
              подтверждена тысячами клинических исследований и мета-анализов. Метод помогает
              находить и менять неэффективные привычки мышления и поведения, заменяя их
              на более полезные.
            </p>
          </div>
        </div>
      </section>

      {/* Формат обучения */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Формат</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Как устроено обучение</h2>
            <p className="mt-4 text-muted-foreground">
              Каждый модуль состоит из трёх взаимодополняющих частей.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {formatCards.map((c, i) => {
              const Icon = formatIcons[i];
              return (
                <div key={c.title} className="rounded-2xl border border-border bg-card p-7 transition-all hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wider text-brand-deep">{c.hours}</div>
                  <p className="mt-3 text-sm text-muted-foreground">{c.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
            Для получения свидетельства о повышении квалификации по каждому модулю необходимо
            пройти все три части: семинар, мастерскую КПТ и интервизию.
          </p>
        </div>
      </section>

      {/* Преподаватели */}
      <section className="py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Преподаватели</div>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Кто ведёт программу</h2>
            </div>
            <Link to="/about" className="text-sm font-medium text-brand-deep hover:underline">
              О руководстве ассоциации →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((t) => <TeacherCard key={t.name} t={t} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-border p-10 md:p-14" style={{ background: "var(--gradient-hero), var(--surface)" }}>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-brand-deep">
                  <GraduationCap size={18} />
                  <span className="text-xs font-medium uppercase tracking-widest">Присоединяйтесь</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Готовы присоединиться к профессиональному сообществу?
                </h2>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  Напишите нам в WhatsApp — мы расскажем, как проходит запись
                  на программу и вступление в ассоциацию.
                </p>
              </div>
              <div className="lg:pl-6">
                <a
                  href="https://wa.me/77017108694?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%AE%D0%BB%D0%B8%D1%8F%21%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%20%D0%95%D0%90%D0%9A%D0%9F%D0%9F."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  <MessageCircle size={18} />
                  Написать Юлии в WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
