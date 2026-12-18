<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/video?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Video (VideoObject, Clip, BroadcastEvent) Şema İşaretlemesi

# Video (`VideoObject`,`Clip`,`BroadcastEvent`) yapılandırılmış verisi

Google, videonuzla ilgili ayrıntıları otomatik olarak anlamaya çalışır, ancak videonuzu
`VideoObject` ile işaretleyip video sonuçlarında gösterilen açıklama, küçük resim URL'si, yükleme tarihi ve süre gibi bilgileri
etkileyebilirsiniz. İzleme sayfalarınıza
video yapılandırılmış verileri eklemek, Google'ın videonuzu bulmasını
da kolaylaştırabilir. Videolar; ana arama sonuçları sayfası, Video modu, Google Görseller ve Google Keşfet dahil olmak üzere Google'da birkaç farklı yerde görünebilir:

İzleme sayfanızı nasıl işaretlediğinize bağlı olarak videolarınız aşağıdaki belirli video özellikleri
için de uygun olabilir:

| **Video özellikleri** |
| --- |
| **CANLI rozeti**: Videonuza CANLI rozeti eklemek için videonuzu `BroadcastEvent` ile işaretleyin. CANLI rozeti, belirli bir süre canlı olarak yayınlanan tüm herkese açık videolara uygulanabilir. Aşağıda birkaç örnek verilmiştir:<br>- Spor etkinlikleri<br>- Ödül törenleri<br>- Sosyal medyada etkisi yüksek kullanıcı (influencer) videoları<br>- Canlı video oyunları yayını<br>Google'ın sayfalarınızı doğru zamanda taraması için CANLI rozeti kurallarına uyduğunuzdan ve<br>Dizine ekleme API'sini kullandığınızdan<br>emin olun. |  |
| **Önemli anlar**<br>Önemli anlar özelliği, kullanıcıların kitaptaki bölümler gibi video segmentlerinde gezinmelerine olanak sağlar. Bu da kullanıcıların içeriğinizle daha derin bir bağ kurmasına yardımcı olabilir. Google Arama, videonuzdaki segmentleri otomatik olarak algılamaya çalışır ve herhangi bir çaba sarf etmeden kullanıcılara önemli anları gösterir. Alternatif olarak, videonuzun önemli noktalarını Google'a bildirebilirsiniz. Yapılandırılmış veri veya YouTube açıklaması üzerinden belirlediğiniz önemli anlara öncelik veririz.<br> <br>- **Videonuz web sayfanıza yerleştirilmişse veya bir video platformu işletiyorsanız**önemli anları iki farklı şekilde etkinleştirebilirsiniz:<br>  <br>  - `Clip` yapılandırılmış verisi: Hem her segmentin tam başlangıç ve bitiş zamanını hem de her segment için görüntülenecek etiketi belirtin. Bu, Google Arama'nın kullanılabildiği tüm dillerde desteklenir.<br>  - `SeekToAction` yapılandırılmış verisi: Google'a, URL yapınızda zaman damgalarını genellikle nereye yerleştirdiğinizi belirtin. Böylece Google önemli anları otomatik olarak tanımlayıp kullanıcıları videodaki bu noktalara yönlendiren bağlantı oluşturabilir. Bu özelliğin desteklendiği diller: Türkçe, İngilizce, İspanyolca, Portekizce, İtalyanca, Çince, Fransızca, Japonca, Almanca, Korece, Felemenkçe ve Rusça.<br>- **Videonuz YouTube'da barındırılıyorsa** YouTube'daki video açıklamasında tam zaman damgalarını ve etiketleri belirtebilirsiniz. YouTube açıklamalarına zaman damgaları yerleştirme ile ilgili en iyi uygulamalar konusuna bakın.<br>   Bu, Google Arama'nın kullanılabildiği tüm dillerde desteklenir. YouTube'da Video Bölümlerini etkinleştirmek istiyorsanız bu ek kuralları uygulayın.<br>   <br>Önemli anlar özelliğini tamamen devre dışı bırakmak için (Google'ın videonuz için önemli anları otomatik olarak gösterme çabaları dahil) `nosnippet``meta` etiketini kullanın. |  |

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

### Standart video sonucu

Aşağıda, tek bir `VideoObject` örneği verilmiştir.

