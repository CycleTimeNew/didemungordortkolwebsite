<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/qapage?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Soru-Cevap Sayfaları için Şema (QAPage)

# Soru-Cevap (`QAPage`) yapılandırılmış verisi

Soru-Cevap sayfaları, bir sorunun ardından yanıtının belirtildiği, soru ve yanıt biçiminde hazırlanmış veriler içeren web sayfalarıdır. Bir soruyu ve yanıtlarını temsil eden içerik için verilerinizi schema.org`QAPage`, `Question` ve `Answer` türleriyle işaretleyebilirsiniz.

Doğru biçimde işaretlenmiş sayfalar, arama sonuçları sayfasında zengin sonuçla görüntülenmeye uygundur. Bu zengin değerlendirme, sitenizin Arama'daki doğru kullanıcılara ulaşmasına yardımcı olur.
Örneğin, sayfa bu sorunun cevaplarıyla işaretlenmişse "USB bağlantı noktasına sıkışan kabloyu
nasıl çıkarırım?" şeklindeki bir kullanıcı sorgusu için zengin sonuç görebilirsiniz.

Soru-Cevap sayfanızı işaretlemek, içeriğinizde zengin sonuç değerlendirmesini etkinleştirmeye ek olarak, Google’ın sayfanız için daha iyi bir snippet oluşturmasına yardımcı olur.
Zengin sonuç gösterilmiyorsa yanıtların içeriği temel sonuçta görünebilir.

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

Aşağıdaki işaretleme örneği, JSON-LD kodundaki `QAPage`, `Question` ve `Answer` türü tanımlarını içerir:

JSON-LDMikro veri

