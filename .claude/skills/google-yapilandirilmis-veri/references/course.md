<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/course?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Kurs Listesi İçin Şema Kullanma

# Kurs listesi (`Course`) yapılandırılmış verisi

Kurs listesi yapılandırılmış verilerini kullanarak kurslarınız hakkında daha fazla bilgi sağlayabilir ve böylece potansiyel
öğrencilerin kurslarınızı Google Arama'da bulmasını sağlayabilirsiniz. Kursun adı, kimin sunduğu ve kısa bir açıklama da dahil olmak üzere ayrıntıları sağlayabilirsiniz.

## Özelliğin kullanılabilirliği

Kurs listesi zengin sonucu, Google Arama'nın sunulduğu tüm bölgelerde İngilizce olarak kullanılabilir.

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

### Tek kursla ilgili ayrıntılar sayfası

Aşağıda, tek bir kursla ilgili ayrıntıların olduğu sayfa örneği verilmiştir. Bu sayfa, `ItemList` işaretlemesini içeren bir özet sayfası ile eşlenmelidir.

```
<html>
  <head>
    <title>Introduction to Computer Science and Programming</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Introduction to Computer Science and Programming",
      "description": "Introductory CS course laying out the basics.",
      "provider": {
        "@type": "Organization",
        "name": "University of Technology - Eureka",
        "sameAs": "https://www.example.com"
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Hepsi bir arada tek sayfa

Hepsi bir arada tek sayfaya ait örneği aşağıda bulabilirsiniz:
Bu sayfa yapısı, hem liste işaretlemesini hem de aynı sayfadaki her kursun ayrıntılarını içerir.

```
<html>
  <head>
    <title>Computer Science Courses</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Course",
            "url":"https://www.example.com/courses#intro-to-cs",
            "name": "Introduction to Computer Science and Programming",
            "description": "This is an introductory CS course laying out the basics.",
            "provider": {
              "@type": "Organization",
              "name": "University of Technology - Example",
              "sameAs": "https://www.example.com"
           }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Course",
            "url":"https://www.example.com/courses#intermediate-cs",
            "name": "Intermediate Computer Science and Programming",
            "description": "This is a CS course that builds on the basics learned in the Introduction course.",
            "provider": {
              "@type": "Organization",
              "name": "University of Technology - Example",
              "sameAs": "https://www.example.com"
           }
         }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Course",
            "url":"https://www.example.com/courses#advanced-cs",
            "name": "Advanced Computer Science and Programming",
            "description": "This CS course covers advanced programming principles.",
            "provider": {
              "@type": "Organization",
              "name": "University of Technology - Eureka",
              "sameAs": "https://www.example.com"
           }
          }
        }
      ]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

Kurs listesinde görünmeye uygun olmak için bu yönergelere uymalısınız.

- İçerik yönergeleri
- Teknik yönergeler
- Bant yönergeleri
- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

### İçerik yönergeleri

- `Course` işaretlemesini yalnızca şu kurs tanımına uyan eğitim amaçlı içerikler için kullanın: Belirli bir tema ve/veya konuda ders anlatımları, dersler veya modüller içeren bir dizi veya müfredat birimi.
- Bir kurs, belirli bir tema ve/veya konuda bilgi ve/veya beceri açısından açık ve eğitici bir sonuca sahip olmalı ve bir listede yer alan öğrencilerle bir veya daha fazla eğitmen tarafından yürütülmelidir.
- "Astronomi Günü" gibi herkese açık genel bir etkinlik ve 2 dakikalık bir "Sandviç nasıl yapılır videosu" birer kurs değildir.

### Teknik yönergeler

En az üç kurs işaretlemeniz gerekir. Kurslar, ayrı bir ayrıntılar\
sayfasında veya hepsi\
bir arada sayfada olabilir.

Bant işaretlemesini bir Özet sayfaya veya hepsi bir arada sayfaya eklemelisiniz.

Her kursun geçerli ad ve sağlayıcı özellikleri olmalıdır. Örneğin, aşağıdaki adlandırma uygulamaları geçerli değildir:

- Tanıtım ifadeleri: "Dünyanın en iyi okulu"
- Kurs başlıklarında fiyat olması: "Ukulele öğrenin - yalnızca 30 $!"
- Başlık için kurs dışında bir şey kullanma, örneğin: "Bu ders ile hızlı para kazanın"
- İndirimler veya satın alma fırsatları, örneğin: "Alanlarının liderleri
sırlarını paylaşıyor - %25 indirim"

## Yapılandırılmış veri türü tanımları

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için zorunlu özellikleri eklemeniz gerekir.
İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### `Course`

En az üç kurs işaretlemek için aşağıdaki özellikleri kullanın. Kurslar, ayrı bir ayrıntılar\
sayfasında veya hepsi\
bir arada sayfada olabilir.

`Course` öğesinin tam tanımını schema.org/Course adresinde bulabilirsiniz.
Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `description` | `Text`<br>Kursla ilgili açıklama 60 karakterlik görüntü sınırı vardır. |
| `name` | `Text`<br>Kursun başlığı. |

| Önerilen özellikler |
| --- |
| `provider` | `Organization`<br>Kursun kaynak içeriğini yayınlayan kuruluş. Örneğin, UC Berkeley. |

### `ItemList`

`Course` özelliklerinin yanı sıra, listeyi belirtmek için aşağıdaki özellikleri ekleyin. Bu özellikleri bir özet sayfasına veya
hepsi bir arada sayfaya
ekleyebilirsiniz.

`ItemList` öğesinin tam tanımını schema.org/ItemList adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `itemListElement` | `ListItem`<br>Tek öğe sayfası için ek açıklama. |
| `ListItem.position` | `Integer`<br>Listedeki öğe sayfasının konum sırası. |
| `ListItem.url` | `URL`<br>Öğe sayfasının standart URL'si. Her öğenin benzersiz bir URL’si olmalıdır. |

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
