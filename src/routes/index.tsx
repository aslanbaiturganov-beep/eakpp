import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Users,
  MessagesSquare,
  Calendar,
  MapPin,
  Wallet,
  GraduationCap,
  MessageCircle,
  CheckCircle2,
  Phone,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TeacherCard } from "@/components/TeacherCard";
import { teachers, formatCards, modules, whatsAppPhone, whatsAppMessages } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ЕАКПП — Обучение когнитивно-поведенческой психотерапии" },
      {
        name: "description",
        content:
          "Базовый курс по когнитивно-поведенческой психотерапии от ЕАКПП. 6 модулей, 216 часов, очное обучение в Алматы.",
      },
      { property: "og:title", content: "ЕАКПП — Обучение когнитивно-поведенческой психотерапии" },
      {
        property: "og:description",
        content: "Базовый курс по КПТ. Старт 3 октября 2026, 6 модулей, 216 часов, Алматы.",
      },
    ],
  }),
  component: Home,
});

const formatIcons = [BookOpen, Users, MessagesSquare];

const audience = [
  "психологам",
  "психотерапевтам",
  "врачам",
  "консультантам",
  "студентам старших курсов профильных специальностей",
  "специалистам помогающих профессий",
];

const whatsAppUrl = `https://wa.me/${whatsAppPhone}?text=${encodeURIComponent(whatsAppMessages.program)}`;

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">
              Евразийская Ассоциация Когнитивно-Поведенческой Психотерапии
            </div>
            <h1 className="mt-4 text-4xl font-semibold text-foreground sm:text-5xl lg:text-6xl">
              Базовый курс по когнитивно-поведенческой психотерапии
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Освойте один из самых востребованных и научно обоснованных методов современной психотерапии под руководством практикующих специалистов.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Calendar size={16} className="text-brand-deep" />
                <span>Старт обучения: <strong className="text-foreground">3 октября 2026 года</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-brand-deep" />
                <span>Формат: <strong className="text-foreground">очное обучение, Алматы</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <Wallet size={16} className="text-brand-deep" />
                <span>Стоимость: <strong className="text-foreground">125 000 ₸ за модуль</strong></span>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-brand-deep hover:bg-brand-deep/90 text-primary-foreground">
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                  Записаться на обучение <ArrowRight className="ml-1" size={18} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-brand-deep/40 text-brand-deep hover:bg-brand-light/40">
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                  Получить консультацию
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-brand-deep hover:bg-brand-light/30">
                <Link to="/program">О программе</Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-8 rounded-[40%] blur-3xl opacity-60" style={{ background: "var(--gradient-brand)" }} />
            <div className="relative rounded-3xl border border-border bg-white/70 p-8 backdrop-blur-md shadow-[var(--shadow-soft)]">
              <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Ближайший поток</div>
              <div className="mt-3 text-2xl font-semibold text-foreground">«Основы КПТ: от теории к практике»</div>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3"><Calendar size={18} className="text-brand-deep shrink-0" /> Старт: 3–4 октября 2026 г.</li>
                <li className="flex gap-3"><BookOpen size={18} className="text-brand-deep shrink-0" /> 6 модулей: семинар + мастерская + интервизия</li>
                <li className="flex gap-3"><Wallet size={18} className="text-brand-deep shrink-0" /> 125 000 ₸ за один модуль</li>
                <li className="flex gap-3"><MapPin size={18} className="text-brand-deep shrink-0" /> БЦ «Нурлытау», Алматы</li>
              </ul>
              <Button asChild className="mt-6 w-full bg-brand-deep hover:bg-brand-deep/90">
                <Link to="/program">Подробнее о программе</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* О программе */}
      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">О программе</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Для кого разработан курс</h2>
          </div>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Программа разработана для психологов, психотерапевтов, врачей и специалистов помогающих профессий, которые хотят освоить когнитивно-поведенческую психотерапию на профессиональном уровне.
            </p>
            <p>
              Обучение сочетает фундаментальную теорию, большое количество практики, мастерские, интервизии и работу с реальными клиническими случаями.
            </p>
            <p>
              После прохождения полного курса слушатели получают удостоверение о повышении квалификации объемом <strong className="text-foreground">216 академических часов</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Что входит в обучение */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Формат</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Что входит в обучение</h2>
            <p className="mt-4 text-muted-foreground">
              Каждый модуль состоит из трех обязательных частей.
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
        </div>
      </section>

      {/* Программа курса */}
      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Программа</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Программа курса</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <div key={m.n} className="rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-[var(--shadow-soft)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
                  {m.n}
                </div>
                <h3 className="mt-4 text-lg font-semibold">{m.title}</h3>
                <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-brand-deep" />
                    <span>Семинар: {m.seminarDates}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-brand-deep" />
                    <span>Практика: {m.practiceDate}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Вы изучите</div>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {m.topics.slice(0, 5).map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-deep" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg" variant="outline" className="border-brand-deep/40 text-brand-deep hover:bg-brand-light/40">
              <Link to="/program">Подробная программа курса</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Преподаватели */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Преподаватели</div>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Кто ведёт программу</h2>
              <p className="mt-3 text-muted-foreground">
                Обучение проводят практикующие специалисты с многолетним опытом клинической и преподавательской деятельности.
              </p>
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

      {/* По окончании обучения */}
      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Результат</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">По окончании обучения</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7">
              <Award size={28} className="text-brand-deep" />
              <h3 className="mt-4 text-xl font-semibold">Сертификат за каждый модуль</h3>
              <p className="mt-2 text-muted-foreground">
                После каждого модуля участники получают сертификат.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <GraduationCap size={28} className="text-brand-deep" />
              <h3 className="mt-4 text-xl font-semibold">Удостоверение о повышении квалификации</h3>
              <p className="mt-2 text-muted-foreground">
                После успешного завершения всей программы выдается удостоверение установленного образца объемом 216 академических часов.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Стоимость */}
      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Стоимость</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Стоимость обучения</h2>
          </div>
          <div className="mt-10 rounded-3xl border border-border bg-card p-8 md:p-10">
            <div className="text-3xl font-semibold text-foreground">125 000 ₸</div>
            <p className="mt-1 text-muted-foreground">Стоимость одного модуля — за семинар, интервизию и мастерскую КПТ</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "двухдневный семинар",
                "мастерская КПТ",
                "интервизия",
                "учебные материалы",
                "сертификат по итогам модуля",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-deep" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Кому подойдет */}
      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Аудитория</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Кому подойдет обучение</h2>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
                  <CheckCircle2 size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Остались вопросы */}
      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-border p-10 md:p-14" style={{ background: "var(--gradient-hero), var(--surface)" }}>
            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-brand-deep">
                  <MessageCircle size={18} />
                  <span className="text-xs font-medium uppercase tracking-widest">Остались вопросы?</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Свяжитесь с нами
                </h2>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  Мы подробно расскажем о программе, условиях поступления и членстве в Евразийской Ассоциации Когнитивно-Поведенческой Психотерапии.
                </p>
                <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">Юлия</span>
                  </div>
                  <a href="tel:+77017108694" className="flex items-center gap-2 hover:text-foreground">
                    <Phone size={16} className="text-brand-deep" />
                    +7 701 710 8694
                  </a>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-brand-deep" />
                    <span>БЦ «Нурлытау», корпус 4В, офис 2101, Алматы, Казахстан</span>
                  </div>
                </div>
              </div>
              <div className="lg:pl-6">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  <MessageCircle size={18} />
                  Записаться на обучение
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