```
<html>
  <head>
    <title>How many ounces are there in a pound?</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "QAPage",
      "mainEntity": {
        "@type": "Question",
        "name": "How many ounces are there in a pound?",
        "text": "I have taken up a new interest in baking and keep running across directions in ounces and pounds. I have to translate between them and was wondering how many ounces are in a pound?",
        "answerCount": 3,
        "upvoteCount": 26,
        "datePublished": "2024-02-14T15:34-05:00",
        "author": {
          "@type": "Person",
          "name": "Mary Stone",
          "url": "https://example.com/profiles/mary-stone"
        },
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "1 pound (lb) is equal to 16 ounces (oz).",
          "image": "https://example.com/images/conversion-chart.jpg",
          "upvoteCount": 1337,
          "url": "https://example.com/question1#acceptedAnswer",
          "datePublished": "2024-02-14T16:34-05:00",
          "author": {
            "@type": "Person",
            "name": "Julius Fernandez",
            "url": "https://example.com/profiles/julius-fernandez"
          }
        },
        "suggestedAnswer": [
          {
            "@type": "Answer",
            "text": "Are you looking for ounces or fluid ounces? If you are looking for fluid ounces there are 15.34 fluid ounces in a pound of water.",
            "upvoteCount": 42,
            "url": "https://example.com/question1#suggestedAnswer1",
            "datePublished": "2024-02-14T15:39-05:00",
            "author": {
              "@type": "Person",
              "name": "Kara Weber",
              "url": "https://example.com/profiles/kara-weber"
            },
            "comment": {
              "@type": "Comment",
              "text": "I'm looking for ounces, not fluid ounces.",
              "datePublished": "2024-02-14T15:40-05:00",
              "author": {
                "@type": "Person",
                "name": "Mary Stone",
                "url": "https://example.com/profiles/mary-stone"
              }
            }
          }, {
            "@type": "Answer",
            "text": " I can't remember exactly, but I think 18 ounces in a lb. You might want to double check that.",
            "upvoteCount": 0,
            "url": "https://example.com/question1#suggestedAnswer2",
            "datePublished": "2024-02-14T16:02-05:00",
            "author": {
              "@type": "Person",
              "name": "Joe Cobb",
              "url": "https://example.com/profiles/joe-cobb"
            }
          }
        ]
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

Soru-Cevap sayfanızın bu zengin değerlendirmeye uygun olması için şu yönergeleri uygulamanız gerekir:

- Yapılandırılmış verilerle ilgili genel yönergeler
- Arama Yönergeleri
- İçerik Yönergeleri

### İçerik yönergeleri

- `QAPage` işaretlemesini yalnızca sayfanızda, bir soruyu yanıtlarının izlediği soru ve yanıt biçiminde bilgiler varsa kullanın.
- Kullanıcılar soru için yanıtlar gönderebilmelidir. Belirli bir soru için yalnızca tek bir yanıtın olduğu ve kullanıcıların alternatif yanıtlar eklemesi için herhangi bir yolun sağlanmadığı içeriklerde `QAPage` işaretlemesi kullanmayın. Aşağıda birkaç örnek verilmiştir:

**Geçerli kullanım örnekleri**:

  - Kullanıcıların tek bir soruya yanıt gönderebildikleri bir forum sayfası
  - Kullanıcıların tek bir soruya yanıt gönderebildikleri bir ürün destek sayfası

**Geçersiz kullanım örnekleri**:

  - Kullanıcıların alternatif yanıtlar göndermeleri için herhangi bir yolun sağlanmadığı, sitenin kendisi tarafından yazılmış bir SSS sayfası
  - Kullanıcıların tek bir sayfada birden fazla soru ve yanıt gönderebildikleri bir ürün sayfası
  - Bir soruyu yanıtlayan nasıl yapılır kılavuzu
  - Bir soruyu yanıtlayan blog yayını
  - Bir soruyu yanıtlayan deneme
- İçeriğin tamamının uygun olmaması durumunda, bir sitedeki veya forumdaki tüm sayfalara `QAPage` işaretlemesi uygulamayın.
Örneğin, bir forumda her biri ayrı ayrı işaretlemeye uygun olan çok sayıda soru yayınlanmış olabilir. Ancak forumda soru olmayan sayfalar da bulunuyorsa bu sayfalar uygun olmaz.
- SSS sayfaları veya her sayfada birden fazla sorunun yer aldığı sayfalar için `QAPage` işaretlemesi kullanmayın. `QAPage` işaretlemesi, her bir sayfada yalnızca tek bir soruya ve bu sorunun yanıtlarına odaklanıldığı sayfalar içindir.
- `QAPage` işaretlemesini reklam amaçlı kullanmayın.
- Her `Question` öğesinin soru metninin tamamını ve her `Answer` öğesinin yanıt metninin tamamını içerdiğinden emin olun.
- `Answer` işaretlemesi, soruya verilen yanıtlar içindir, soru veya diğer yanıtlar hakkındaki yorumlar için değildir. Bunun yerine, bu içerik türü için `comment`
özelliğini ve `Comment` türünü kullanın.
- Soru-cevap içeriği, şu içerik türlerinden herhangi birini içeriyorsa bir zengin sonuç olarak görüntülenemez: müstehcen, küfürlü, cinsel içerikli, şiddet içeren, tehlikeli veya yasa dışı faaliyetleri tanıtan ya da nefret söylemi veya taciz edici bir dil barındıran.
- Asıl amacı, kullanıcı tarafından gönderilen ev ödevi sorusuna doğru yanıtı vermek olan eğitimiyle ilgili soru-cevap sayfaları, soru-cevap bandı deneyimine uygun olabilir.
Bu sayfalarda, kullanıcı yerine şirket içi uzmanlar tarafından sağlanan veya seçilen tek bir yanıt olabilir.

**Örnek**: Kullanıcının gönderdiği tek bir soru ile uzmanların seçtiği en iyi yanıtın yer aldığı bir eğitim sayfası.

## Yapılandırılmış veri türü tanımları

Bu bölümde `QAPage` ile ilgili yapılandırılmış veri türleri açıklanmaktadır.

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için gereken özellikleri eklemeniz gerekir. Yapılandırılmış verilerinize daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

Yapılandırılmış verilerinizi doğrulamak ve önizlemek için Google'ın Zengin Sonuçlar Testi'ni kullanabilirsiniz.

### `QAPage`

`QAPage` türü, sayfanın belirli bir soruya ve yanıtlarına odaklandığını belirtir. `Question` yapılandırılmış verilerini yalnızca `QAPage` işaretlemesine sahip sayfalardan kullanacağız. Sayfa başına yalnızca bir `QAPage` türü tanımı olmalıdır.

`QAPage` öğesinin tam tanımını https://schema.org/QAPage adresinde bulabilirsiniz.

Aşağıdaki tabloda, Google Arama tarafından kullanılan `QAPage` türünün özellikleri açıklanmaktadır.

| Zorunlu özellikler |
| --- |
| ### `mainEntity` | `Question`<br>Bu sayfanın `Question` özelliği, `QAPage` öğesinin `mainEntity` özelliği altına yerleştirilmelidir. |

### `Question`

`Question` türü, bu sayfanın yanıtladığı soruyu tanımlar ve varsa söz konusu soruya verilen yanıtları içerir. Sayfada, `schema.org/QAPage` tanımının `mainEntity` özelliği altına yerleştirilmiş, tam olarak bir `Question` türünün olması beklenir. Sayfa başına yalnızca bir `Question` türü tanımı olmalıdır.

`Question` öğesinin tam tanımını https://schema.org/Question adresinde bulabilirsiniz. Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| ### `answerCount` | `Integer`<br>Soruya verilen yanıtların toplam sayısı. Örneğin, 15 yanıt varsa ancak sayfalara ayırma nedeniyle bunların yalnızca ilk 10'u işaretlenmişse bu değer 15 olur. Bu değer, yanıtsız sorular için de 0 olabilir. `answerCount` +<br>`commentCount`, her türden yanıtların toplam sayısına eşit olmalıdır. |
| `acceptedAnswer` veya `suggestedAnswer` | `Answer`

Zengin sonuca uygun olması için bir sorunun en az bir yanıtı (`acceptedAnswer` veya `suggestedAnswer`) olmalıdır. Ancak, ilk yayınlandıklarında soruların yanıtları olmayabilir. Yanıtı olmayan sorular için `answerCount` özelliğini 0 olarak ayarlayın. Yanıtı olmayan sorular zengin sonuç için uygun değildir.

|     |     |
| --- | --- |
| ### `acceptedAnswer` | `Answer`<br>Soruya verilen en iyi yanıt. Her soru için bunlardan hiç olmayabilir veya birden fazla olabilir. Bu, sitenizde bir şekilde kabul edilen yanıtları temsil etmelidir. Örneğin, soruyu soran kullanıcı, moderatör veya bir oylama sistemiyle en iyi yanıt olarak kabul edilir. En son gibi diğer yanıt sıralama biçimleri, en iyi yanıtları tanımlamak için kullanılmamalıdır. |
| ### `suggestedAnswer` | `Answer`<br>Olası ancak en iyi yanıt (`acceptedAnswer`) olarak kabul edilmemiş bir yanıt.<br>Her Soru için bunlardan hiç olmayabilir veya birden fazla olabilir. | |
| ### `name` | `Text`<br>Sorunun kısa biçiminin tam metni. Örneğin, "Bir bardak kaç çay kaşığı eder?" |

| Önerilen özellikler |
| --- |
| ### `author` | `Person` veya `Organization`<br>Sorunun yazarı hakkında bilgiler. Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymanızı öneririz.<br>Makale ve profil sayfası yapılandırılmış verilerindeki desteklenen<br>özellikleri rehber olarak kullanıp<br>yazar için anlamlı olan mümkün olduğunca<br>çok sayıda özellik ekleyin. |
| ### `author.url` | `URL`<br>Sorunun yazarını benzersiz şekilde tanımlayan bir web sayfasına bağlantı (büyük olasılıkla Soru-Cevap<br>web sitesinin profil sayfası). Bu sayfayı, profil sayfası yapılandırılmış\<br>verilerini kullanarak işaretlemenizi öneririz. |
| `comment` | `Comment`<br>Varsa soruyla ilgili bir yorum. İdeal olarak bu içerik bir cevap değildir<br>ve genellikle soru hakkında bir açıklama ya da tartışma içerir. |
| `commentCount` | `Integer`<br>Varsa bu soruyla ilgili yorumların sayısı. `answerCount` +<br>`commentCount`, her türden yanıtların toplam sayısına eşit olmalıdır. |
| `dateModified` | `DateTime`<br>Varsa ISO 8601 biçiminde belirtilen, cevabın düzenlendiği tarih ve saat. |
| `datePublished` | `DateTime`<br>ISO 8601 biçiminde belirtilen, sorunun yayınlandığı tarih ve saat. |
| `digitalSourceType` | `IPTCDigitalSourceEnumeration`<br>`digitalSourceType` özelliği, varsa içerikle ilişkili dijital kaynak<br>türünü belirtir. Bu özellik, özellikle insanlar tarafından oluşturulan<br>içeriklerle yapay zeka veya diğer makineler tarafından oluşturulan içerikleri ayırt etmek için önemlidir. Google aşağıdaki değerleri destekler:<br>- `TrainedAlgorithmicMediaDigitalSource`: LLM gibi eğitilmiş bir model tarafından<br>   oluşturulan içeriği gösterir.<br>- `AlgorithmicMediaDigitalSource`: Otomatik yanıt bot'u gibi daha basit bir<br>   algoritmik işlemle oluşturulan içeriği gösterir.<br>Bu özellik belirtilmezse Google, içeriğin gerçek kişiler tarafından oluşturulduğunu varsayar. |
| `image` | `ImageObject` veya `URL`<br>Varsa sorudaki satır içi resimler. Görsel yoksa bu alana varsayılan<br>görsel, simge, yer tutucu veya yazar görseli eklemeyin. |
| ### `text` | `Text`<br>Sorunun uzun biçiminin tam metni. Örneğin, "Yemek yapıyorum ve bir bardağın kaç çay kaşığı olduğunu öğrenmem gerekiyor. 1 bardak kaç çay kaşığı eder?" |
| ### `upvoteCount` | `Integer`<br>Bu sorunun aldığı toplam oy sayısı. Sayfa, olumlu ve olumsuz oyları destekliyorsa `upvoteCount` değerini, hem olumlu hem de olumsuz oyları temsil eden tek bir toplam değere ayarlayın.<br>Örneğin, 5 olumlu ve 2 olumsuz oy varsa `upvoteCount` için kullanılan toplam değer 3 olur. 5 olumlu oy varsa ve olumsuz oylar desteklenmiyorsa `upvoteCount` değeri 5 olur. |
| `video` | `VideoObject`<br>Varsa sorudaki satır içi videolar. |

### `Answer`

`Answer` türü, bu sayfadaki `Question` için önerilen ve kabul edilen yanıtları tanımlar. `Question` içindeki `Answers` öğelerini, `suggestedAnswer` ve `acceptedAnswer` özelliklerinin değerleri olarak tanımlayın.

Aşağıdaki tabloda, bir `Question` içinde kullanılan `Answer` türündeki özellikler açıklanmaktadır.

`Answer` öğesinin tam tanımını https://schema.org/Answer adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| ### `text` | `Text`<br>Yanıtın tam metni. Yalnızca bir kısım işaretlenmişse içeriğiniz gösterilmeyebilir ve Google görüntülenecek en iyi metni belirleyemez. |

| Önerilen özellikler |
| --- |
| ### `author` | `Person` veya `Organization`<br>Cevabın yazarı hakkında bilgiler. Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymanızı öneririz.<br>Makale ve profil sayfası yapılandırılmış verilerindeki desteklenen<br>özellikleri rehber olarak kullanıp<br>yazar için anlamlı olan mümkün olduğunca<br>çok sayıda özellik ekleyin. |
| ### `author.url` | `URL`<br>Yanıtın yazarını benzersiz şekilde tanımlayan bir web sayfasına bağlantı (büyük olasılıkla Soru-Cevap<br>web sitesinin profil sayfası). Bu sayfayı, profil sayfası yapılandırılmış\<br>verilerini kullanarak işaretlemenizi öneririz. |
| `comment` | `Comment`<br>Varsa cevapla ilgili bir yorum (genellikle cevapla ilgili açıklama veya<br>tartışma). |
| `commentCount` | `Integer`<br>Varsa bu yanıtla ilgili yorumların sayısı. Bu, özellikle yorum işaretlemesinde<br>tümü yorumlar mevcut değilse faydalıdır. |
| `dateModified` | `DateTime`<br>Varsa ISO 8601 biçiminde belirtilen, cevabın düzenlendiği<br>tarih ve saat. |
| `datePublished` | `DateTime`<br>ISO 8601 biçiminde belirtilen, sorunun<br>cevaplandığı tarih ve saat. |
| `digitalSourceType` | `IPTCDigitalSourceEnumeration`<br>`digitalSourceType` özelliği, varsa içerikle ilişkili dijital kaynak<br>türünü belirtir. Bu özellik, özellikle insanlar tarafından oluşturulan<br>içeriklerle yapay zeka veya diğer makineler tarafından oluşturulan içerikleri ayırt etmek için önemlidir. Google aşağıdaki değerleri destekler:<br>- `TrainedAlgorithmicMediaDigitalSource`: LLM gibi eğitilmiş bir model tarafından<br>   oluşturulan içeriği gösterir.<br>- `AlgorithmicMediaDigitalSource`: Otomatik yanıt bot'u gibi daha basit bir<br>   algoritmik işlemle oluşturulan içeriği gösterir.<br>Bu özellik belirtilmezse Google, içeriğin gerçek kişiler tarafından oluşturulduğunu varsayar. |
| `image` | `ImageObject`<br>veya `URL`<br>Varsa cevaptaki satır içi görüntüler. Görsel yoksa bu alana varsayılan<br>görsel, simge, yer tutucu veya yazar görseli eklemeyin. |
| ### `upvoteCount` | `Integer`<br>Varsa bu cevabın aldığı toplam oy sayısı. Sayfa, olumlu ve olumsuz oyları destekliyorsa `upvoteCount` değerini, hem olumlu hem de olumsuz oyları temsil eden tek bir toplam değere ayarlayın.<br>Örneğin, 5 olumlu ve 2 olumsuz oy varsa `upvoteCount` için kullanılan toplam değer 3 olur. 5 olumlu oy varsa ve olumsuz oylar desteklenmiyorsa `upvoteCount` değeri 5 olur. |
| ### `url` | `URL`<br>Bu yanıta doğrudan bağlanan bir URL. Örneğin: `https://www.examplesite.com/question#answer1` |
| `video` | `VideoObject`<br>veya `URL`<br>Varsa cevaptaki satır içi videolar. |

