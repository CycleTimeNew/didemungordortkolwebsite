import { searchable } from "@/lib/search-text";

/*
 * The blog's eight subject categories and which one each post belongs to.
 *
 * A post's category is, in order: the one chosen for it in the panel (the
 * posts table's optional `category` column), the one listed for its address
 * in `assigned` below, or one guessed from the words of its address and
 * title. Every post therefore has exactly one category, and a post's address
 * never changes with it.
 */

export const categories = [
  {
    slug: "kaygi-ve-stres",
    name: "Kaygı ve Stres",
    description: "Kaygı, panik, fobiler, stres ve uykusuzluk üzerine yazılar: belirtiler, nedenler ve baş etme yolları.",
  },
  {
    slug: "iliski-ve-cift",
    name: "İlişki ve Çift Dinamikleri",
    description: "İlişkilerde bağlanma, güven, iletişim, kıskançlık ve ayrılık üzerine yazılar; çift terapisi ve aile danışmanlığı.",
  },
  {
    slug: "terapi-ve-bdt",
    name: "Terapi Süreci ve BDT",
    description: "Terapi süreci, bilişsel davranışçı terapi ve diğer terapi yöntemleri üzerine yazılar; psikolojik destek ne zaman ve nasıl alınır.",
  },
  {
    slug: "duygu-duzenleme",
    name: "Duygu Düzenleme",
    description: "Depresyon, öfke, suçluluk, utanç, yas ve yalnızlık gibi duygular üzerine yazılar: duyguları tanımak ve düzenlemek.",
  },
  {
    slug: "ozguven-ve-sinirlar",
    name: "Özgüven ve Sınırlar",
    description: "Özgüven, öz saygı, öz şefkat, mükemmeliyetçilik ve sınır koymak üzerine yazılar.",
  },
  {
    slug: "travma-ve-cocukluk",
    name: "Travma ve Çocukluk",
    description: "Travma, çocukluk yaşantıları, ebeveyn tutumları, ergenlik ve çocuk gelişimi üzerine yazılar.",
  },
  {
    slug: "kisilik-ve-iletisim",
    name: "Kişilik ve İletişim",
    description: "Kişilik özellikleri, kişilik bozuklukları, empati ve sağlıklı iletişim becerileri üzerine yazılar.",
  },
  {
    slug: "is-yasami-ve-aliskanliklar",
    name: "İş Yaşamı ve Alışkanlıklar",
    description: "Tükenmişlik, iş stresi, motivasyon, erteleme, alışkanlıklar ve bağımlılık üzerine yazılar.",
  },
] as const;

export type Category = (typeof categories)[number];
export type CategorySlug = Category["slug"];

const bySlug = new Map<string, Category>(categories.map((category) => [category.slug, category]));

/** The category with this address, if there is one. */
export function findCategory(slug: string | null | undefined): Category | undefined {
  return slug ? bySlug.get(slug) : undefined;
}

