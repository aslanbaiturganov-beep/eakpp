import { createFileRoute } from "@tanstack/react-router";
import { TeacherCard } from "@/components/TeacherCard";
import { teachers } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "О нас — ЕАКПП" },
      {
        name: "description",
        content:
          "ЕАКПП объединяет психологов, психотерапевтов и врачей КПТ. Обучение, супервизия и развитие профессионального сообщества.",
      },
      { property: "og:title", content: "О нас — ЕАКПП" },
      { property: "og:description", content: "Профессиональное объединение специалистов КПТ." },
    ],
  }),
  component: About,
});

const leadership = teachers.filter((t) =>
  ["Мельник Алексей Леодорович", "Гусейнова Нина Науфальевна", "Скляр Сергей Владимирович", "Жумадилова Валентина Калбаевна"].includes(t.name),
);

function About() {
  return (
    <>
      <section className="hero-bg py-20 md:py-24">
        <div className="container-page max-w-4xl">
          <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Об ассоциации</div>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
            Евразийская Ассоциация Когнитивно-Поведенческой Психотерапии
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            ЕАКПП объединяет психологов, психотерапевтов и врачей, работающих в подходе
            когнитивно-поведенческой терапии. Мы обучаем специалистов доказательным
            методам психотерапии, поддерживаем супервизию и интервизию, развиваем
            профессиональное сообщество в регионе.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Почему КПТ</div>
            <h2 className="mt-3 text-3xl font-semibold">Доказательный метод</h2>
          </div>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              Когнитивно-поведенческая психотерапия — одно из наиболее исследованных
              направлений современной психотерапии. Её эффективность подтверждена
              тысячами клинических исследований и мета-анализов при работе с тревожными
              и депрессивными расстройствами, ПТСР, ОКР и другими состояниями.
            </p>
            <p>
              Метод ясен и структурирован: терапевт и клиент вместе анализируют
              дисфункциональные паттерны мышления и поведения, формируют новые,
              более полезные привычки и стратегии совладания.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-widest text-brand-deep">Команда</div>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Руководство ассоциации</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((t) => <TeacherCard key={t.name} t={t} />)}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            История основания, миссия и подробные биографии — уточняются и будут добавлены на страницу.
          </p>
        </div>
      </section>
    </>
  );
}
