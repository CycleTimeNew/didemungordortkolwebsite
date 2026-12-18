<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/organization?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Kuruluş Şema İşaretlemesi

# Kuruluş (`Organization`) yapılandırılmış verileri

Google Arama sonuçlarındaki satıcı bilgi paneli

Ana sayfanıza kuruluş yapılandırılmış verileri eklemeniz, Google'ın kuruluşunuzun idari ayrıntılarını daha iyi
anlamasına ve arama sonuçlarında kuruluşunuzu ayırt etmesine yardımcı olabilir. Bazı
özellikler, kuruluşunuzu diğer kuruluşlardan ayırt etmek için arka planda kullanılırken (örneğin `iso6523` ve
`naics`) diğer özellikler ise Arama sonuçlarındaki görsel öğeleri etkileyebilir
(örneğin Arama sonuçlarında ve bilgi panelinizde gösterilecek
`logo` öğesi).
Satıcıysanız satıcı bilgi panelinize ve marka\
profilinize daha fazla ayrıntı
(ör. iade politikası, adres ve
iletişim bilgileri) ekleyebilirsiniz. Zorunlu özellik yoktur. Bunun yerine
kuruluşunuzla alakalı mümkün olduğunca çok sayıda özellik eklemenizi öneririz.

## Yapılandırılmış veri ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Web sayfanız için geçerli olan tüm önerilen özellikleri ekleyin. Zorunlu özellik yoktur. İçeriğiniz için geçerli olan özellikleri eklemeniz yeterlidir. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Örnekler

### `Organization`

JSON-LD koduyla belirtilen kuruluş bilgilerinin örneğini burada bulabilirsiniz.

```
<html>
  <head>
    <title>About Us</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "url": "https://www.example.com",
      "sameAs": ["https://example.net/profile/example1234", "https://example.org/example1234"],
      "logo": "https://www.example.com/images/logo.png",
      "name": "Example Corporation",
      "description": "The example corporation is well-known for producing high-quality widgets",
      "email": "contact@example.com",
      "telephone": "+47-99-999-9999",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rue Improbable 99",
        "addressLocality": "Paris",
        "addressCountry": "FR",
        "addressRegion": "Ile-de-France",
        "postalCode": "75001"
      },
      "vatID": "FR12345678901",
      "iso6523Code": "0199:724500PMK2A2M1SQQ228"
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Kargo ve iade politikası olan `OnlineStore` (`Organization` alt türü)

Aşağıda, JSON-LD kodunda hem kargo politikası hem de iade politikası içeren bir online mağaza örneği verilmiştir.

Satıcı düzeyindeki standart iade politikalarıyla ilgili daha fazla örnek ve ayrıntılı bilgi için ayrı Satıcı iade politikası işaretlemesi belgelerini inceleyin.

```
<html>
  <head>
    <title>About Us</title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "OnlineStore",
        "name": "Example Online Store",
        "url": "https://www.example.com",
        "sameAs": [
          "https://example.net/profile/example12",
          "https://example.org/@example34"
        ],
        "logo": "https://www.example.com/assets/images/logo.png",
        "contactPoint": {
          "contactType": "Customer Service",
          "email": "support@example.com",
          "telephone": "+47-99-999-9900"
        },
        "vatID": "FR12345678901",
        "iso6523Code": "0199:724500PMK2A2M1SQQ228",
        "hasShippingService": [
          {
            "@type": "ShippingService",
            "name": "shipping to CH and FR",
            "description": "Shipping to CH 5% of order value, shipping to FR always free",
            "fulfillmentType": "FulfillmentTypeDelivery",
            "shippingConditions": [
              {
                "@type": "ShippingConditions",
                "shippingOrigin": {
                  "@type": "DefinedRegion",
                  "addressCountry": "FR"
                },
                "shippingDestination": {
                  "@type": "DefinedRegion",
                  "addressCountry": "CH"
                },
                "shippingRate": {
                  "@type": "ShippingRateSettings",
                  "orderPercentage": "0.05"
                }
              },
              {
                "@type": "ShippingConditions",
                "shippingOrigin": {
                  "@type": "DefinedRegion",
                  "addressCountry": "FR"
                },
                "shippingDestination": {
                  "@type": "DefinedRegion",
                  "addressCountry": "FR"
                },
                "shippingRate": {
                  "@type": "MonetaryAmount",
                  "value": "0",
                  "currency": "EUR"
                }
              }
            ]
          }
        ],
        "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": [
            "FR",
            "CH"
          ],
          "returnPolicyCountry": "FR",
          "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
          "merchantReturnDays": 60,
          "returnMethod": "https://schema.org/ReturnByMail",
          "returnFees": "https://schema.org/FreeReturn",
          "refundType": "https://schema.org/FullRefund"
        }
        // Other Organization-level properties
        // ...
      }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

Yapılandırılmış verilerin Google Arama sonuçlarına dahil edilmeye uygun olması için bu yönergeleri uygulamanız gerekir.

