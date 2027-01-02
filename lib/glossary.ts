/**
 * Short definitions shown on /sozluk. Each entry is general information drawn
 * from a published post on this site; the page links to that post. Nothing
 * here is a diagnosis or a treatment promise.
 */
export type GlossaryTerm = {
  slug: string;
  name: string;
  definition: string;
  postSlug: string;
  postTitle: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "agorafobi",
    name: "Agorafobi",
    definition:
      "Kişinin kaçmanın zor olabileceği ya da kaygı yaşadığında yardım alamayacağını düşündüğü yerlerde ve durumlarda yoğun kaygı yaşaması ve bu durumlardan kaçınmasıdır. Kalabalık alanlar, toplu taşıma, açık meydanlar veya evden tek başına çıkmak bu durumlar arasında yer alabilir.",
    postSlug: "agorafobi-nedir-belirtileri-nedenleri",
    postTitle: "Agorafobi Nedir? Belirtileri, Nedenleri ve Günlük Yaşama Etkisi",
  },
  {
    slug: "aktif-dinleme",
    name: "Aktif dinleme",
    definition:
      "Karşı tarafı yalnızca duymakla kalmayıp söylediklerine dikkat vermek, anladığını sözel ve sözel olmayan yollarla göstermek ve duyduklarını doğrulamak için çaba harcamaktır.",
    postSlug: "aktif-dinleme-nedir-iliskilerde-anlasilma-hissini-guclendirmek",
    postTitle: "Aktif Dinleme Nedir? İlişkilerde Anlaşılma Hissini Güçlendirmek",
  },
  {
    slug: "atilganlik",
    name: "Atılganlık",
    definition:
      "Kendi hakkını ve ihtiyacını, karşısındakini küçümsemeden ve kendi sınırını da silmeden ifade etme biçimidir. Pasif iletişimde kişi kendi ihtiyacını geri çeker; agresif iletişimde ise karşı tarafın hakkını yok sayar.",
    postSlug: "atilganlik-nedir-pasif-ve-agresif-iletisimden-farklari",
    postTitle: "Atılganlık Nedir? Pasif ve Agresif İletişimden Farkları",
  },
  {
    slug: "baglanma-stilleri",
    name: "Bağlanma stilleri",
    definition:
      "Yakın ilişkilerde küçük anlara verilen tepkilerle ilişkilendirilen örüntülerdir. Kaygılı bağlanmada kişi ilişkinin sürekliliğini sık kontrol etme eğiliminde olabilir; kaçıngan bağlanmada ise yakınlık arttığında mesafe koyma eğilimi görülebilir.",
    postSlug: "baglanma-stilleri-nedir-kaygili-ve-kacingan-baglanma",
    postTitle: "Bağlanma Stilleri Nedir? Kaygılı ve Kaçıngan Bağlanma",
  },
  {
    slug: "ben-dili",
    name: "Ben dili",
    definition:
      "Bir duyguyu veya ihtiyacı, karşısındakini suçlayan bir yargı yerine kişinin kendi yaşantısı üzerinden ifade etmesidir. Sen dili ise çoğu zaman savunmaya yol açan bir hitap biçimidir.",
    postSlug: "ben-dili-nedir-sen-dilinden-farki-ve-kullanim-ornekleri",
    postTitle: "Ben Dili Nedir? Sen Dilinden Farkı ve Kullanım Örnekleri",
  },
  {
    slug: "bilissel-carpitmalar",
    name: "Bilişsel çarpıtmalar",
    definition:
      "Bir durumu, eldeki bilgiden daha kesin veya daha olumsuz yorumlamaya yol açabilen düşünce hatalarıdır. Bilişsel davranışçı terapide bu kalıplar fark edilip sınanır.",
    postSlug: "bilissel-carpitmalar-nedir-sik-gorulen-dusunce-hatalari",
    postTitle: "Bilişsel Çarpıtmalar Nedir? Sık Görülen Düşünce Hataları",
  },
  {
    slug: "bilissel-davranisci-terapi",
    name: "Bilişsel davranışçı terapi",
    definition:
      "Düşünceler, duygular ve davranışlar arasındaki ilişkiye odaklanan bir psikoterapi yaklaşımıdır. Görüşmeler belirli hedefler etrafında yapılandırılır ve danışanla iş birliği içinde yürütülür.",
    postSlug: "bilissel-davranisci-terapi",
    postTitle: "Bilişsel Davranışçı Terapi",
  },
  {
    slug: "bilissel-yeniden-yapilandirma",
    name: "Bilişsel yeniden yapılandırma",
    definition:
      "Bir olaya dair ilk ve çoğu zaman keskin yorumu durup yeniden incelemek; hangi kanıtın bu yorumu desteklediğini, hangisinin desteklemediğini birlikte bakmaktır.",
    postSlug: "bilissel-yeniden-yapilandirma-nedir-ve-terapide-kullanimi",
    postTitle: "Bilişsel Yeniden Yapılandırma Nedir ve Terapide Nasıl Kullanılır?",
  },
  {
    slug: "cift-terapisi",
    name: "Çift terapisi",
    definition:
      "Romantik ilişkide veya evlilikte yaşanan iletişim sorunlarını, çatışmaları ve duygusal uzaklaşmayı çiftin birlikte ele aldığı bir psikoterapi sürecidir.",
    postSlug: "cift-terapisi-nedir-hangi-durumlarda-destek-saglayabilir",
    postTitle: "Çift Terapisi Nedir? Hangi Durumlarda Destek Sağlayabilir?",
  },
  {
    slug: "davranissal-aktivasyon",
    name: "Davranışsal aktivasyon",
    definition:
      "Keyif veren, anlam taşıyan veya başarı hissi sağlayan etkinlikleri planlı biçimde günlük hayata yeniden katmayı amaçlayan bir yaklaşımdır. Çökkün dönemde “önce iyi hissedeyim” bekleyişinin sırasını tersine çevirmeye çalışır.",
    postSlug: "davranissal-aktivasyon-nedir-harekete-gecmenin-etkisi",
    postTitle: "Davranışsal Aktivasyon Nedir? Harekete Geçmenin Ruh Haline Etkisi",
  },
  {
    slug: "dusunce-kaydi",
    name: "Düşünce kaydı",
    definition:
      "Kaygı veya sıkıntı yaratan bir anı adım adım incelemeye yardımcı olan bir farkındalık aracıdır. O anda ne olduğunu, zihinden geçen düşünceyi ve ardından gelen duyguyu yazmayı içerir.",
    postSlug: "dusunce-kaydi-nedir-bdtde-kullanilan-farkindalik-araci",
    postTitle: "Düşünce Kaydı Nedir? BDT'de Kullanılan Bir Farkındalık Aracı",
  },
  {
    slug: "duygusal-zeka",
    name: "Duygusal zekâ",
    definition:
      "Kişinin ne hissettiğini fark edebilmesi, bu duyguyu adlandırabilmesi ve tepkisini buna göre düzenleyebilmesiyle ilgili bir beceriler bütünüdür.",
    postSlug: "duygusal-zeka-nedir-duygulari-tanimak-ve-duzenlemek",
    postTitle: "Duygusal Zeka Nedir? Duyguları Tanımak ve Düzenlemek",
  },
  {
    slug: "empati",
    name: "Empati",
    definition:
      "Başka bir kişinin duygularını, düşüncelerini ve bakış açısını onun perspektifinden anlamaya ve bu anlayışı ona hissettirmeye yönelik bir beceridir. Karşı tarafın yaşadıklarını onaylamak veya aynı duyguları yaşamak anlamına gelmez.",
    postSlug: "empati-nedir-empati-kurmak-iliskileri-nasil-etkiler",
    postTitle: "Empati Nedir? Empati Kurmak İlişkileri Nasıl Etkiler?",
  },
  {
    slug: "gaslighting",
    name: "Gaslighting",
    definition:
      "Bir kişinin yaşananları hatırlayışının sürekli inkâr edilmesi veya çarpıtılması yoluyla kendi algısından şüphe duymasına yol açabilen bir duygusal manipülasyon biçimidir.",
    postSlug: "duygusal-manipulasyon-ve-gaslighting-nedir-belirtileri",
    postTitle: "Duygusal Manipülasyon ve Gaslighting Nedir? Belirtileri",
  },
  {
    slug: "imposter-sendromu",
    name: "İmposter sendromu",
    definition:
      "Başarılı olan bir kişinin bu başarıyı kendi emeğine değil şansa, zamanlamaya veya başkalarının yardımına bağlaması ve yetersiz olduğunun anlaşılacağından korkmasıdır. Adında “sendrom” geçse de bu bir ruh sağlığı tanısı değildir.",
    postSlug: "imposter-sendromu-nedir-basariyi-kabullenmekte-zorlanmak",
    postTitle: "İmposter Sendromu Nedir? Başarıyı Kabullenmekte Zorlanmak",
  },
  {
    slug: "kabul-ve-kararlilik-terapisi",
    name: "Kabul ve Kararlılık Terapisi",
    definition:
      "Kişinin zorlayıcı düşünce ve duygularla savaşmak yerine onları kabul etmesini, onlarla arasına mesafe koymasını ve kendi değerleri doğrultusunda adımlar atmasını amaçlayan bir psikoterapi yaklaşımıdır.",
    postSlug: "kabul-ve-kararlilik-terapisi-act-nedir-temel-kavramlari",
    postTitle: "Kabul ve Kararlılık Terapisi (ACT) Nedir? Temel Kavramları",
  },
  {
    slug: "kaygi",
    name: "Kaygı",
    definition:
      "Anksiyete olarak da adlandırılan, strese verilen olağan bir tepkidir ve işlevsel olabilir. Yoğunlaştığında ve günlük yaşamı zorladığında kaygı bozuklukları başlığı altında ele alınabilir.",
    postSlug: "kaygi-bozukluklari",
    postTitle: "Kaygı Bozuklukları",
  },
  {
    slug: "klinik-psikolog",
    name: "Klinik psikolog",
    definition:
      "Psikoloji lisansının ardından klinik psikoloji alanında yüksek lisans yapmış, psikolojik değerlendirme ve psikoterapi alanlarında çalışan meslek elemanıdır. Psikiyatrist ise tıp eğitimi almış ve ilaç tedavisi düzenleyebilen hekimdir.",
    postSlug: "klinik-psikolog-kimdir-hangi-konularda-destek-saglayabilir",
    postTitle: "Klinik Psikolog Kimdir? Hangi Konularda Destek Sağlayabilir?",
  },
  {
    slug: "maruz-birakma",
    name: "Maruz bırakma",
    definition:
      "Kaygı yaratan bir durumdan kaçınmak yerine, o duruma kademeli ve planlı biçimde yaklaşmayı içeren bir çalışmadır. Kaçınma o an rahatlatsa da korkunun sürmesine katkıda bulunabilir.",
    postSlug: "maruz-birakma-nedir-kacinma-dongusunu-anlamak",
    postTitle: "Maruz Bırakma Nedir? Kaçınma Döngüsünü Anlamak",
  },
  {
    slug: "mukemmeliyetcilik",
    name: "Mükemmeliyetçilik",
    definition:
      "Kendisi veya başkaları için çok yüksek standartlar belirlemek ve bu standartlara ulaşmayı çoğu zaman öz değerin bir koşulu hâline getirmektir.",
    postSlug: "mukemmeliyetcilik-nedir-yuksek-standartlarin-psikolojik-yonu",
    postTitle: "Mükemmeliyetçilik Nedir? Yüksek Standartların Psikolojik Yönü",
  },
  {
    slug: "obsesif-kompulsif-bozukluk",
    name: "Obsesif kompulsif bozukluk",
    definition:
      "Kişinin istemeden zihnine gelen ve rahatsızlık veren düşünce, imge veya dürtülerle ve bu rahatsızlığı azaltmak için tekrar tekrar yaptığı davranış veya zihinsel eylemlerle tanımlanan bir durumdur.",
    postSlug: "obsesif-kompulsif-bozukluk",
    postTitle: "Obsesif Kompülsif Bozukluk",
  },
  {
    slug: "otomatik-dusunceler",
    name: "Otomatik düşünceler",
    definition:
      "Bir durumda neredeyse fark edilmeden zihinden geçen, hızlı ve çoğu zaman sorgulanmayan yorumlardır. Duyguyu ve ardından gelen davranışı etkileyebilirler.",
    postSlug: "otomatik-dusunceler-nedir-duygu-ve-davranislari-nasil-etkiler",
    postTitle: "Otomatik Düşünceler Nedir? Duygu ve Davranışları Nasıl Etkiler?",
  },
  {
    slug: "overthinking",
    name: "Aşırı düşünme",
    definition:
      "Bir konuşmayı, kararı veya olayı zihinde tekrar tekrar döndürmek ve bir adım ilerleyemeden aynı noktaya geri dönmektir. Overthinking olarak da anılır.",
    postSlug: "overthinking-nedir-asiri-dusunmenin-nedenleri",
    postTitle: "Overthinking Nedir? Aşırı Düşünmenin Nedenleri ve Etkileri",
  },
  {
    slug: "oz-saygi",
    name: "Öz saygı",
    definition:
      "Kişinin kendini değerli, saygıya layık ve ihtiyaçları önemsenmesi gereken biri olarak görmesi ve buna göre kendine davranmasıdır. Yalnızca bir düşünce değil, günlük seçimlerde kendini gösteren bir tutumdur.",
    postSlug: "oz-saygi-nedir-oz-saygiyi-destekleyen-tutumlar",
    postTitle: "Öz Saygı Nedir? Öz Saygıyı Destekleyen Tutumlar ve Alışkanlıklar",
  },
  {
    slug: "oz-sefkat",
    name: "Öz şefkat",
    definition:
      "Zor bir anda kendine, bir arkadaşa gösterilebilecek anlayışa benzer bir tutumla yaklaşabilmektir. Kendini sert biçimde yargılamak yerine durumu olduğu gibi görmeyi içerir.",
    postSlug: "oz-sefkat-nedir-kendine-anlayisla-yaklasmanin-yollari",
    postTitle: "Öz Şefkat Nedir? Kendine Anlayışla Yaklaşmanın Yolları",
  },
  {
    slug: "panik-atak",
    name: "Panik atak",
    definition:
      "Kalp hızlanması, nefes darlığı veya göğüste sıkışma gibi bedensel belirtilerin birden yükselmesi ve çoğu zaman “bir şey olacak” düşüncesinin eşlik etmesidir. Belirtiler genellikle bir süre sonra hafifler; ardından yeniden olacağı kaygısı kalabilir.",
    postSlug: "panik-atak-nedir-belirtileri-ve-bas-etme-yollari",
    postTitle: "Panik Atak Nedir? Belirtileri, Nedenleri ve Baş Etme Yolları",
  },
  {
    slug: "psikolojik-dayaniklilik",
    name: "Psikolojik dayanıklılık",
    definition:
      "Zor bir olay karşısında öfke, korku veya boşluk gibi duyguları hiç yaşamamak değil; bir süre sonra seçeneklere bakabilmek, destek arayabilmek ve yeni bir plan kurmaya başlayabilmektir.",
    postSlug: "psikolojik-dayaniklilik-nedir-zorluklar-karsisinda-esneklik",
    postTitle: "Psikolojik Dayanıklılık Nedir? Zorluklar Karşısında Esneklik",
  },
  {
    slug: "psikolojik-travma",
    name: "Psikolojik travma",
    definition:
      "Yalnızca olayın kendisini değil, o olayın kişide bıraktığı anlamı ve sonrasında süren tepkileri de kapsar. Kişinin baş etme kapasitesini aşan, yoğun korku, çaresizlik veya tehdit duygusu uyandıran yaşantılarla ilişkilidir.",
    postSlug: "psikolojik-travma-nedir-travmatik-yasantilari-anlamak",
    postTitle: "Psikolojik Travma Nedir? Travmatik Yaşantıları Anlamak",
  },
  {
    slug: "sema-terapi",
    name: "Şema terapi",
    definition:
      "Çocukluk ve ergenlik döneminde karşılanmayan temel duygusal ihtiyaçlar sonucunda gelişebilen, yaşam boyu tekrar eden düşünce, duygu ve davranış kalıplarını anlamayı amaçlayan bir psikoterapi yaklaşımıdır.",
    postSlug: "sema-terapi-nedir-erken-donem-semalari-ve-terapi-sureci",
    postTitle: "Şema Terapi Nedir? Erken Dönem Şemaları ve Terapi Süreci",
  },
  {
    slug: "sosyal-anksiyete",
    name: "Sosyal anksiyete",
    definition:
      "Başkaları tarafından değerlendirileceğini, eleştirileceğini veya olumsuz yargılanacağını düşünerek sosyal ortamlarda yoğun kaygı yaşamaktır.",
    postSlug: "sosyal-anksiyete-nedir-belirtileri-ve-gunluk-yasama-etkisi",
    postTitle: "Sosyal Anksiyete Nedir? Belirtileri ve Günlük Yaşama Etkisi",
  },
  {
    slug: "travma-sonrasi-stres-bozuklugu",
    name: "Travma sonrası stres bozukluğu",
    definition:
      "Yaşamı veya bedensel bütünlüğü tehdit eden bir olayı yaşamak, tanık olmak veya öğrenmek sonrasında ortaya çıkabilen ve belirtileri bir aydan uzun sürebilen bir ruh sağlığı durumudur.",
    postSlug: "travma-sonrasi-stres-bozuklugu-tssb-nedir-belirtileri",
    postTitle: "Travma Sonrası Stres Bozukluğu (TSSB) Nedir? Belirtileri",
  },
  {
    slug: "tukenmislik",
    name: "Tükenmişlik",
    definition:
      "Aylardır süren ve dinlenince de geçmeyen bir yorgunlukla birlikte işe ve kendine bakışın değişmesidir. Bir hafta sonu uyuyarak geçen sıradan yorgunluktan ayrılır.",
    postSlug: "tukenmislik-sendromu-nedir-belirtileri-ve-bas-etme-yollari",
    postTitle: "Tükenmişlik Sendromu Nedir? Belirtileri ve Baş Etme Yolları",
  },
  {
    slug: "yaygin-anksiyete-bozuklugu",
    name: "Yaygın anksiyete bozukluğu",
    definition:
      "Bir konu kapansa bile zihnin hemen yenisini bulduğu, sürekli ve bir konudan diğerine geçen endişeyle tanımlanan bir durumdur.",
    postSlug: "yaygin-anksiyete-bozuklugu-nedir-surekli-endise",
    postTitle: "Yaygın Anksiyete Bozukluğu Nedir? Sürekli Endişeyi Anlamak",
  },
];
