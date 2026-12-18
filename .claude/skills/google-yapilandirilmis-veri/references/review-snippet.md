<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/review-snippet?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Yorum Snippet'i (Review, AggregateRating) Yapılandırılmış Verileri

# Yorum snippet'i (`Review`,`AggregateRating`) yapılandırılmış verileri

Yorum snippet'i, genellikle çok sayıda yorumcunun birleşik değerlendirme puanlarının ortalaması olan, bir yorum web sitesindeki yorumdan veya değerlendirmeden yapılmış kısa bir alıntıdır. Google geçerli yorum veya puan işaretlemesi bulduğunda, yorumlardan ya da puanlardan gelen yıldızları ve diğer özet bilgileri içeren bir zengin snippet gösterebilir. Yorum metnine ek olarak puan, sayısal ölçekte (1-5 gibi) açıklanan bir değerlendirmedir. Yorum snippet'leri zengin sonuçlarda veya Google Bilgi Panelleri'nde gösterilebilir. Aşağıdaki özellikler için puan verebilirsiniz:

- Kitap
- Kurs listesi
- Etkinlik
- Yerel işletme (yalnızca diğer yerel işletmelerle ilgili yorumları alan siteler için; kendileriyle ilgili yorumları işleyenler için kuralları inceleyin)

- Film
- Ürün
- Yemek tarifi
- Yazılım Uygulaması

Google aşağıdaki schema.org türleriyle (ve alt türleriyle) ilgili yorumları da desteklemektedir:

- `CreativeWorkSeason`
- `CreativeWorkSeries`
- `Episode`
- `Game`
- `MediaObject`
- `MusicPlaylist`
- `MusicRecording`
- `Organization` (yalnızca diğer kuruluşlarla ilgili yorumları alan siteler için; kendileriyle ilgili yorumları işleyenler için kuralları inceleyin)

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

`Review` yapılandırılmış verilerini bir sayfaya ekleyebilmenizin birkaç yolu vardır:

- Bir basit yorum ekleyin.
- `review` özelliğini kullanarak bir yorumu başka bir schema.org türü ile iç içe yerleştirin.
- Toplam puan ekleyin. İşaretlenmiş içeriğiniz hem bir yazar hem de bir yorum tarihi içeriyorsa bireysel yorumların puanlarını çıkarabilirsiniz. Toplu yorumlar için zengin snippet'in görüntüleyeceği ortalama puanı sağlamanız gerekir.
- `aggregateRating` özelliğini kullanarak toplam puanları başka bir schema.org türü ile iç içe yerleştirin.

### Basit yorum

Basit bir yorum örneğini burada bulabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
  <title>Legal Seafood</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Review",
      "itemReviewed": {
        "@type": "Restaurant",
        "image": "https://www.example.com/seafood-restaurant.jpg",
        "name": "Legal Seafood",
        "servesCuisine": "Seafood",
        "priceRange": "$$$",
        "telephone": "1234567",
        "address" :{
          "@type": "PostalAddress",
          "streetAddress": "123 William St",
          "addressLocality": "New York",
          "addressRegion": "NY",
          "postalCode": "10038",
          "addressCountry": "US"
        }
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": 4
      },
      "author": {
        "@type": "Person",
        "name": "Bob Smith"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Washington Times"
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### İç içe yerleştirilmiş yorum

Burada, `Product` ile iç içe yerleştirilmiş bir yorum örneğini bulabilirsiniz. Örneği kopyalayıp kendi HTML sayfanıza yapıştırabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
    <title>The Catcher in the Rye</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "brand": {
        "@type": "Brand",
        "name": "Penguin Books"
      },
      "description": "The Catcher in the Rye is a classic coming-of-age story: an story of teenage alienation, capturing the human need for connection and the bewildering sense of loss as we leave childhood behind.",
      "sku": "9780241984758",
      "mpn": "925872",
      "image": "https://www.example.com/catcher-in-the-rye-book-cover.jpg",
      "name": "The Catcher in the Rye",
      "review": [{
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 5
        },
        "author": {
          "@type": "Person",
          "name": "John Doe"
        }
       },
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 1
        },
        "author": {
          "@type": "Person",
          "name": "Jane Doe"
        }
      }],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 88,
        "bestRating": 100,
        "ratingCount": 20
      },
      "offers": {
        "@type": "Offer",
        "url": "https://example.com/offers/catcher-in-the-rye",
        "priceCurrency": "USD",
        "price": 5.99,
        "priceValidUntil": "2024-11-05",
        "itemCondition": "https://schema.org/UsedCondition",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "eBay"
        }
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Toplam puan

