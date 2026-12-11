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
  instagram: {
    handle: "klinikpsikologdidemungor",
    href: "https://www.instagram.com/klinikpsikologdidemungor/",
  },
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

/** The same address as a map search, for search engines. */
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapDestination}`;

/** Links that open turn-by-turn directions to the practice from wherever the visitor is. */
export const directions = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${mapDestination}`,
  apple: `https://maps.apple.com/?daddr=${mapDestination}`,
} as const;

/** What every contact button says. The WhatsApp icon beside it names the channel. */
export const contactLabel = "Randevu ve Bilgi Talebi";

/** The first message, already written when WhatsApp opens. */
export const whatsappGreeting = "Merhaba, randevu ve bilgi talebinde bulunmak istiyorum.";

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
    audience: "18 yaş ve üzeri yetişkinler",
    summary: "18 yaş ve üzeri danışanlarla, Bilişsel Davranışçı Terapi temelli bireysel görüşmeler.",
    detail:
      "Bireysel görüşmelerde, sizi zorlayan durumları ve bu durumlarda devreye giren düşünce, duygu ve davranışları birlikte ele alıyoruz. Görüşmelerin hedefini ve temposunu sizinle birlikte belirliyorum.",
  },
  {
    slug: "cift",
    title: "Çift terapisi",
    audience: "Çiftler",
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

/*
 * The same schooling, titles and awards in a form search engines can read.
 * Every line below repeats a fact from `education`; change both together and
 * add nothing here that the pages do not say.
 */
export const universities = [
  { name: "Doğuş Üniversitesi", url: "https://www.dogus.edu.tr/" },
  { name: "Okan Üniversitesi", url: "https://www.okan.edu.tr/" },
  { name: "Kadir Has Üniversitesi", url: "https://www.khas.edu.tr/" },
] as const;

export const credentials = [
  { name: "Psikoloji lisans derecesi", category: "degree", level: "Lisans", issuer: "Doğuş Üniversitesi" },
  { name: "Yetişkin odaklı Klinik Psikoloji yüksek lisans derecesi", category: "degree", level: "Yüksek lisans", issuer: "Okan Üniversitesi" },
  { name: "Aile Danışmanı unvanı", category: "certificate", level: null, issuer: "Kadir Has Üniversitesi" },
] as const;

export const awards = ["Doğuş Üniversitesi Psikoloji bölüm birinciliği", "Doğuş Üniversitesi üstün başarı bursu"] as const;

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

/** The association that approved the practitioner certificates above. */
export const certificateIssuer = { name: "Türk Psikologlar Derneği", url: "https://www.psikolog.org.tr/" } as const;

export const trainings = ["Kognitif Terapi", "Aile ve Çift Terapisi", "EMDR", "Depresyon", "Travmatik Stres Bozukluğu"] as const;

/** The approach the practice works with. The definition opens the "Terapi Yaklaşımım" page. */
export const approach = {
  name: "Bilişsel Davranışçı Terapi",
  short: "BDT",
  definition:
    "Bilişsel Davranışçı Terapi (BDT); düşünceler, duygular ve davranışlar arasındaki ilişkiye odaklanan bir psikoterapi yaklaşımıdır.",
} as const;

/**
 * The three credentials shown in the strip under the opening screen. Each one
 * repeats a fact from `education` or `certificates`; keep them in step.
 */
export const trustPoints = [
  {
    key: "egitim",
    title: "Doğuş Üniversitesi Psikoloji bölüm birinciliği",
    detail: "Okan Üniversitesi Klinik Psikoloji yüksek lisansı",
  },
  {
    key: "supervizyon",
    title: "Dr. Emel Stroup’tan BDT süpervizyonu",
    detail: "Kadir Has Üniversitesi Aile Danışmanlığı programı",
  },
  {
    key: "testler",
    title: "Türk Psikologlar Derneği onaylı test yetkinliği",
    detail: "MMPI ve WISC-R uygulayıcı sertifikaları",
  },
] as const;

/** What working together looks like, from the first session on. Shown on the home page. */
export const workSteps = [
  {
    phase: "İlk görüşme",
    title: "Değerlendirme ve harita çıkarma",
    text: "İlk görüşmede sizi buraya getiren konuyu, yaşam öykünüzü ve beklentilerinizi konuşuruz. Zorlanmanın nasıl başladığını ve neyin sürdürdüğünü birlikte haritalandırır, çalışma hedeflerini belirleriz.",
  },
  {
    phase: "Düzenli seanslar",
    title: "BDT ile düşünce ve davranış kalıplarını dönüştürme",
    text: "Düşünce, duygu ve davranış arasındaki bağlantıları seanslarda birlikte inceleriz. Zorlayan kalıpları fark etmeyi, sınamayı ve yerlerine daha işlevsel olanları koymayı adım adım çalışırız.",
  },
  {
    phase: "Seans aralarında ve sonrasında",
    title: "Sürdürülebilir iyileşme ve seans dışı araçlar",
    text: "Seansta çalıştıklarımızı gündelik hayata taşımanız için seans aralarında uygulayabileceğiniz çalışmalar ve araçlar belirleriz. Amaç, süreç bittikten sonra da kullanabileceğiniz becerilerle ilerlemenizdir.",
  },
] as const;

/**
 * General illustrations of how a common difficulty is approached. They are not
 * client stories and must never be worded as one.
 */
export const exampleApproaches = [
  {
    key: "kaygi",
    title: "Panik ve yaygın kaygı",
    situation:
      "Çarpıntı ya da nefes darlığı gibi bedensel belirtiler “başıma kötü bir şey gelecek” düşüncesiyle büyür; kişi bu duyumları tetikleyen yerlerden ve durumlardan kaçınmaya başlar.",
    approach:
      "BDT’de kaygı döngüsünü birlikte çözümler, felaketleştiren yorumları sınar ve kaçınılan durumlara kademeli olarak yaklaşmayı çalışırız.",
  },
  {
    key: "iliski",
    title: "İlişki ve çift çatışmaları",
    situation:
      "Aynı tartışma farklı konularla tekrar eder; taraflardan biri üstüne gittikçe diğeri geri çekilir ve ikisi de anlaşılmadığını hisseder.",
    approach:
      "Çift görüşmelerinde bu döngüyü görünür kılar, karşılıklı varsayımları ve iletişim alışkanlıklarını ele alır, sorun çözme becerilerini çalışırız.",
  },
  {
    key: "ozdeger",
    title: "Özdeğer ve tükenmişlik",
    situation:
      "Kişi ne kadar çalışırsa çalışsın yeterli olmadığını düşünür; dinlenmek suçluluk yaratır, enerji ve istek giderek azalır.",
    approach:
      "Katı kuralları ve mükemmeliyetçi beklentileri inceler, sınır koymayı ve değer verilen etkinliklere yeniden yer açmayı planlarız.",
  },
] as const;

export const processSteps = [
  {
    title: "İlk iletişim",
    text: "Randevu talebinizi WhatsApp’tan iletirsiniz. Size dönüş yapar, uygun bir görüşme zamanını birlikte planlarız.",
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
] as const;

export const emergencyNote = "Bu site acil durum hizmeti sunmaz. Acil bir durumda 112 Acil Çağrı Merkezi’ni arayın.";
