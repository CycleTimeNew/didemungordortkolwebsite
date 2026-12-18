<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/education-qa?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Eğitim Amaçlı Soru-Cevap Yapılandırılmış Verileri

# Eğitim amaçlı soru-cevap (`Quiz`,`Question` ve `Answer`) yapılandırılmış verileri

Bilgi kartı sayfalarınız varsa bilgi kartı sayfalarınıza `Quiz` yapılandırılmış verisi ekleyerek öğrencilerin eğitici soruların yanıtlarını daha iyi bulmalarına yardımcı olabilirsiniz. Yapılandırılmış veri eklemek, içeriğinizi Google Arama sonuçları, Google Asistan ve Google Lens sonuçlarındaki soru-cevap bandında görünmeye uygun hale getirir.

Aşağıdaki sayfa türleri eğitim amaçlı soru-cevap bandı için uygundur:

- **Bilgi kartı sayfası**: Genellikle bir tarafında soru, diğer tarafında da yanıtı olan bilgi kartlarını içeren sayfa. Bilgi kartı sayfalarını işaretlemek için bu rehberi okumaya devam ederek eğitim amaçlı soru-cevap şemasını nasıl ekleyeceğinizi öğrenin.
- **Tek soru-cevaplı sayfa**: Tek soru içeren ve ardından kullanıcının gönderdiği cevapların yer aldığı bir sayfa. Tek soru-cevaplı sayfası işaretlemek için bunun yerine `QAPage` işaretlemesini ekleyin.

## Özelliğin kullanılabilirliği

Eğitim amaçlı soru-cevap bandı yalnızca masaüstü ve mobil cihazlarda eğitimle ilgili konular aranırken kullanılabilir. Örneğin, "the measure of
three angles of a quadrilateral are 80 90 and 103 degrees" veya "the
ratio of surface energy to surface area is" gibi sorguları aramayı deneyin.

Eğitim amaçlı soru-cevap bandı aşağıdaki dillerde ve bölgelerde kullanılabilir:

| Dil | Kullanılabildiği bölgeler |
| --- | --- |
| İngilizce | Google Arama'nın kullanılabildiği tüm bölgeler |
| Portekizce | Google Arama'nın kullanılabildiği tüm bölgeler |
| İspanyolca | Meksika |
| Vietnamca | Google Arama'nın kullanılabildiği tüm bölgeler |

## Yapılandırılmış veri ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Zorunlu özellikleri ekleyin. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Örnekler

Eğitim amaçlı soru-cevap yapılandırılmış verilerini içeren bir bilgi kartı sayfası örneğini burada bulabilirsiniz.

```
<html>
  <head>
    <title>Cell Transport</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Quiz",
      "about": {
        "@type": "Thing",
        "name": "Cell Transport"
      },
      "educationalAlignment": [
        {
          "@type": "AlignmentObject",
          "alignmentType": "educationalSubject",
          "targetName": "Biology"
        }
      ],
      "hasPart": [
        {
          "@context": "https://schema.org/",
          "@type": "Question",
          "eduQuestionType": "Flashcard",
          "text": "This is some fact about receptor molecules.",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "receptor molecules"
          }
        },
        {
          "@context": "https://schema.org/",
          "@type": "Question",
          "eduQuestionType": "Flashcard",
          "text": "This is some fact about the cell membrane.",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "cell membrane"
          }
        }
      ]
    }
    </script>
  </head>
</html>
```

## Yönergeler

Sayfanızın eğitim amaçlı soru-cevap zengin sonucuna uygun olması için aşağıdaki yönergeleri uygulamanız gerekir:

- Yapılandırılmış verilerle ilgili genel yönergeler
- Arama Yönergeleri
- Teknik yönergeler
- İçerik yönergeleri

### Teknik yönergeler

