---
name: google-yapilandirilmis-veri
description: Google Arama'nın desteklediği yapılandırılmış veri (schema.org JSON-LD) özelliklerini bir siteye eklerken, denetlerken veya Search Console'daki "Geliştirmeler" raporlarını çoğaltmak isterken kullan. Hangi özelliğin hangi içeriğe uygun olduğunu, zorunlu alanları, kaldırılan özellikleri, spam sınırlarını ve yapay zeka araması (AI Bakışı / AI Modu) rehberini içerir. Kaynaklar references/ klasöründe, Google'ın Türkçe dokümanlarından Firecrawl ile çekildi (2026-12-18).
---

# Google yapılandırılmış verileri

Bu skill, Google Arama Merkezi'nin yapılandırılmış veri dokümanlarının tamamına ve
"üretken yapay zeka özellikleri için optimizasyon" rehberine dayanır. Ayrıntı gerektiğinde
`references/<özellik>.md` dosyasını oku; bu dosya kararları ve kuralları özetler.

## Temel ilke: işaretleme sayfayı anlatır, sayfayı büyütmez

Google'ın genel yönergeleri (references/sd-policies.md) kesindir:

- **Görünmeyen içeriği işaretleme.** JSON-LD'deki her bilgi, o sayfada okuyucunun gördüğü
  bir şeye karşılık gelmeli.
- **Alakasız veya yanıltıcı içerik işaretleme.** Ör. yayınları "etkinlik", talimatları "tarif" olarak
  etiketlemek alaka düzeyi ihlalidir.
- **Sahte yorum, puan, kişi veya kurum yok.** İhlal manuel işlem getirir: sayfa zengin sonuç
  hakkını kaybeder (sıralama etkilenmez ama Search Console'da "Manuel İşlemler" görünür).
- **En belirgin türü kullan**, zorunlu alanların hepsini ekle; önerilen alanları yalnızca doğru ve
  eksiksiz verebiliyorsan ekle ("az ama doğru" > "çok ama eksik").
- **Kendi hakkındaki yorumlar:** Bir işletme veya kuruluş kendi sitesinde kendisiyle ilgili
  yorum/puan işaretlerse `LocalBusiness`/`Organization` için yıldızlı sonuç gösterilmez
  (references/review-snippet.md, "kendisiyle ilgili yorumları kontrol ediyorsa").
- Yapılandırılmış veri sayfaları robots.txt, `noindex` veya giriş ile engellenmemeli.

Bu yüzden "Search Console'da tüm raporları görmek" ancak sitede o türün **gerçek içeriği**
varsa mümkündür. Her rapor bir içerik türüne bağlıdır: önce içerik, sonra işaretleme.

## Yapay zeka araması hakkında (references/ai-optimization-guide.md)

- AI Bakışı ve AI Modu, normal Arama dizinine ve sıralamasına dayanır (RAG + sorgu yayılımı).
  Klasik SEO geçerlidir.
- **Yapılandırılmış veri yapay zeka araması için zorunlu değildir; "özel bir schema" yoktur.**
  Zengin sonuçlar için kullanmaya devam etmek iyidir, ama "gereğinden fazla odaklanma" bir
  yanılgı olarak listelenmiştir.
- `llms.txt`, yapay zekaya özel Markdown, içeriği parçalara bölme, sırf yapay zeka için yeniden
  yazma ve sahte "bahsedilme" üretme: Google Arama bunları kullanmaz.
- Önemli olanlar: özgün, deneyime dayalı, doğru ve güncel içerik; taranabilirlik; iyi sayfa
  deneyimi; kaliteli görseller ve videolar; Google İşletme Profili; Search Console'daki
  "Üretken yapay zeka performansı" ve "Analizler" raporları.

## Özellik haritası

Durum: **Aktif** = Google Arama'da kullanılıyor. **Kaldırıldı** = artık gösterilmiyor (doküman
sayfası "Son güncellemeler"e yönleniyor). **Kaldırılıyor** = kullanımdan kaldırma uyarısı var.
"SC raporu" sütunu, Search Console > Geliştirmeler'de ayrı bir rapor çıkıp çıkmadığını gösterir.

