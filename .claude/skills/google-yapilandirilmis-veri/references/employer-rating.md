<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/employer-rating?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# İşveren Puanı (EmployerAggregateRating) Yapılandırılmış Verileri

# İşveren toplu puanı (`EmployerAggregateRating`) yapılandırılmış verileri

Sitenizde kullanıcıların işe alım yapan kuruluşlara verdikleri puanlar yayınlanıyorsa `EmployerAggregateRating` yapılandırılmış verilerini ekleyin.
`EmployerAggregateRating`, işe alım yapan bir kuruluşun çok sayıda kullanıcıdan aldığı puanlardan derlenen değerlendirmedir. `EmployerAggregateRating` eklendiğinde, iş arayanlar işe alım yapan kuruluşların puanlarını görebilirler. Bu puanlar, iş seçerken kendilerine yardımcı olur. Ayrıca Google'daki zenginleştirilmiş iş arama deneyiminde markanın kolay görünen bir yere yerleştirilmesini sağlar.

## Örnek

JSON-LD kodundaki bir `EmployerAggregateRating` örneğini burada bulabilirsiniz:

```
<html>
  <head>
    <title>World's Best Coffee Shop</title>
    <script type="application/ld+json">
    {
      "@context" : "https://schema.org/",
      "@type": "EmployerAggregateRating",
      "itemReviewed": {
        "@type": "Organization",
        "name" : "World's Best Coffee Shop",
        "sameAs" : "https://example.com"
      },
      "ratingValue": 91,
      "bestRating": 100,
      "worstRating": 1,
      "ratingCount" : "10561"
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yapılandırılmış veri ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Zorunlu özellikleri ekleyin. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Yönergeler

Google iş arama deneyiminde görünmeye uygun olmak için bu yönergelere uymalısınız.

- Teknik yönergeler
- İçerik yönergeleri
- Zenginleştirilmiş arama kalitesi yönergeleri
- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

### Teknik yönergeler

- Kullanıcıların, `EmployerAggregateRating` yapılandırılmış verilerini eklediğiniz sayfadan puanlara ulaşabildiğinden emin olun. Sayfanın puanlama içeriğine sahip olduğu kullanıcılar tarafından hemen anlaşılmalıdır.
- Bir kategori veya öğe listesiyle ilgili değil, işe alım yapan belirli bir kuruluşla ilgili puan bilgileri sağlayın. Örneğin, “çalışılacak en iyi 10 yer” ve “teknoloji şirketleri”, işe alım yapan belirli kuruluşlar değildir.
- Varsayılan olarak, Google sitenizin 5 puanlı bir ölçek kullandığını, burada en iyi puanın 5, en kötünün ise 1 olduğunu düşünür. Ancak istediğiniz herhangi bir ölçeği kullanabilirsiniz. Farklı bir ölçek kullanırsanız en iyi ve en kötü puanları belirttiğinizde Google bunları 5 yıldızlı sisteme göre ölçeklendirir.

### İçerik yönergeleri

- Kullanıcılar kendi puanlarını sitenizde yayınlayabilmeli ve sitenizde bu kullanıcı puanları sunulmalıdır.
- Puan sayısı, kullanıcıların verdiği gerçek puanları yansıtmalıdır.
- Toplam puan, verilen puanlardan doğru bir şekilde elde edilmelidir.

## Yapılandırılmış veri türü tanımları

Bu bölümde işveren toplu puanlarıyla ilgili yapılandırılmış veri türleri açıklanmaktadır. İçeriğinizin geliştirilmiş arama sonuçlarında görüntülenmeye uygun olması için zorunlu özellikleri eklemeniz gerekir.

### `EmployerAggregateRating`

`EmployerAggregateRating` öğesinin tam tanımını schema.org/EmployerAggregateRating adresinde bulabilirsiniz.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `itemReviewed` | `Organization`<br>Puan verilen kuruluş. `itemReviewed` özelliği, derecelendirilen şirketi temsil eden bir schema.org/Organization sayfasına yönlendirmelidir.<br>Örneğin:<br> |
| `ratingCount` | `Number`<br>Sitenizde kuruluşa verilen toplam puan sayısı. En az bir `ratingCount` veya `reviewCount` zorunludur. |
| `ratingValue` | `Number` veya<br>`Text`<br>Öğe için sayısal kalite puanı. Bu puan; sayı, kesir veya yüzde şeklinde olabilir (ör. "4", "%60" veya "6/10").<br>Google, kesir ve yüzde ölçeğini anlar. Zira ölçek, kesirin kendisinde veya yüzdede ima edilir. Sayılar için varsayılan olarak 5 puanlı bir ölçek kullanılır. Burada 1 en düşük, 5 ise en yüksek değerdir. Başka bir ölçek isterseniz `bestRating` ve `worstRating` kullanın. |
| `reviewCount` | `Number`<br>Beraberinde bir puan sağlayarak veya sağlamayarak yorum yapan kişilerin sayısını belirtir. En az bir `ratingCount` veya `reviewCount` zorunludur. |

| Önerilen özellikler |
| --- |
| `bestRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en yüksek değer. `bestRating` çıkarılırsa değerin 5 olduğu varsayılır. |
| `worstRating` | `Number`<br>Bu derecelendirme sisteminde izin verilen en düşük değer. `worstRating`<br>çıkarılırsa değerin 1 olduğu varsayılır. |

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
