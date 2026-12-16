import { z } from "zod";
import { serviceKinds, site, whatsappGreeting, whatsappLink } from "@/lib/site";

/*
 * The texts the admin can change from the panel, section by section.
 *
 * Each section has a shape (what may be stored, with its limits), a default
 * (the text the site was written with) and, where the site needs more than
 * the stored words, a derived form: a phone number becomes a link, the seven
 * days become the rows of the opening hours, the address becomes map links.
 *
 * Nothing here talks to the database, so the panel's forms can use the same
 * shapes and defaults as the server. Reading is in lib/content.ts.
 */

export const sectionKeys = ["home", "about", "areas", "faq", "contact", "hours"] as const;
export type SectionKey = (typeof sectionKeys)[number];

/**
 * Tidies typed text: runs of spaces and line breaks become one space, and a
 * straight apostrophe inside a word becomes the typographic one the rest of
 * the site uses (Üsküdar'da -> Üsküdar’da).
 */
export function tidy(value: string) {
  return value
    .replace(/[​-‍﻿]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/(?<=\p{L})'(?=\p{L})/gu, "’");
}

function text(max: number, { min = 1 }: { min?: number } = {}) {
  return z
    .string({ error: "Bu alanı doldurun." })
    .transform(tidy)
    .pipe(
      z
        .string()
        .min(min, min > 1 ? `En az ${min} karakter yazın.` : "Bu alanı doldurun.")
        .max(max, `En fazla ${max} karakter olabilir.`),
    );
}

/** Refuses a list in which two entries share the same `field`, pointing at the second one. */
function uniqueBy<T extends Record<string, unknown>>(field: keyof T & string, message: string) {
  return (items: T[], context: z.RefinementCtx) => {
    const seen = new Set<string>();
    items.forEach((item, index) => {
      const key = String(item[field]).toLocaleLowerCase("tr-TR");
      if (seen.has(key)) context.addIssue({ code: "custom", message, path: [index, field] });
      seen.add(key);
    });
  };
}

/** The longest each text may be, and how many entries a list may hold. The panel's forms use the same numbers. */
export const limits = {
  home: { headline: 160, subheading: 260 },
  about: { lead: 320, paragraph: 1400, paragraphs: 12 },
  areas: { lead: 320, summary: 260, detail: 700, topicTitle: 70, topicText: 400, topics: 8 },
  faq: { question: 160, answer: 900, items: 12 },
  contact: { phone: 24, email: 120, street: 120, building: 120, district: 60, city: 60 },
} as const;

/* ------------------------------------------------------------------------ */
/* Phone numbers                                                             */
/* ------------------------------------------------------------------------ */

/**
 * The digits of a phone number with its country code and no plus sign, or
 * null if it cannot be a full number. A number typed the Turkish way
 * (0533 ..., or ten digits) is given the country code 90.
 */
export function phoneDigits(value: string) {
  const typed = value.trim();
  if (!/^[+0-9 ()-]+$/.test(typed)) return null;
  let digits = typed.replace(/\D/g, "");
  if (typed.startsWith("+")) {
    // Already international.
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0")) {
    digits = `90${digits.slice(1)}`;
  } else if (digits.length === 10) {
    digits = `90${digits}`;
  }
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

/** How a number is written on the site: +90 533 612 39 63. */
function phoneDisplay(digits: string) {
  const turkish = /^90(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(digits);
  return turkish ? `+90 ${turkish[1]} ${turkish[2]} ${turkish[3]} ${turkish[4]}` : `+${digits}`;
}

const phone = z
  .string({ error: "Telefon numarasını yazın." })
  .transform(tidy)
  .pipe(
    z
      .string()
      .max(limits.contact.phone, "Telefon numarası çok uzun.")
      .refine((value) => phoneDigits(value) !== null, { message: "Numarayı alan koduyla yazın. Örnek: 0533 123 45 67" })
      // Stored the way it is shown, so the form always comes back in one format.
      .transform((value) => phoneDisplay(phoneDigits(value)!)),
  );

/* ------------------------------------------------------------------------ */
/* Sections                                                                  */
/* ------------------------------------------------------------------------ */

const homeSchema = z.object({
  headline: text(limits.home.headline, { min: 10 }),
  subheading: text(limits.home.subheading, { min: 10 }),
});

const aboutSchema = z.object({
  lead: text(limits.about.lead, { min: 10 }),
  paragraphs: z
    .array(text(limits.about.paragraph, { min: 10 }))
    .min(1, "En az bir paragraf olmalı.")
    .max(limits.about.paragraphs, `En fazla ${limits.about.paragraphs} paragraf olabilir.`),
});

const serviceText = z.object({ summary: text(limits.areas.summary, { min: 10 }), detail: text(limits.areas.detail, { min: 10 }) });

const areasSchema = z.object({
  lead: text(limits.areas.lead, { min: 10 }),
  services: z.object({ yetiskin: serviceText, cift: serviceText }),
  topics: z
    .array(z.object({ title: text(limits.areas.topicTitle, { min: 3 }), text: text(limits.areas.topicText, { min: 10 }) }))
    .min(1, "En az bir konu olmalı.")
    .max(limits.areas.topics, `En fazla ${limits.areas.topics} konu olabilir.`)
    .superRefine(uniqueBy("title", "Bu başlık listede zaten var.")),
});

const faqSchema = z.object({
  items: z
    .array(z.object({ question: text(limits.faq.question, { min: 5 }), answer: text(limits.faq.answer, { min: 5 }) }))
    .min(1, "En az bir soru olmalı.")
    .max(limits.faq.items, `En fazla ${limits.faq.items} soru olabilir.`)
    .superRefine(uniqueBy("question", "Bu soru listede zaten var.")),
});

const instagramHandle = z
  .string({ error: "Instagram kullanıcı adını yazın." })
  .transform((value) => {
    // A pasted profile link is as good as the name itself.
    const typed = tidy(value);
    const fromLink = /instagram\.com\/([^/?#\s]+)/i.exec(typed);
    return (fromLink ? fromLink[1] : typed).replace(/^@/, "");
  })
  .pipe(z.string().regex(/^[A-Za-z0-9._]{1,30}$/, "Kullanıcı adını yazın. Örnek: klinikpsikologdidemungor"));

const contactSchema = z.object({
  phone,
  whatsapp: phone,
  email: z
    .string({ error: "E-posta adresini yazın." })
    .transform((value) => tidy(value).toLowerCase())
    .pipe(z.email("E-posta adresini kontrol edin. Örnek: ad@ornek.com").max(limits.contact.email, "E-posta adresi çok uzun.")),
  instagram: instagramHandle,
  address: z.object({
    street: text(limits.contact.street, { min: 5 }),
    building: text(limits.contact.building, { min: 2 }),
    district: text(limits.contact.district, { min: 2 }),
    city: text(limits.contact.city, { min: 2 }),
  }),
});

const clock = z.string({ error: "Saati yazın." }).regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saati 09:00 biçiminde yazın.");

const hoursSchema = z.object({
  /** Monday first. A closed day keeps its hours, so opening it again brings them back. */
  days: z
    .array(
      z
        .object({ open: z.boolean(), opens: clock, closes: clock })
        .refine((day) => !day.open || day.opens < day.closes, { message: "Kapanış saati açılıştan sonra olmalı.", path: ["closes"] }),
    )
    .length(7, "Haftanın yedi günü de yer almalı."),
});

export const contentSchemas = {
  home: homeSchema,
  about: aboutSchema,
  areas: areasSchema,
  faq: faqSchema,
  contact: contactSchema,
  hours: hoursSchema,
} as const;

export type SectionValues = { [Key in SectionKey]: z.output<(typeof contentSchemas)[Key]> };

/* ------------------------------------------------------------------------ */
/* Defaults: the text the site was written with                              */
/* ------------------------------------------------------------------------ */

export const contentDefaults: SectionValues = {
  home: {
    headline: "Duygu, düşünce ve davranış örüntüsünü anlayabilmek için Bilişsel Davranışçı Terapi.",
    subheading: "Klinik Psikolog Didem Üngör Dörtkol ile yüz yüze Yetişkin & Çift Terapisi (BDT Odaklı).",
  },
  about: {
    lead: "Klinik psikolog ve aile danışmanıyım. Üsküdar Bağlarbaşı’ndaki kliniğimde 18 yaş ve üzeri yetişkinlerle ve çiftlerle çalışıyorum.",
    paragraphs: [
      "Psikoloji lisans eğitimime Doğuş Üniversitesi’nde üstün başarı bursuyla başladım ve bölümü birincilikle tamamladım.",
      "Ardından Okan Üniversitesi’nde yetişkin odaklı klinik psikoloji yüksek lisans programına devam ettim. Bu programın ve Dr. Emel Stroup’tan aldığım Bilişsel Davranışçı Terapi süpervizyon eğitiminin ardından uzmanlığımı aldım. Aynı yıl Kadir Has Üniversitesi Aile Danışmanlığı programını tamamlayarak Aile Danışmanı unvanını kazandım.",
      "Lisans eğitimim süresince İstanbul Bahçelievler Bakım, Rehabilitasyon ve Aile Danışma Merkezi’nde psikolog olarak görev aldım. Erenköy Ruh ve Sinir Hastalıkları Hastanesi’nde ve NPİstanbul Nöropsikiyatri Hastanesi’nde gönüllü olarak bulundum; psikiyatri servisinde vizitlere ve grup çalışmalarına gözlemci olarak katıldım.",
      "Johns Hopkins University’nin yürüttüğü, toplum sağlığına yönelik “Water Pipe Secondhand Smoke Exposure: Characterization of Environmental Toxicants and Tobacco Biomarkers” araştırmasının Türkiye örnekleminde araştırmacı olarak saha çalışmalarında yer aldım.",
      "Mesleki yaşamıma özel bir merkezde başladım. Danışan görüşmelerinin yanında kişilik (MMPI), zekâ (WISC-R), dikkat (Cogniplus), bellek (NPT) ve semptom tarama testlerini uyguladım; öğrenciler ve aileleri için eğitim danışmanlığı yaptım, sınav kaygısı ve dikkat eksikliği üzerine çalıştım. Fransız Lape Hastanesi’nde ve Türkiye Hastanesi’nde yatan hastalara terapi sürecinde psikolojik destek sağladım.",
      "Şişli Memorial Hastanesi’nde ve Başkent Üniversitesi İstanbul Hastanesi’nde uzun süre hizmet verdikten sonra, bugün Üsküdar Bağlarbaşı’ndaki kendi kliniğimde klinik psikolog olarak danışan görmeye devam ediyorum.",
    ],
  },
  areas: {
    lead: "18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum. Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi yaklaşımını kullanıyorum.",
    services: {
      yetiskin: {
        summary: "18 yaş ve üzeri danışanlarla, Bilişsel Davranışçı Terapi temelli bireysel görüşmeler.",
        detail:
          "Bireysel görüşmelerde, sizi zorlayan durumları ve bu durumlarda devreye giren düşünce, duygu ve davranışları birlikte ele alıyoruz. Görüşmelerin hedefini ve temposunu sizinle birlikte belirliyorum.",
      },
      cift: {
        summary: "Aile Danışmanı unvanımla, çiftlerle birlikte yürüttüğüm görüşmeler.",
        detail:
          "Çift görüşmelerinde iki tarafın da kendini ifade edebildiği bir zemin kurmayı önemsiyorum. İlişkide tekrar eden döngüleri ve iletişimde zorlanılan noktaları birlikte konuşuyoruz.",
      },
    },
    topics: [
      {
        title: "Kaygı ve stres yönetimi",
        text: "Yoğun endişe, gerginlik ve stresin gündelik yaşama etkisini ve bunlarla baş etme yollarını birlikte çalışıyoruz.",
      },
      {
        title: "Depresif süreçler",
        text: "İsteksizlik, çökkünlük ve keyif alamama gibi yaşantıları anlamaya ve gündelik yaşamı yeniden yapılandırmaya odaklanıyoruz.",
      },
      {
        title: "Özdeğer algısı",
        text: "Kendinize dair değerlendirmelerinizi ve bu değerlendirmelerin yaşamınıza etkisini ele alıyoruz.",
      },
      {
        title: "Romantik ve sosyal ilişkilerde sınırlar",
        text: "İlişkilerde ihtiyaçlarınızı ifade etmeyi ve sınır koymayı konuşuyoruz.",
      },
    ],
  },
  faq: {
    items: [
      {
        question: "Kimlerle çalışıyorsunuz?",
        answer: "18 yaş ve üzeri yetişkinlerle bireysel görüşmeler, çiftlerle de çift görüşmeleri yapıyorum.",
      },
      {
        question: "Hangi terapi yaklaşımını kullanıyorsunuz?",
        answer: "Görüşmelerimde ağırlıklı olarak Bilişsel Davranışçı Terapi (BDT) yaklaşımını kullanıyorum.",
      },
      {
        question: "Randevu nasıl alabilirim?",
        answer:
          "Görüşmeler randevu ile yapılır. Randevu talebinizi WhatsApp’tan iletebilirsiniz; size dönüş yapıp uygun bir zamanı birlikte planlarız.",
      },
      {
        question: "Görüşmeler nerede yapılıyor?",
        answer:
          "Görüşmeler Üsküdar Bağlarbaşı’ndaki kliniğimde yapılır: Barbaros Mah. Serçe Sk. No: 24, Kurtuluş Apartmanı, Daire 4, Üsküdar / İstanbul.",
      },
      {
        question: "Çalışma saatleriniz nedir?",
        answer: "Pazartesi – Cuma 12.00 – 20.00, Cumartesi 09.00 – 14.00 saatleri arasında danışan görüyorum. Pazar günleri kapalıdır.",
      },
      {
        question: "Paylaştıklarım gizli kalır mı?",
        answer:
          "Görüşmelerde paylaştıklarınız mesleki gizlilik ilkeleri ve 6698 sayılı Kişisel Verilerin Korunması Kanunu çerçevesinde korunur. Ayrıntılar için KVKK aydınlatma metnini okuyabilirsiniz.",
      },
    ],
  },
  contact: {
    phone: "+90 533 612 39 63",
    whatsapp: "+90 533 612 39 63",
    email: "didem_ungor@hotmail.com",
    instagram: "klinikpsikologdidemungor",
    address: {
      street: "Barbaros Mah. Serçe Sk. No: 24",
      building: "Kurtuluş Apartmanı, Daire 4",
      district: "Üsküdar",
      city: "İstanbul",
    },
  },
  hours: {
    days: [
      { open: true, opens: "12:00", closes: "20:00" },
      { open: true, opens: "12:00", closes: "20:00" },
      { open: true, opens: "12:00", closes: "20:00" },
      { open: true, opens: "12:00", closes: "20:00" },
      { open: true, opens: "12:00", closes: "20:00" },
      { open: true, opens: "09:00", closes: "14:00" },
      { open: false, opens: "09:00", closes: "14:00" },
    ],
  },
};

/**
 * A stored section, checked again before it is shown. Anything that does not
 * fit the shape (a row edited by hand, a shape from an older version of the
 * site) falls back to the default text rather than breaking a page.
 */
export function resolveSection<Key extends SectionKey>(key: Key, stored: unknown): SectionValues[Key] {
  if (stored === undefined || stored === null) return contentDefaults[key];
  const parsed = contentSchemas[key].safeParse(stored);
  if (!parsed.success) {
    console.error(`content: stored "${key}" does not fit its shape; showing the default text`);
    return contentDefaults[key];
  }
  return parsed.data as SectionValues[Key];
}

/* ------------------------------------------------------------------------ */
/* What the pages read                                                       */
/* ------------------------------------------------------------------------ */

export const dayNames = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"] as const;
const schemaDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type Day = SectionValues["hours"]["days"][number];

function sameHours(a: Day, b: Day) {
  return a.open === b.open && (!a.open || (a.opens === b.opens && a.closes === b.closes));
}

/**
 * The week as the site shows it: neighbouring days with the same hours share
 * a row ("Pazartesi – Cuma"), and the same groups are given to search engines.
 */
export function weekSchedule(days: Day[]) {
  const rows: { days: string; time: string }[] = [];
  const spec: { days: string[]; opens: string; closes: string }[] = [];

  let start = 0;
  while (start < days.length) {
    let end = start;
    while (end + 1 < days.length && sameHours(days[start], days[end + 1])) end += 1;

    const day = days[start];
    rows.push({
      days: start === end ? dayNames[start] : `${dayNames[start]} – ${dayNames[end]}`,
      time: day.open ? `${day.opens.replace(":", ".")} – ${day.closes.replace(":", ".")}` : "Kapalı",
    });
    if (day.open) spec.push({ days: schemaDays.slice(start, end + 1), opens: day.opens, closes: day.closes });

    start = end + 1;
  }
  return { rows, spec };
}

function contactDetails(contact: SectionValues["contact"]) {
  // Stored numbers have passed the check above, so the digits are always there.
  const phoneNumber = phoneDigits(contact.phone) ?? "";
  const whatsappNumber = phoneDigits(contact.whatsapp) ?? "";
  const whatsappHref = `https://wa.me/${whatsappNumber}`;

  // What the map apps are asked to find: the written address, the way they read a door number best.
  const { street, district, city } = contact.address;
  const destination = encodeURIComponent(`${street.replace(/\bNo:\s+/g, "No:")}, ${district}, ${city}`);

  return {
    email: contact.email,
    mailHref: `mailto:${contact.email}`,
    phoneDisplay: contact.phone,
    /** The number as search engines like it: a plus sign and digits only. */
    phoneE164: `+${phoneNumber}`,
    phoneHref: `tel:+${phoneNumber}`,
    /** True when calls and WhatsApp messages go to the same number. */
    sameNumber: phoneNumber === whatsappNumber,
    whatsappDisplay: contact.whatsapp,
    whatsappHref,
    /** The chat with the first message already written; what every contact button opens. */
    whatsappChatHref: whatsappLink(whatsappHref, whatsappGreeting),
    instagram: { handle: contact.instagram, href: `https://www.instagram.com/${contact.instagram}/` },
    address: { ...contact.address, country: site.country },
    map: {
      /** Google's keyless embed of the address, for the map on the contact page. */
      embedSrc: `https://www.google.com/maps?q=${destination}&z=16&hl=tr&output=embed`,
      /** The same address as a map search, for search engines. */
      url: `https://www.google.com/maps/search/?api=1&query=${destination}`,
      /** Links that open turn-by-turn directions from wherever the visitor is. */
      directions: {
        google: `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
        apple: `https://maps.apple.com/?daddr=${destination}`,
      },
    },
  };
}

/** Everything a page needs, with links and rows already worked out. */
export function buildContent(values: SectionValues, version: string | null) {
  return {
    /** When the stored text last changed; null while every section shows its default. */
    version,
    home: values.home,
    about: values.about,
    areas: {
      lead: values.areas.lead,
      services: serviceKinds.map((kind) => ({ ...kind, ...values.areas.services[kind.slug] })),
      topics: values.areas.topics,
    },
    faqs: values.faq.items,
    contact: contactDetails(values.contact),
    hours: weekSchedule(values.hours.days),
  };
}

export type Content = ReturnType<typeof buildContent>;
export type Contact = Content["contact"];
