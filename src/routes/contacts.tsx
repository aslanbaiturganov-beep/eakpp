import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Контакты — ЕАКПП" },
      {
        name: "description",
        content:
          "Свяжитесь с ЕАКПП: телефон +7 701 710 8694 (Юлия). БЦ «Нурлытау», корпус 4В, офис 2101, Алматы.",
      },
      { property: "og:title", content: "Контакты — ЕАКПП" },
      { property: "og:description", content: "Запись на курс и вступление в ассоциацию." },
    ],
  }),
  component: Contacts,
});

function Contacts() {
  return (
    <>
      <section className="hero-bg py-20 md:py-24">
        <div className="container-page max-w-4xl">
          <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Контакты</div>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Свяжитесь с нами</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            По вопросам записи на курс, участия в программе и вступления в ассоциацию.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-5">
            <InfoCard
              icon={Phone}
              title="Телефон"
              lines={[<a key="p" href="tel:+77017108694" className="text-foreground hover:underline">+7 701 710 8694</a>, "Юлия — запись на курс"]}
            />
            <InfoCard
              icon={MapPin}
              title="Место проведения занятий"
              lines={["БЦ «Нурлытау», корпус 4В", "офис 2101, Алматы"]}
            />
            <InfoCard
              icon={Clock}
              title="Расписание занятий"
              lines={["Обычно: 9:00 – 14:00", "Даты указаны в программе"]}
            />
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-2xl font-semibold sm:text-3xl">Связаться через WhatsApp</h2>
            <p className="mt-3 text-muted-foreground">
              Напишите Юлии — она ответит на вопросы о записи на курс и вступлении в ассоциацию.
            </p>
            <a
              href="https://wa.me/77017108694?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%AE%D0%BB%D0%B8%D1%8F%21%20%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%20%D0%95%D0%90%D0%9A%D0%9F%D0%9F."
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

      <section className="pb-20">
        <div className="container-page">
          <div className="overflow-hidden rounded-3xl border border-border">
            <iframe
              title="Карта: БЦ Нурлытау, Алматы"
              src="https://yandex.com/map-widget/v1/?text=%D0%91%D0%A6%20%D0%9D%D1%83%D1%80%D0%BB%D1%8B%D1%82%D0%B0%D1%83%20%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B&z=15"
              width="100%"
              height="420"
              frameBorder={0}
              className="block"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoCard({
  icon: Icon, title, lines,
}: { icon: typeof Phone; title: string; lines: React.ReactNode[] }) {
  return (
    <div className="flex gap-5 rounded-2xl border border-border bg-card p-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-brand-deep" style={{ background: "var(--gradient-brand)" }}>
        <Icon size={20} />
      </div>
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <div className="mt-1.5 space-y-0.5 text-sm text-muted-foreground">
          {lines.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  );
}
