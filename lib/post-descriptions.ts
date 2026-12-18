/*
 * Search descriptions for posts whose own summary is too long, too short or
 * stops mid-sentence. Each is a complete sentence of 120–155 characters that
 * says what the post covers. They are used for the meta, Open Graph and
 * Twitter descriptions and the structured data; the post's summary in the
 * panel and on the blog list stays as written.
 */
const descriptions: Record<string, string> = {
  "pandemi-psikolojisi":
    "Koronavirüs salgınının ruh sağlığımıza etkileri: pandemi döneminde yoğunlaşan kaygı, korku ve öfke gibi duygular ve davranışlarımızdaki değişimler.",
  "disavurumcu-sanat-terapisi":
    "Dışavurumcu sanat terapisi nedir? Sanat, dans, müzik ve tiyatroyla duygu ve düşünceleri ifade etmeye yardımcı olan bu terapi yönteminin amaçları.",
  "kisilerarasi-terapi":
    "Kişilerarası terapi nedir? Aile, arkadaş ve iş ilişkilerinde iletişimi güçlendirmeyi ve ilişki sorunlarını aşmayı amaçlayan terapi yöntemi.",
  "oyun-terapisi":
    "Oyun terapisi nedir? Duygularını sözcüklerle anlatamayan küçük çocukların oyun ve resim yoluyla kendilerini ifade etmelerine dayanan yöntem.",
  "psikodinamik-terapi":
    "Psikodinamik terapi nedir? Psikanalize dayanan, bilinçdışı duygu ve çatışmaları fark etmeyi amaçlayan terapinin nasıl uygulandığı ve süresi.",
  "gestalt-terapi":
    "Geştalt terapi nedir? Laura ve Fritz Perls’in geliştirdiği, psikolojik büyüme ve gelişmeyi hedefleyen hümanist terapi yaklaşımının temel ilkeleri.",
  "grup-terapisi":
    "Grup terapisi nedir? Travma, yas, bağımlılık ya da sosyal kaygı gibi ortak bir sorunu yaşayan kişilerle yürütülen terapinin bireysel terapiden farkı.",
  psikodrama:
    "Psikodrama nedir? Moreno’nun geliştirdiği, kişinin yaşantısının bir bölümünü doğaçlama olarak sahnelemesine dayanan psikoterapi tekniği.",
  "transaksiyonel-analiz":
    "Transaksiyonel analiz nedir? Eric Berne’nin kurduğu, kişiler arası ilişkilere odaklanan bu psikoterapi ekolünün temel felsefi önermeleri.",
  "bilissel-davranisci-terapi":
    "Bilişsel davranışçı terapi (BDT) nedir? Olumsuz düşünce ve davranışları fark edip daha işlevsel olanlarla değiştirmeye dayanan terapinin temelleri.",
  "emdr-terapisi":
    "EMDR terapisi nedir? Göz hareketleriyle duyarsızlaştırma ve yeniden işleme yönteminin travma, fobi, panik ve performans kaygısında kullanımı.",
  "sosyal-medya-estetigi-etkiliyor":
    "Sosyal medyadaki kusursuz görüntüler estetik ameliyat isteğini nasıl artırıyor? Beden algısı ile sosyal medya arasındaki ilişki üzerine bir yazı.",
  "siddet-iceren-oyunlar-cocugu-agresiflestiriyor":
    "Şiddet içeren bilgisayar oyunları çocukları agresifleştirir mi? Öfkenin bastırılması, oyunların gelişime etkisi ve ailelerin dikkat etmesi gerekenler.",
  "stresi-hepimiz-yasiyoruz-ama-onu-yeterince-taniyor-muyuz":
    "Stres nedir, bedenimizi ve ruh sağlığımızı nasıl etkiler? Stresi tanımak ve onunla daha sağlıklı baş etmek için bilinmesi gerekenler.",
  "cocukluk-deyip-gecme":
    "Gebelikten itibaren çocukluk yaşantıları yetişkinliğimizi nasıl biçimlendirir? Aile ortamının ve erken dönem deneyimlerin kişiliğe etkisi.",
  "dusunsel-duygulanimci-davranis-terapisi":
    "Düşünsel-duygulanımcı davranış terapisi nedir? Albert Ellis’in akılcı olmayan düşünceleri değiştirmeye dayanan terapi yaklaşımının temelleri.",
  "kronik-agri":
    "Kronik ağrı nasıl teşhis edilir ve tedavi edilir? Ağrının bedensel ve psikolojik etkileri ile çok yönlü tedavi yaklaşımının neden gerektiği.",
  "dehb-nedir":
    "Dikkat eksikliği ve hiperaktivite bozukluğu (DEHB) nedir? Gebelik, doğum, çevresel ve genetik etkenlerin bu bozukluğun ortaya çıkışındaki rolü.",
  "dikkat-teknoloji-psikolojinizi-bozabilir":
    "Hayatımızın her alanına yerleşen teknoloji psikolojimizi nasıl etkiliyor? Teknolojiye bağımlılığın kaygı ve güvensizlik hissiyle ilişkisi.",
  "bazi-bebekler-erkenci-olur":
    "Erken doğum ve prematüre bebekler: 37. haftadan önce gelen doğumun belirtileri, riskleri ve anne adaylarının dikkat etmesi gerekenler.",
  "sonbahar-depresyonunu-onlemek-icin-10-oneri":
    "Gün ışığı azalınca artan yorgunluk ve isteksizliğe karşı sonbahar depresyonundan korunmak için günlük yaşamda uygulanabilecek 10 öneri.",
  "ben-psikolog-olmak-istiyorum":
    "Üniversite tercihi ve meslek seçiminde gençlerin kaygısı: Psikolog olmak isteyenler bu kararı verirken nelere dikkat etmeli, neleri bilmeli?",
  "depresyon-tum-bedeni-sarsiyor-siddetine-gore-kisinin-konusmasi-etkilenir-yeme-istegi-azali":
    "Depresyon bedene nasıl yansır? Yüz ifadesinden konuşmaya, iştahtan hareketlere kadar depresyonun beden dilindeki belirtileri ve fark etme yolları.",
  "obsesif-kompulsif-bozukluk":
    "Obsesif kompulsif bozukluk (OKB) nedir? Rahatsız edici, tekrarlayan obsesif düşüncelerin ve kompulsif ritüellerin temel özellikleri.",
  kisilik:
    "Kişilik nedir ve kişilik bozukluğu nasıl anlaşılır? Kişilik özelliklerinin esnekliğini yitirmesi, uyum sorunları ve tedaviye direnç.",
  "internet-bagimliligi":
    "İnternet bağımlılığının belirtileri nelerdir? Aşırı zihinsel uğraş, artan ekran süresi ve azaltma girişimlerinin başarısız olması gibi işaretler.",
  "kaygi-bozukluklari":
    "Kaygı (anksiyete) ne zaman bozukluğa dönüşür? Panik bozukluk, sosyal fobi ve yaygın anksiyete bozukluğu gibi kaygı bozukluğu türleri.",
  ergenlik:
    "Ergenlik döneminde sık görülen duygusal ve davranışsal değişimler: çökkünlük, özgüven sorunları, kurallara karşı gelme ve içe kapanma.",
  depresyon:
    "Depresyonun belirtileri nelerdir? İlgi ve istek kaybı, uyku ve iştah değişiklikleri, yorgunluk ve depresyona eşlik edebilen diğer bozukluklar.",
  "bipolar-bozukluk-manik-depresif-hastalik-iki-uclu-bozukluk":
    "Bipolar bozukluk (manik depresif hastalık) nedir? Klinik değerlendirmede bakılan başlıklar ve ilaç, bilişsel terapi gibi tedavi seçenekleri.",
  bagimlilik:
    "Bağımlılığın davranışsal, fiziksel ve psikolojik boyutları nelerdir? Bağımlılık tedavisinin neye göre değiştiği ve tedavinin iki temel amacı.",
  "sosyal-medya-bagimlilik-yapar-mi":
    "Sosyal medya bağımlılık yapar mı? Sosyal medyanın duyguları yaşamaktan alıkoyduğunda nasıl bir bağımlılığa dönüşebileceği üzerine bir yazı.",
  "sosyal-medya-bagimlisi-misiniz":
    "Neden elimiz sürekli telefonda? Sosyal medyanın bağımlılığa dönüşmesinin ardındaki psikolojik ihtiyaçlar ve beğenilme isteği üzerine bir yazı.",
  "alkol-ve-madde-bagimliligina-dair-merak-edilenler":
    "Alkol ve madde bağımlılığı nedir, nasıl gelişir? Merakla başlayan madde kullanımının kısır döngüye dönüşmesi ve bağımlılık hakkında merak edilenler.",
  "kimin-hayalindeki-hayati-yasiyoruz":
    "Toplumca zor günlerden geçerken yaşadığımız korku ve kaygı ruh sağlığımızı nasıl etkiler? Kendimizi korumak için duygularımızı anlamak.",
  "okul-basarisi":
    "Çocuklarda okul başarısını hangi etkenler belirler? Zekâ, sağlık, aile yaşantısı ve çevre gibi faktörler ile aile, okul ve uzman iş birliği.",
  "yogun-is-temposu-ve-stres":
    "Yoğun iş temposu ve stres: Uzun çalışma saatlerinin, trafiğin ve zor çalışma koşullarının öfke, depresyon ve ilişkiler üzerindeki etkileri.",
};

/** The description to show search engines and share cards for a post. */
export function postDescription(post: { slug: string; excerpt: string }): string | undefined {
  return descriptions[post.slug] ?? (post.excerpt || undefined);
}

export const describedSlugs = Object.keys(descriptions);
