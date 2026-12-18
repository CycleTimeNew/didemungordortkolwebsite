<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Genel Yapılandırılmış Veri Yönergeleri

# Genel yapılandırılmış veri yönergeleri

Google Arama sonuçlarında zengin sonuç görünümüne uygun hale gelmek için yapılandırılmış veriler,
Google Arama içerik politikalarını
( spam politikalarımız da dahildir) ihlal etmemelidir.
Ayrıca, bu sayfada tüm yapılandırılmış veriler için geçerli olan genel yönergeler yer almaktadır.
Google Arama'da zengin sonuç olarak görünmeye uygun hale gelmek için bu yönergelere uyulması gerekir.

Sayfanızda yapılandırılmış veri sorunu varsa manuel
işlem uygulanabilir. Yapılandırılmış verilerle ilgili manuel işlem, bir sayfanın zengin sonuç olarak
görünmeye artık uygun olmadığı anlamına gelir. Bununla birlikte, sayfanın Google Web Arama'daki sıralaması etkilenmez.
Manuel bir işlem olup olmadığını kontrol etmek için Search Console'daki Manuel İşlemler raporunu açın.

## Teknik yönergeler

Teknik yönergelerle uyumluluğu, çoğu teknik hatayı yakalayabilen Zengin Sonuçlar Testi ve URL Denetleme aracını kullanarak test edebilirsiniz.

### Biçim

Zengin sonuçlara uygun olmaları için sitenizin sayfalarını desteklenen üç biçimden birini kullanarak işaretleyin:

- JSON-LD (önerilen)
- Mikro veri
- RDFa

### Erişim

Yapılandırılmış veri sayfalarınızda Googlebot'u robots.txt, `noindex` veya diğer erişim kontrolü yöntemlerini kullanarak engellemeyin.

## Kalite yönergeleri

Bu kalite yönergeleri, otomatik bir araçla kolayca test edilemez.
Bir kalite yönergesinin ihlali, söz dizimsel olarak doğru yapılandırılmış verilerin Google Arama’da bir zengin sonuç olarak gösterilmesini engelleyebilir veya spam olarak işaretlenmesine neden olabilir.

### İçerik

- Google Web Arama için spam politikalarına uyun.
- Güncel bilgiler sağlayın. Artık alakalı olmayan, zamana duyarlı bir içerik için zengin sonuç göstermeyiz.
- Kendiniz veya kullanıcılarınız tarafından oluşturulan orijinal içeriği sağlayın.
- Sayfanın okuyucularına görünmeyen içeriği **işaretlemeyin**. Örneğin, JSON-LD işaretlemesi bir sanatçıyı açıklıyorsa HTML gövdesi de aynı sanatçıyı tanımlamalıdır.
- Örneğin sahte yorumlar veya sayfanın ana fikriyle ilgisi olmayan içerik gibi alakasız veya yanıltıcı içerikleri **işaretlemeyin**.
- Yapılandırılmış verileri kullanıcıları aldatmak veya yanıltmak için **kullanmayın**. Hiçbir kişi ya da kurumu taklit etmeyin; sahip olduklarınızı, satış ortaklığınızı veya asıl amacınızı yanlış tanıtmayın.
- Yapılandırılmış verideki içerik, belirli özellik kılavuzunda belirtildiği gibi ek içerik yönergelerine veya politikalarına da uymalıdır. Örneğin, `JobPosting` yapılandırılmış verisindeki içerik, iş ilanı içerik politikalarına uymalıdır.

### Alaka düzeyi

Yapılandırılmış verileriniz, sayfa içeriğinin doğru bir gösterimi olmalıdır. Burada, alakasız verilere bazı örnekler verilmiştir:

- Yayınları yerel etkinlik olarak etiketleyen bir spor dijital yayın sitesi.
- Talimatları yemek tarifi olarak etiketleyen bir ahşap işçiliği sitesi.

### Eksiksiz olma

- Özel zengin sonuç türünüzle ilgili dokümanlarda listelenen tüm gerekli özellikleri belirtin. Gerekli özellikleri eksik olan öğeler, zengin sonuçlar için uygun değildir.
- Sağladığınız önerilen özelliklerin sayısı arttıkça sonucun kullanıcılar için kalitesi yükselir. Örneğin: Kullanıcılar maaşların açıkça belirtildiği iş ilanlarını, maaşların belirtilmediği ilanlara tercih ederler; gerçek kullanıcı yorumları ve orijinal yıldız puanları olan tarifleri tercih ederler (gerçek kullanıcılara ait olmayan yorumların veya puanların spam olarak kabul edildiğini unutmayın). Zengin sonuç sıralamasında ek bilgiler dikkate alınır.

### Konum

- Dokümanlarda aksi belirtilmedikçe, yapılandırılmış verileri, açıkladıkları sayfaya yerleştirin.
- Aynı içerik için kopya sayfalarınız olursa aynı yapılandırılmış verileri yalnızca standart sayfaya değil, tüm sayfa kopyalarına yerleştirmenizi öneririz.

### Belirginlik

- İşaretlemeniz için schema.org tarafından tanımlanan en belirgin geçerli tür ve özellik adlarını kullanmaya çalışın.
- Özel zengin sonuç türünüzle ilgili dokümanlarda belirtilen tüm ek yönergeleri uygulayın.