/** The category chosen for each post that was on the blog when the categories were made. */
const assigned: Record<string, CategorySlug> = {
  // kaygi-ve-stres
  "agorafobi-nedir-belirtileri-nedenleri": "kaygi-ve-stres",
  "anksiyete-ve-depresyon-arasindaki-iliski": "kaygi-ve-stres",
  "anksiyete-ve-stres-arasindaki-fark-nedir": "kaygi-ve-stres",
  "anksiyetenin-fiziksel-belirtileri-nelerdir": "kaygi-ve-stres",
  "fobi-cesitleri-nelerdir-yaygin-fobiler-ve-ozellikleri": "kaygi-ve-stres",
  "gelecek-kaygisi-nedir-belirsizlikle-basa-cikma": "kaygi-ve-stres",
  "kararsizlik-ve-karar-verme-kaygisi-secim-yapmakta-zorlanmak": "kaygi-ve-stres",
  "kaygi-bozukluklari": "kaygi-ve-stres",
  "kaygi-dongusunu-kirmak-kaygiyi-surduren-dusunce-kaliplari": "kaygi-ve-stres",
  "klostrofobi-nedir-kapali-alan-korkusunu-anlamak": "kaygi-ve-stres",
  "kronik-stres-nedir-belirtileri-ve-uzun-vadeli-etkileri": "kaygi-ve-stres",
  "obsesif-kompulsif-bozukluk": "kaygi-ve-stres",
  "overthinking-nedir-asiri-dusunmenin-nedenleri": "kaygi-ve-stres",
  "ozgul-fobi-nedir-korkular-ile-fobiler-arasindaki-fark": "kaygi-ve-stres",
  "pandemi-psikolojisi": "kaygi-ve-stres",
  "panik-atak-nedir-belirtileri-ve-bas-etme-yollari": "kaygi-ve-stres",
  "saglik-kaygisi-nedir-hastalik-endisesiyle-basa-cikmak": "kaygi-ve-stres",
  "sinav-kaygisi-nedir-yetiskinlerde-nedenleri-ve-bas-etme": "kaygi-ve-stres",
  "sosyal-anksiyete-nedir-belirtileri-ve-gunluk-yasama-etkisi": "kaygi-ve-stres",
  "stres-yonetimi-teknikleri-gunluk-hayatta-uygulanabilir-yollar": "kaygi-ve-stres",
  "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz": "kaygi-ve-stres",
  "topluluk-onunde-konusma-kaygisi-neden-olur": "kaygi-ve-stres",
  "uykusuzluk-neden-olur-stres-ve-kayginin-uykuya-etkisi": "kaygi-ve-stres",
  "vucuttaki-stres-belirtileri-ve-rahatlama-yontemleri": "kaygi-ve-stres",
  "yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi": "kaygi-ve-stres",
  "yaygin-anksiyete-bozuklugu-nedir-surekli-endise": "kaygi-ve-stres",
  // iliski-ve-cift
  "aile-danismanligi-nedir-hangi-durumlarda-destek-saglar": "iliski-ve-cift",
  "aldatilma-sonrasi-guven-iliskide-duygusal-surec": "iliski-ve-cift",
  "ayrilik-sonrasi-surec-duygusal-iyilesmeyi-anlamak": "iliski-ve-cift",
  "baglanma-stilleri-nedir-kaygili-ve-kacingan-baglanma": "iliski-ve-cift",
  "bosanma-surecinin-psikolojik-etkileri-ve-uyum-saglamak": "iliski-ve-cift",
  "cift-terapisi-nedir-hangi-durumlarda-destek-saglayabilir": "iliski-ve-cift",
  "duygusal-manipulasyon-ve-gaslighting-nedir-belirtileri": "iliski-ve-cift",
  "evlilikte-tartismalar-yapici-ve-yipratici-catisma-farklari": "iliski-ve-cift",
  "ghosting-nedir-aniden-iletisimi-kesmek-ve-etkisi": "iliski-ve-cift",
  "gottman-cift-terapisi-yaklasimi-temel-ilkeler": "iliski-ve-cift",
  "iliskide-beklentiler-karsilanmayan-beklentiler-ve-iletisim": "iliski-ve-cift",
  "iliskide-duygusal-bagimlilik-nedir-belirtileri": "iliski-ve-cift",
  "iliskide-duygusal-uzaklasma-isaretleri-ve-olasi-nedenleri": "iliski-ve-cift",
  "iliskide-iletisim-sorunlari-sik-gorulen-kaliplar": "iliski-ve-cift",
  "iliskilerde-guven-nasil-kurulur-ve-zedelenince-ne-olur": "iliski-ve-cift",
  "kiskanclik-nedir-iliskilerde-kiskancligin-nedenleri": "iliski-ve-cift",
  "love-bombing-nedir-iliskinin-basindaki-asiri-ilgi": "iliski-ve-cift",
  "mikro-aldatma-nedir-iliskide-guveni-zedeleyen-davranislar": "iliski-ve-cift",
  "online-cift-terapisi-nasil-isler-surec": "iliski-ve-cift",
  "retroaktif-kiskanclik-nedir-partnerin-gecmisi": "iliski-ve-cift",
  "toksik-iliski-nedir-belirtileri-ve-saglikli-iliskiden-farklari": "iliski-ve-cift",
  // terapi-ve-bdt
  "ben-psikolog-olmak-istiyorum": "terapi-ve-bdt",
  "bilissel-carpitmalar-nedir-sik-gorulen-dusunce-hatalari": "terapi-ve-bdt",
  "bilissel-davranisci-terapi": "terapi-ve-bdt",
  "bilissel-yeniden-yapilandirma-nedir-ve-terapide-kullanimi": "terapi-ve-bdt",
  "davranissal-aktivasyon-nedir-harekete-gecmenin-etkisi": "terapi-ve-bdt",
  "disavurumcu-sanat-terapisi": "terapi-ve-bdt",
  "dusunce-kaydi-nedir-bdtde-kullanilan-farkindalik-araci": "terapi-ve-bdt",
  "dusunsel-duygulanimci-davranis-terapisi": "terapi-ve-bdt",
  "emdr-terapisi": "terapi-ve-bdt",
  "gestalt-terapi": "terapi-ve-bdt",
  "grup-terapisi": "terapi-ve-bdt",
  "ilk-terapi-seansinda-neler-olur-surece-baslamadan-once": "terapi-ve-bdt",
  "kabul-ve-kararlilik-terapisi-act-nedir-temel-kavramlari": "terapi-ve-bdt",
  "kisilerarasi-terapi": "terapi-ve-bdt",
  "klinik-psikolog-kimdir-hangi-konularda-destek-saglayabilir": "terapi-ve-bdt",
  "maruz-birakma-nedir-kacinma-dongusunu-anlamak": "terapi-ve-bdt",
  "online-terapi-nedir-yuz-yuze-gorusmeden-farklari": "terapi-ve-bdt",
  "otomatik-dusunceler-nedir-duygu-ve-davranislari-nasil-etkiler": "terapi-ve-bdt",
  "oyun-terapisi": "terapi-ve-bdt",
  "psikodinamik-terapi": "terapi-ve-bdt",
  "psikodrama": "terapi-ve-bdt",
  "psikolog-ile-psikiyatrist-arasindaki-fark-nedir": "terapi-ve-bdt",
  "psikolojik-destek-almak-ne-zaman-ve-nasil-yardim-aranir": "terapi-ve-bdt",
  "sema-terapi-nedir-erken-donem-semalari-ve-terapi-sureci": "terapi-ve-bdt",
  "terapiye-ihtiyacim-var": "terapi-ve-bdt",
  "transaksiyonel-analiz": "terapi-ve-bdt",
  // duygu-duzenleme
  "asiri-empati-nedir-baskalarinin-duygularindan-etkilenmek": "duygu-duzenleme",
  "bastirilmis-ofke-nedir-ice-atilan-ofkenin-belirtileri": "duygu-duzenleme",
  "bipolar-bozukluk-manik-depresif-hastalik-iki-uclu-bozukluk": "duygu-duzenleme",
  "depresyon": "duygu-duzenleme",
  "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali": "duygu-duzenleme",
  "duygulari-bastirmak-ne-anlama-gelir": "duygu-duzenleme",
  "duygusal-yeme-nedir-duygular-ile-yeme-davranisi-iliskisi": "duygu-duzenleme",
  "duygusal-zeka-nedir-duygulari-tanimak-ve-duzenlemek": "duygu-duzenleme",
  "hamilelik-dogum-ve-sonrasindaki-ruhsal-bozukluklar": "duygu-duzenleme",
  "kronik-agri": "duygu-duzenleme",
  "mevsimsel-depresyon": "duygu-duzenleme",
  "mutluluk-bir-aliskanlik-midir-psikolojik-acidan-iyi-olus": "duygu-duzenleme",
  "ofke-kontrolu-nedir-yetiskinlerde-ofkeyi-anlamak": "duygu-duzenleme",
  "ofke-patlamasi-neden-olur-tetikleyiciler-ve-tepkiler": "duygu-duzenleme",
  "ogrenilmis-caresizlik-nedir-kontrol-hissi-ve-motivasyon": "duygu-duzenleme",
  "psikolojik-dayaniklilik-nedir-zorluklar-karsisinda-esneklik": "duygu-duzenleme",
  "sonbahar-depresyonunu-onlemek-icin-10-oneri": "duygu-duzenleme",
  "sucluluk-duygusu-nedir-saglikli-ve-asiri-sucluluk-farki": "duygu-duzenleme",
  "utanma-duygusu-nedir-utancin-islevi": "duygu-duzenleme",
  "yalnizlik-duygusu-nedir-sosyal-yalnizligi-anlamak": "duygu-duzenleme",
  "yas-sureci-evreleri-nelerdir-kayip-sonrasi": "duygu-duzenleme",
  // ozguven-ve-sinirlar
  "atilganlik-nedir-pasif-ve-agresif-iletisimden-farklari": "ozguven-ve-sinirlar",
  "hayir-diyememek-nedenleri-ve-saglikli-sekilde-hayir-demek": "ozguven-ve-sinirlar",
  "icsel-elestirmen-nedir-kendine-yonelik-sert-ic-ses": "ozguven-ve-sinirlar",
  "iliskilerde-sinir-problemi": "ozguven-ve-sinirlar",
  "imposter-sendromu-nedir-basariyi-kabullenmekte-zorlanmak": "ozguven-ve-sinirlar",
  "kendini-sabote-etmek-nedir-nedenleri-ve-fark-etme-yollari": "ozguven-ve-sinirlar",
  "kimin-hayalindeki-hayati-yasiyoruz": "ozguven-ve-sinirlar",
  "mukemmeliyetcilik-nedir-yuksek-standartlarin-psikolojik-yonu": "ozguven-ve-sinirlar",
  "onaylanma-ihtiyaci-nedir-dis-onaya-fazla-bagli-hissetmek": "ozguven-ve-sinirlar",
  "oz-saygi-nedir-oz-saygiyi-destekleyen-tutumlar": "ozguven-ve-sinirlar",
  "oz-sefkat-nedir-kendine-anlayisla-yaklasmanin-yollari": "ozguven-ve-sinirlar",
  "ozguven-eksikligi-nedir-nedenleri-ve-destekleme-yollari": "ozguven-ve-sinirlar",
  "ozguven-nasil-kazanilir-kendine-guveni-destekleyen-adimlar": "ozguven-ve-sinirlar",
  "ozguven-ve-oz-saygi-arasindaki-fark-nedir": "ozguven-ve-sinirlar",
  "people-pleaser-ne-demek-surekli-baskalarini-memnun-etmek": "ozguven-ve-sinirlar",
  "sosyal-karsilastirma-nedir-kendini-baskalariyla-kiyaslamak": "ozguven-ve-sinirlar",
  "sosyal-medya-estetigi-etkiliyor": "ozguven-ve-sinirlar",
  // travma-ve-cocukluk
  "bazi-bebekler-erkenci-olur": "travma-ve-cocukluk",
  "cocukluk-deneyimlerinin-yetiskinlikteki-etkileri": "travma-ve-cocukluk",
  "cocukluk-deyip-gecme": "travma-ve-cocukluk",
  "dehb-nedir": "travma-ve-cocukluk",
  "duygusal-ihmal-nedir-yetiskinlikte-gorulebilen-izleri": "travma-ve-cocukluk",
  "ebeveyn-tutumlari-ve-yetiskinlikteki-iliski-oruntuleri": "travma-ve-cocukluk",
  "ergenlik": "travma-ve-cocukluk",
  "icinizdeki-cocuga-temas-etmekten-korkmayin": "travma-ve-cocukluk",
  "ikincil-travma-nedir-baskalarinin-yasadiklarindan-etkilenmek": "travma-ve-cocukluk",
  "kusaklararasi-aktarim-nedir-aile-oruntulerinin-tasinmasi": "travma-ve-cocukluk",
  "okul-basarisi": "travma-ve-cocukluk",
  "psikolojik-travma-nedir-travmatik-yasantilari-anlamak": "travma-ve-cocukluk",
  "siddet-iceren-oyunlar-cocugu-agresiflestiriyor": "travma-ve-cocukluk",
  "tetikleyici-nedir-zor-anilari-hatirlatan-durumlar": "travma-ve-cocukluk",
  "travma-bagi-nedir-zorlayici-iliskilerde-baglanma-dongusu": "travma-ve-cocukluk",
  "travma-sonrasi-buyume-nedir-zor-deneyimlerden-anlam-uretmek": "travma-ve-cocukluk",
  "travma-sonrasi-stres-bozuklugu-tssb-nedir-belirtileri": "travma-ve-cocukluk",
  // kisilik-ve-iletisim
  "aktif-dinleme-nedir-iliskilerde-anlasilma-hissini-guclendirmek": "kisilik-ve-iletisim",
  "ben-dili-nedir-sen-dilinden-farki-ve-kullanim-ornekleri": "kisilik-ve-iletisim",
  "bilissel-empati-nedir-duygusal-empatiden-farki": "kisilik-ve-iletisim",
  "borderline-kisilik-bozuklugu-nedir-belirtileri": "kisilik-ve-iletisim",
  "empati-nedir-empati-kurmak-iliskileri-nasil-etkiler": "kisilik-ve-iletisim",
  "kisilerarasi-catisma-cozme-becerileri-anlasmazliklari-yonetmek": "kisilik-ve-iletisim",
  "kisilik": "kisilik-ve-iletisim",
  "narsist-kisilik-nedir-gizli-ve-kirilgan-narsist": "kisilik-ve-iletisim",
  "pasif-agresif-davranis-nedir-dolayli-ifadeleri-anlamak": "kisilik-ve-iletisim",
  "savunmaci-iletisim-nedir-elestiri-karsisinda-savunmaya-gecmek": "kisilik-ve-iletisim",
  "utangaclik-nedir-cekingenlik-ile-sosyal-kaygi-farki": "kisilik-ve-iletisim",
  // is-yasami-ve-aliskanliklar
  "aliskanlik-dongusu-nedir-davranislari-degistirmenin-yollari": "is-yasami-ve-aliskanliklar",
  "alkol-ve-madde-bagimliligina-dair-merak-edilenler": "is-yasami-ve-aliskanliklar",
  "bagimlilik": "is-yasami-ve-aliskanliklar",
  "dikkat-teknoloji-psikolojinizi-bozabilir": "is-yasami-ve-aliskanliklar",
  "erteleme-davranisi-nedir-isleri-surekli-ertelemenin-nedenleri": "is-yasami-ve-aliskanliklar",
  "fast-food-ve-anlik-rahatlama-dongusu": "is-yasami-ve-aliskanliklar",
  "internet-bagimliligi": "is-yasami-ve-aliskanliklar",
  "is-ve-ozel-yasam-dengesi-sinirlari-korumak": "is-yasami-ve-aliskanliklar",
  "is-yerinde-mobbing-nedir-psikolojik-etkileri-ve-bas-etme": "is-yasami-ve-aliskanliklar",
  "kariyer-kaygisi-nedir-is-hayatindaki-belirsizlik": "is-yasami-ve-aliskanliklar",
  "motivasyon-nedir-icsel-ve-dissal-motivasyonu-anlamak": "is-yasami-ve-aliskanliklar",
  "sosyal-medya-bagimlilik-yapar-mi": "is-yasami-ve-aliskanliklar",
  "sosyal-medya-bagimlisi-misiniz": "is-yasami-ve-aliskanliklar",
  "tukenmislik-sendromu-nedir-belirtileri-ve-bas-etme-yollari": "is-yasami-ve-aliskanliklar",
  "yogun-is-temposu-ve-stres": "is-yasami-ve-aliskanliklar",
  "zihinsel-yorgunluk-nedir-belirtileri-ve-dinlenmenin-onemi": "is-yasami-ve-aliskanliklar",
};