JSON-LDMikro veri

```
<html>
  <head>
    <title>Introducing the self-driving bicycle in the Netherlands</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "Introducing the self-driving bicycle in the Netherlands",
      "description": "This spring, Google is introducing the self-driving bicycle in Amsterdam, the world's premier cycling city. The Dutch cycle more than any other nation in the world, almost 900 kilometres per year per person, amounting to over 15 billion kilometres annually. The self-driving bicycle enables safe navigation through the city for Amsterdam residents, and furthers Google's ambition to improve urban mobility with technology. Google Netherlands takes enormous pride in the fact that a Dutch team worked on this innovation that will have great impact in their home country.",
      "thumbnailUrl": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
       ],
      "uploadDate": "2024-03-31T08:00:00+08:00",
      "duration": "PT1M54S",
      "contentUrl": "https://www.example.com/video/123/file.mp4",
      "embedUrl": "https://www.example.com/embed/123",
      "interactionStatistic": {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": 5647018
      },
      "creator": {
        "@type": "Organization",
        "name": "Google Netherlands",
        "url": "https://www.example.com"
      },
      "regionsAllowed": ["US", "NL"]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### CANLI rozeti

`VideoObject` ile `BroadcastEvent` örneğini aşağıda bulabilirsiniz.

JSON-LDMikro veri

```
<html>
  <head>
    <title>Bald Eagle at the Park - Livestream</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "contentURL": "https://example.com/bald-eagle-at-the-park.mp4",
      "description": "Bald eagle at the park livestream.",
      "duration": "PT37M14S",
      "embedUrl": "https://example.com/bald-eagle-at-the-park",
      "expires": "2024-10-30T14:37:14+00:00",
      "regionsAllowed": "US",
      "interactionStatistic": {
        "@type": "InteractionCounter",
        "interactionType": { "@type": "WatchAction" },
        "userInteractionCount": 4756
      },
      "name": "Bald eagle nest livestream!",
      "thumbnailUrl": "https://example.com/bald-eagle-at-the-park",
      "uploadDate": "2024-10-27T14:00:00+00:00",
      "publication": [
        {
          "@type": "BroadcastEvent",
          "isLiveBroadcast": true,
          "startDate": "2024-10-27T14:00:00+00:00",
          "endDate": "2024-10-27T14:37:14+00:00"
        },
        {
          "@type": "BroadcastEvent",
          "isLiveBroadcast": true,
          "startDate": "2024-10-27T18:00:00+00:00",
          "endDate": "2024-10-27T18:37:14+00:00"
        }
      ]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### `Clip`

`VideoObject` ile `Clip` örneğini aşağıda bulabilirsiniz.

JSON-LDMikro veri

```
<html>
  <head>
    <title>Cat jumps over the fence</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "VideoObject",
      "name": "Cat video",
      "duration": "PT10M",
      "uploadDate": "2024-07-19T08:00:00+08:00",
      "thumbnailUrl": "https://www.example.com/cat.jpg",
      "description": "Watch this cat jump over a fence!",
      "contentUrl": "https://www.example.com/cat_video_full.mp4",
      "ineligibleRegion": "US",
      "hasPart": [{
        "@type": "Clip",
        "name": "Cat jumps",
        "startOffset": 30,
        "endOffset": 45,
        "url": "https://www.example.com/example?t=30"
      },
      {
        "@type": "Clip",
        "name": "Cat misses the fence",
        "startOffset": 111,
        "endOffset": 150,
        "url": "https://www.example.com/example?t=111"
      }]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### `SeekToAction`

`SeekToAction` işaretlemesi için gereken ek özellikleri içeren tek bir `VideoObject` örneğini aşağıda bulabilirsiniz.

JSON-LDMikro veri

```
<html>
  <head>
    <title>John Smith (@johnsmith123) on VideoApp: My daily workout! #stayingfit</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "potentialAction" : {
        "@type": "SeekToAction",
        "target": "https://video.example.com/watch/videoID?t={seek_to_second_number}",
        "startOffset-input": "required name=seek_to_second_number"
      },
      "name": "My daily workout!",
      "uploadDate": "2024-07-19T08:00:00+08:00",
      "thumbnailUrl": "https://www.example.com/daily-workout.jpg",
      "description": "My daily workout!",
      "embedUrl": "https://example.com/daily-workout"
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