Toplam puan örneğini burada bulabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
    <title>Legal Seafood</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "AggregateRating",
      "itemReviewed": {
        "@type": "Restaurant",
        "image": "https://www.example.com/seafood-restaurant.jpg",
        "name": "Legal Seafood",
        "servesCuisine": "Seafood",
        "telephone": "1234567",
        "address" : {
          "@type": "PostalAddress",
          "streetAddress": "123 William St",
          "addressLocality": "New York",
          "addressRegion": "NY",
          "postalCode": "10038",
          "addressCountry": "US"
        }
      },
      "ratingValue": 88,
      "bestRating": 100,
      "ratingCount": 20
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### İç içe yerleştirilmiş toplam puan

`Product` ile iç içe yerleştirilmiş bir toplam puan örneğini burada bulabilirsiniz. Örneği kopyalayıp kendi HTML sayfanıza yapıştırabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
  <title>Executive Anvil</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": "Executive Anvil",
    "image": [
      "https://example.com/photos/1x1/photo.jpg",
      "https://example.com/photos/4x3/photo.jpg",
      "https://example.com/photos/16x9/photo.jpg"
     ],
    "brand": {
      "@type": "Brand",
      "name": "ACME"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": 4.4,
      "ratingCount": 89
    },
    "offers": {
      "@type": "AggregateOffer",
      "lowPrice": 119.99,
      "highPrice": 199.99,
      "priceCurrency": "USD"
    }
  }
  </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

İçeriğinizin zengin sonuç olarak görünmeye uygun olması için bu yönergelere uyması gerekir.

- Teknik yönergeler
- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

### Teknik yönergeler

- Bir öğenin birçok kişi tarafından yapılan toplu değerlendirmesini schema.org/AggregateRating ile işaretlediğinizden emin olun. Google, toplam puanları zengin snippet'ler olarak veya belirli öğe türleri için arama sonuçlarında yanıt olarak görüntüleyebilir.
- Yorumu schema.org/Book veya schema.org/Recipe gibi farklı bir schema.org türünün işaretlemesi içine yerleştirerek ya da bir schema.org türünü `itemReviewed` özelliğinin bir değeri olarak kullanarak belirli bir ürüne veya hizmete açık bir şekilde başvuruda bulunun.
- İşaretlediğiniz yorum içeriğinin, işaretlenen sayfada kullanıcılara sunulduğundan emin olun. Sayfanın yorum içeriğine sahip olduğu kullanıcılar tarafından hemen anlaşılmalıdır. Örneğin, yorumları işaretlediyseniz kullanıcılar yorum metnini ve ilişkili puanı görebilmelidir. `AggregateRating` etiketini kullanıyorsanız kullanıcıların sayfada bu toplu puanı görebilmesi gerekir.
- Yalnızca yorum metninin ve yazarın adının bulunduğu puanları kabul etmenizi öneririz.
Zorunlu olmasa da bu yaklaşım, kullanıcılarınızın yorumu açıklayan destekleyici ayrıntıları görmelerine yardımcı olabilir.
- Bir kategori veya öğe listesi hakkında değil, belirli bir öğe hakkında yorum bilgisi sağlayın.
- Birden fazla ayrı ayrı yorum eklerseniz bu bağımsız yorumların toplam puanını da ekleyin.
- Diğer web sitelerinden yorumları veya puanları toplamayın.
- Sayfanıza veya yapılandırılmış veri işaretlemenize sahte ya da kaynağı belirtilmemiş teşvik edilen yorumlar eklemeyin. Örnekler:
  - Bir ürün veya hizmetle ilgili gerçek bir deneyime dayanmayan yorumlar
  - Teşvikin açık ve belirgin bir şekilde belirtilmediği, bir menfaat (para, indirim, kupon veya ücretsiz ürün gibi) karşılığında yazılan yorumlar