| Özellik (dosya) | schema.org türü | Zorunlu alanlar | SC raporu | Durum | Hangi içerik için |
| --- | --- | --- | --- | --- | --- |
| Makale (article) | `Article`, `BlogPosting`, `NewsArticle` | yok (önerilen: headline, image 16:9/4:3/1:1, datePublished, dateModified, author{name,url}) | yok | Aktif | Blog yazısı, haber |
| İçerik haritası (breadcrumb) | `BreadcrumbList` | itemListElement → position, name, item | **Var** | Aktif | Hiyerarşisi olan her sayfa |
| Profil sayfası (profile-page) | `ProfilePage` + mainEntity `Person`/`Organization` | mainEntity, name | **Var** | Aktif | "Hakkımda", yazar sayfası |
| Kuruluş (organization) | `Organization` (ve alt türleri) | yok (önerilen: name, url, logo, address, telephone, sameAs…) | yok | Aktif | Ana sayfa / hakkında |
| Yerel işletme (local-business) | `LocalBusiness` alt türü | name, address | yok | Aktif | Fiziksel adresi olan işletme |
| Site adı (site-names) | `WebSite` | name, url (alternateName önerilir) | yok | Aktif | Ana sayfa |
| Resim meta verisi (image-license-metadata) | `ImageObject` | contentUrl + creator **veya** creditText **veya** copyrightNotice **veya** license | **Var** | Aktif | Sitedeki fotoğraflar ("Lisanslanabilir" rozeti için license gerekir) |
| Video (video) | `VideoObject` (+ `Clip`, `BroadcastEvent`) | name, thumbnailUrl, uploadDate | **Var** | Aktif | Sayfada gömülü gerçek video |
| Etkinlik (event) | `Event` | name, startDate, location(+address) | **Var** | Aktif | Gerçek tarihli/yerli etkinlik (yalnız sanal olanlar desteklenmez) |
| Soru-Cevap (qapage) | `QAPage` | mainEntity `Question` + yanıtlar | **Var** | Aktif | Kullanıcıların yanıt yazdığı tek soru sayfası (SSS değil) |
| Tartışma forumu (discussion-forum) | `DiscussionForumPosting` | text/author/datePublished… | **Var** | Aktif | Kullanıcı tarafından oluşturulan forum |
| Kurs listesi (course) | `Course` + `ItemList` | name, description | Var | Kaldırılıyor | Ders/eğitim kataloğu |
| Bant (carousel) | `ItemList` | itemListElement → position, url | – | Aktif | Yalnız Recipe, Course, Restaurant, Movie ile |
| Yorum snippet'i (review-snippet) | `Review`, `AggregateRating` | author, reviewRating.ratingValue / ratingValue, ratingCount | **Var** | Aktif | Başkalarına ait ürün/işletme yorumları; **kendi işletmen için değil** |
| Ürün, satıcı listeleme (product*, merchant-listing) | `Product`, `Offer` | name, image, offers… | **Var** | Aktif | Satılan ürünler |
| Yazılım uygulaması (software-app) | `SoftwareApplication` | name, offers.price (+ rating/review) | – | Aktif | Uygulama sayfası |
| Tarif (recipe) | `Recipe` | name, image | **Var** | Aktif | Yemek tarifi |
| Film (movie) | `Movie` | name, image | – | Aktif | Film listesi |
| Kitap (book) | `Book` (feed) | feed + ISBN… | – | Aktif (kitap işlemleri kaldırılıyor) | Kitap satıcıları, yayınevleri |
| İş ilanı (job-posting) | `JobPosting` | title, description, datePosted, hiringOrganization, jobLocation | **Var** | Aktif | Gerçek açık pozisyon |
| İşveren puanı (employer-rating) | `EmployerAggregateRating` | itemReviewed, ratingValue, ratingCount… | – | Aktif | Çalışan yorumları |
| Veri kümesi (dataset) | `Dataset` | name, description | – | Yalnız Dataset Search | Araştırma verisi |
| Eğitim S-C (education-qa) | `Quiz` | hasPart → Question… | Var | Aktif | Bilgi kartları |
| Matematik çözücü (math-solvers) | `MathSolver` | url, usageInfo, potentialAction… | Var | Aktif | Matematik aracı |
| Kiralık yer (vacation-rental) | `VacationRental` | identifier, name, image, containsPlace… | – | Aktif (ortak program) | Konaklama |
| Ödeme duvarı (paywalled-content) | `isAccessibleForFree` | isAccessibleForFree | – | Aktif | Abonelikli içerik |
| Sesli okuma (speakable) | `SpeakableSpecification` | cssSelector veya xPath | – | Beta, ABD, İngilizce | Haber |
| SSS (faqpage) | `FAQPage` | – | – | **Kaldırıldı** (Mayıs 2026) | Zengin sonuç yok; işaretleme zararsız ama SC raporu yok |
| Nasıl yapılır (how-to) | `HowTo` | – | – | **Kaldırıldı** | – |
| Site bağlantıları arama kutusu | `SearchAction` | – | – | **Kaldırıldı** | – |
| Kaldırılıyor: tahmini maaş, ClaimReview, eğitim videosu, özel duyuru, araç listeleme, alıştırma soruları | – | – | – | Kaldırılıyor | – |

