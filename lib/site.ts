/**
 * Every fact shown on the site lives here, so a change to the phone number,
 * the address or the opening hours is made in one place.
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://klinikpsikologdidemungor.com").replace(/\/$/, "");

export const site = {
  name: "Didem Üngör Dörtkol",
  role: "Klinik Psikolog",
  roleLong: "Klinik Psikolog ve Aile Danışmanı",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol, Üsküdar Bağlarbaşı’ndaki kliniğinde 18 yaş ve üzeri yetişkinlerle ve çiftlerle Bilişsel Davranışçı Terapi odaklı çalışıyor.",
  email: "didem_ungor@hotmail.com",
  phoneDisplay: "+90 533 612 39 63",
  phoneHref: "tel:+905336123963",
  whatsappHref: "https://wa.me/905336123963",
  address: {
    street: "Barbaros Mah. Serçe Sk. No: 24",
    building: "Kurtuluş Apartmanı, Daire 4",
    district: "Üsküdar",
    city: "İstanbul",
    country: "TR",
  },
  hours: [
    { days: "Pazartesi – Cuma", time: "12.00 – 20.00", schema: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "12:00", closes: "20:00" } },
    { days: "Cumartesi", time: "09.00 – 14.00", schema: { days: ["Saturday"], opens: "09:00", closes: "14:00" } },
    { days: "Pazar", time: "Kapalı", schema: null },
  ],
} as const;

/**
 * What the map apps are asked to find. It is the written address; replace it
 * with "latitude,longitude" if the pin ever lands on the wrong door.
 */
const mapDestination = encodeURIComponent("Barbaros Mah. Serçe Sk. No:24, Üsküdar, İstanbul");

/** Google's keyless embed of the same address, for the map on the contact page. */
export const mapEmbedSrc = `https://www.google.com/maps?q=${mapDestination}&z=16&hl=tr&output=embed`;

/** Links that open turn-by-turn directions to the practice from wherever the visitor is. */
export const directions = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${mapDestination}`,
  apple: `https://maps.apple.com/?daddr=${mapDestination}`,
} as const;

export function whatsappLink(message: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/calisma-alanlarim", label: "Çalışma Alanlarım" },
  { href: "/terapi-yaklasimim", label: "Terapi Yaklaşımım" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
] as const;

export const services = [
  {
    slug: "yetiskin",
    title: "Yetişkin terapisi",
    summary: "18 yaş ve üzeri danışanlarla, Bilişsel Davranışçı Terapi temelli bireysel görüşmeler.",
    detail:
      "Bireysel görüşmelerde, sizi zorlayan durumları ve bu durumlarda devreye giren düşünce, duygu ve davranışları birlikte ele alıyoruz. Görüşmelerin hedefini ve temposunu sizinle birlikte belirliyorum.",
  },
  {
    slug: "cift",
    title: "Çift terapisi",
    summary: "Aile Danışmanı unvanımla, çiftlerle birlikte yürüttüğüm görüşmeler.",
    detail:
      "Çift görüşmelerinde iki tarafın da kendini ifade edebildiği bir zemin kurmayı önemsiyorum. İlişkide tekrar eden döngüleri ve iletişimde zorlanılan noktaları birlikte konuşuyoruz.",
  },
] as const;

export const topics = [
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
] as const;

export const education = [
  { place: "Doğuş Üniversitesi", detail: "Psikoloji lisans; üstün başarı bursu ve bölüm birinciliği" },
  { place: "Okan Üniversitesi", detail: "Yetişkin odaklı Klinik Psikoloji yüksek lisans" },
  { place: "Dr. Emel Stroup", detail: "Bilişsel Davranışçı Terapi süpervizyon eğitimi" },
  { place: "Kadir Has Üniversitesi", detail: "Aile Danışmanlığı programı, Aile Danışmanı unvanı" },
] as const;

export const experience = [
  { place: "Bahçelievler Bakım, Rehabilitasyon ve Aile Danışma Merkezi", detail: "Lisans eğitimi süresince psikolog" },
  { place: "Erenköy Ruh ve Sinir Hastalıkları Hastanesi, NPİstanbul", detail: "Gönüllü; psikiyatri servisinde vizit ve grup çalışmalarına gözlemci katılım" },
  { place: "Özel danışmanlık merkezi", detail: "Psikoterapi, psikolojik testler ve eğitim danışmanlığı" },
  { place: "Fransız Lape Hastanesi, Türkiye Hastanesi", detail: "Yatan hastalara terapi sürecinde psikolojik destek" },
  { place: "Şişli Memorial Hastanesi, Başkent Üniversitesi İstanbul Hastanesi", detail: "Klinik psikolog" },
  { place: "Kendi kliniğim, Üsküdar Bağlarbaşı", detail: "Kurucu, klinik psikolog" },
] as const;

export const certificates = [
  "Minnesota Çok Yönlü Kişilik Envanteri (MMPI)",
  "WISC-R Zekâ Testi",
  "Nöropsikolojik Testler",
  "Çocuk Değerlendirme Testleri",
  "Cogniplus",
  "Viyana Test Sistemi",
] as const;

export const trainings = ["Kognitif Terapi", "Aile ve Çift Terapisi", "EMDR", "Depresyon", "Travmatik Stres Bozukluğu"] as const;

export const processSteps = [
  {
    title: "İlk iletişim",
    text: "Randevu talebinizi form, WhatsApp, telefon ya da e-posta ile iletirsiniz. Size dönüş yapar, uygun bir görüşme zamanını birlikte planlarız.",
  },
  {
    title: "İlk görüşme",
    text: "Sizi buraya getiren konuyu, beklentilerinizi ve sorularınızı konuşuruz. Bu görüşme birbirimizi tanımak içindir.",
  },
  {
    title: "Yol haritası",
    text: "Üzerinde çalışmak istediğiniz konuları ve hedefleri birlikte belirleriz. Görüşmelerin sıklığını ihtiyacınıza göre planlarız.",
  },
  {
    title: "Düzenli görüşmeler",
    text: "Belirlediğimiz hedefler doğrultusunda çalışır, süreci belirli aralıklarla birlikte gözden geçiririz.",
  },
] as const;

export const faqs = [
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
      "Görüşmeler randevu ile yapılır. Randevu talebinizi sitedeki randevu sayfasından, WhatsApp’tan, telefonla ya da e-posta ile iletebilirsiniz.",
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
] as const;

export const emergencyNote = "Bu site acil durum hizmeti sunmaz. Acil bir durumda 112 Acil Çağrı Merkezi’ni arayın.";