### `Comment`

`Comment` türü, soru ya da cevap olmayan ancak bir soru ya da cevap ile ilgili açıklamaları
veya tartışmaları belirtmek için isteğe bağlı olarak kullanılabilir. `Question` veya
`Answer` içinde, `comment` özelliğinin değerleri olarak `Comments` öğesini tanımlayın.

`Comment` öğesinin tam tanımını https://schema.org/Comment adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| ### `text` | `Text`<br>Yorumun tam metni. Yalnızca bir kısım işaretlenmişse Google gösterilecek en iyi<br>metni belirleyemeyebilir. |

| Önerilen özellikler |
| --- |
| ### `author` | `Person` veya<br> `Organization`<br>Yorumun yazarı hakkında bilgiler. Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymanızı öneririz.<br>Makale ve profil sayfası yapılandırılmış verilerindeki desteklenen<br>özellikleri rehber olarak kullanıp<br>yazar için anlamlı olan mümkün olduğunca<br>çok sayıda özellik ekleyin. |
| ### `author.url` | `URL`<br>Yorumun yazarını benzersiz şekilde tanımlayan bir web sayfasına bağlantı (büyük olasılıkla Soru-Cevap<br>web sitesinin profil sayfası). Bu sayfayı, profil sayfası yapılandırılmış\<br>verilerini kullanarak işaretlemenizi öneririz. |
| `comment` | `Comment`<br>Varsa yorumu cevaplayan iç içe yerleştirilmiş ve dizi haline getirilmiş yorum. |
| `commentCount` | `Integer`<br>Varsa bu yorumla ilgili yorumların sayısı. Bu, özellikle yorum işaretlemesinde<br>tümü yorumlar mevcut değilse faydalıdır. |
| `dateModified` | `DateTime`<br>Varsa ISO 8601 biçiminde belirtilen, yorumun düzenlendiği<br>tarih ve saat. |
| `datePublished` | `DateTime`<br>ISO 8601 biçiminde belirtilen, yorumun yazıldığı tarih ve saat. |
| `digitalSourceType` | `IPTCDigitalSourceEnumeration`<br>`digitalSourceType` özelliği, varsa içerikle ilişkili dijital kaynak<br>türünü belirtir. Bu özellik, özellikle insanlar tarafından oluşturulan<br>içeriklerle yapay zeka veya diğer makineler tarafından oluşturulan içerikleri ayırt etmek için önemlidir. Google aşağıdaki değerleri destekler:<br>- `TrainedAlgorithmicMediaDigitalSource`: LLM gibi eğitilmiş bir model tarafından<br>   oluşturulan içeriği gösterir.<br>- `AlgorithmicMediaDigitalSource`: Otomatik yanıt bot'u gibi daha basit bir<br>   algoritmik işlemle oluşturulan içeriği gösterir.<br>Bu özellik belirtilmezse Google, içeriğin gerçek kişiler tarafından oluşturulduğunu varsayar. |
| `image` | `ImageObject`<br>veya `URL`<br>Varsa yorumdaki satır içi resimler. Görsel yoksa bu alana varsayılan<br>görsel, simge, yer tutucu veya yazar görseli eklemeyin. |
| `video` | `VideoObject` veya `URL`<br>Varsa yorumdaki satır içi videolar. |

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
