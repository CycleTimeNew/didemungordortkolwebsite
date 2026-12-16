"use client";

import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { saveContent, type FormState } from "@/app/yonetim/actions";
import { Button, buttonClasses } from "@/components/ui/button";
import { dayNames, limits, weekSchedule, type SectionKey, type SectionValues } from "@/lib/content-schema";
import { cn } from "@/lib/utils";

/*
 * The panel's forms for the page texts, one per section. Each form keeps the
 * whole section in memory and sends it as one value; the server checks it
 * again and answers with the fields to correct, keyed by where they sit in
 * the section ("items.2.answer").
 */

type Errors = Record<string, string>;

const inputClass =
  "mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/70 aria-[invalid=true]:border-danger";
const smallButton =
  "rounded-full border border-ink/20 px-3.5 py-1.5 text-[0.85rem] transition-colors duration-300 hover:border-ink/55 disabled:pointer-events-none disabled:opacity-40";

const fieldId = (path: string) => `alan-${path.replace(/\./g, "-")}`;

function Shell<Key extends SectionKey>({
  section,
  value,
  children,
}: {
  section: Key;
  value: SectionValues[Key];
  /** `forget` hides the last answer's field notes; call it when entries are added, removed or moved, since the notes point at positions. */
  children: (errors: Errors, forget: () => void) => ReactNode;
}) {
  const [state, action, pending] = useActionState(saveContent, undefined);
  const [outdated, setOutdated] = useState<FormState>(undefined);
  const errors = state && state !== outdated ? (state.fieldErrors ?? {}) : {};

  return (
    <form action={action} className="max-w-[46rem] space-y-8" noValidate>
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="value" value={JSON.stringify(value)} />

      {children(errors, () => setOutdated(state))}

      <p role="alert" aria-live="polite" className="min-h-6 text-[0.92rem] text-danger">
        {state?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Kaydediliyor…" : "Kaydet ve yayımla"}
        </Button>
        <Link href="/yonetim/icerik" className={buttonClasses({ variant: "outline" })}>
          Vazgeç
        </Link>
      </div>
      <p className="text-[0.88rem] text-ink-soft">Kaydettiğiniz metin sitede hemen görünür.</p>
    </form>
  );
}

function TextField({
  path,
  label,
  hint,
  errors,
  value,
  onChange,
  rows,
  maxLength,
  type = "text",
  inputMode,
  autoComplete,
  spellCheck,
}: {
  path: string;
  label: string;
  hint?: ReactNode;
  errors: Errors;
  value: string;
  onChange: (value: string) => void;
  /** Given for longer text: the field becomes a text area this many lines tall. */
  rows?: number;
  maxLength?: number;
  type?: "text" | "tel" | "email";
  inputMode?: "text" | "tel" | "email";
  autoComplete?: string;
  spellCheck?: boolean;
}) {
  const id = fieldId(path);
  const error = errors[path];
  const described = [hint ? `${id}-ipucu` : null, error ? `${id}-hata` : null].filter(Boolean).join(" ") || undefined;
  const shared = {
    id,
    value,
    maxLength,
    spellCheck,
    "aria-invalid": Boolean(error),
    "aria-describedby": described,
    className: inputClass,
  };

  return (
    <div>
      <label htmlFor={id} className="text-[0.92rem] font-medium">
        {label}
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input {...shared} type={type} inputMode={inputMode} autoComplete={autoComplete} onChange={(event) => onChange(event.target.value)} />
      )}
      {hint ? (
        <p id={`${id}-ipucu`} className="mt-2 text-[0.88rem] text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-hata`} className="mt-2 text-[0.9rem] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Group({ legend, hint, children }: { legend: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="border-t border-ink/15 pt-7">
      <legend className="float-left w-full font-display text-[1.6rem] leading-tight">{legend}</legend>
      {hint ? <p className="clear-both pt-2 text-[0.92rem] text-ink-soft">{hint}</p> : null}
      <div className="clear-both space-y-6 pt-6">{children}</div>
    </fieldset>
  );
}

/** A list whose entries can be added, removed and put in another order. */
function Entries<Item>({
  path,
  legend,
  hint,
  noun,
  items,
  blank,
  max,
  errors,
  onChange,
  isEmpty,
  children,
}: {
  /** Where the list sits in the section, e.g. "items". */
  path: string;
  legend: string;
  hint?: ReactNode;
  /** What one entry is called: "paragraf", "soru". */
  noun: string;
  items: Item[];
  blank: Item;
  max: number;
  errors: Errors;
  /** `moved` is true when entries changed place or number, not just their text. */
  onChange: (items: Item[], moved: boolean) => void;
  isEmpty: (item: Item) => boolean;
  children: (item: Item, index: number, update: (item: Item) => void) => ReactNode;
}) {
  const swap = (from: number, to: number) => {
    const next = [...items];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next, true);
  };

  const remove = (index: number) => {
    if (!isEmpty(items[index]) && !window.confirm(`${index + 1}. ${noun} kaldırılsın mı?`)) return;
    onChange(
      items.filter((_, position) => position !== index),
      true,
    );
  };

  return (
    <Group legend={legend} hint={hint}>
      {errors[path] ? <p className="text-[0.9rem] text-danger">{errors[path]}</p> : null}
      <ol className="space-y-6">
        {items.map((item, index) => (
          // Entries have no identity of their own; their place in the list is what the server's notes refer to.
          <li key={index} className="rounded-2xl border border-ink/12 bg-white/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-[0.92rem] font-semibold text-forest">
                {index + 1}. {noun}
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={smallButton} disabled={index === 0} onClick={() => swap(index, index - 1)}>
                  Yukarı<span className="sr-only">: {index + 1}. {noun}</span>
                </button>
                <button type="button" className={smallButton} disabled={index === items.length - 1} onClick={() => swap(index, index + 1)}>
                  Aşağı<span className="sr-only">: {index + 1}. {noun}</span>
                </button>
                <button
                  type="button"
                  className={cn(smallButton, "border-danger/35 text-danger hover:border-danger")}
                  disabled={items.length === 1}
                  onClick={() => remove(index)}
                >
                  Kaldır<span className="sr-only">: {index + 1}. {noun}</span>
                </button>
              </div>
            </div>
            <div className="mt-4 space-y-5">
              {children(item, index, (next) =>
                onChange(
                  items.map((current, position) => (position === index ? next : current)),
                  false,
                ),
              )}
            </div>
          </li>
        ))}
      </ol>
      {items.length < max ? (
        <button type="button" className={buttonClasses({ variant: "outline", size: "sm" })} onClick={() => onChange([...items, blank], true)}>
          {noun.charAt(0).toLocaleUpperCase("tr-TR") + noun.slice(1)} ekle
        </button>
      ) : (
        <p className="text-[0.88rem] text-ink-soft">
          En fazla {max} {noun} eklenebilir.
        </p>
      )}
    </Group>
  );
}

export function HomeForm({ initial }: { initial: SectionValues["home"] }) {
  const [value, setValue] = useState(initial);
  return (
    <Shell section="home" value={value}>
      {(errors) => (
        <>
          <TextField
            path="headline"
            label="Başlık"
            hint="Ana sayfanın en üstündeki büyük yazı. Kısa tutun: telefonda dört beş satıra sığmalı."
            rows={3}
            maxLength={limits.home.headline}
            value={value.headline}
            onChange={(headline) => setValue({ ...value, headline })}
            errors={errors}
          />
          <TextField
            path="subheading"
            label="Başlığın altındaki cümle"
            hint="Başlığın hemen altında, randevu butonunun üstünde görünür."
            rows={3}
            maxLength={limits.home.subheading}
            value={value.subheading}
            onChange={(subheading) => setValue({ ...value, subheading })}
            errors={errors}
          />
        </>
      )}
    </Shell>
  );
}

export function AboutForm({ initial }: { initial: SectionValues["about"] }) {
  const [value, setValue] = useState(initial);
  return (
    <Shell section="about" value={value}>
      {(errors, forget) => (
        <>
          <TextField
            path="lead"
            label="Giriş cümlesi"
            hint="Sayfa başlığının yanında görünür."
            rows={3}
            maxLength={limits.about.lead}
            value={value.lead}
            onChange={(lead) => setValue({ ...value, lead })}
            errors={errors}
          />
          <Entries
            path="paragraphs"
            legend="Özgeçmiş"
            hint="İlk paragraf sayfada daha büyük yazıyla, açılış cümlesi olarak gösterilir."
            noun="paragraf"
            items={value.paragraphs}
            blank=""
            max={limits.about.paragraphs}
            errors={errors}
            isEmpty={(paragraph) => paragraph.trim() === ""}
            onChange={(paragraphs, moved) => {
              if (moved) forget();
              setValue({ ...value, paragraphs });
            }}
          >
            {(paragraph, index, update) => (
              <TextField
                path={`paragraphs.${index}`}
                label="Metin"
                rows={index === 0 ? 3 : 6}
                maxLength={limits.about.paragraph}
                value={paragraph}
                onChange={update}
                errors={errors}
              />
            )}
          </Entries>
        </>
      )}
    </Shell>
  );
}

const serviceNames = { yetiskin: "Yetişkin terapisi", cift: "Çift terapisi" } as const;

export function AreasForm({ initial }: { initial: SectionValues["areas"] }) {
  const [value, setValue] = useState(initial);
  return (
    <Shell section="areas" value={value}>
      {(errors, forget) => (
        <>
          <TextField
            path="lead"
            label="Giriş cümlesi"
            hint="Çalışma Alanlarım sayfasında, başlığın yanında görünür."
            rows={3}
            maxLength={limits.areas.lead}
            value={value.lead}
            onChange={(lead) => setValue({ ...value, lead })}
            errors={errors}
          />
          {(["yetiskin", "cift"] as const).map((slug) => (
            <Group key={slug} legend={serviceNames[slug]}>
              <TextField
                path={`services.${slug}.summary`}
                label="Kısa tanım"
                hint="Ana sayfada ve Çalışma Alanlarım sayfasında görünür."
                rows={2}
                maxLength={limits.areas.summary}
                value={value.services[slug].summary}
                onChange={(summary) => setValue({ ...value, services: { ...value.services, [slug]: { ...value.services[slug], summary } } })}
                errors={errors}
              />
              <TextField
                path={`services.${slug}.detail`}
                label="Açıklama"
                hint="Yalnızca Çalışma Alanlarım sayfasında görünür."
                rows={4}
                maxLength={limits.areas.detail}
                value={value.services[slug].detail}
                onChange={(detail) => setValue({ ...value, services: { ...value.services, [slug]: { ...value.services[slug], detail } } })}
                errors={errors}
              />
            </Group>
          ))}
          <Entries
            path="topics"
            legend="En sık çalıştığım konular"
            hint="Başlıklar ana sayfada da görünür; açıklamalar Çalışma Alanlarım sayfasındadır."
            noun="konu"
            items={value.topics}
            blank={{ title: "", text: "" }}
            max={limits.areas.topics}
            errors={errors}
            isEmpty={(topic) => topic.title.trim() === "" && topic.text.trim() === ""}
            onChange={(topics, moved) => {
              if (moved) forget();
              setValue({ ...value, topics });
            }}
          >
            {(topic, index, update) => (
              <>
                <TextField
                  path={`topics.${index}.title`}
                  label="Başlık"
                  maxLength={limits.areas.topicTitle}
                  value={topic.title}
                  onChange={(title) => update({ ...topic, title })}
                  errors={errors}
                />
                <TextField
                  path={`topics.${index}.text`}
                  label="Açıklama"
                  rows={3}
                  maxLength={limits.areas.topicText}
                  value={topic.text}
                  onChange={(text) => update({ ...topic, text })}
                  errors={errors}
                />
              </>
            )}
          </Entries>
        </>
      )}
    </Shell>
  );
}

export function FaqForm({ initial }: { initial: SectionValues["faq"] }) {
  const [value, setValue] = useState(initial);
  return (
    <Shell section="faq" value={value}>
      {(errors, forget) => (
        <Entries
          path="items"
          legend="Sorular"
          hint="Adres ya da çalışma saatleri değiştiğinde, bunlardan söz eden yanıtları da burada güncelleyin."
          noun="soru"
          items={value.items}
          blank={{ question: "", answer: "" }}
          max={limits.faq.items}
          errors={errors}
          isEmpty={(item) => item.question.trim() === "" && item.answer.trim() === ""}
          onChange={(items, moved) => {
            if (moved) forget();
            setValue({ items });
          }}
        >
          {(item, index, update) => (
            <>
              <TextField
                path={`items.${index}.question`}
                label="Soru"
                maxLength={limits.faq.question}
                value={item.question}
                onChange={(question) => update({ ...item, question })}
                errors={errors}
              />
              <TextField
                path={`items.${index}.answer`}
                label="Yanıt"
                rows={4}
                maxLength={limits.faq.answer}
                value={item.answer}
                onChange={(answer) => update({ ...item, answer })}
                errors={errors}
              />
            </>
          )}
        </Entries>
      )}
    </Shell>
  );
}

const faqLink = (
  <Link href="/yonetim/icerik/sorular" className="link-quiet">
    Sık sorulan sorular
  </Link>
);

export function ContactForm({ initial }: { initial: SectionValues["contact"] }) {
  const [value, setValue] = useState(initial);
  const setAddress = (part: Partial<SectionValues["contact"]["address"]>) => setValue({ ...value, address: { ...value.address, ...part } });

  return (
    <Shell section="contact" value={value}>
      {(errors) => (
        <>
          <TextField
            path="phone"
            label="Telefon"
            hint="Alan koduyla yazın: 0533 123 45 67. Sitede +90 533 123 45 67 biçiminde gösterilir."
            type="tel"
            inputMode="tel"
            autoComplete="off"
            maxLength={limits.contact.phone}
            value={value.phone}
            onChange={(phone) => setValue({ ...value, phone })}
            errors={errors}
          />
          <TextField
            path="whatsapp"
            label="WhatsApp numarası"
            hint="Sitedeki randevu butonları bu numarayla WhatsApp sohbeti açar."
            type="tel"
            inputMode="tel"
            autoComplete="off"
            maxLength={limits.contact.phone}
            value={value.whatsapp}
            onChange={(whatsapp) => setValue({ ...value, whatsapp })}
            errors={errors}
          />
          <TextField
            path="email"
            label="E-posta"
            type="email"
            inputMode="email"
            autoComplete="off"
            spellCheck={false}
            maxLength={limits.contact.email}
            value={value.email}
            onChange={(email) => setValue({ ...value, email })}
            errors={errors}
          />
          <TextField
            path="instagram"
            label="Instagram kullanıcı adı"
            hint="Kullanıcı adını yazın ya da profil bağlantısını yapıştırın."
            autoComplete="off"
            spellCheck={false}
            value={value.instagram}
            onChange={(instagram) => setValue({ ...value, instagram })}
            errors={errors}
          />
          <Group
            legend="Adres"
            hint={
              <>
                Harita ve yol tarifi bağlantıları bu adresten üretilir. Adres değiştiğinde {faqLink} bölümündeki ilgili yanıtı da güncelleyin.
                Sayfa başlıklarında ve bazı sabit cümlelerde geçen “Üsküdar Bağlarbaşı” ifadesi, arama motorlarına verilen posta kodu ve
                Google Haritalar konumu buradan değişmez; klinik taşınırsa bunların ayrıca güncellenmesi gerekir.
              </>
            }
          >
            <TextField
              path="address.street"
              label="Mahalle, sokak ve kapı numarası"
              maxLength={limits.contact.street}
              value={value.address.street}
              onChange={(street) => setAddress({ street })}
              errors={errors}
            />
            <TextField
              path="address.building"
              label="Bina ve daire"
              maxLength={limits.contact.building}
              value={value.address.building}
              onChange={(building) => setAddress({ building })}
              errors={errors}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField
                path="address.district"
                label="İlçe"
                maxLength={limits.contact.district}
                value={value.address.district}
                onChange={(district) => setAddress({ district })}
                errors={errors}
              />
              <TextField
                path="address.city"
                label="İl"
                maxLength={limits.contact.city}
                value={value.address.city}
                onChange={(city) => setAddress({ city })}
                errors={errors}
              />
            </div>
          </Group>
        </>
      )}
    </Shell>
  );
}

const clockPattern = /^([01]\d|2[0-3]):[0-5]\d$/;

export function HoursForm({ initial }: { initial: SectionValues["hours"] }) {
  const [value, setValue] = useState(initial);
  const setDay = (index: number, part: Partial<SectionValues["hours"]["days"][number]>) =>
    setValue({ days: value.days.map((day, position) => (position === index ? { ...day, ...part } : day)) });

  // The rows are only worked out while every hour is complete; a half-typed time has no place in them yet.
  const complete = value.days.every((day) => clockPattern.test(day.opens) && clockPattern.test(day.closes));
  const timeClass = "rounded-xl border border-ink/25 bg-white px-3 py-2.5 text-base tabular-nums disabled:opacity-45 aria-[invalid=true]:border-danger";

  return (
    <Shell section="hours" value={value}>
      {(errors) => (
        <>
          <Group legend="Günler" hint={<>Saatler değiştiğinde {faqLink} bölümündeki “Çalışma saatleriniz nedir?” yanıtını da güncelleyin.</>}>
            <ul className="border-t border-ink/12">
              {value.days.map((day, index) => {
                const name = dayNames[index];
                const error = errors[`days.${index}.closes`] ?? errors[`days.${index}.opens`] ?? errors[`days.${index}`];
                return (
                  <li key={name} className="border-b border-ink/12 py-4">
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                      <p className="w-28 font-medium">{name}</p>
                      <label className="flex items-center gap-2.5 text-[0.95rem]">
                        <input
                          type="checkbox"
                          checked={day.open}
                          onChange={(event) => setDay(index, { open: event.target.checked })}
                          className="size-5 accent-forest"
                        />
                        Açık<span className="sr-only">: {name}</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-[0.95rem] text-ink-soft">
                        Açılış<span className="sr-only">: {name}</span>
                        <input
                          type="time"
                          value={day.opens}
                          disabled={!day.open}
                          aria-invalid={Boolean(errors[`days.${index}.opens`])}
                          onChange={(event) => setDay(index, { opens: event.target.value })}
                          className={timeClass}
                        />
                      </label>
                      <label className="flex items-center gap-2.5 text-[0.95rem] text-ink-soft">
                        Kapanış<span className="sr-only">: {name}</span>
                        <input
                          type="time"
                          value={day.closes}
                          disabled={!day.open}
                          aria-invalid={Boolean(errors[`days.${index}.closes`])}
                          onChange={(event) => setDay(index, { closes: event.target.value })}
                          className={timeClass}
                        />
                      </label>
                    </div>
                    {error ? <p className="mt-2 text-[0.9rem] text-danger">{error}</p> : null}
                  </li>
                );
              })}
            </ul>
          </Group>

          <div className="rounded-2xl border border-ink/12 bg-white/60 p-5">
            <p className="text-[0.92rem] font-semibold text-forest">Sitede böyle görünür</p>
            {complete ? (
              <dl className="mt-3 max-w-[22rem] space-y-1.5 tabular-nums">
                {weekSchedule(value.days).rows.map((row) => (
                  <div key={row.days} className="flex justify-between gap-6">
                    <dt>{row.days}</dt>
                    <dd className="text-ink-soft">{row.time}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-ink-soft">Açık günlerin açılış ve kapanış saatlerini tamamlayın.</p>
            )}
          </div>
        </>
      )}
    </Shell>
  );
}
