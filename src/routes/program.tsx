import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, MessagesSquare, Users, Award, Wallet, Phone, MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { formatCards, modules, whatsAppPhone, whatsAppMessages } from "@/lib/site-data";

export const Route = createFileRoute("/program")({
  head: () => ({
    meta: [
      { title: "Программа обучения «Основы КПТ» — ЕАКПП" },
      {
        name: "description",
        content:
          "Курс повышения квалификации: 6 модулей, 216 часов. Семинары, мастерские и интервизии с ведущими преподавателями КПТ.",
      },
      { property: "og:title", content: "Программа «Основы КПТ: от теории к практике» — ЕАКПП" },
      {
        property: "og:description",
        content: "6 модулей, 216 часов, удостоверение о повышении квалификации.",
      },
    ],
  }),
  component: Program,
});

const formatIcons = [BookOpen, MessagesSquare, Users];

function Program() {
  return (
    <>
      <section className="hero-bg py-20 md:py-24">
        <div className="container-page max-w-4xl">
          <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">
            Курс повышения квалификации
          </div>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
            «Основы КПТ: от теории к практике»
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Курс от Евразийской Ассоциации Когнитивно-Поведенческой Психотерапии состоит
            из 6 модулей. Приглашаем психологов, психотерапевтов, студентов старших курсов
            и медицинских работников. Каждый модуль включает семинар, мастерскую КПТ
            и интервизию.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <h2 className="text-3xl font-semibold sm:text-4xl">Формат каждого модуля</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {formatCards.map((c, i) => {
              const Icon = formatIcons[i];
              return (
                <div key={c.title} className="rounded-2xl border border-border bg-card p-7">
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

      <section className="bg-surface py-20">
        <div className="container-page">
          <h2 className="text-3xl font-semibold sm:text-4xl">Программа по модулям</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Нажмите на модуль, чтобы раскрыть подробности: темы, даты и ведущих.
          </p>
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {modules.map((m) => (
              <AccordionItem
                key={m.n}
                value={`m${m.n}`}
                className="rounded-2xl border border-border bg-card px-5 data-[state=open]:shadow-[var(--shadow-soft)]"
              >
                <AccordionTrigger className="py-5 text-left hover:no-underline">
                  <div className="flex w-full items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
                      {m.n}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-semibold sm:text-lg">Модуль {m.n}. {m.title}</div>
                      <div className="mt-0.5 truncate text-sm text-muted-foreground">Семинар: {m.seminarDates} · Практика: {m.practiceDate}</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-1">
                  <div className="grid gap-4 pl-14 text-sm md:grid-cols-2">
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Семинар</div>
                      <div className="mt-1 text-foreground/90">{m.seminarDates}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Практика</div>
                      <div className="mt-1 text-foreground/90">{m.practiceDate}</div>
                    </div>
                    {m.location && (
                      <div>
                        <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Место</div>
                        <div className="mt-1 text-foreground/90">{m.location}</div>
                      </div>
                    )}
                    <div className="md:col-span-2">
                      <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Темы</div>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        {m.topics.map((topic) => (
                          <li key={topic} className="flex gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-deep" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2">
                      <div className="text-xs font-medium uppercase tracking-wider text-brand-deep">Ведущие</div>
                      <div className="mt-1 text-foreground/90">{m.leaders}</div>
                    </div>
                    {m.note && (
                      <div className="md:col-span-2 rounded-lg border border-brand/30 bg-brand-light/30 p-3 text-xs text-brand-deep">
                        {m.note}
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
            <div className="flex items-center gap-2 text-brand-deep">
              <Wallet size={20} />
              <span className="text-xs font-medium uppercase tracking-widest">Стоимость</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Стоимость и документы</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />
                <span><strong className="text-foreground">125 000 ₸</strong> — один блок (семинар + мастерская + интервизия).</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />
                <span>Полная программа — 6 семинаров, 6 мастерских, 6 интервизий.</span>
              </li>
              <li className="flex gap-3">
                <Award size={16} className="mt-0.5 shrink-0 text-brand-deep" />
                <span>За каждый пройденный семинар — сертификат.</span>
              </li>
              <li className="flex gap-3">
                <Award size={16} className="mt-0.5 shrink-0 text-brand-deep" />
                <span>После завершения программы — удостоверение о повышении квалификации, <strong className="text-foreground">216 часов</strong>.</span>
              </li>
            </ul>
            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <Phone size={16} className="text-brand-deep" />
              <a href="tel:+77017108694" className="hover:text-foreground">+7 701 710 8694 (Юлия)</a>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">Записаться на программу</h2>
            <p className="mt-3 text-muted-foreground">
              Напишите Юлии в WhatsApp — она расскажет детали и поможет с записью.
            </p>
            <a
              href={`https://wa.me/${whatsAppPhone}?text=${encodeURIComponent(whatsAppMessages.program)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              <MessageCircle size={18} />
              Написать в WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
