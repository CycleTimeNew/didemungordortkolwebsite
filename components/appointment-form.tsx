"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitAppointment } from "@/app/(site)/randevu/actions";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { appointmentSchema, serviceOptions, type AppointmentInput } from "@/lib/validation";

const fieldClasses =
  "mt-2 block w-full rounded-xl border border-ink/20 bg-white px-4 py-3.5 text-[1rem] text-ink placeholder:text-ink-soft/60 transition-colors duration-300 hover:border-ink/40 focus-visible:border-forest aria-[invalid=true]:border-danger";

const serverMessages = {
  rate_limited: "Kısa sürede çok sayıda talep gönderildi. Lütfen bir süre sonra yeniden deneyin ya da WhatsApp’tan yazın.",
  unavailable: "Talebiniz şu anda iletilemedi. Lütfen WhatsApp, telefon ya da e-posta ile ulaşın.",
  retry: "Talebiniz gönderilemedi. Lütfen yeniden deneyin.",
} as const;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9rem] text-danger">
      {message}
    </p>
  );
}

export function AppointmentForm() {
  const uid = useId();
  const openedAt = useRef(0);
  const doneRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { fullName: "", phone: "", email: "", preferredTime: "", note: "", consent: false, website: "", elapsedMs: 0 },
  });

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const noteLength = useWatch({ control, name: "note" })?.length ?? 0;

  async function send(values: AppointmentInput) {
    setServerError(null);
    try {
      const result = await submitAppointment({ ...values, elapsedMs: Math.round(performance.now() - openedAt.current) });
      if (result.ok) {
        setDone(true);
        return;
      }
      if (result.code === "invalid") {
        for (const [field, message] of Object.entries(result.fieldErrors)) {
          setError(field as keyof AppointmentInput, { message }, { shouldFocus: true });
        }
        return;
      }
      setServerError(serverMessages[result.code]);
    } catch {
      setServerError(serverMessages.unavailable);
    }
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[1.75rem] bg-sand-soft p-8 outline-none md:p-12">
        <h2 className="display-md">Talebiniz alındı.</h2>
        <p className="mt-4 max-w-[32rem] text-ink-soft">
          Teşekkür ederim. Çalışma saatleri içinde, bıraktığınız telefon numarasından size dönüş yapacağım.
        </p>
        <Link href="/" className="link-quiet mt-7 inline-block py-2 font-medium">
          Ana sayfaya dönün
        </Link>
      </div>
    );
  }

  const id = (name: string) => `${uid}-${name}`;
  const describe = (name: keyof AppointmentInput, hint?: boolean) =>
    [errors[name] ? id(`${name}-error`) : "", hint ? id(`${name}-hint`) : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={(event) => void handleSubmit(send)(event)} noValidate className="space-y-7">
      <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor={id("fullName")} className="text-[0.95rem] font-medium">
            Ad soyad
          </label>
          <input
            id={id("fullName")}
            type="text"
            autoComplete="name"
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describe("fullName")}
            className={fieldClasses}
            {...register("fullName")}
          />
          <FieldError id={id("fullName-error")} message={errors.fullName?.message} />
        </div>

        <div>
          <label htmlFor={id("phone")} className="text-[0.95rem] font-medium">
            Telefon
          </label>
          <input
            id={id("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0533 123 45 67…"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describe("phone")}
            className={fieldClasses}
            {...register("phone")}
          />
          <FieldError id={id("phone-error")} message={errors.phone?.message} />
        </div>
      </div>

      <div>
        <label htmlFor={id("email")} className="text-[0.95rem] font-medium">
          E-posta <span className="font-normal text-ink-soft">(isteğe bağlı)</span>
        </label>
        <input
          id={id("email")}
          type="email"
          autoComplete="email"
          spellCheck={false}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describe("email")}
          className={fieldClasses}
          {...register("email")}
        />
        <FieldError id={id("email-error")} message={errors.email?.message} />
      </div>

      <fieldset aria-describedby={describe("service")}>
        <legend className="text-[0.95rem] font-medium">Görüşme türü</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {serviceOptions.map((option) => (
            <label
              key={option.value}
              className="flex min-h-12 cursor-pointer items-center rounded-full border border-ink/20 bg-white px-5 text-[0.95rem] transition-colors duration-300 hover:border-ink/45 has-checked:border-forest has-checked:bg-forest has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-forest"
            >
              <input type="radio" value={option.value} className="sr-only" {...register("service")} />
              {option.label}
            </label>
          ))}
        </div>
        <FieldError id={id("service-error")} message={errors.service?.message} />
      </fieldset>

      <div>
        <label htmlFor={id("preferredTime")} className="text-[0.95rem] font-medium">
          Size ulaşmam için uygun zaman <span className="font-normal text-ink-soft">(isteğe bağlı)</span>
        </label>
        <input
          id={id("preferredTime")}
          type="text"
          autoComplete="off"
          placeholder="Örneğin: hafta içi 17.00’den sonra…"
          aria-invalid={errors.preferredTime ? true : undefined}
          aria-describedby={describe("preferredTime")}
          className={fieldClasses}
          {...register("preferredTime")}
        />
        <FieldError id={id("preferredTime-error")} message={errors.preferredTime?.message} />
      </div>

      <div>
        <label htmlFor={id("note")} className="text-[0.95rem] font-medium">
          Notunuz <span className="font-normal text-ink-soft">(isteğe bağlı)</span>
        </label>
        <textarea
          id={id("note")}
          rows={4}
          maxLength={600}
          aria-invalid={errors.note ? true : undefined}
          aria-describedby={describe("note", true)}
          className={cn(fieldClasses, "resize-y")}
          {...register("note")}
        />
        <p id={id("note-hint")} className="mt-2 flex justify-between gap-6 text-[0.9rem] text-ink-soft">
          <span>Lütfen sağlık durumunuza ilişkin ayrıntı yazmayın; bunları görüşmede konuşuruz.</span>
          <span className="shrink-0 tabular-nums">{noteLength}/600</span>
        </p>
        <FieldError id={id("note-error")} message={errors.note?.message} />
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Web siteniz</label>
        <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3.5 text-[0.95rem] leading-relaxed">
          <input
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describe("consent")}
            className="mt-1 size-5 shrink-0 cursor-pointer rounded border-ink/40 accent-forest"
            {...register("consent")}
          />
          <span>
            <Link href="/kvkk" target="_blank" className="link-quiet font-medium text-forest">
              KVKK aydınlatma metnini
            </Link>{" "}
            okudum; randevu talebimin yanıtlanması amacıyla bu formdaki bilgilerimin işlenmesini kabul ediyorum.
          </span>
        </label>
        <FieldError id={id("consent-error")} message={errors.consent?.message} />
      </div>

      <div aria-live="polite">
        {serverError ? (
          <p role="alert" className="rounded-xl border border-danger/30 bg-danger/5 px-5 py-4 text-[0.95rem] text-danger">
            {serverError}{" "}
            <a
              href={whatsappLink("Merhaba, randevu talebinde bulunmak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet font-medium"
            >
              WhatsApp’tan yazın
            </a>
          </p>
        ) : null}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Gönderiliyor…" : "Randevu talebini gönder"}
      </Button>
    </form>
  );
}