- Teknik yönergeler
- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

### Teknik yönergeler

Bu bilgileri ana sayfanıza veya kuruluşunuzu açıklayan tek bir sayfaya (örneğin, _Hakkımızda_ sayfası) yerleştirmenizi öneririz. Bunları sitenizin her sayfasına eklemenize
gerek yoktur.

`Organization` öğesinin en spesifik ve kuruluşunuza uygun schema.org alt
türünü kullanmanızı öneririz. Örneğin, bir e-ticaret siteniz varsa `OnlineBusiness` yerine
`OnlineStore` alt türünü
kullanmanızı öneririz.
Siteniz yerel bir işletmeyle ilgiliyse (örneğin, restoran veya fiziksel mağaza) idari ayrıntılarınızı
`LocalBusiness` öğesinin en spesifik alt türlerini
kullanarak sağlamanızı ve bu kılavuzda önerilen alanlara
ek olarak yerel işletme için zorunlu ve önerilen alanları
kullanmanızı öneririz.

## Yapılandırılmış veri türü tanımları

Google, `Organization` öğesinin aşağıdaki
özelliklerini tanır.
Web sayfanız için geçerli olan, önerilen özelliklerden ne kadar çok eklerseniz Google, sayfanızı o kadar iyi anlar. Zorunlu özellik yoktur. Kuruluşunuz için geçerli olan özellikleri eklemeniz yeterlidir.