### Resimler

- Bir resmi yapılandırılmış veri özelliği olarak belirtirken resmin, yer aldığı sayfayla alakalı olduğundan emin olun. Örneğin, `NewsArticle` için `image` özelliğini tanımlarsanız tanımlanan resmin söz konusu haber makalesiyle alakalı olması gerekir.
- Yapılandırılmış veride belirtilen tüm resim URL'leri taranabilir ve dizine eklenebilir olmalıdır. Aksi takdirde, Google Arama bunları bulamaz ve arama sonuçları sayfasında görüntüleyemez. Google'ın URL'lerinize erişip erişemediğini kontrol etmek için URL Denetleme aracını kullanın.

### Bir sayfada birden çok öğe

Bir sayfada birden çok öğe, bir sayfada birden fazla öğe türü olduğu anlamına gelir. Örneğin, bir sayfada yemek tarifi, bu yemeğin nasıl yapılacağını gösteren bir video ve kullanıcıların bu yemek tarifini nasıl keşfedebileceğine dair içerik haritası bilgisi yer alabilir. Kullanıcılara görünen bu bilgilerin tümü, yapılandırılmış verilerle de işaretlenebilir. Bu, Google Arama gibi arama motorlarının bir sayfadaki bilgileri anlamasını kolaylaştırır. Bir sayfa için geçerli olan daha fazla öğe eklediğinizde Google Arama, sayfanın neyle ilgili olduğunu daha ayrıntılı algılar ve o sayfayı farklı arama özelliklerinde gösterebilir.

Google Arama, öğeleri iç içe yerleştirdiğinizde veya her öğeyi bağımsız olarak belirttiğinizde bir sayfada birden çok öğe olduğunu anlar:

- **İç içe yerleştirme**: Bir ana öğe bulunur ve ek öğeler ana öğenin altında gruplandırılır. Bu, özellikle benzer öğeler gruplandırılırken faydalıdır (örneğin, bir video ile yorumlar içeren bir yemek tarifinde).
- **Bağımsız öğeler**: Her öğe aynı sayfada ayrı bir bloktur.

Bu örnekler kısa olması için kırpılmış olup özellikler için gereken ve önerilen tüm mülkleri içermezler. Tam bir örnek için belirli yapılandırılmış veri türü dokümanına bakın.

İç içe yerleştirmeBağımsız öğeler

İç içe yerleştirilmiş yapılandırılmış veri örneğini aşağıda bulabilirsiniz. `Recipe` ana öğedir, `aggregateRating` ve `video` ise `Recipe` içine yerleştirilmiştir.

```
<html>
  <head>
    <title>How To Make Banana Bread</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Banana Bread Recipe",
      "image": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
      ],
      "description": "The best banana bread recipe you'll ever find! Learn how to use up all those extra bananas.",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 4.7,
        "ratingCount": 123
      },
      "video": {
        "@type": "VideoObject",
        "name": "How To Make Banana Bread",
        "description": "This is how you make banana bread, in 5 easy steps.",
        "contentUrl": "https://www.example.com/video123.mp4"
       }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Yapılandırılmış verilerin bağımsız öğelerinin bir örneğini aşağıda bulabilirsiniz: Birbirinden farklı iki öğe vardır: `Recipe` ve `BreadcrumbList`.

```
<html>
  <head>
    <title>How To Make Banana Bread</title>
    <script type="application/ld+json">
    [{
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Banana Bread Recipe",
      "description": "The best banana bread recipe you'll ever find! Learn how to use up all those extra bananas.",
      "image": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Recipes",
        "item": "https://example.com/recipes"
      },{
        "@type": "ListItem",
        "position": 2,
        "name": "Bread recipes",
        "item": "https://example.com/recipes/bread-recipes"
      },{
        "@type": "ListItem",
        "position": 3,
        "name": "How To Make Banana Bread"
      }]
    }]
    </script>
  </head>
  <body>
  </body>
</html>
```

#### Ek ipuçları

- Google Arama'nın, sayfanın ana amacını anladığından emin olmak için sayfanın asıl odağını yansıtan ana yapılandırılmış veri türünü ekleyin. Örneğin, bir sayfa esas olarak bir yemek tarifiyle ilgiliyse Yemek Tarifi yapılandırılmış verilerinin yanı sıra Video ve Yorum yapılandırılmış verilerini de içermelidir. Bu, sayfanın birden fazla arama görünümü (yemek tarifi zengin sonuçları, video arama ve yorum snippet'leri) için uygun olmasına fırsat tanır. Sayfa yalnızca Video yapılandırılmış verisi içerirse Google Arama, sayfayı bir yemek tarifi zengin sonucu olarak görüntülemesine yetecek kadar bilgi sahibi olmaz.
- Sayfanın, kullanıcılara görünen içeriği tam olarak temsil etmesini sağlamak için tüm yapılandırılmış veri öğelerinin eksiksiz olduğundan emin olun. Örneğin, birden fazla yorum eklerseniz sayfadaki kişilere görünen tüm yorumları eklediğinizden emin olun. Bir sayfanın o sayfadaki tüm yorumları işaretlememesi, Arama sonuçları sayfası görünümüne bağlı olarak tüm yorumları görmeyi bekleyen kullanıcılar için yanıltıcı olabilir.