- Yapılandırılmış verileri mümkün olan en ayrıntılı özellik sayfasına yerleştirin. Soru içermeyen sayfalara yapılandırılmış veri eklemeyin.
- Tüm sorularda, `eduQuestionType` özelliği için `Flashcard` değeri kullanılmalıdır.
Başka soru türleri içeren sayfalar, eğitim amaçlı soru-cevap bandına uygun değildir.

- Googlebot'un sitenizi verimli bir şekilde tarayabildiğinden emin olun.

- Sitenizdeki sorular, sayfadaki kullanıcılar tarafından hemen görülebilir olmalıdır. Yani, sorular yalnızca bir veri dosyasında veya PDF'de tutulmamalıdır.
- Sayfanızda yalnızca bir soru ve kullanıcılar tarafından gönderilen birkaç yanıt varsa bunun yerine
`QAPage` işaretlemesini kullanın.

### İçerik yönergeleri

Bu eğitim amaçlı soru-cevap içeriği yönergeleri, kullanıcılarımızın ilgilendikleri öğrenme kaynaklarına ulaşmalarını sağlamak için oluşturulmuştur. Bu kuralları ihlal eden içerik tespit edersek gerekli işlemi uygularız. Bu kapsamda hem manuel işlem uygulanabilir hem de içeriğinizin Google'daki eğitim amaçlı soru-cevap zengin sonucunda gösterilmesi engellenebilir.

- Eğitim amaçlı soru-cevap sayfaları, soru-cevap sayfaları için geçerli içerik yönergelerine uymalıdır.
- Sayfada eğitimle ilgili sorular ve cevaplar bulunmalıdır. Sayfanızda en az bir soru ve cevap eşlemesi olmalı, verilen cevap kullanıcının sorusuyla ilgili ve soruyu yanıtlar nitelikte olmalıdır.
- Bu özelliği kullanarak oluşturduğunu eğitim amaçlı soru-cevap sayfalarınızın doğruluğu ve kalitesi sizin sorumluluğunuzdadır. İçeriğinizin belirli bir kısmının kalite ve pedagojik inceleme süreçlerine göre yanlış olduğu tespit edilirse sorunları çözene kadar soru-cevap sayfalarınızın tamamı veya bir bölümü bu özellik için uygun olmayabilir.

## Eğitim standartlarını işaretleme

Öğrenim standartları, öğrencilerin her sınıf düzeyinde bilmesi ve yapabilmesi gerekenler için belirlenen öğrenme hedefleridir. Öğrenim standartlarının, içeriğe bağlantı oluşturma veya öğrenmede ilerlemenin bir parçasını oluşturma gibi birden çok kullanımı vardır. İnternetteki öğrenim materyalleriyle ilişkilendirilmiş standartları ( `educationalAlignment` alanının altında yer alır) işaretlemek, Google'ın bilgileri düzenleyip bu standartlara göre öğrenim içeriği arayabilecek kullanıcılara en yararlı şekilde sunmasına yardımcı olur. Aşağıda, şemaya genel bir bakış verilmiştir:

Aşağıda, standartlara ait birkaç örnek verilmiştir:

- Common Core State Standards
- Texas Essential Knowledge and Skills (TEKS)
- Virginia Standards of Learning (SOL)
- BC Performance Standards
- Alberta Programs of Studies
- The Australian Curriculum (ACARA)
- The Victorian Curriculum (F-10)
- UK National Curriculum

## Yapılandırılmış veri türü tanımları

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için gereken özellikleri eklemeniz gerekir. İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### Test

`Quiz`, genellikle aynı kavram veya konuyla ilgili bilgi kartı grubudur (bir veya daha fazla karttan oluşur).

Quiz (test) öğesinin tam tanımını schema.org'da bulabilirsiniz.
Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `hasPart` | `Question`<br>Test için belirli bilgi kartı sorusuyla ilgili iç içe yerleştirilmiş bilgiler. Tek bir bilgi kartı göstermek için bir tane `hasPart` özelliği kullanın.<br>Birden fazla bilgi kartı eklemek için bu özelliği tekrarlayın.<br> <br> |

