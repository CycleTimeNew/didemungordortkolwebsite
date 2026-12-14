import type { SectionKey } from "@/lib/content-schema";

/** The sections as the panel lists them: what each is called, where it shows on the site, and its address in the panel. */
export const sections: { key: SectionKey; slug: string; title: string; where: string; view: string }[] = [
  {
    key: "home",
    slug: "ana-sayfa",
    title: "Ana sayfa girişi",
    where: "Ana sayfanın en üstündeki başlık ve altındaki cümle.",
    view: "/",
  },
  {
    key: "about",
    slug: "hakkimda",
    title: "Hakkımda",
    where: "Hakkımda sayfasının giriş cümlesi ve özgeçmiş paragrafları.",
    view: "/hakkimda",
  },
  {
    key: "areas",
    slug: "calisma-alanlari",
    title: "Çalışma alanları",
    where: "Yetişkin ve çift terapisi açıklamaları ile en sık çalışılan konular. Ana sayfada ve Çalışma Alanlarım sayfasında görünür.",
    view: "/calisma-alanlarim",
  },
  {
    key: "faq",
    slug: "sorular",
    title: "Sık sorulan sorular",
    where: "Ana sayfanın alt bölümündeki sorular ve yanıtları.",
    view: "/#sss-baslik",
  },
  {
    key: "contact",
    slug: "iletisim",
    title: "İletişim bilgileri",
    where: "Telefon, WhatsApp, e-posta, Instagram ve adres. Her sayfada, randevu butonlarında ve yol tarifi bağlantılarında kullanılır.",
    view: "/iletisim",
  },
  {
    key: "hours",
    slug: "saatler",
    title: "Çalışma saatleri",
    where: "Her sayfanın alt bölümünde, İletişim ve Randevu sayfalarında görünür.",
    view: "/iletisim",
  },
];

export function sectionBySlug(slug: string) {
  return sections.find((section) => section.slug === slug);
}