| Önerilen özellikler |
| --- |
| `address` | `PostalAddress`<br>Varsa kuruluşunuzun adresi (fiziksel adres veya posta adresi). Ülkeniz için geçerli olan tüm özellikleri ekleyin. Sağladığınız özellikler ne kadar fazla olursa kullanıcılar için sonucun kalitesi de o kadar yüksek olur.<br>Birden fazla şehir, eyalet veya ülkede yeriniz varsa birden fazla adres girebilirsiniz.<br>Örneğin:<br> |
| `address.addressCountry` | `Text`<br>İki harfli ISO 3166-1 alfa-2 ülke kodu ile belirtilen, posta adresinizin bulunduğu ülke. |
| `address.addressLocality` | `Text`<br>Posta adresinizin bulunduğu şehir. |
| `address.addressRegion` | `Text`<br>Varsa posta adresinizin bulunduğu bölge. Örneğin, bu bir eyalet olabilir. |
| `address.postalCode` | `Text`<br>Adresinizin posta kodu. |
| `address.streetAddress` | `Text`<br>Posta adresinizin bulunduğu açık adres. |
| `alternateName` | `Text`<br>Varsa kuruluşunuzun yaygın olarak kullandığı başka bir ad. |
| `contactPoint` | `ContactPoint`<br>Varsa kullanıcıların işletmenizle iletişime geçebileceği en iyi yöntem. Google'ın önerdiği en iyi uygulamaları izleyerek kullanıcılarınıza sunulan tüm destek yöntemlerini ekleyin. Örneğin:<br> |
| `contactPoint.email` | `Text`<br>Varsa işletmenizle iletişim kurulabilen e-posta adresi.<br>`LocalBusiness` türü kullanıyorsanız kuruluşunuzla iletişime geçilebilecek birden fazla yöntem belirtmek için `contactPoint` kullanmadan önce `LocalBusiness` düzeyinde birincil e-posta adresi belirtin. |
| `contactPoint.telephone` | `Text`<br>Varsa işletmenizle iletişim kurulabilen telefon numarası.<br>Telefon numarasına ülke kodunu ve alan kodunu eklediğinizden emin olun.<br>`LocalBusiness` türü kullanıyorsanız kuruluşunuzla iletişime geçilebilecek birden fazla yöntem belirtmek için `contactPoint` kullanmadan önce `LocalBusiness` düzeyinde birincil telefon numarası belirtin. |
| `description` | `Text`<br>Varsa kuruluşunuzun ayrıntılı açıklaması. |
| `duns` | `Text`<br>Varsa `Organization` öğesini tanımlamak için kullanılan Dun & Bradstreet DUNS numarası. Bunun yerine, `0060:` önekiyle `iso6523Code` alanını kullanmanızı öneririz. |
| `email` | `Text`<br>Varsa işletmenizle iletişim kurulabilen e-posta adresi. |
| `foundingDate` | `Date`<br>Varsa ISO 8601 tarih biçiminde belirtilen, `Organization` kuruluş tarihi. |
| `globalLocationNumber` | `Text`<br>Varsa `Organization` konumunu tanımlayan GS1 Küresel Konum Numarası. |
| `hasMerchantReturnPolicy` | Tekrarlanan `MerchantReturnPolicy`<br>Varsa `Organization` ile ilişkili iade politikası. `MerchantReturnPolicy`<br>için zorunlu ve isteğe bağlı özellikler hakkında<br>ayrıntılı bilgi edinmek istiyorsanız Satıcı iade politikası işaretlemesi konusuna bakın. |
| `hasMemberProgram` | Tekrarlanan `MemberProgram`<br>Varsa sunduğunuz bir üye (bağlılık) programı.<br>`MemberProgram` için zorunlu ve isteğe bağlı özellikler hakkında ayrıntılı bilgi edinmek istiyorsanız Üye programı işaretlemesi konusuna bakın. |
| `hasShippingService` | Tekrarlanan `ShippingService`<br>Varsa `Organization` ile ilişkili kargo politikası. `ShippingService`<br>için zorunlu ve isteğe bağlı özellikler hakkında<br>ayrıntılı bilgi edinmek istiyorsanız Satıcı kargo politikası işaretlemesi konusuna bakın. |
| `iso6523Code` | `Text`<br>Varsa kuruluşunuzun ISO 6523 tanımlayıcısı.<br>ISO 6523 tanımlayıcısının ilk bölümü, kullanılan tanımlama şemasının belirtildiği bir `ICD` (Uluslararası Kod Tanımlayıcı) öğesidir.<br>İkinci bölüm ise asıl tanımlayıcıdır. ICD'yi ve tanımlayıcıyı, iki nokta üst üste karakteri (`U+003A`) ile ayırmanızı öneririz. Yaygın kullanılan ICD değerleri şunlardır:<br>- `0060`: Dun & Bradstreet Veri Evrensel Numaralandırma Sistemi (DUNS)<br>- `0088`: GS1 Küresel Konum Numarası (GLN)<br>- `0199`: Yasal Tüzel Kişi Tanımlayıcı (LEI) |
| `legalName` | `Text`<br>Varsa kayıtlı, `name` özelliğinden farklı olan `Organization` yasal adınız. |
| `leiCode` | `Text`<br>Varsa `Organization` için ISO 17442'de belirtilen tanımlayıcı.<br>Bunun yerine, `0199:` önekiyle `iso6523Code` alanını kullanmanızı öneririz. |
| `logo` | `URL` veya `ImageObject`<br>Varsa kuruluşunuzu temsil eden bir logo. Bu özelliği eklemek, Google'ın hangi logoyu göstermek istediğinizi (ör. Arama sonuçlarında ve bilgi panellerinde) daha iyi anlamasına yardımcı olabilir.<br>Resim kuralları:<br>- Resim en az 112x112 piksel olmalıdır.<br>- Resim URL'si taranıp dizine eklenebilmelidir.<br>- Resim dosyası biçimi Google Görseller tarafından desteklenmelidir.<br>- Resmin tamamen beyaz bir arka planda beklediğiniz şekilde göründüğünden emin olun (örneğin, beyaz veya gri ağırlıklı bir logo, beyaz arka plan üzerinde beklendiği gibi görünmeyebilir).<br>`ImageObject` türünü kullanırsanız `URL` türü ile aynı kurallara uyan geçerli bir `contentUrl` özelliğine ya da `url` özelliğine sahip olduğundan emin olun. |
| `naics` | `Text`<br>Varsa `Organization` için Kuzey Amerika Endüstri Sınıflandırma Sistemi (NAICS) kodu. |
| `name` | `Text`<br>Kuruluşunuzun adı. Site adınız için kullandığınız<br>`name` ve `alternateName` değerlerini kullanın. |
| `numberOfEmployees` | `QuantitativeValue`<br>Varsa `Organization` bünyesindeki çalışan sayısı.<br>Belirli bir çalışan sayısını gösteren örnek:<br><br>Belirli bir aralıktaki çalışan sayısını gösteren örnek:<br> |
| `sameAs` | `URL`<br>Varsa kuruluşunuzla ilgili ek bilgilerin bulunduğu başka bir web sitesindeki sayfanın URL'si. Örneğin, kuruluşunuzun bir sosyal medya veya yorum sitesindeki profil sayfasına yönlendiren URL. Birden fazla `sameAs` URL'si sağlayabilirsiniz. |
| `taxID` | `Text`<br>Varsa `Organization` ile ilişkili vergi numarası. `taxID` değerinin,<br>`address` alanında belirttiğiniz ülkeyle eşleştiğinden emin olun. |
| `telephone` | `Text`<br>Varsa müşteriler için birincil iletişim yöntemi olarak kullanılacak bir işletme telefon numarası.<br>Telefon numarasına ülke kodunu ve alan kodunu eklediğinizden emin olun. |
| `url` | `URL`<br>Varsa kuruluşunuza ait web sitesinin URL'si. Bu bilgi, Google'ın kuruluşunuzu benzersiz<br>bir şekilde tanımlamasına yardımcı olur. |
| `vatID` | `Text`<br>Ülkeniz ve işletmeniz için geçerliyse `Organization` ile ilişkili KDV (Katma Değer<br>Vergisi) kimlik numarası. Bu bilgi, kullanıcılar için önemli bir güven işaretidir (örneğin, kullanıcılar<br>herkese açık KDV kayıtlarında işletmenizi inceleyebilir). |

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