| Önerilen özellikler |
| --- |
| `about` | `Thing`<br>`Quiz` özelliğinin altında yatan temel kavram hakkında iç içe yerleştirilmiş bilgiler. <br> |
| `about.name` | `Text`<br>`Quiz` özelliğinin altında yatan temel kavram hakkında iç içe yerleştirilmiş bilgiler. Bu özellik için birden fazla girişe izin verilir.<br> |
| `educationalAlignment` | `AlignmentObject`<br>Testin, kabul gören bir eğitim çerçevesine uyumlu hale getirilmesi. Bu özellik, testi bir branş veya çalışma alanıyla ve hedef sınıf ya da eğitim standardıyla uyumlu hale getirmek için tekrarlanabilir.<br> |
| `educationalAlignment.alignmentType` | `Text`<br>Test için öğrenme kaynağı ve çerçeve düğümü arasındaki uyum kategorisi.<br>Google Arama, LRMI standardını kullanır.<br>Hem çalışma alanını hem de hedef sınıfı veya eğitim standardını belirtmek için `alignmentType` özelliğini tekrarlayın.<br>- Testin hangi branş veya çalışma alanı için olduğunu belirtirken `alignmentType` özelliğini `educationalSubject` olarak ayarlayın.<br>- Testin hedef sınıfını veya eğitim standardını belirtmek için `alignmentType` özelliğini `educationalLevel` olarak ayarlayın.<br>`educationalSubject` ve `educationalLevel` özelliklerinin nasıl belirtileceği aşağıda açıklanmaktadır.<br> |
| `educationalAlignment.targetName` | `Text`<br>Kabul gören eğitim çerçevesine ait düğümün adı. Örneğin: "7. Sınıf: Hücre Yapısı". <br> |

### Soru

Her soru, `Quiz` öğesinin `hasPart` özelliği altına yerleştirilmiş, bir bilgi kartına karşılık gelir. Bu `Question` ile ilgili koşulların `QAPage` için soru koşullarından farklı olduğunu unutmayın.

Question (soru) öğesinin tam tanımı schema.org'da sağlanmaktadır. Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `acceptedAnswer` | `Answer`<br>Bilgi kartına verilen yanıtın tam metni. Her `Question` türü için yalnızca bir<br>`acceptedAnswer` özelliği olmalıdır.<br> |
| `eduQuestionType` | `Text`<br>Sorunun türü. `Flashcard` sabit değerini kullanmanız gerekir.<br> |
| `text` | `Text`<br>Bilgi kartı sorusunun tam metni.<br> |

## Search Console ile zengin sonuçları izleme

Search Console, sayfalarınızın Google Arama'daki performansını izlemenize yardımcı olan bir araçtır.
Google Arama sonuçlarına dahil olmak için Search Console'a kaydolmanız gerekmez, ancak Google'ın sitenizi nasıl gördüğünü anlamanıza ve iyileştirmenize yardımcı olabilir. Aşağıdaki durumlarda Search Console'u kontrol etmenizi öneririz:

1. Yapılandırılmış verileri ilk kez dağıttıktan sonra
2. Yeni şablonlar yayınladıktan veya kodunuzu güncelledikten sonra
3. Düzenli olarak trafiği analiz etmek için

### Yapılandırılmış verileri ilk kez dağıttıktan sonra

Google sayfalarınızı dizine ekledikten sonra, ilgili Zengin sonuç durum raporunu kullanarak sorunları arayın.
İdeal olan, geçerli öğelerin sayısı artarken geçersiz olanlarda artış olmamasıdır. Yapılandırılmış verilerinizde sorun bulursanız:

1. Geçersiz öğeleri düzeltin.
2. Sorunun devam edip etmediğini kontrol etmek için yayındaki URL'yi inceleyin.
3. Durum raporunu kullanarak doğrulama isteğinde bulunun.