- Yorum snippet'i yerel işletmeyle veya bir kuruluşla ilgiliyse aşağıdaki ek yönergeleri uygulamanız gerekir:
  - Yorumlanan kurum veya kişi kendisiyle ilgili yorumları kontrol ediyorsa `LocalBusiness` veya diğer `Organization` yapılandırılmış verilerin olduğu sayfalarda yıldızlı yorum özelliği kullanılamaz. Örneğin, A öğesi hakkındaki bir yorum A öğesinin web sitesine doğrudan yapılandırılmış verilerinin içine veya yerleşik bir üçüncü taraf widget'i üzerinden yerleştirilmişse (örneğin, Google işletme yorumları veya Facebook yorumları widget'ı).

  - Puanlar doğrudan kullanıcılardan alınmalıdır.
  - Yerel işletmeler için puan bilgilerinin oluşturulması, seçilmesi veya derlenmesi amacıyla gerçek editörler kullanmayın.

## Yapılandırılmış veri türü tanımları

Yapılandırılmış verilerinizin arama sonuçlarında görüntülenmesi için gerekli özellikleri eklemeniz gerekir. Yapılandırılmış verilerinize daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### `Review`

`Review` öğesinin tam tanımını schema.org/Review adresinde bulabilirsiniz.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `author` | `Person` veya<br>`Organization`<br>Yorumu yazan kişi. Yorumcunun adı, geçerli bir ad olmalıdır. Örneğin, "Cumartesi'ye kadar %50 indirim" geçerli bir yorumcu adı değildir.<br>Bu alan 100 karakterden kısa olmalıdır. 100 karakterden uzunsa sayfanız yazara dayalı yorum snippet'i için uygun olmaz.<br>Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymaya dikkat edin. |
| `itemReviewed` (Yorum, iç içe yerleştirilmiş yorum değilse) | Geçerli türlerden biri<br>Hakkında yorum yapılan öğe. Ancak yorum, `review` özelliği kullanılarak başka bir schema.org türünün içine yerleştirilmişse `itemReviewed` özelliğini çıkarın (üst öğenin, yorum yapılan öğe olduğunu varsayarız).<br>Hakkında yorum yapılan öğe için geçerli türler şunlardır:<br>- `Book`<br>- `Course`<br>- `CreativeWorkSeason`<br>- `CreativeWorkSeries`<br>- `Episode`<br>- `Event`<br>- `Game`<br>- `HowTo`<br>- `LocalBusiness`<br>- `MediaObject`<br>- `Movie`<br>- `MusicPlaylist`<br>- `MusicRecording`<br>- `Organization`<br>- `Product`<br>- `Recipe`<br>- `SoftwareApplication` |
| İç içe yerleştirilmiş yorum'da `itemReviewed.name` veya üst öğe `name` | `Text`<br>Hakkında yorum yapılan öğenin adı. Yorum, `review` özelliği kullanılarak başka bir schema.org türü ile iç içe yerleştirilmişse yine de hakkında yorum yapılan öğenin `name` özelliğini sağlamanız gerekir. Örneğin:<br> |
| `reviewRating` | `Rating`<br>Bu yorumda verilen puan. Yorum, iç içe yerleştirilmiş bir `Rating` veya daha belirgin bir alt tür olabilir. En tipik alt tür, `AggregateRating` türüdür. |
| `reviewRating.ratingValue` | `Number` veya<br>`Text`<br>Öğe için sayısal kalite puanı. Bu puan; sayı, kesir veya yüzde şeklinde olabilir (ör. `4`, `60%` veya `6 / 10`).<br>Google, kesir ve yüzde ölçeğini anlar. Zira ölçek, kesirin kendisinde<br>veya yüzdede ima edilir. Sayılar için varsayılan olarak 5 puanlı bir ölçek kullanılır. Burada 1 en düşük, 5 ise en yüksek değerdir. Başka bir ölçek isterseniz `bestRating` ve `worstRating` öğelerini kullanın.<br>Ondalık sayılarda değeri belirtmek için virgül yerine nokta kullanın (ör. `4,4`<br>yerine `4.4`). Mikro veri ve RDFa'da, görünür içeriği geçersiz kılmak<br>için `content` özelliklerini kullanabilirsiniz. Böylece, yapılandırılmış<br>verilerle ilgili nokta şartını karşılarken kullanıcıya istediğiniz stil kuralını<br>gösterebilirsiniz. Örneğin:<br> |