JavaScript ile eklenen JSON-LD de okunur (references/generate-structured-data-with-javascript.md),
ama sunucuda üretilen JSON-LD en güvenilir yoldur.

## Çalışma adımları

1. **Envanter çıkar.** Her sayfa türü için ziyaretçinin gördüğü içeriği listele: kişi, işletme,
   adres, saat, hizmet, yazı, tarih, yazar, fotoğraf, video, etkinlik, SSS, kaynak bağlantıları.
2. **Eşleştir.** Yukarıdaki tabloya göre her içerik parçasını bir türe bağla. Karşılığı olmayan
   türü ekleme; eksik bir türü "içerik eklenirse" listesine yaz ve kullanıcıya sor.
3. **Tek grafik kur.** Sayfa başına tek `<script type="application/ld+json">` içinde `@graph`
   kullan; düğümleri `@id` ile birbirine bağla (ör. `/#kisi`, `/#isletme`, `/#website`).
   Kişi/işletme bilgisi her sayfada aynı kimlikle tekrarlanır.
4. **Zorunlu alanları tamamla,** ilgili `references/*.md` dosyasındaki "Zorunlu" ve
   "Önerilen" tablolarına bak. Tarihler ISO 8601 ve saat dilimli olsun.
5. **Doğrula.** Yerelde veya canlıda `scripts/jsonld-envanter.mjs` ile her sayfadaki türleri ve
   bariz hataları listele; sonra Zengin Sonuçlar Testi
   (https://search.google.com/test/rich-results) ve Schema Markup Validator ile kontrol et.
6. **Search Console'da izle.** Geliştirmeler raporları yeni işaretlemeyi birkaç gün ile birkaç
   hafta içinde gösterir. URL Denetleme ile yeniden tarama iste; site haritasını gönder.
   Raporda "geçerli öğe" sayısının düşmesi, şablonun işaretlemeyi artık basmadığını gösterebilir.

## Kontrol betiği

```bash
node .claude/skills/google-yapilandirilmis-veri/scripts/jsonld-envanter.mjs https://alanadi.com
# veya yerel sunucu: http://localhost:3000
```

Betik site haritasındaki her URL'yi Playwright ile açar (Vercel güvenlik kontrolü curl'ü
engelleyebilir), JSON-LD bloklarını ayrıştırır, sayfa başına türleri ve şu sorunları yazar:
birden fazla JSON-LD bloğu, ayrıştırılamayan JSON, `BlogPosting`'de eksik `image`/`datePublished`,
`BreadcrumbList`'te eksik `item`, `ImageObject`'te `contentUrl` + hak alanı eksikliği,
yasaklı türler (`AggregateRating`, `Review`, `Offer.price`) ve görünür metinde geçmeyen başlıklar.

## Bu sitede (Klinik Psikolog Didem Üngör Dörtkol) uygulanan kurallar

Kod: `lib/structured-data.ts` (tüm grafik), `lib/post-cover.tsx` (yazı kapakları),
`lib/site.ts` (sabit bilgiler), panelden gelen içerik `lib/content.ts`.

- **Kesin yasaklar:** puan, yıldız, yorum (`Review`/`AggregateRating`), ücret (`price`,
  `priceRange`), danışan hikâyesi, sitede yazmayan hizmet veya unvan. "Online" kelimesi görünür
  metinde, meta etiketlerde, yapılandırılmış veride ve llms.txt'te yer almaz.
- **Kullanılanlar:** WebSite, MedicalBusiness + ProfessionalService (yerel işletme), Person,
  ProfilePage (/hakkimda), BreadcrumbList, Service + OfferCatalog (fiyatsız), PsychologicalTreatment,
  ItemList, FAQPage (ana sayfadaki görünür sorular; zengin sonucu kaldırıldı ama zararsız),
  CollectionPage + Blog, BlogPosting (3 oranlı kapak, `isBasedOn` ile ilk yayımlandığı yer),
  ImageObject (creditText + copyrightNotice ile resim meta verisi raporuna uygun), ContactPage.
- **İçerik eklenirse açılabilecek raporlar:** Video (gerçek video gömülürse: TV/röportaj kaydı,
  YouTube), Etkinlik (tarihli ve yeri belli seminer/atölye), Resim meta verisi "Lisanslanabilir"
  rozeti (görsellerin kullanım koşullarını anlatan görünür bir sayfa olursa `license`).
- **Uygun olmayanlar:** Ürün, satıcı, tarif, film, kitap feed'i, iş ilanı, işveren puanı,
  veri kümesi, matematik, kiralık yer, yazılım, ödeme duvarı, sesli okuma, Soru-Cevap ve
  forum (kullanıcıların yanıt yazdığı bir bölüm yok). Bunları eklemek alaka ihlalidir.
