import { createFileRoute } from "@tanstack/react-router";
import { UserPlus, BookMarked, ShieldCheck, Users2, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Как вступить в ЕАКПП" },
      {
        name: "description",
        content:
          "Условия и уровни членства в Евразийской Ассоциации КПТ. Подача заявки для психологов и психотерапевтов.",
      },
      { property: "og:title", content: "Как вступить в ЕАКПП" },
      { property: "og:description", content: "Подайте заявку на членство в профессиональном сообществе КПТ." },
    ],
  }),
  component: Join,
});

const benefits = [
  { icon: BookMarked, title: "Доступ к обучению", text: "Специальные условия участия в программах, мастерских и интервизиях ассоциации." },
  { icon: Users2, title: "Профессиональное сообщество", text: "Обмен опытом с коллегами, участие в интервизионных группах и мероприятиях." },
  { icon: ShieldCheck, title: "Супервизия", text: "Возможность работать с супервизорами ассоциации и представлять кейсы на разбор." },
  { icon: UserPlus, title: "Признание и статус", text: "Подтверждение принадлежности к профессиональному объединению КПТ." },
];

function Join() {
  return (
    <>
      <section className="hero-bg py-20 md:py-24">
        <div className="container-page max-w-4xl">
          <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Членство</div>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Как вступить в ассоциацию</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            ЕАКПП объединяет специалистов, работающих в подходе КПТ. Заполните форму —
            мы свяжемся с вами и подробно расскажем об условиях и уровнях членства.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">Что даёт членство</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
                  <b.icon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Кто может вступить</h2>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />Психологи и клинические психологи</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />Психотерапевты и врачи-психиатры</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />Студенты старших курсов профильных специальностей</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-deep" />Специалисты, прошедшие обучение по программам ЕАКПП</li>
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Детальные условия, уровни членства и требования уточняются — пришлите
              актуальную редакцию, чтобы опубликовать её здесь.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">Подать заявку</h2>
            <p className="mt-3 text-muted-foreground">
              Напишите Юлии в WhatsApp — она расскажет об условиях и уровнях членства.
            </p>
            <a
              href="https://wa.me/77017108694?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%AE%D0%BB%D0%B8%D1%8F%21%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BE%20%D0%B2%D1%81%D1%82%D1%83%D0%BF%D0%BB%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%B2%20%D0%95%D0%90%D0%9A%D0%9F%D0%9F."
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