Video yapılandırılmış verilerinizin Google Arama'da kullanılmaya uygun olması için Arama\
Yönergeleri, genel\
yapılandırılmış veri yönergeleri ve video\
dizine ekleme şartlarına uymanız gerekir.

uygulanabilir.

Ayrıca, video içeriğiniz için geçerliyse şu kurallara da göz atmanızı öneririz:

- Canlı yayın yönergeleri
- `Clip` ve `SeekToAction` yönergeleri
- YouTube'da zaman damgaları yerleştirme ile ilgili en iyi uygulamalar

### CANLI rozeti kuralları

Canlı yayın videolarına `BroadcastEvent` ekliyorsanız şu kurallara uyun:

- Yapılandırılmış verilerde kaba veya rahatsız edici olabilecek bir dil kullanmayın.
- Google'ın canlı yayın videonuzu doğru zamanda taradığından emin olmak için Dizine ekleme API'sini kullanın. Aşağıdaki etkinlikler için API'ye çağrıda bulunun:

  - Video yayınlanmaya başladığında
  - Videonun yayını durduğunda ve sayfanın işaretlemesi, `endDate` değerini belirtecek şekilde güncellendiğinde
  - İşaretlemede bir değişiklik olduğunda ve Google'a bilgi verilmesi gerektiğinde

### YouTube'da zaman damgaları yerleştirme ile ilgili en iyi uygulamalar

Videonuz YouTube'da barındırılıyorsa Google Arama, YouTube'daki video açıklamasına göre videonuz için önemli anları otomatik olarak etkinleştirebilirsiniz. Ayrıca YouTube açıklamanıza belirli zaman damgaları yerleştirmeniz gerekmez. Ancak, videonuzdaki önemli noktalar hakkında bize daha açık bir şekilde bilgi verebilirsiniz. Biz de o bilgileri tercih ederiz. Aşağıdaki şemada, bir YouTube videosunun açıklamasındaki zaman damgaları ile etiketlerin arama sonuçlarında nasıl görünebileceğine dair bir fikir edinebilirsiniz:

**1\. Etiket**: Klibin adı.

**2\. Zaman damgası**: Bir klip başladığında.

YouTube açıklamaları için zaman damgalarını ve etiketleri biçimlendirirken aşağıdaki kuralları göz önünde bulundurun:

- Zaman damgasını şu şekilde biçimlendirin: `[hour]:[minute]:[second]`. Herhangi bir saat yoksa eklemeniz gerekmez.
- Zaman damgasının etiketini zaman damgasıyla aynı satırda belirtin.
- Her zaman damgasını video açıklamasında yeni bir satıra yerleştirin.
- Zaman damgasını videoda belirtilen noktaya bağlayın.
- Etiketin en az bir kelime içerdiğinden emin olun.
- Zaman damgalarını kronolojik sırayla listeleyin.

YouTube'da Video Bölümlerini etkinleştirmek istiyorsanız bu ek kuralları uygulayın.

### `Clip` ve `SeekToAction` yönergeleri

Video segmentlerini işaretlemek için `Clip` veya `SeekToAction` yapılandırılmış verisi ekliyorsanız aşağıdaki kuralları uygulayın:

- Video, video URL'sindeki başlangıç noktasından başka bir noktaya derin bağlantı verebilmelidir. Örneğin, `https://www.example.com/example?t=30`, videonun 30. saniyesinde başlar.
- `VideoObject` yapılandırılmış verileri, kullanıcıların videoyu izleyebileceği bir sayfaya eklenmelidir. Kullanıcıları videoyu izleyemeyecekleri bir sayfaya yönlendirmek kötü bir kullanıcı deneyimine neden olur.
- Toplam video süresi en az 30 saniye olmalıdır.
- Video, `VideoObject` yapılandırılmış veri dokümanlarında listelenen gerekli özellikleri içermelidir.
- **Yalnızca `Clip` yapılandırılmış verisi için**: Aynı videoda olup aynı sayfada tanımlanan iki klibin başlangıç zamanının aynı olmadığından emin olun.
- **Yalnızca `SeekToAction` yapılandırılmış verisi için**: Google, video içerik dosyalarınızı getirebilmelidir.

