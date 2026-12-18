import type { PostSummary } from "@/lib/posts";

/*
 * Links between posts on the same subject. Every post names three related
 * posts; a slug that is not published (a draft, a removed post) is skipped
 * and the list is topped up from the post's subject group.
 */
const related: Record<string, string[]> = {
  depresyon: ["mevsimsel-depresyon", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali", "bipolar-bozukluk-manik-depresif-hastalik-iki-uclu-bozukluk"],
  "mevsimsel-depresyon": ["sonbahar-depresyonunu-onlemek-icin-10-oneri", "depresyon", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali"],
  "sonbahar-depresyonunu-onlemek-icin-10-oneri": ["mevsimsel-depresyon", "depresyon", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali"],
  "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali": ["depresyon", "sonbahar-depresyonunu-onlemek-icin-10-oneri", "kronik-agri"],
  "bipolar-bozukluk-manik-depresif-hastalik-iki-uclu-bozukluk": ["depresyon", "kisilik", "bilissel-davranisci-terapi"],
  "hamilelik-dogum-ve-sonrasindaki-ruhsal-bozukluklar": ["bazi-bebekler-erkenci-olur", "depresyon", "cocukluk-deyip-gecme"],

  "kaygi-bozukluklari": ["yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi", "obsesif-kompulsif-bozukluk", "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz"],
  "yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi": ["kaygi-bozukluklari", "pandemi-psikolojisi", "emdr-terapisi"],
  "obsesif-kompulsif-bozukluk": ["kaygi-bozukluklari", "bilissel-davranisci-terapi", "yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi"],
  "pandemi-psikolojisi": ["yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi", "kimin-hayalindeki-hayati-yasiyoruz", "kaygi-bozukluklari"],
  "kimin-hayalindeki-hayati-yasiyoruz": ["yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi", "pandemi-psikolojisi", "ben-psikolog-olmak-istiyorum"],
  "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz": ["yogun-is-temposu-ve-stres", "kaygi-bozukluklari", "fast-food-ve-anlik-rahatlama-dongusu"],
  "yogun-is-temposu-ve-stres": ["stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz", "fast-food-ve-anlik-rahatlama-dongusu", "depresyon"],
  "fast-food-ve-anlik-rahatlama-dongusu": ["stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz", "bagimlilik", "yogun-is-temposu-ve-stres"],
  "kronik-agri": ["stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali", "emdr-terapisi"],

  bagimlilik: ["alkol-ve-madde-bagimliligina-dair-merak-edilenler", "internet-bagimliligi", "sosyal-medya-bagimlilik-yapar-mi"],
  "alkol-ve-madde-bagimliligina-dair-merak-edilenler": ["bagimlilik", "internet-bagimliligi", "grup-terapisi"],
  "internet-bagimliligi": ["sosyal-medya-bagimlilik-yapar-mi", "dikkat-teknoloji-psikolojinizi-bozabilir", "siddet-iceren-oyunlar-cocugu-agresiflestiriyor"],
  "sosyal-medya-bagimlilik-yapar-mi": ["sosyal-medya-bagimlisi-misiniz", "internet-bagimliligi", "sosyal-medya-estetigi-etkiliyor"],
  "sosyal-medya-bagimlisi-misiniz": ["sosyal-medya-bagimlilik-yapar-mi", "internet-bagimliligi", "sosyal-medya-estetigi-etkiliyor"],
  "sosyal-medya-estetigi-etkiliyor": ["sosyal-medya-bagimlilik-yapar-mi", "sosyal-medya-bagimlisi-misiniz", "dikkat-teknoloji-psikolojinizi-bozabilir"],
  "dikkat-teknoloji-psikolojinizi-bozabilir": ["internet-bagimliligi", "sosyal-medya-bagimlisi-misiniz", "siddet-iceren-oyunlar-cocugu-agresiflestiriyor"],

  "bilissel-davranisci-terapi": ["dusunsel-duygulanimci-davranis-terapisi", "obsesif-kompulsif-bozukluk", "kaygi-bozukluklari"],
  "dusunsel-duygulanimci-davranis-terapisi": ["bilissel-davranisci-terapi", "terapiye-ihtiyacim-var", "kaygi-bozukluklari"],
  "terapiye-ihtiyacim-var": ["bilissel-davranisci-terapi", "psikodinamik-terapi", "ben-psikolog-olmak-istiyorum"],
  "psikodinamik-terapi": ["transaksiyonel-analiz", "gestalt-terapi", "dusunsel-duygulanimci-davranis-terapisi"],
  "gestalt-terapi": ["psikodinamik-terapi", "psikodrama", "disavurumcu-sanat-terapisi"],
  "transaksiyonel-analiz": ["icinizdeki-cocuga-temas-etmekten-korkmayin", "psikodinamik-terapi", "kisilik"],
  "kisilerarasi-terapi": ["iliskilerde-sinir-problemi", "bilissel-davranisci-terapi", "grup-terapisi"],
  "grup-terapisi": ["psikodrama", "kisilerarasi-terapi", "alkol-ve-madde-bagimliligina-dair-merak-edilenler"],
  psikodrama: ["grup-terapisi", "disavurumcu-sanat-terapisi", "gestalt-terapi"],
  "disavurumcu-sanat-terapisi": ["psikodrama", "oyun-terapisi", "gestalt-terapi"],
  "emdr-terapisi": ["bilissel-davranisci-terapi", "kaygi-bozukluklari", "kronik-agri"],
  "oyun-terapisi": ["disavurumcu-sanat-terapisi", "cocukluk-deyip-gecme", "okul-basarisi"],

  "iliskilerde-sinir-problemi": ["kisilerarasi-terapi", "icinizdeki-cocuga-temas-etmekten-korkmayin", "kimin-hayalindeki-hayati-yasiyoruz"],
  "icinizdeki-cocuga-temas-etmekten-korkmayin": ["cocukluk-deyip-gecme", "transaksiyonel-analiz", "iliskilerde-sinir-problemi"],
  kisilik: ["transaksiyonel-analiz", "iliskilerde-sinir-problemi", "bipolar-bozukluk-manik-depresif-hastalik-iki-uclu-bozukluk"],
  "cocukluk-deyip-gecme": ["icinizdeki-cocuga-temas-etmekten-korkmayin", "okul-basarisi", "hamilelik-dogum-ve-sonrasindaki-ruhsal-bozukluklar"],
  ergenlik: ["okul-basarisi", "internet-bagimliligi", "siddet-iceren-oyunlar-cocugu-agresiflestiriyor"],
  "okul-basarisi": ["dehb-nedir", "ergenlik", "oyun-terapisi"],
  "dehb-nedir": ["okul-basarisi", "ergenlik", "bazi-bebekler-erkenci-olur"],
  "siddet-iceren-oyunlar-cocugu-agresiflestiriyor": ["internet-bagimliligi", "cocukluk-deyip-gecme", "ergenlik"],
  "bazi-bebekler-erkenci-olur": ["hamilelik-dogum-ve-sonrasindaki-ruhsal-bozukluklar", "cocukluk-deyip-gecme", "dehb-nedir"],
  "ben-psikolog-olmak-istiyorum": ["terapiye-ihtiyacim-var", "kimin-hayalindeki-hayati-yasiyoruz", "okul-basarisi"],
};

/** Subject groups: the home page lists them, and they top up a post's related list. */
export const subjects: { title: string; slugs: string[] }[] = [
  {
    title: "Depresyon",
    slugs: ["depresyon", "mevsimsel-depresyon", "sonbahar-depresyonunu-onlemek-icin-10-oneri", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali"],
  },
  {
    title: "Kaygı ve stres",
    slugs: ["kaygi-bozukluklari", "yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi", "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz", "yogun-is-temposu-ve-stres"],
  },
  {
    title: "Bağımlılık",
    slugs: ["bagimlilik", "alkol-ve-madde-bagimliligina-dair-merak-edilenler", "internet-bagimliligi", "sosyal-medya-bagimlilik-yapar-mi"],
  },
  {
    title: "Terapi yöntemleri",
    slugs: ["bilissel-davranisci-terapi", "dusunsel-duygulanimci-davranis-terapisi", "emdr-terapisi", "psikodinamik-terapi"],
  },
];

/** Up to three published posts related to `slug`, in the order given above. */
export function relatedPosts(slug: string, posts: PostSummary[], count = 3): PostSummary[] {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const group = subjects.find((subject) => subject.slugs.includes(slug))?.slugs ?? [];
  const picks: PostSummary[] = [];
  for (const candidate of [...(related[slug] ?? []), ...group, ...posts.map((post) => post.slug)]) {
    const post = bySlug.get(candidate);
    if (post && candidate !== slug && !picks.includes(post)) picks.push(post);
    if (picks.length === count) break;
  }
  return picks;
}

/** The published posts among `slugs`, in that order. */
export function publishedAmong(slugs: string[], posts: PostSummary[]): PostSummary[] {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  return slugs.flatMap((slug) => bySlug.get(slug) ?? []);
}

/*
 * Posts for the "Çalışma alanlarım" page. The topics and services are edited
 * in the panel, so a topic is matched by a word in its title.
 */
const areaLinks: { match: RegExp; slugs: string[] }[] = [
  { match: /kayg|stres/i, slugs: ["kaygi-bozukluklari", "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz", "yasadigimiz-korku-ve-kaygi-normal-bir-tepki-mi"] },
  { match: /depres/i, slugs: ["depresyon", "mevsimsel-depresyon", "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali"] },
  { match: /özdeğer|öz değer|benlik/i, slugs: ["icinizdeki-cocuga-temas-etmekten-korkmayin", "sosyal-medya-estetigi-etkiliyor", "kimin-hayalindeki-hayati-yasiyoruz"] },
  { match: /ilişki|sınır/i, slugs: ["iliskilerde-sinir-problemi", "kisilerarasi-terapi", "icinizdeki-cocuga-temas-etmekten-korkmayin"] },
];

export function postsForArea(title: string, posts: PostSummary[]): PostSummary[] {
  const entry = areaLinks.find((area) => area.match.test(title));
  return entry ? publishedAmong(entry.slugs, posts) : [];
}