| Önerilen özellikler |
| --- |
| `datePublished` | `Date`<br>ISO 8601 tarih biçiminde, yorumun yayınlandığı tarih. |
| `reviewRating.bestRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en yüksek değer. `bestRating` çıkarılırsa değerin 5 olduğu varsayılır. |
| `reviewRating.worstRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en düşük değer. `worstRating`<br>çıkarılırsa değerin 1 olduğu varsayılır. |

### `AggregateRating`

`AggregateRating` öğesinin tam tanımını schema.org/AggregateRating adresinde bulabilirsiniz.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `itemReviewed` (toplam puan, iç içe yerleştirilmiş toplam puan değilse) | Geçerli türlerden biri<br>Değerlendirilmekte olan öğe. Ancak toplam puan, `aggregateRating` özelliği kullanılarak başka bir schema.org türünün içine yerleştirilirse `itemReviewed` özelliğini çıkarabilirsiniz.<br>Hakkında yorum yapılan öğe için geçerli türler şunlardır:<br>- `Book`<br>- `Course`<br>- `CreativeWorkSeason`<br>- `CreativeWorkSeries`<br>- `Episode`<br>- `Event`<br>- `Game`<br>- `HowTo`<br>- `LocalBusiness`<br>- `MediaObject`<br>- `Movie`<br>- `MusicPlaylist`<br>- `MusicRecording`<br>- `Organization`<br>- `Product`<br>- `Recipe`<br>- `SoftwareApplication` |
| İç içe yerleştirilmiş toplam puan içinde `itemReviewed.name` veya üst öğe `name` | `Text`<br>Hakkında yorum yapılan öğenin adı. Yorum, `aggregateRating` özelliği kullanılarak başka bir schema.org türü ile iç içe yerleştirilmişse yine de hakkında yorum yapılan öğenin `name` özelliğini sağlamanız gerekir. Örneğin:<br> |
| `ratingCount` | `Number`<br>Sitenizdeki öğe için toplam değerlendirme sayısı. En az bir `ratingCount` veya `reviewCount` zorunludur. |
| `reviewCount` | `Number`<br>Beraberinde bir puan sağlayarak veya sağlamayarak yorum yapan kişilerin sayısını belirtir. En az bir `ratingCount` veya `reviewCount` zorunludur. |
| `ratingValue` | `Number` veya<br>`Text`<br>Öğenin kalitesi için sayı, kesir veya yüzde şeklinde sayısal bir puan kullanılarak belirlenen ortalama puan (ör. `4`, `60%` veya `6 / 10`).<br>Google, kesirler ve yüzdelerin ölçeğini anlar, çünkü bu ölçek kesirin kendisinde<br>ya da yüzdede zaten belirtilmiştir. Sayılar için varsayılan olarak 5 puanlı bir ölçek kullanılır. Burada 1 en düşük, 5 ise en yüksek değerdir. Başka bir ölçek isterseniz `bestRating` ve `worstRating` kullanın.<br>Ondalık sayılarda değeri belirtmek için virgül yerine nokta kullanın (ör. `4,4`<br>yerine `4.4`). Mikro veri ve RDFa'da, görünür içeriği geçersiz kılmak<br>için `content` özelliklerini kullanabilirsiniz. Böylece, yapılandırılmış<br>verilerle ilgili nokta şartını karşılarken kullanıcıya istediğiniz stil kuralını<br>gösterebilirsiniz. Örneğin:<br> |

| Önerilen özellikler |
| --- |
| `bestRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en yüksek değer. `bestRating` çıkarılırsa değerin 5 olduğu varsayılır. |
| `worstRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en düşük değer. `worstRating`<br>çıkarılırsa değerin 1 olduğu varsayılır. |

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