## Yapılandırılmış veri türü tanımları

Bu bölümde, Google Arama'daki video özellikleriyle ilgili yapılandırılmış veri türleri açıklanmaktadır.
İçeriğinizin Google Arama'da kullanılmaya uygun olması için gereken `VideoObject` özelliklerini eklemeniz gerekir. Sunduğunuz `VideoObject` hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz. `VideoObject` özelliğine ek olarak, Google Arama'da video geliştirmeleri sunmak için aşağıdaki veri türlerini de ekleyebilirsiniz:

- **`BroadcastEvent`**: Canlı yayın videolarını videonuzda bir CANLI rozetini etkinleştirecek şekilde işaretleyin.
- **`Clip`**: Kullanıcıların bir videodaki belirli noktalara hızlıca gitmesine yardımcı olmak için videonuzdaki önemli segmentleri işaretleyin.

- **`SeekToAction`**: Google'ın önemli anları otomatik olarak tanımlayıp kullanıcıları videodaki bu noktalara yönlendiren bağlantılar oluşturabilmesi için URL yapınızın işleyiş şeklini belirterek önemli anları etkinleştirin.

### `VideoObject`

`VideoObject` öğesinin tam tanımını schema.org/VideoObject adresinde bulabilirsiniz.
Gerekli özellikleri eklemezseniz Google, videoyla ilgili herhangi bir bilgiyi ayıklayamayabilir. İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Videonun başlığı. Sitenizdeki her video için `name` özelliğinde benzersiz<br>metin kullandığınızdan emin olun. |
| `thumbnailUrl` | Tekrarlanan `URL`<br>Videonun benzersiz küçük resim dosyasını işaret eden bir URL. Küçük resim yönergelerini uygulayın. |
| `uploadDate` | `DateTime`<br>ISO 8601 biçiminde belirtilen, videonun ilk kez yayınlandığı tarih ve saat.<br>Saat dilimi bilgilerini sağlamanızı öneririz. Aksi takdirde, varsayılan olarak Googlebot tarafından kullanılan saat dilimi seçilir. |

