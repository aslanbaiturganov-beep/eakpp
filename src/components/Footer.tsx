import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[minmax(0,1.4fr)_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Евразийская Ассоциация Когнитивно-Поведенческой Психотерапии.
            Обучение, супервизия и развитие профессионального сообщества КПТ.
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-foreground">Разделы</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">О нас</Link></li>
            <li><Link to="/program" className="hover:text-foreground">Программа обучения</Link></li>
            <li><Link to="/join" className="hover:text-foreground">Как вступить</Link></li>
            <li><Link to="/contacts" className="hover:text-foreground">Контакты</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-foreground">Контакты</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="tel:+77017108694" className="hover:text-foreground">
                +7 701 710 8694 (Юлия)
              </a>
            </li>
            <li>БЦ «Нурлытау», корпус 4В, офис 2101</li>
            <li>Алматы, Казахстан</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 ЕАКПП. Все права защищены.</span>
          <span>Алматы · Казахстан</span>
        </div>
      </div>
    </footer>
  );
}
