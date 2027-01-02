import { getContent } from "@/lib/content";
import { certificates, education, experience, site, siteUrl } from "@/lib/site";

/**
 * A plain-text summary for AI assistants and answer engines (the llms.txt
 * convention): who the psychologist is, what she offers and where to find it.
 */
export async function GET() {
  const { areas, contact, faqs, hours } = await getContent();
  const { address } = contact;

  const body = [
    `# ${site.name}, ${site.roleLong}`,
    "",
    `> ${site.description}`,
    "",
    "## Hizmetler",
    ...areas.services.map((service) => `- ${service.title}: ${service.summary}`),
    "",
    "## En sık çalışılan konular",
    ...areas.topics.map((topic) => `- ${topic.title}`),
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
    `- Adres: ${address.street}, ${address.building}, ${address.district} / ${address.city}`,
    ...(contact.sameNumber
      ? [`- Telefon ve WhatsApp: ${contact.phoneDisplay}`]
      : [`- Telefon: ${contact.phoneDisplay}`, `- WhatsApp: ${contact.whatsappDisplay}`]),
    `- E-posta: ${contact.email}`,
    `- Instagram: ${contact.instagram.href}`,
    ...hours.rows.map((entry) => `- ${entry.days}: ${entry.time}`),
    "- Görüşmeler randevu ile yapılır.",
    "",
    "## Sık sorulan sorular",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## Sayfalar",
    `- [Ana Sayfa](${siteUrl}/)`,
    `- [Hakkımda](${siteUrl}/hakkimda): eğitim, klinik deneyim ve sertifikalar`,
    `- [Üsküdar Psikolog](${siteUrl}/uskudar-psikolog): klinik, ilk görüşme, ulaşım, saatler ve randevu`,
    `- [Çalışma Alanlarım](${siteUrl}/calisma-alanlarim): yetişkin terapisi, çift terapisi ve çalışılan konular`,
    `- [Terapi Yaklaşımım](${siteUrl}/terapi-yaklasimim): Bilişsel Davranışçı Terapi ve sürecin adımları`,
    `- [Blog](${siteUrl}/blog)`,
    `- [Psikoloji Sözlüğü](${siteUrl}/sozluk): sitedeki yazılarda geçen kavramların kısa tanımları`,
    `- [Videolar](${siteUrl}/video): televizyon programı kayıtları`,
    `- [Randevu Talebi](${siteUrl}/randevu)`,
    `- [İletişim](${siteUrl}/iletisim)`,
    `- [Gizlilik ve KVKK aydınlatma metni](${siteUrl}/kvkk)`,
    `- [Görsel kullanım hakları](${siteUrl}/gorsel-kullanim)`,
    "",
    "Bu site acil durum hizmeti sunmaz. Acil bir durumda 112 Acil Çağrı Merkezi aranmalıdır.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
