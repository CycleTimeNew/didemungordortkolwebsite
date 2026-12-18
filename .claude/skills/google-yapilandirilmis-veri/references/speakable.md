<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/speakable?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Okunabilir (BETA) Şema İşaretlemesi

# Okunabilir (`Article`,`WebPage`) yapılandırılmış verileri (BETA)

`speakable` schema.org özelliği, bir makalenin veya web sayfasının içindeki metin okuma (TTS) kullanılarak sesli çalmaya en uygun bölümleri tanımlar. İşaretleme ekleme, arama motorlarının ve diğer uygulamaların, TTS kullanan Google Asistan özellikli cihazlarda sesli okunacak içerikleri tanımlamasına olanak tanır. `speakable` yapılandırılmış verilerine sahip web sayfaları, içeriği yeni kanallar üzerinden dağıtmak ve daha geniş bir kullanıcı tabanına ulaşmak için Google Asistan'ı kullanabilir.

Google Asistan, akıllı hoparlör cihazlarında konuya odaklı haber sorgularına yanıt vermek için `speakable` yapılandırılmış verilerini kullanır. Kullanıcılar belirli bir konuyla ilgili haberleri almak istediklerinde, Google Asistan web'den en fazla üç makale döndürür ve makalenin `speakable` yapılandırılmış verileri içeren bölümleri için TTS özelliğini kullanarak sesli çalmayı destekler. Google Asistan bir `speakable` bölümünü sesli okuduğunda, kaynağı ilişkilendirir ve tam makale URL'sini Google Asistan uygulaması aracılığıyla kullanıcının mobil cihazına gönderir.

## Örnek

Aşağıda, JSON-LD kodunu ve `content-locator` xPath değerini kullanan `speakable` yapılandırılmış verilerine bir örnek bulunmaktadır:

```
<html>
  <head>
    <title>Speakable markup example</title>
    <meta name="description" content="This page is all about the quick brown fox" />
    <script type="application/ld+json">
    {
     "@context": "https://schema.org/",
     "@type": "WebPage",
     "name": "Quick Brown Fox",
     "speakable":
     {
      "@type": "SpeakableSpecification",
      "xPath": [
        "/html/head/title",
        "/html/head/meta[@name='description']/@content"
        ]
      },
     "url": "https://www.example.com/quick-brown-fox"
     }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Kullanıma sunulduğu ülkeler ve diller

`speakable` özelliği, Google Home cihazları İngilizce olarak ayarlanmış ABD'deki kullanıcılar ve İngilizce içerik yayınlayan yayıncılar tarafından kullanılabilir. Yeterli sayıda yayıncı `speakable` özelliğini uygular uygulamaz, özelliği diğer ülkelerde ve dillerde de kullanıma sunmayı umuyoruz.

## Başlarken

Haber içeriğinizin, konuyla ilgili haber sorgularına uygun yanıt olabilmesi için aşağıdaki adımları uygulayın:

1. Yönergelerimize uyduğunuzdan emin olun.
2. Web sayfanıza `speakable` yapılandırılmış verilerini ekleyin.

## Yönergeler

`speakable` içeriğinin haber sonuçlarında görünmeye uygun olması için aşağıdaki yönergeleri uygulamanız gerekir.

- Teknik yönergeler
- İçerik yönergeleri
- Arama'nın Temel Özellikleri
- Yapılandırılmış veri genel yönergeleri

### Teknik yönergeler

Google Asistan için `speakable` işaretlemesini uygularken bu yönergeleri izleyin.

- İçeriğe, makale satırları (haberin bildirildiği konum), fotoğraf başlıkları veya kaynak atıfları gibi yalnızca okuma ve sonrasını okuma durumlarında karışıklığa neden olabilecek `speakable` yapılandırılmış verileri eklemeyin.
- `speakable` yapılandırılmış verilerine sahip bir makalenin tamamını vurgulamak yerine, kilit noktalara odaklanın. Bu, dinleyicilerin haber hakkında bir fikir edinmelerini ve TTS okumasının önemli ayrıntıları kesmemesini sağlar.

### İçerik yönergeleri

`speakable` yapılandırılmış verileriyle işaretlemeyi amaçladığınız içeriği yazarken bu yönergeleri izleyin.

- `speakable` yapılandırılmış verileriyle belirtilen içerik, kullanıcılara anlaşılır ve faydalı bilgiler sağlayan kısa başlıklara ve/veya özetlere sahip olmalıdır.
- Haberin başlığını `speakable` yapılandırılmış verilerine dahil ederseniz başlığı yeniden yazarak bilgileri bağımsız cümlelere ayırmanızı öneririz. Bu şekilde başlığı TTS için daha net okunur hale getirirsiniz.
- En iyi kullanıcı ses deneyimi için her `speakable` yapılandırılmış veri bölümü başına yaklaşık 20-30 saniyelik içerik veya iki ya da üç cümle belirtmenizi öneririz.

## Yapılandırılmış veri türü tanımları

Speakable,
`Article` veya
`Webpage` nesnesi tarafından kullanılır.
`speakable` öğesinin tam tanımını schema.org/speakable adresinde bulabilirsiniz. İçeriğinizin bu özelliğe uygun olması için gereken özellikleri eklemeniz gerekir.

`speakable` özelliği, iki tür olası `content-locator` değeri ile isteğe bağlı bir sayıda tekrarlanabilir: CSS seçicileri ve xPath'ler. Aşağıdaki özelliklerden birini kullanın:

| Zorunlu özellikler |
| --- |
| `cssSelector` | `Text`<br>Ek açıklamalı sayfalardaki içeriği (sınıf özelliği gibi) ele alır. `cssSelector` veya `xPath` kullanın; ikisini birden kullanmayın. Örneğin:<br> |
| `xPath` | `Text`<br>xPath'leri kullanan içeriği ele alır (içeriğin XML görünümü olduğu varsayılır). `cssSelector` veya `xPath` kullanın; ikisini birden kullanmayın. Örneğin:<br> |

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

### İçerik tetiklenemiyor

**Sorun**: İçeriğinizi, TTS sesi kullanarak Google Asistan aracılığıyla tetikleyemiyorsunuz.

**Sorunu düzeltme**

1. Aşağıdaki sesli komutları deneyin:
   - "$topic ile ilgili son haberler nedir?
   - "$topic ile ilgili son gelişmeler nedir?
   - "$topic ile ilgili haberleri çal."
2. Sorun yaşamaya devam ederseniz bunun nedeni, sıralamanın algoritmik olarak belirlenmesidir.
    Google Asistan, TTS sesli çalma yoluyla farklı haber yayınlarından en fazla üç makale sağlar. Google’ın makaleleri sıralama yöntemi hakkında daha fazla bilgi için Arama'nın işleyiş şekli konusuna bakın.

## Diğer ses çözümleri

`speakable` yapılandırılmış verilerine ek olarak, haber içeriğiniz için kendi özel uygulamalarınızda ileri düzey Google Asistan entegrasyonu gibi diğer Google Asistan ses çözümlerini kullanabilirsiniz. Örneğin, kullanıcıların Google Asistan üzerinden uygulama ile etkileşime geçmesine olanak tanıma. Daha fazla bilgi için Actions on Google geliştirici kılavuzuna bakın.
