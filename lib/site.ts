/**
 * What stays the same on the site lives here: the name, the titles, the
 * schooling, the labels. The texts that the admin can change from the panel
 * (headline, about page, areas of work, questions, contact details, opening
 * hours) are in lib/content-schema.ts and are read with getContent().
 */

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://klinikpsikologdidemungor.com").replace(/\/$/, "");

/** The year in the footer's copyright line, which the structured data repeats. */
export const copyrightYear = 2026;

export const site = {
  name: "Didem Üngör Dörtkol",
  role: "Klinik Psikolog",
  roleLong: "Klinik Psikolog ve Aile Danışmanı",
  description:
    "Klinik Psikolog Didem Üngör Dörtkol, Üsküdar Bağlarbaşı’ndaki kliniğinde 18 yaş ve üzeri yetişkinlerle ve çiftlerle Bilişsel Davranışçı Terapi odaklı çalışıyor.",
  country: "TR",
} as const;

/**
 * The clinic on Google Maps: its Business Profile, the point the profile
 * marks, and the postal code. Search engines read these; the panel does not
 * change them, so if the clinic moves, change them here as well.
 */
export const mapsPlace = {
  /** The profile's share link, as Google Maps gives it. */
  url: "https://maps.app.goo.gl/B2MLvoewaA7pH74V9",
  /** The same place by its fixed Google id; this form does not depend on a share link. */
  cidUrl: "https://maps.google.com/maps?cid=2736075720505208530",
  latitude: 41.016916,
  longitude: 29.032825,
  postalCode: "34662",
} as const;

/**
 * The title search engines are given for her and for the practice. The
 * pages themselves say "Klinik Psikolog"; this wording was asked for in the
 * structured data only.
 */
export const schemaTitle = "Uzman Klinik Psikolog";

/** What every contact button says. The WhatsApp icon beside it names the channel. */
export const contactLabel = "Randevu ve Bilgi Talebi";

/** The first message, already written when WhatsApp opens. */
export const whatsappGreeting = "Merhaba, bilgi ve randevu almak istiyorum.";

/** A WhatsApp chat link (`https://wa.me/...`) with the first message already written. */
export function whatsappLink(chat: string, message: string) {
  return `${chat}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/calisma-alanlarim", label: "Çalışma Alanlarım" },
  { href: "/terapi-yaklasimim", label: "Terapi Yaklaşımım" },
  { href: "/blog", label: "Blog" },
  { href: "/iletisim", label: "İletişim" },
] as const;

/**
 * The two kinds of therapy offered. Their names and addresses are fixed; the
 * sentences that describe them are edited from the panel.
 */
export const serviceKinds = [
  { slug: "yetiskin", title: "Yetişkin terapisi", audience: "18 yaş ve üzeri yetişkinler" },
  { slug: "cift", title: "Çift terapisi", audience: "Çiftler" },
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
    detail: "MMPI Kişilik Envanteri ve Nöropsikolojik Testler uygulayıcı sertifikaları",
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

export const emergencyNote = "Bu site acil durum hizmeti sunmaz. Acil bir durumda 112 Acil Çağrı Merkezi’ni arayın.";
