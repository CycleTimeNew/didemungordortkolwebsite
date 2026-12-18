<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/software-app?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Yazılım Uygulaması (SoftwareApplication) Şeması

# Yazılım uygulaması (`SoftwareApplication`) yapılandırılmış verileri

Google arama sonuçlarında uygulamanızın ayrıntılarını daha iyi görüntülemek için bir web sayfasının gövdesine eklenen işaretleme yazılımı uygulama bilgileri.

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

JSON-LDRDFaMikro veri

Bir JSON-LD yazılım uygulaması örneğini burada bulabilirsiniz:

```
<html>
  <head>
    <title>Angry Birds</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Angry Birds",
      "operatingSystem": "ANDROID",
      "applicationCategory": "GameApplication",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 4.6,
        "ratingCount": 8864
      },
      "offers": {
        "@type": "Offer",
        "price": 1.00,
        "priceCurrency": "USD"
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Bir RDFa yazılım uygulaması örneğini burada bulabilirsiniz:

Bir mikro veri yazılım uygulaması örneğini burada bulabilirsiniz:

## Yönergeler

Uygulamanızın zengin sonuç olarak görünmeye uygun olması için bu yönergelere uymanız gerekir.

- Arama'nın Temel Özellikleri
- Yapılandırılmış verilerle ilgili genel yönergeler

## Yapılandırılmış veri türü tanımları

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için gereken özellikleri eklemeniz gerekir.
İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### `SoftwareApplication`

`SoftwareApplication` öğesinin tam tanımını schema.org/SoftwareApplication adresinde bulabilirsiniz.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Uygulamanın adı. |
| `offers.price` | `Offer`<br>Uygulamayı satmak için bir teklif. Geliştiriciler için `offers`, uygulamayı içeren pazarları belirtebilir. Pazarlar için belirli bir uygulama örneğine ait uygulamanın fiyatını belirtirken `offers` kullanın.<br>Uygulama ücretsiz olarak kullanılıyorsa `offers.price` öğesini `0` olarak ayarlayın. Örneğin:<br> <br><br>Uygulamanın fiyatı 0'dan büyükse `offers.priceCurrency` özelliğini de eklemenizi öneririz (eklemezseniz Google doğru para birimini bulmaya çalışır).<br>Örneğin:<br> <br> |
| Puan veya yorum | Uygulamanın puanı veya yorumu. Aşağıdaki özelliklerden birini eklemelisiniz:

|     |     |
| --- | --- |
| `aggregateRating` | `AggregateRating`<br>Uygulamanın ortalama yorum puanı. yorum snippet'i yönergelerini uygulayın ve hem zorunlu hem de önerilen AggregateRating özelliklerine uyun. |
| `review` | `Review`<br>Uygulamanın tek bir yorumu. yorum snippet'i yönergelerini uygulayın ve hem zorunlu hem de önerilen yorum özelliklerine uyun. | |

| Önerilen özellikler |
| --- |
| `applicationCategory` | `Text`<br>Uygulamanın türü (örneğin, `BusinessApplication` veya `GameApplication`). Değer, desteklenen bir uygulama türü olmalıdır.<br>**Desteklenen uygulama türlerinin listesi**<br>- `GameApplication`<br>- `SocialNetworkingApplication`<br>- `TravelApplication`<br>- `ShoppingApplication`<br>- `SportsApplication`<br>- `LifestyleApplication`<br>- `BusinessApplication`<br>- `DesignApplication`<br>- `DeveloperApplication`<br>- `DriverApplication`<br>- `EducationalApplication`<br>- `HealthApplication`<br>- `FinanceApplication`<br>- `SecurityApplication`<br>- `BrowserApplication`<br>- `CommunicationApplication`<br>- `DesktopEnhancementApplication`<br>- `EntertainmentApplication`<br>- `MultimediaApplication`<br>- `HomeApplication`<br>- `UtilitiesApplication`<br>- `ReferenceApplication` |
| `operatingSystem` | `Text`<br>Uygulamayı kullanmak için gereken işletim sistemi (örneğin, `Windows 7`, `OSX 10.6`, `Android 1.6`) |

### Uygulama alt türleri için genişletilmiş özellikler

Google, mobil uygulamalar ve web uygulamaları için `MobileApplication` ve `WebApplication\
` özelliklerini de destekler.

Google, yalnızca `VideoGame` türüne sahip yazılım uygulamaları için zengin sonuç göstermez.
Yazılım uygulamanızın zengin sonuç olarak görüntülenmeye uygun olduğundan emin olmak için `VideoGame` türünü başka bir türle birlikte yazın. Örneğin:

```
{
  "@context": "https://schema.org",
  "@type": ["VideoGame", "MobileApplication"],
  ....
}
```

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
