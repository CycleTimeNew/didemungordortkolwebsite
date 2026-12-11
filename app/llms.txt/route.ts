import { certificates, education, experience, faqs, services, site, siteUrl, topics } from "@/lib/site";

/**
 * A plain-text summary for AI assistants and answer engines (the llms.txt
 * convention): who the psychologist is, what she offers and where to find it.
 */
export function GET() {
  const body = [
    `# ${site.name}, ${site.roleLong}`,
    "",
    `> ${site.description}`,
    "",
    "## Hizmetler",
    ...services.map((service) => `- ${service.title}: ${service.summary}`),
    "",
    "## En sık çalışılan konular",
    ...topics.map((topic) => `- ${topic.title}`),
    "",
    "## Eğitim",
    ...education.map((item) => `- ${item.place}: ${item.detail}`),
    "",
    "## Klinik deneyim",
    ...experience.map((item) => `- ${item.place}: ${item.detail}`),
    "",
    "## Türk Psikologlar Derneği onaylı uygulayıcı sertifikaları",
    ...certificates.map((item) => `- ${item}`),
    "",
    "## İletişim ve randevu",
    `- Adres: ${site.address.street}, ${site.address.building}, ${site.address.district} / ${site.address.city}`,
    `- Telefon ve WhatsApp: ${site.phoneDisplay}`,
    `- E-posta: ${site.email}`,
    `- Instagram: ${site.instagram.href}`,
    ...site.hours.map((entry) => `- ${entry.days}: ${entry.time}`),
    "- Görüşmeler randevu ile yapılır.",
    "",
    "## Sık sorulan sorular",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## Sayfalar",
    `- [Ana Sayfa](${siteUrl}/)`,
    `- [Hakkımda](${siteUrl}/hakkimda): eğitim, klinik deneyim ve sertifikalar`,
    `- [Çalışma Alanlarım](${siteUrl}/calisma-alanlarim): yetişkin terapisi, çift terapisi ve çalışılan konular`,
    `- [Terapi Yaklaşımım](${siteUrl}/terapi-yaklasimim): Bilişsel Davranışçı Terapi ve sürecin adımları`,
    `- [Blog](${siteUrl}/blog)`,
    `- [Randevu Talebi](${siteUrl}/randevu)`,
    `- [İletişim](${siteUrl}/iletisim)`,
    `- [Gizlilik ve KVKK aydınlatma metni](${siteUrl}/kvkk)`,
    "",
    "Bu site acil durum hizmeti sunmaz. Acil bir durumda 112 Acil Çağrı Merkezi aranmalıdır.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