| Önerilen özellikler |
| --- |
| `contentUrl` | `URL`<br>Desteklenen dosya türlerinden birinde video dosyasının<br>gerçek içerik baytlarını işaret eden bir URL.<br>Videonun yayınlandığı sayfaya bağlantı vermeyin. Bu, video dosyasının<br>gerçek içerik baytlarının URL'si olmalıdır.<br><br>Video en iyi uygulamalarımızı uyguladığınızdan emin olun. |
| `creator` (veya `author`) | `Person` veya<br>`Organization`<br>Videoyu oluşturan veya yayınlayan kişi ya da kuruluş.<br> |
| `creator.name` (veya `author.name`) | `Text`<br>İçerik üreticinin ya da kuruluşun adı. Bir kişi veya kuruluş belirtilmişse `name` ya da `alternateName` verisini sağlamanız gerekir. |
| `creator.url` (veya `author.url`) | `URL`<br>İçerik üreticiyi ya da kuruluşu benzersiz şekilde tanımlayan bir web sayfasına bağlantı (ör. profil sayfası veya ana sayfa). |
| `description` | `Text`<br>Videonun açıklaması. Sitenizdeki her video için `description` özelliğinde benzersiz<br>metin kullandığınızdan emin olun. HTML etiketleri yoksayılır. |
| `duration` | `Duration`<br>ISO 8601 biçiminde belirtilen, videonun süresi.<br>Örneğin, `PT00H30M5S`, "otuz dakika beş saniyelik" bir süreyi temsil eder. |
| `embedUrl` | `URL`<br>Söz konusu video için oynatıcıyı gösteren URL. Videonun yayınlandığı sayfaya bağlantı vermeyin; bu, video oynatıcının URL'si olmalıdır. Genellikle bu, bir `<embed>` etiketinin `src` özelliğindeki bilgidir.<br><br>Video en iyi uygulamalarımızı uyguladığınızdan emin olun. |
| `expires` | `DateTime`<br>Varsa videonun artık kullanılamayacağı tarih ve saat ( ISO 8601 biçiminde). Videonuzun geçerlilik süresi dolmuyorsa bu bilgiyi sağlamayın. Saat dilimi bilgilerini sağlamanızı öneririz. Aksi takdirde, varsayılan olarak Googlebot tarafından kullanılan saat dilimi seçilir |
| `hasPart` | Videonuzda önemli segmentler varsa gerekli`Clip` özellikleri`VideoObject` kodunuza iç içe yerleştirin. Örneğin:<br>```<br><script type="application/ld+json"><br>{<br>  "@context": "https://schema.org/",<br>  "@type": "VideoObject",<br>  "name": "Cat video",<br>  "hasPart": {<br>    "@type": "Clip",<br>    "name": "Cat jumps",<br>    "startOffset": 30,<br>    "url": "https://www.example.com/example?t=30"<br>  }<br>}<br></script><br>``` |
| `ineligibleRegion` | `Place`<br>Varsa videoya izin verilmeyen bölge. Belirtilmezse Google, videoya her yerde izin verildiğini varsayar. Ülkeleri iki veya üç\<br>harfli ISO 3166-1 biçiminde belirtin. Birden<br>fazla değer için birden fazla ülke kodu kullanın (örneğin, bir JSON-LD dizisi veya mikro veride<br>birden fazla `meta` etiketi). |
| `interactionStatistic` | `InteractionCounter`<br>Varsa videoya uygulanan kullanıcı istatistikleri.<br> |
| `interactionStatistic.interactionType` | `Action` öğesinin alt türü<br>Etkileşim türü. Google, aşağıdaki `interactionTypes` öğelerini destekler:<br>- https://schema.org/WatchAction:<br>   Videonun izlenme sayısı.<br>- https://schema.org/LikeAction:<br>   Beğenme veya olumlu oy sayısı.<br>- https://schema.org/CommentAction:<br>   Yorum sayısı.<br>- https://schema.org/ShareAction:<br>   Yeniden paylaşım sayısı. |
| `interactionStatistic.userInteractionCount` | `Integer`<br>Bu etkileşimin gerçekleşme sayısı. |
| `publication` | Videonuz canlı olarak yayınlanıyorsa ve CANLI rozetine hak kazanmak istiyorsanız<br>`BroadcastEvent` özelliklerini`VideoObject` kodunuza iç içe yerleştirin. Örneğin:<br>```<br><script type="application/ld+json"><br>{<br>  "@context": "https://schema.org/",<br>  "@type": "VideoObject",<br>  "name": "Cat video",<br>  "publication": {<br>    "@type": "BroadcastEvent",<br>    "name": "First scheduled broadcast",<br>    "isLiveBroadcast": true,<br>    "startDate": "2018-10-27T14:00:00+00:00",<br>    "endDate": "2018-10-27T14:37:14+00:00"<br>  }<br>}<br></script><br>``` |
| `regionsAllowed` | `Place`<br>Varsa videoya izin verilen bölgeler. Belirtilmezse Google, videoya her yerde izin verildiğini varsayar. Ülkeleri iki veya üç\<br>harfli ISO 3166-1 biçiminde belirtin.<br>Birden fazla değer için birden fazla ülke kodu kullanın (örneğin, bir JSON-LD dizisi veya mikro veride<br>birden fazla `meta` etiketi). |

### `BroadcastEvent`

CANLI rozetine hak kazanmak için aşağıdaki özellikleri VideoObject nesnenize içe içe yerleştirin. `BroadcastEvent`
özellikleri zorunlu değildir, ancak videonuzun bir CANLI rozeti ile görüntülenmesini istiyorsanız
aşağıdaki özellikleri eklemeniz gerekir.