/*
 * For a post that is in neither the panel nor the list above: the first
 * category whose words appear in its address or title. Words are compared
 * without Turkish letters, so "kaygı" and "kaygi" match alike.
 */
const guesses: [CategorySlug, string[]][] = [
  ["travma-ve-cocukluk", ["travma", "cocuk", "ergen", "ebeveyn", "bebek", "dehb", "okul"]],
  ["iliski-ve-cift", ["iliski", "cift", "evlilik", "partner", "aldat", "ayrilik", "bosanma", "baglanma", "kiskan"]],
  ["kaygi-ve-stres", ["kaygi", "anksiyete", "panik", "fobi", "stres", "endise", "korku", "uyku"]],
  ["terapi-ve-bdt", ["terapi", "bdt", "seans", "psikolog", "psikoterapi"]],
  ["ozguven-ve-sinirlar", ["ozguven", "oz saygi", "oz sefkat", "sinir", "mukemmeliyet", "onay"]],
  ["kisilik-ve-iletisim", ["kisilik", "iletisim", "empati", "narsis", "borderline"]],
  ["is-yasami-ve-aliskanliklar", ["is yeri", "is hayat", "kariyer", "tukenmis", "aliskanlik", "bagimli", "erteleme", "motivasyon"]],
  ["duygu-duzenleme", ["duygu", "depresyon", "ofke", "yas", "suclu", "utan", "yalniz"]],
];

const fallback: CategorySlug = "duygu-duzenleme";

/** The category of a post; see the note at the top of this file. */
export function postCategory(post: { slug: string; title: string; category?: string | null }): Category {
  const chosen = findCategory(post.category) ?? findCategory(assigned[post.slug]);
  if (chosen) return chosen;
  const words = ` ${searchable(`${post.slug} ${post.title}`)} `;
  const guess = guesses.find(([, keys]) => keys.some((key) => words.includes(key)));
  return findCategory(guess?.[0] ?? fallback)!;
}

/** The posts of one category, in the order given. */
export function postsInCategory<T extends { slug: string; title: string; category?: string | null }>(slug: string, posts: T[]): T[] {
  return posts.filter((post) => postCategory(post).slug === slug);
}
