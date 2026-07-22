import { useState } from "react";
import { z } from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(100),
  phone: z.string().trim().min(6, "Укажите телефон").max(30),
  email: z.string().trim().email("Некорректный email").max(200),
  extra: z.string().trim().max(200).optional(),
  message: z.string().trim().max(1000).optional(),
});

type Props = {
  extraLabel?: string;
  extraPlaceholder?: string;
  submitLabel?: string;
};

export function LeadForm({
  extraLabel = "Модуль / поток",
  extraPlaceholder = "Например: Модуль 1 · октябрь 2026",
  submitLabel = "Отправить заявку",
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-brand-deep" size={40} />
        <h3 className="text-lg font-semibold">Спасибо!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Мы свяжемся с вами по телефону <strong>+7 701 710 8694</strong>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-border bg-card p-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Имя" name="name" error={errors.name} />
        <Field label="Телефон" name="phone" type="tel" error={errors.phone} placeholder="+7 ___ ___ __ __" />
      </div>
      <Field label="Email" name="email" type="email" error={errors.email} />
      <Field label={extraLabel} name="extra" placeholder={extraPlaceholder} error={errors.extra} />
      <div>
        <Label htmlFor="message" className="mb-1.5 block text-sm">Сообщение</Label>
        <Textarea id="message" name="message" rows={4} placeholder="Кратко опишите ваш вопрос" />
      </div>
      <Button type="submit" className="justify-self-start bg-brand-deep hover:bg-brand-deep/90 text-primary-foreground">
        {submitLabel}
      </Button>
      <p className="text-xs text-muted-foreground">
        Нажимая «Отправить», вы соглашаетесь на обработку персональных данных.
      </p>
    </form>
  );
}

function Field({
  label, name, type = "text", placeholder, error,
}: { label: string; name: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <div>
      <Label htmlFor={name} className="mb-1.5 block text-sm">{label}</Label>
      <Input id={name} name={name} type={type} placeholder={placeholder} />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