`BroadcastEvent` öğesinin tam tanımını schema.org/BroadcastEvent adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `publication` | `BroadcastEvent`<br>Videonun ne zaman canlı yayınlanacağı açıklanır. Bir liste veya tek bir örnek olabilir. |
| `publication.endDate` | `DateTime`<br>ISO 8601 biçiminde, canlı yayının sona erdiği veya sona ermesinin beklendiği saat ve tarih.<br>Video bittikten sonra, artık yayınlanmıyorsa `endDate` özelliğini sağlamak<br>gerekir. Beklenen `endDate` canlı yayın başlamadan önce bilinmiyorsa yaklaşık bir `endDate` sağlanmasını öneririz.<br>`endDate` geçmişteyse veya şu andaysa yayının aslında sona erdiğini ve artık canlı olmadığını belirtir. `endDate` gelecekteyse yayının söz konusu zamanda sona ermesinin planlandığını belirtir. |
| `publication.isLiveBroadcast` | Boole<br>Video canlı yayınlandıysa veya yayınlanacaksa `true` değerine ayarlayın. |
| `publication.startDate` | `DateTime`<br>ISO 8601 biçiminde, canlı yayının başladığı veya başlamasının saat ve tarih. `startDate` geçmişte veya şu andaysa yayının başladığını belirtir. `startDate` gelecekteyse yayının söz konusu zamanda başlamasının planlandığını belirtir. |

### `Clip`

Google'a, önemli anlar özelliği için hangi zaman damgasını ve etiketi kullanacağınızı manuel olarak belirtmek üzere `VideoObject` dahilindeki şu özellikleri kullanın. `Clip` özellikleri gerekli olmasa da, Google'ın videonuz için otomatik olarak gösterebileceği video segmentleri yerine videonuz için belirttiğiniz zaman damgalarını ve etiketleri göstermesini istiyorsanız şu özellikleri eklemeniz gerekir.

`Clip` öğesinin tam tanımını schema.org/Clip adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Klibin içeriğiyle ilgili açıklayıcı bir başlık. |
| `startOffset` | `Number`<br>Klibin başlangıç zamanı, eserin başlangıcından itibaren saniye sayısı olarak ifade edilir. |
| `url` | `URL`<br>Klibin başlangıç zamanını gösteren bir URL.<br>Klip URL'si, zamanı belirten ilave sorgu parametreleri içermeli ve video ile aynı URL yoluna işaret etmelidir. <br>Örneğin, aşağıdaki URL videonun 2:00 dakikasında başlayacağı anlamına gelir:<br> |

| Önerilen özellikler |
| --- |
| `endOffset` | `Number`<br>Klibin bitiş zamanı, çalışmanın başlangıcından itibaren saniye sayısı olarak ifade edilir. |

### `SeekToAction`

Google'ın, videonuzun otomatik olarak tanımlanan önemli anlarını görüntüleyebilmesi için URL yapınızın işleyiş şeklini Google'a bildirmek üzere aşağıdaki özellikleri `VideoObject` öğesiyle iç içe yerleştirin. `SeekToAction` özellikleri zorunlu olmasa da, Google'ın kullanıcıları videodaki bir noktaya yönlendirmek üzere bağlantı oluşturabilmesi için URL yapınızın işleyiş şeklini anlamasını istiyorsanız aşağıdaki özellikleri eklemelisiniz.

`SeekToAction` öğesinin tam tanımını schema.org/SeekToAction adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `potentialAction` | `SeekToAction`<br>Olası işlemi belirtir. Aşağıdaki iç içe yerleştirilmiş özellikleri ekleyin<br>- `potentialAction.startOffset-input`<br>- `potentialAction.target`<br>Örneğin:<br> <br> |
| `potentialAction.startOffset-input` | `Text`<br>Google'ın zaman damgası yapınız olarak tanımlayıp ardından atlanacak saniye sayısı ile değiştireceği yer tutucu dizesi. Aşağıdaki değeri kullanın:<br><br>`startOffset-input` ek açıklamalı bir özelliktir. Daha fazla bilgi için `Potential Actions` sayfasına bakın. |
| `potentialAction.target` | `EntryPoint`<br>Google'ın videoda atlanabilecek saniye sayısını nereye eklemesi gerektiğini belirten URL yapısındaki yer tutucu dahil olmak üzere bu `VideoObject` öğesini içeren sayfanın URL'si.<br>Google hem URL yapınızın işleyiş şeklini hem de zaman damgalarınızı nasıl biçimlendirdiğinizi bu şekilde anlar.<br>URL'nin zaman damgası kısmını aşağıdaki yer tutucu dizesiyle değiştirin:<br><br>Örneğin, URL'nin zaman damgası kısmını şöyle değiştirin:<br> <br><br>Böylece, zaman damgası artık şu şekilde görünür:<br> |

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