### Yeni şablonlar yayınladıktan veya kodunuzu güncelledikten sonra

Web sitenizde önemli değişiklikler yaptığınızda yapılandırılmış verilerdeki geçersiz öğelerin sayısında artış olup olmadığını takip edin.

- **Geçersiz öğe sayısında artış** görürseniz çalışmayan yeni bir şablonu kullanıma sunmuş olabilirsiniz veya siteniz mevcut şablonla yeni ve kötü bir şekilde etkileşime giriyor olabilir.
- **Geçerli öğelerde azalma** görürseniz (geçersiz öğelerdeki artışla eşleşmeyen), artık sayfalarınıza yapılandırılmış veri yerleştirmiyor olabilirsiniz. Soruna neyin neden olduğunu öğrenmek için URL Denetleme aracı'nı kullanın.

### Düzenli olarak trafiği analiz etme

Performans Raporu'nu kullanarak Google Arama trafiğinizi analiz edin.
Veriler, sayfanızın Arama'da ne sıklıkta zengin sonuç olarak göründüğünü, kullanıcıların bu zengin sonucu ne sıklıkta tıkladığını ve arama sonuçlarında göründüğünüz ortalama konumu gösterir. Bu sonuçlara Search Console API ile otomatik olarak da ulaşabilirsiniz.

## Sorun giderme

Yapılandırılmış verileri uygulamada veya hata ayıklamada sorun yaşıyorsanız size yardımcı olabilecek bazı kaynaklar aşağıda verilmiştir.

- İçerik yönetim sistemi (İYS) kullanıyorsanız veya sitenizle başka biri ilgileniyorsa bu kişiden size yardım etmesini isteyin. Sorunla ilgili ayrıntılı bilgiler içeren Search Console mesajlarını bu kişiye yönlendirdiğinizden emin olun.
- Google, yapılandırılmış veriler kullanan özelliklerin arama sonuçlarında görüneceğini garanti etmez.
Google'ın içeriğinizi zengin sonuç içinde göstermemesinin yaygın nedenlerini içeren liste için Genel Yapılandırılmış Veri Yönergeleri'ni inceleyin.
- Yapılandırılmış verilerinizde bir hata olabilir. Yapılandırılmış veri hatalarının listesini ve Ayrıştırılamayan yapılandırılmış veri raporunu kontrol edin.
- Sayfanıza yönelik bir yapılandırılmış veri manuel işlemi varsa sayfadaki yapılandırılmış veriler dikkate alınmaz (sayfa Google Arama sonuçlarında görünmeye devam edebilir). Yapılandırılmış veri sorunlarını düzeltmek için Manuel İşlemler raporunu kullanın.

- İçeriğinizin kurallara uygun olup olmadığını belirlemek için yönergeleri tekrar inceleyin. Sorun, spam içeriği veya spam içerikli işaretleme kullanımından kaynaklanıyor olabilir.
Bununla birlikte, sorunun söz diziminden kaynaklanmadığı durumlarda Zengin Sonuçlar Testi bu sorunları tanımlayamaz.

- Yapılandırılmış veri sorunları, sitenizin içeriğinin arama sonuçlarında görünme şeklini etkileyebilir. Bu sorunların
Search Console'da tespit edilmesi, düzeltilmesi ve doğrulanmasıyla ilgili
adım adım açıklamalı bir yaklaşımı incelemek için bu Eksik zengin sonuçlar/toplam zengin sonuç sayısında düşüş sorununu giderme kılavuzunu kullanın.
- Yeniden tarama ve yeniden dizine ekleme için zaman tanıyın. Google’ın yayınlandıktan sonra bir sayfayı bulmasının ve taramasının birkaç gün sürebileceğini unutmayın. Tarama ve dizine ekleme hakkında genel sorular için Google Arama tarama ve dizine ekleme için SSS bölümüne bakın.

- Google Arama Merkezi forumunda soru yayınlayın.
