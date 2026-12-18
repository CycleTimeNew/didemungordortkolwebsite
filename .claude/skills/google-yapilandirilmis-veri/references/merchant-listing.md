<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Satıcı Ürün Listeleme Yapılandırılmış Verilerini Ekleme

# Satıcı ürün listeleme deneyimi (`Product`,`Offer`) yapılandırılmış verileri

`Product` işaretlemesi eklediğiniz sayfanız; alışveriş bilgi paneli, Google Görseller, popüler
ürün sonuçları ve ürün snippet'leri dahil olmak üzere Google Arama'daki satıcı
ürün listeleme deneyimlerinde gösterilmeye uygun olabilir. Satıcı ürün listelemeleri;
fiyat, stok durumu, kargo ve iade bilgileri gibi bir ürünle ilgili daha spesifik verileri
vurgulayabilir.

Bu kılavuzda, satıcı ürün listelemeleri için `Product` yapılandırılmış veri şartlarından
bahsedilmektedir. Hangi işaretlemeyi kullanacağınızdan emin değilseniz
`Product` işaretlemesine giriş makalemizi okuyun.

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

Aşağıdaki örneklerde, farklı durumlarda web sayfalarınıza yapılandırılmış verilerin nasıl ekleneceği gösterilmektedir.

### Teklif içeren ürün sayfası

Ürün satan ve ürün yorumları içeren bir ürün sayfası örneği aşağıda verilmiştir.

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
      "description": "Sleeker than ACME's Classic Anvil, the Executive Anvil is perfect for the business traveler looking for something to drop from a height.",
      "sku": "0446310786",
      "mpn": "925872",
      "brand": {
        "@type": "Brand",
        "name": "ACME"
      },
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 4,
          "bestRating": 5
        },
        "author": {
          "@type": "Person",
          "name": "Fred Benson"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 4.4,
        "reviewCount": 89
      },
      "offers": {
        "@type": "Offer",
        "url": "https://example.com/anvil",
        "priceCurrency": "USD",
        "price": 119.99,
        "priceValidUntil": "2024-11-20",
        "itemCondition": "https://schema.org/UsedCondition",
        "availability": "https://schema.org/InStock"
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Fiyatlandırma

Google üç fiyat türünü tanır:

Etkin fiyatÜrünün şu anda satıldığı fiyat.Üstü çizili fiyatİndirim sırasında gösterilen, ürünün normalde satıldığı daha yüksek fiyatı. Bu fiyat,
indirim uygulanan etkin fiyata dikkat çekmek için üstü çizili olarak gösterilebilir.Üye fiyatıÜrünün belirli bir bağlılık programının üyesine sunulduğu fiyat.

Bu fiyatlar, `Offer` nesnesi altındaki fiyat spesifikasyonları kullanılarak kodlanır (teklif
düzeyinde de kodlanabilen etkin fiyat hariç). İlgili fiyat spesifikasyonları,
`priceType` ve `validForMemberTier` fiyat spesifikasyonu özellikleriyle tanımlanır.
Bu özellikler birlikte kullanılmamalıdır:

- Etkin fiyatlarda `priceType` veya `validForMemberTier` özelliği
bulunmaz.
- Üstü çizili fiyatlar, `priceType` özelliğini `StrikethroughPrice`
değerine ayarlar (geçiş dönemi için `ListPrice` değerine
de izin verilir) ve `validForMemberTier` özelliğini içeremez.
- Üye fiyatları `validForMemberTier` özelliğiyle işaretlenir ve `priceType` özelliğini
içeremez.

Bu özelliklerin her ikisini de içeren fiyat spesifikasyonları yoksayılır.

### Etkin fiyat

JSON-LD'de etkin fiyatı kodlamaya ilişkin iki örneği aşağıda bulabilirsiniz. `price` özelliğini kullanarak etkin
fiyatı aşağıdaki gibi belirtebilirsiniz:

Etkin fiyatı belirtmek için `priceSpecification` özelliği de
kullanılabilir.

### İndirimli fiyatlandırma

Aşağıdaki örnekte indirimli fiyata sahip bir ürün gösterilmektedir. Üstü çizili orijinal fiyatla birlikte ikinci bir fiyat sağladığınızda ve bu fiyatı `https://schema.org/StrikethroughPrice` değerinde `priceType` özelliği ile işaretlediğinizde geçerli etkin fiyat otomatik olarak indirimli fiyat olur. Etkin fiyatı `priceType` özelliğiyle
işaretlemeyin.

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Nice trinket",
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/trinket_offer",
    "price": 10.00,
    "priceCurrency": "GBP",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "priceType": "https://schema.org/StrikethroughPrice",
      "price": 15.00,
      "priceCurrency": "GBP"
    }
  }
}
```

Alternatif olarak indirimli fiyatı ve üstü çizili fiyatı belirtmek için iki `UnitPriceSpecification`
nesnesi kullanabilirsiniz:

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Nice trinket",
  "offers": {
    "@type": "Offer",
    "priceSpecification": [
      {
        "@type": "UnitPriceSpecification",
        "price": 10.00,
        "priceCurrency": "GBP"
      },
      {
        "@type": "UnitPriceSpecification",
        "priceType": "https://schema.org/StrikethroughPrice",
        "price": 15.00,
        "priceCurrency": "GBP"
      }
    ]
  }
}
```

### İndirim süresi

İndirimli fiyatın geçerli olduğu dönemi belirtmek için aşağıdaki schema.org mülklerini ISO 8601 biçiminde (ör. `2025-12-31T23:59:59+01:00`) kullanın:

- **Başlangıç tarihi ve saati:**`validFrom` mülkünü kullanın.
- **Bitiş tarihi ve saati:**`validThrough` _veya_`priceValidUntil` mülkünü kullanın.

#### En iyi uygulamalar:

- İndirim dönemini net bir şekilde tanımlamak için hem başlangıç hem de bitiş tarihini/saatini belirtin.
- Başlangıç tarihi/saatinin (`validFrom` özelliğinden) bitiş tarihi/saatinden (`validThrough` veya `priceValidUntil` özelliğinden) önce veya bitiş tarihi/saatiyle aynı olduğundan emin olun.
- Google sistemlerinde doğruluğu sağlamak için saat ve saat dilimini ISO 8601 biçiminde eklemenizi öneririz.

#### Özelliklerin yerleştirileceği yerler:

- **`Offer` düğümünde:**`validFrom` özelliğini (`validThrough` veya `priceValidUntil` özelliği) doğrudan `Offer` düğümüne ekleyebilirsiniz. Bu tarihler, `Offer` düğümündeki `price` özelliği mevcut etkin indirimli fiyatı temsil ettiğinde geçerlidir.

- **`PriceSpecification` düğümünde:** İndirimli fiyat bir `PriceSpecification` düğümünde (genellikle `StrikethroughPrice` değeri de mevcutken `priceType` özelliği olmayan bir düğüm) tanımlanmışsa `validFrom` ve `validThrough` özelliklerini söz konusu `PriceSpecification` düğümüne ekleyin. `priceValidUntil` özelliğinin `PriceSpecification` türü için geçerli olmadığını unutmayın.

Aşağıdaki örnekte indirimli fiyata sahip bir ürün gösterilmektedir. `Offer` düğümündeki `price` özelliği indirimli fiyatı içerdiğinden süre özellikleri, `Offer` düğümüne eklenir.

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Nice trinket",
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/trinket_offer",
    "price": 10.00,
    "priceCurrency": "GBP",
    "validFrom": "2025-11-20T08:00:00+00:00",
    "priceValidUntil": "2025-11-30T23:59:59+00:00",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "priceType": "https://schema.org/StrikethroughPrice",
      "price": 15.00,
      "priceCurrency": "GBP"
    }
  }
}
```

Alternatif olarak indirimli fiyatı ve üstü çizili fiyatı belirtmek için iki `UnitPriceSpecification` nesnesi kullanabilirsiniz: Süre özellikleri, indirimli fiyatı içeren `UnitPriceSpecification` nesnesine eklenir:

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Nice trinket",
  "offers": {
    "@type": "Offer",
    "priceSpecification": [
      {
        "@type": "UnitPriceSpecification",
        "price": 10.00,
        "priceCurrency": "GBP",
        "validFrom": "2025-11-20T08:00:00+00:00",
        "validThrough": "2025-11-30T23:59:59+00:00"
      },
      {
        "@type": "UnitPriceSpecification",
        "priceType": "https://schema.org/StrikethroughPrice",
        "price": 15.00,
        "priceCurrency": "GBP"
      }
    ]
  }
}
```

### Üyelere özel fiyatlar

Üye fiyatını kodlamaya ilişkin dört örneği aşağıda bulabilirsiniz. İlk örnekte etkin fiyat, teklif düzeyinde
`price` özelliğiyle belirtilirken üye fiyatı, `validForMemberTier` özelliğiyle işaretlenmiş
bir fiyat spesifikasyonunda
verilmiştir:

İkinci örnekte hem etkin fiyat hem de fiyat spesifikasyonlarıyla kodlanmış üye fiyatı
gösterilmektedir:

Üçüncü örnekte tek bir teklifte indirimli fiyat, üstü çizili fiyat ve çeşitli bağlılık programı katmanlarındaki
üye fiyatlarının nasıl kodlanacağı gösterilmektedir:

Etkin fiyat, ilk örnekte gösterildiği gibi teklif düzeyinde de kodlanabilir.

Dördüncü örnekteki üye fiyatı spesifikasyonu, üye fiyatı yerine üyelik puanlarını
göstermektedir:

### Birim fiyatlandırma ölçüleri içeren fiyatlandırma

Genellikle 100 ml'nin katları halinde satılan bir ürünün 200 ml fiyatının nasıl belirtileceğine dair bir örneği aşağıda
bulabilirsiniz. Örneğin, 200 ml'lik bir parfüm satıyorsanız müşterilere parfümün 100 ml'sinin fiyatını gösterebilirsiniz. Aşağıdaki örnekte, parfümün 100 ml'sinin 100 € olduğu belirtilmiştir. Bu da
200 ml'lik bir parfüm şişesinin 200 € olacağı anlamına gelir. Bu fiyatlandırma şekli; hacim, uzunluk veya ağırlık ölçülerine göre satılan ürünler için özellikle AB, Yeni Zelanda ve Avustralya'da önemlidir.

Birim fiyatlandırma\
ölçüsü ve birim fiyatlandırma baz ölçüsü mevcut olduğunda etkin fiyatı `UnitPriceSpecification` içinde
belirtin ve birim fiyatlandırmayı
sağlamak için `referenceQuantity` özelliğini
kullanın.

### Gönderim ayrıntıları

Kargo ayrıntılarına sahip ürün sayfası örneğini aşağıda bulabilirsiniz. Bu örnek, ABD'de yaşayan tüm kullanıcılar için $3.49 tutarında kargo ücreti oluşturur. Daha fazla örnek için Kargo bölümünü inceleyin.

JSON-LDRDFaMikro veri

```
 <html>
  <head>
    <title>Nice trinket</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "sku": "trinket-12345",
      "gtin14": "00012345600012",
      "image": [
        "https://example.com/photos/16x9/trinket.jpg",
        "https://example.com/photos/4x3/trinket.jpg",
        "https://example.com/photos/1x1/trinket.jpg"
      ],
      "name": "Nice trinket",
      "description": "Trinket with clean lines",
      "brand": {
        "@type": "Brand",
        "name": "MyBrand"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/trinket_offer",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "price": 39.99,
        "priceCurrency": "USD",
        "priceValidUntil": "2024-11-20",
        "shippingDetails": {
          "@type": "OfferShippingDetails",
          "shippingRate": {
            "@type": "MonetaryAmount",
            "value": 3.49,
            "currency": "USD"
          },
          "shippingDestination": {
            "@type": "DefinedRegion",
            "addressCountry": "US"
          },
          "deliveryTime": {
            "@type": "ShippingDeliveryTime",
            "handlingTime": {
              "@type": "QuantitativeValue",
              "minValue": 0,
              "maxValue": 1,
              "unitCode": "DAY"
            },
            "transitTime": {
              "@type": "QuantitativeValue",
              "minValue": 1,
              "maxValue": 5,
              "unitCode": "DAY"
            }
          }
        }
      },
      "review": {
        "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": 4,
            "bestRating": 5
          },
          "author": {
            "@type": "Person",
            "name": "Fred Benson"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": 4.4,
          "reviewCount": 89
        }
      }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Ücretsiz kargo

ABD'nin New York eyaletindeki alıcılara ücretsiz kargo sağlamaya ilişkin bir örneği aşağıda bulabilirsiniz.

### İade ayrıntıları

İade ayrıntılarına sahip bir ürün sayfası örneğini aşağıda bulabilirsiniz. İşaretleme, İsviçre'de satılan ürünlerin
60 gün içinde postayla iade edilmesini gerektiren ve iade ücretinin 3,49 İsviçre frangı olduğu iade
politikasıyla uyumludur.

```
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "sku": "trinket-12345",
      "gtin14": "00012345600012",
      "image": [
        "https://example.com/photos/16x9/trinket.jpg",
        "https://example.com/photos/4x3/trinket.jpg",
        "https://example.com/photos/1x1/trinket.jpg"
      ],
      "name": "Nice trinket",
      "description": "Trinket with clean lines",
      "brand": {
        "@type": "Brand",
        "name": "MyBrand"
      },
      "offers": {
        "@type": "Offer",
        "url": "https://www.example.com/trinket_offer",
        "itemCondition": "https://schema.org/NewCondition",
        "availability": "https://schema.org/InStock",
        "priceSpecification": {
          "@type": "PriceSpecification",
          "price": 39.99,
          "priceCurrency": "CHF"
        },
        "hasMerchantReturnPolicy": {
          "@type": "MerchantReturnPolicy",
          "applicableCountry": "CH",
          "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
          "merchantReturnDays": 60,
          "returnMethod": "https://schema.org/ReturnByMail",
          "returnFees": "https://schema.org/ReturnShippingFees",
          "returnShippingFeesAmount": {
            "@type": "MonetaryAmount",
            "value": 3.49,
            "currency": "CHF"
          }
        }
      }
    }

```

### Sertifikalar

Aşağıdaki örneklerde, yapılandırılmış veri kullanarak sertifika bilgilerinin nasıl belirtileceği gösterilmektedir.
İlk örnekte, bir araç için Almanya'daki CO2 emisyon sınıfı "D" belirtilmektedir.

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "sku": "1234-5678",
  "image": "https://www.example.com/vehicle.jpg",
  "name": "Big Car",
  "description": "Passenger vehicle with combustion engine",
  "gtin14": "00012345600012",
  "mpn": "WH1234",
  "brand": {
    "@type": "Brand",
    "name": "ExampleCarBrand"
  },
  "hasCertification": {
    "@type": "Certification",
    "issuedBy": {
      "@type": "Organization",
      "name": "BMWK"
    },
    "name": "Vehicle_CO2_Class",
    "certificationRating": {
      "@type": "Rating",
      "ratingValue": "D"
    }
  },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/vehicle",
    "itemCondition": "https://schema.org/NewCondition",
    "availability": "https://schema.org/InStock",
    "price": 17999.00,
    "priceCurrency": "EUR"
  }
}
```

İkinci örnekte, bir LED için EPREL enerji verimliliği etiketi belirtilmektedir:

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "sku": "1234-5678",
  "image": "https://www.example.com/led.jpg",
  "name": "LED",
  "description": "Dimmable LED",
  "gtin14": "00012345600012",
  "mpn": "WH1234",
  "brand": {
    "@type": "Brand",
    "name": "ExampleLightingBrand"
  },
  "hasCertification": {
    "@type": "Certification",
    "issuedBy": {
      "@type": "Organization",
      "name": "European_Commission"
    },
    "name": "EPREL",
    "certificationIdentification": "123456"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/led",
    "itemCondition": "https://schema.org/NewCondition",
    "availability": "https://schema.org/InStock",
    "price": 2.30,
    "priceCurrency": "EUR"
  }
}
```

### 3D model

Bu örnekte, 3D modelin, `subjectOf` özelliği ve `3DModel` türü kullanılarak bir ürüne nasıl bağlanacağı gösterilmektedir.

```
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "sku": "1234-5678",
  "image": "https://www.example.com/sofa.jpg",
  "name": "Water heater",
  "description": "White 3-Seat Sofa",
  "gtin14": "00012345600012",
  "mpn": "S1234W3",
  "brand": {
    "@type": "Brand",
    "name": "ExampleSofaBrand"
  },
  "subjectOf": {
    "@type": "3DModel",
    "encoding": {
      "@type": "MediaObject",
      "contentUrl": "https://example.com/sofa.gltf"
    }
  },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/whitechaiselongue",
    "itemCondition": "https://schema.org/NewCondition",
    "availability": "https://schema.org/InStock",
    "price": 1299.00,
    "priceCurrency": "USD"
  }
}
```

## Yönergeler

`Product` işaretlemenizin satıcı ürün listeleme deneyimlerine uygun olması için şu yönergeleri uygulamanız gerekir:

- Yapılandırılmış verilerle ilgili genel yönergeler
- Arama Yönergeleri
- Teknik yönergeler
- İçerik yönergeleri
- Ücretsiz listeleme yönergeleri (satıcı ürün listeleme deneyimleri için)

### Teknik yönergeler

- Yalnızca alışveriş yapan kullanıcının bir ürünü satın alabileceği sayfalar, satıcı ürün listeleme deneyimleri için uygundur. Bu ürünün satıldığı diğer sitelere bağlantı veren sayfalar uygun değildir.
Google, bilgileri arama sonuçlarında göstermeden önce satıcı listeleme ürün verilerini doğrulamaya
çalışabilir.

- Ürün zengin sonuçları yalnızca tek bir ürüne (veya aynı ürünün birden fazla varyantına) odaklanan sayfaları desteklemektedir. Örneğin, "mağazamızdaki ayakkabılar" belirli bir ürün değildir.
Buna, her ürün varyantının farklı bir URL'ye sahip olduğu ürün varyantları dahildir.
İşaretlemeyi ürünlerin veya ürün kategorilerinin listelendiği sayfalar yerine ürün sayfalarına eklemeniz önerilir.

- Ürün varyantlarını işaretleme hakkında ayrıntılı bilgi için ürün varyantı yapılandırılmış verileri dokümanlarına bakın.
- Satılık ürünleri birden fazla para biriminde sunarken her para birimi için ayrı bir URL kullanın.
Örneğin, bir ürün Kanada ve ABD doları cinsinden satılıyorsa her para birimi için bir tane olacak şekilde iki ayrı URL kullanın.

- `Car` kodu,
Ürün alt türü olarak otomatik bir şekilde desteklenmemektedir. Hem puan eklemek
hem de Arama özelliği için
uygun olmak istiyorsanız şu `Car` ve `Product` türlerinin her ikisini de dahil edin. Örneğin, JSON-LD'de:

```
{
    "@context": "https://schema.org",
    "@type": ["Product", "Car"],
    ...
}

```

- Tüm alışveriş sonucu türleri için optimizasyon yapan bir satıcıysanız en iyi sonuçları
elde etmek için `Product` yapılandırılmış verilerini ilk HTML'ye yerleştirmenizi öneririz.
- **JavaScript tarafından oluşturulan `Product` işaretlemesi için**: Dinamik olarak oluşturulan işaretlemenin,
Alışveriş taramalarının sıklığını ve güvenilirliğini azaltabileceğini hatırlatırız. Bu da ürün
stok durumu ve fiyat gibi hızlı değişen içerikler açısından sorun yaratabilir. `Product` işaretlemesini oluşturmak için
JavaScript kullanıyorsanız sunucunuzun, Google'dan gelen artan trafiği yönetmek için yeterli bilgi işleme
kaynağına sahip olduğundan emin olun.

### İçerik yönergeleri

- İnsanlara ciddi düzeyde, doğrudan veya uzun vadeli zarar verebilecek genellikle yasaklanmış veya yasal düzenlemelere tabi ürün, hizmet veya bilgilerin tanıtımını yapan içeriklere izin vermeyiz. Ateşli silahlar ve silahlar, keyif verici maddeler, tütün ve elektronik sigara ürünleri, kumarla ilgili ürünler bu kapsamda yer alır.

## Yapılandırılmış veri türü tanımları

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için gereken özellikleri eklemeniz gerekir. Yapılandırılmış verilerinize daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### Ürün bilgileri

#### `Product`

`Product` öğesinin tam tanımını schema.org/Product adresinde bulabilirsiniz. İçeriğinizde ürün bilgilerini işaretlerken `Product` türünün aşağıdaki özelliklerini kullanın:

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Ürünün adı. |
| `image` | Tekrarlanan `ImageObject` veya `URL`<br>Ürün fotoğrafının URL'si. Ürünü açık bir biçimde (örneğin, beyaz bir arka plan üzerinde) gösteren resimler tercih edilir.<br>Ek resim yönergeleri:<br> <br>- Resim URL'leri taranabilmeli ve dizine eklenebilmelidir. Google'ın URL'lerinize erişip erişemediğini kontrol etmek için URL Denetleme aracını kullanın.<br>- Resimler, işaretlenmiş içeriği göstermelidir.<br>- Resimler, Google Görseller tarafından desteklenen bir dosya biçiminde olmalıdır.<br>- En iyi sonuçları elde etmek için şu en boy oranlarına sahip yüksek çözünürlüklü (genişlik ve yükseklik çarpımı en az 50 bin piksel olan) birden çok resim sağlamanızı öneririz: 16x9, 4x3 ve 1x1.<br>Örneğin:<br> |
| `offers` | `Offer`<br>Ürünü satmak için iç içe yerleştirilmiş `Offer`.<br>Ürün snippet'lerinde `Offer` veya<br>`AggregateOffer`<br>kabul edilir. Satıcı ürün listelemesinde ise satıcının, satıcı listeleme deneyimlerine uygunluk için ürünün satıcısı olması zorunlu olduğundan `Offer` gerekir. |

| Önerilen özellikler |
| --- |
| `aggregateRating` | `AggregateRating`<br>Ürünün iç içe yerleştirilmiş `aggregateRating` bilgisi. Yorum snippet'i yönergelerini uygulayın ve hem zorunlu hem de önerilen `AggregateRating` özellikler listesine uyun. |
| `audience` | `PeopleAudience`<br>Ürün için önerilen kitle hakkında isteğe bağlı bilgiler (önerilen cinsiyet ve yaş<br>grubu gibi). Yalnızca `PeopleAudience` türü desteklenir.<br>Google tarafından desteklenen `PeopleAudience` özelliklerinin<br>listesine bakın. |
| `brand.name` | `Text`<br>Biliniyorsa ürünün markasını<br>`Brand`<br>türünün<br>`name`<br>özelliğine ekleyin. En fazla bir marka adı ekleyin. |
| `category` | `Text` veya `CategoryCode`<br>Ürünün kategorilerini belirtir. Bu özellik, düz metin dizeleri ve `CategoryCode` nesnelerini karıştırarak bir değer dizisini kabul edebilir.<br>- **Özel ürün türleri:** Düz `Text` değerleri, ürün feed'lerindeki `product_type` özelliğine benzer şekilde özel ürün kategorinizi temsil eder. Özel ürün türlerini 750 karakter sınırlaması altında tutmanızı öneririz.<br>- **Google ürün kategorisi (GPC):** Ürün feed'lerindeki `google_product_category` özelliğine benzer şekilde bir GPC belirtmek için `CategoryCode` türünü kullanın.<br>   <br>  - `@type` değerini `CategoryCode` olarak ayarlayın.<br>  - `inCodeSet` özelliğini bir Google ürün sınıflandırması URL'si (ör. `"https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt"`) olarak ayarlayın.<br>  - `codeValue` değerini, GPC kimliği (örneğin, `"2271"`) veya tam kategori yolu (örneğin, `"Apparel & Accessories > Clothing > Dresses"`) olarak ayarlayın.<br>  - Yol biçimini kullanırken düzeyler arasında ayırıcı olarak `>` kullanın. Yoldaki her segment en az bir harf içermelidir. Sayısal kimlikler de kabul edilir.<br>Birden fazla kategori değeri sağlayabilirsiniz. Örneğin, birden fazla GPC kodu veya yolu ve birden fazla özel ürün türü dizesi ekleyebilirsiniz.<br> |
| `color` | `Text`<br>Ürünün rengi veya renk kombinasyonu (ör. "kırmızı" veya "sarı/gökyüzü mavisi").<br>Google Merchant Center Yardım'daki Renk özelliğini de inceleyin. |
| `description` | `Text`<br>Ürün açıklaması. Ürün açıklaması zorunlu olmasa da bu özellikte ürün açıklamasının<br>sağlanması önemle tavsiye edilir. |
| `gtin | gtin8 | gtin12 | gtin13 | gtin14 | isbn` | `Text`<br>Tüm geçerli genel tanımlayıcıları ekleyin; bunlar, schema.org/Product adresinde açıklanmıştır.<br>Tüm GTIN'ler için genel `gtin` özelliğini kullanabilecek olsanız da ürününüz için geçerli olan en spesifik GTIN'yi kullanmanızı öneririz. Bu, ürünü en doğru şekilde temsil eden GTIN'dir. GTIN değeri sayısal biçimde olmalıdır. GTIN'ler için URL biçimi desteklenmez.<br>`isbn` yalnızca `Book` mükünde geçerli bir özelliktir. En iyi<br>sonuçlar için ISBN-13 biçimini kullanın. `Book` öğesini doğru şekilde kullanmak için `Product` ile<br>birlikte yazın. Bu şekilde, düğümde yer alan her iki özellik türünü de kullanabilirsiniz. Örneğin:<br> |
| `hasAdultConsideration` | `AdultOrientedEnumeration`<br>Ürünün, örneğin çıplaklık veya cinsel içerik barındırdığı için yetişkinlere yönelik olarak tanımlandığını belirtir. Google'ın yetişkinlere uygun içerik politikasına göre yetişkinlere yönelik kabul edilen ürünler satıyorsanız bu ürünleri yetişkinlere yönelik olarak etiketlemek için bu özelliği kullanmanız gerekir. Bu ürünler Alışveriş reklamlarında ve ücretsiz listelemelerde gösterilmeye uygun olsa da yaşa ve ülkeye bağlı kısıtlamalara tabidir. Bunları etiketlemek, Google'ın bu kısıtlamaları uygulayabilmesini ve internetten alışveriş yapan kişilere yasalara uygun, doğru içerikler gösterilmesini sağlar.<br>schema.org, `AdultOrientedEnumeration` için birden fazla değer tanımlasa da Google Arama bu özellik için yalnızca `https://schema.org/SexualContentConsideration` değerini destekler. |
| `hasCertification` | `Certification`<br>Bir ürünle ilişkili enerji verimliliği dereceleri gibi sertifikalar. En fazla 10 sertifika belirtilebilir. Bu özellik, bilhassa Avrupa ülkeleriyle ilgilidir. Google tarafından desteklenen `Certification` özelliklerinin<br>listesine de bakın. |
| `inProductGroupWithID` | `Text`<br>Bu ürün varyantının ait olduğu bir ürün grubunun kimliği. Google Merchant Center Yardım'daki `Item Group Id` öğesini de inceleyin. En fazla bir değer belirtin.<br> Ürün varyantlarına işaretleme ekleme hakkında ayrıntılı bilgi için<br> ürün varyantı yapılandırılmış verileri dokümanlarına bakın. |
| `isVariantOf` | `ProductGroup`<br>Varsa bu ürün varyantının ait olduğu ürün grubu. Ürün varyantlarına<br>işaretleme ekleme hakkında ayrıntılı bilgi için<br>ürün varyantı yapılandırılmış verileri dokümanlarına bakın. |
| `material` | `Text`<br>Ürünün yapıldığı malzeme veya malzeme kombinasyonu (ör. "Deri" ya da "Pamuk/Polyester"). Google<br>Merchant<br>Center Yardım'daki `Material` öğesini de inceleyin. |
| `mpn` | `Text`<br>Üretici parça numarası. Bu özellik, belirli bir üreticinin ürününü benzersiz<br>şekilde tanımlar. |
| `pattern` | `Text`<br>Ürünün deseni (ör. "benekli" veya "çizgili"). Google Merchant<br>Center<br>Ürün Verileri Spesifikasyonu sayfasındaki `Pattern` öğesini de inceleyin. |
| `review` | `Review`<br>Ürünün iç içe yerleştirilmiş `Review` bilgisi. Yorum snippet'i\<br>yönergelerini<br>uygulayın ve hem zorunlu hem de önerilen yorum\<br>özelliklerinin<br>listesine uyun.<br>`Product` schema.org türüne özgü ek `Review` özelliklerinin<br>listesine de bakın.<br>Ürün için yorum eklerseniz yorumcunun adı, `Person` veya `Team` için geçerli bir ad olmalıdır.<br> <br>**Önerilmeyen:** Black Friday'de (Kara Cuma) %50 indirim<br>**Önerilen**: "Can Yılmaz" veya "CNET Yorumcuları" |
| `size` | `Text` veya `SizeSpecification`<br>Ürünün bedeni (ör. "XL" veya "M"). Google Merchant Center\<br>Ürün Verileri Spesifikasyonu sayfasında`size` öğesini de inceleyin.<br>Google tarafından desteklenen `SizeSpecification`\<br>özelliklerinin listesine bakın. En fazla bir değer belirtin. |
| `sku` | `Text`<br>Ürünün satıcıya özel tanımlayıcısı. En fazla bir değer belirtin.<br>- `sku` değeri, değişim için geçerli Unicode karakterleri kullanmalıdır.<br>- `sku` değeri, boşluk karakterleri içermemelidir ( Unicode boşluk özelliği ile tanımlandığı şekilde).<br>- `sku` değerinin yalnızca ASCII karakterler içermesini öneririz. |
| `subjectOf` | `3DModel`<br>Varsa ürünün 3D modeli. Google tarafından desteklenen `3DModel` özelliklerinin listesine bakın. En fazla `3DModel` değer belirtin. |

#### `3DModel`

`3DModel` öğesinin tam tanımını `schema.org/3DModel` adresinde
bulabilirsiniz.

3D modele bağlantı oluşturmak için aşağıdaki özellikleri kullanın. Şu anda yalnızca glTF biçimindeki modeller desteklenmektedir.

| Zorunlu özellikler |
| --- |
| `encoding` | `MediaObject`<br>3D modelin medyası. |
| `encoding.contentUrl` | `URL`<br>glTF biçimindeki 3D modelinin tanım dosyasının bağlantısı. Dosyanın son eki `.gltf` veya `.glb` olmalıdır. |

### Teklif ayrıntıları

#### `Offer`

`Offer` öğesinin tam tanımını schema.org/Offer adresinde bulabilirsiniz. Bir ürün içindeki
teklifleri işaretlerken `schema.org` `Offer` türünün
aşağıdaki özelliklerini kullanın.

| Zorunlu özellikler |
| --- |
| `price` veya `priceSpecification.price` | `Number`<br>Ürünün geçerli ve etkin teklif fiyatı. schema.org\<br>kullanım yönergelerini<br>uygulayın.<br>`price` özelliğinin bir örneğini burada görebilirsiniz:<br> <br><br>Ürün snippet'lerinin aksine, satıcı listeleme deneyimleri için sıfırdan daha büyük bir fiyat gerekir.<br> <br>Etkin fiyat gereklidir, ancak `Offer` düzeyinde sağlanmak<br>yerine `priceSpecification` özelliği içine<br>yerleştirilebilir. |
| `priceCurrency` veya `priceSpecification.priceCurrency` | `Text`<br>Üç harfli ISO 4217 biçiminde, ürün fiyatını açıklamak için kullanılan para birimi.<br>`price` belirtilirse `priceCurrency` gereklidir. Aksi takdirde,<br>`priceSpecification.price` belirtilirse<br>`priceSpecification.priceCurrency` gereklidir. |
| `priceSpecification` | `UnitPriceSpecification`<br>Etkin fiyat, `priceSpecification` özelliği içinde `price` ve<br>`priceCurrency` kullanılarak da belirtilebilir.<br>`priceSpecification` özelliği, `UnitPriceSpecification` nesneleri kullanılarak karmaşık fiyatların<br>belirtilmesine olanak tanır. Çeşitli fiyat türlerini işaretlemeyle<br>ilgili örnekler için desteklenen<br>`UnitPriceSpecification` özelliklerinin listesine ve fiyatlandırma\<br>örneklerine bakın. |

| Önerilen özellikler |
| --- |
| `availability` | `ItemAvailability`<br>Olası ürün stok durumu seçenekleri. URL ön eki olmayan kısa adlar da<br>desteklenir (örneğin, `BackOrder`).<br>- `https://schema.org/BackOrder`: Öğe geri dönen sipariştir.<br>- `https://schema.org/Discontinued`: Öğe kullanımdan kaldırılmıştır.<br>- `https://schema.org/InStock`: Öğe stoktadır.<br>- `https://schema.org/InStoreOnly`: Öğe yalnızca mağazadan satın alınabilir.<br>- `https://schema.org/LimitedAvailability`: Öğenin stokları sınırlı sayıdadır.<br>- `https://schema.org/OnlineOnly`: Öğe yalnızca internette mevcuttur.<br>- `https://schema.org/OutOfStock`: Öğe şu anda stokta yoktur.<br>- `https://schema.org/PreOrder`: Öğe için ön sipariş verilebilir.<br>- `https://schema.org/PreSale`: Öğe için genel kullanıma sunulma tarihinden önce sipariş verilebilir ve teslimat yapılabilir.<br>- `https://schema.org/SoldOut`: Öğe bitmiştir.<br>Birden fazla değer belirtmeyin. |
| `hasMerchantReturnPolicy` | `MerchantReturnPolicy`<br>`Offer` ile ilişkilendirilmiş iade politikaları hakkında iç içe yerleştirilmiş bilgiler.<br>Teklifler için gerekli ve önerilen\<br>`MerchantReturnPolicy` özellikleri ekleyin. |
| `itemCondition` | `OfferItemCondition`<br>Satılık öğenin durumu. URL ön eki olmayan kısa adlar da<br>desteklenir (örneğin, `NewCondition`).<br>- `https://schema.org/NewCondition`: Öğe yenidir.<br>- `https://schema.org/RefurbishedCondition`: Öğe yenilenmiştir.<br>- `https://schema.org/UsedCondition`: Öğe kullanılmıştır (yeni değildir).<br>Birden fazla değer belirtmeyin. |
| `priceValidUntil` | `Date`<br>Fiyatın artık geçerli olmayacağı tarih ve saat ( ISO 8601 biçiminde). `priceValidUntil` özelliği geçmiş bir tarihi belirtiyorsa girişiniz gösterilmeyebilir. Ayrıntılar ve işaretleme örnekleri için İndirim süresi başlıklı bölümü inceleyin. |
| `shippingDetails` | `OfferShippingDetails`<br>`Offer` ile ilişkilendirilmiş kargo politikası hakkında iç içe<br>yerleştirilmiş bilgiler. `shippingDetails` özelliğini eklemeye karar verirseniz gerekli ve önerilen `OfferShippingDetails` özelliklerini ekleyin. |
| `url` | `URL`<br>Alışveriş yapanların ürünü satın alabileceği ürün web sayfasının URL'si.<br>Bu URL, tüm varyant seçeneklerinin uygun şekilde seçildiği geçerli sayfa için<br>tercih edilen URL olabilir. URL atlanabilir. Birden fazla URL girmeyin.<br>Ürün varyantlarına işaretleme ekleme hakkında ayrıntılı bilgi için<br>ürün varyantı yapılandırılmış verileri belgelerine bakın. |
| `validFrom` | `DateTime` veya `Date`<br>Fiyatın geçerli olduğu dönemin başlangıç tarihi ve saati ( ISO 8601 biçiminde). Ayrıntılar ve işaretleme örnekleri için İndirim süresi başlıklı bölümü inceleyin. |
| `validThrough` | `DateTime` veya `Date`<br>Fiyatın geçerli olduğu dönemin bitiş tarihi ve saati ( ISO 8601 biçiminde). Ayrıntılar ve işaretleme örnekleri için İndirim süresi başlıklı bölümü inceleyin. |

#### `UnitPriceSpecification`

`UnitPriceSpecification` öğesinin tam tanımını `schema.org/UnitPriceSpecification` adresinde
bulabilirsiniz.
Daha karmaşık fiyatlandırma şemaları yakalamak için aşağıdaki özellikleri kullanın.

| Zorunlu özellikler |
| --- |
| `price` | `Number`<br>Ürünün teklif fiyatı. Ayrıca, `Offer` öğesinin `price` özelliğini de inceleyin. |
| `priceCurrency` | `Text`<br>Üç harfli ISO 4217 biçiminde, ürün fiyatını açıklamak için kullanılan para birimi.<br>Ayrıca, `Offer` öğesinin `priceCurrency` özelliğini de inceleyin. |

| Önerilen özellikler |
| --- |
| `membershipPointsEarned` | `Number`<br>Belirli bir bağlılık programı üyelerinin bu satın alma işlemiyle kazandığı puan sayısı<br>(tam sayı). Bu özelliği yalnızca `validForMemberTier` ile birlikte kullanın.<br>Üye fiyatı örnekleri bölümündeki dördüncü örneği ve<br>Google Merchant Center Yardım'daki Bağlılık programı makalesini inceleyin.<br> Kuruluşunuzda<br> üye programlarını ve katmanlarını nasıl<br> tanımlayacağınızla ilgili bilgi için bağlılık programı işaretlemesi konusuna bakın. |
| `priceType` | `PriceTypeEnumeration`<br>Bu özelliğin varlığı, varsa ürünün tam, orijinal liste fiyatını<br>belirtir. Bu özelliği yalnızca Google'ın ürününüz için indirimli fiyatı göstermesini istiyorsanız kullanın. `priceType` öğesini `https://schema.org/StrikethroughPrice` değerine ayarlamanız<br>gerekir (başka değerler desteklenmez).<br> <br>Liste fiyatını belirtmek için `priceType` özelliğini kullanıyorsanız<br>`Offer` nesnesinde `price` veya `priceSpecification` özelliğini<br>kullanarak mevcut indirimli fiyatı da<br>sağlamanız gerekir. Geçerli indirimli fiyatı `priceType` özelliğiyle işaretlemeyin. İndirimli fiyat\<br>örneklerine bakın. |
| `referenceQuantity` | `QuantitativeValue`<br>(birim fiyatlandırma için)<br>Belirtilen fiyat için sunulan ürün miktarı. Birim fiyatlandırma<br>hakkında ayrıntılı bilgi için Google Merchant Center Yardım'daki Birim\<br>fiyatlandırma ölçüleri içeren fiyatlandırma örneğine ve Birim fiyatlandırma\<br>ölçüsü makalesine bakın. |
| `validForMemberTier` | `MemberProgramTier`<br>Bu özelliğin varlığı, bu fiyatın belirli bir bağlılık programı üyeleri için geçerli olduğunu<br>gösterir. Bu özelliği kullanarak fiyatlar hepsi için aynıysa<br>birden fazla üye katmanı belirtebilir, farklı üye katmanları için farklı fiyatlar varsa birden<br>fazla fiyat spesifikasyonu belirtebilirsiniz.<br> <br>Üye fiyatını belirtmek için `validForMemberTier` özelliğini kullanıyorsanız `Offer`<br>nesnesinde `price` veya `priceSpecification`<br>özelliğini kullanarak mevcut normal<br>fiyatı da sağlamanız<br>gerekir. Üye fiyatı\<br>örneklerine bakın.<br> <br>İşletmeniz için sunduğunuz bağlılık programları ve katmanları, Merchant Center hesabınızda<br>veya kuruluşunuzun yönetimle ilgili ayrıntılarını ve politikalarını tanımlayan ayrı bir sayfadaki `MemberProgram` yapılandırılmış verileri altında yer alan `Organization`<br>yapılandırılmış veri türü kullanılarak tanımlanmalıdır. Kuruluşunuz için<br>üye programlarını ve katmanlarını nasıl<br>tanımlayacağınızla ilgili bilgi için bağlılık programı işaretlemesi konusuna bakın.<br> <br>Merchant Center'da tanımlanan bir üyelik programını ve katmanını<br>belirten `validForMemberTier` özelliğinin bir örneğini aşağıda bulabilirsiniz:<br> <br><br>Aşağıdaki örnekte, `validForMemberTier` özelliği ayrı bir sayfada<br>`MemberProgramTier` yapılandırılmış verilerini belirtmektedir,<br>bu kod `MemberProgram` yapılandırılmış verilerinin altına, o da `Organization` yapılandırılmış veri türünün altına yerleştirilmiştir. `MemberProgramTier` örneği, tanımının<br>benzersiz kaynak tanımlayıcısını (URI) belirten `@id` özelliğiyle tanımlanır:<br>`https://www.example.com/com/member-plus#tier_silver`:<br> <br> |
| `validFrom` | `DateTime` veya `Date`<br>Fiyatın geçerli olduğu dönemin başlangıç tarihi ve saati ( ISO 8601 biçiminde). Ayrıntılar ve işaretleme örnekleri için İndirim süresi başlıklı bölümü inceleyin. |
| `validThrough` | `DateTime` veya `Date`<br>Fiyatın geçerli olduğu dönemin bitiş tarihi ve saati ( ISO 8601 biçiminde). Ayrıntılar ve işaretleme örnekleri için İndirim süresi başlıklı bölümü inceleyin. |

Hem `priceType` hem de `validForMemberTier` kullanılırsa fiyat
spesifikasyonu yoksayılır.

#### `QuantitativeValue` (birim fiyatlandırma için)

Bu bölümde, birim fiyatlandırma spesifikasyonunun `referenceQuantity`
özelliği için `QuantitativeValue` kullanımından bahsedilmektedir.
(`QuantitativeValue`, farklı kurallar içerecek
şekilde gönderim süreleri için de kullanılır.) `QuantitativeValue` öğesinin tam
tanımını `schema.org/QuantitativeValue` adresinde bulabilirsiniz.

`QuantitativeValue`, birim ölçüsüne dayalı fiyatlandırma (ör. metrekare başına döşeme
veya yarım litre başına sıvı ürün satın alma) için kullanılabilir. Birim fiyatlandırma
hakkında ayrıntılı bilgi için Google Merchant Center Yardım'daki
Birim\
fiyatlandırma ölçüleri içeren fiyatlandırma örneğine ve Birim fiyatlandırma ölçüsü
makalesine bakın.

Birim fiyatlandırma ayrıntılarını yakalamak için aşağıdaki özellikleri kullanın.

| Zorunlu özellikler |
| --- |
| `unitCode` | `Text` veya `URL`<br>Ölçüm birimi. UN/CEFACT kodları veya Google Merchant Center Yardım'daki<br>Birim fiyatlandırma ölçüsü bölümünde<br>listelenen, insan tarafından okunabilen<br>eşdeğerleri desteklenir (`sheet` ve `item` hariçtir. Bu iki kod yalnızca<br>Merchant Center feed'leri tarafından desteklenir). |
| `value` | `Text`<br>Satılan birimin sayısal değeri. |

| Önerilen özellikler |
| --- |
| `valueReference` | `QuantitativeValue`<br>Ürünün fiyatlandırıldığı temel miktar. |

#### `SizeSpecification`

`SizeSpecification` türü, bir ürünün bedenini belirtmek için kullanılır.
Türün tam tanımını `schema.org/SizeSpecification` adresinde
bulabilirsiniz.

| Önerilen özellikler |
| --- |
| `name` | `Text`<br>Bedenin, kullanıcılar tarafından okunabileceği adı (ör. "XL") Daha fazla ayrıntı için Google Merchant Center Yardım'daki beden özelliğini inceleyin. |
| `sizeGroup` | `WearableSizeGroupEnumeration` veya `Text`<br>Ürün için önerilen beden grubu (varsa). Grubun yorumu,<br>`sizeGroup` özelliği tarafından tanımlanır.<br>En fazla iki beden grubu sağlanabilir. Desteklenen değerler:<br>- `https://schema.org/WearableSizeGroupRegular`: Öğe boyutu "normal".<br>- `https://schema.org/WearableSizeGroupPetite`: Öğe boyutu "küçük beden".<br>- `https://schema.org/WearableSizeGroupPlus`: Öğe boyutu "büyük beden".<br>- `https://schema.org/WearableSizeGroupTall`: Öğe boyutu "uzun".<br>- `https://schema.org/WearableSizeGroupBig`: Öğe boyutu "büyük".<br>- `https://schema.org/WearableSizeGroupMaternity`: Öğe bedeni "hamile".<br>URL ön eki olmayan kısa adlar da desteklenir (örneğin, `WearableSizeGroupRegular`).<br>Ayrıca, desteklenen beden ölçüsü<br>sistemleri hakkında daha fazla bilgi<br>edinmek için Google Merchant Center Yardım'daki<br>`size_type` öğesini ve yine Google Merchant Center Yardım'daki Desteklenen yapılandırılmış veri türleri ve değerleri bölümünü inceleyin.<br>Google, `size_type` için metin değerlerini de anlar (`regular`,<br>`petite`, `plus`, `tall`, `big` ve<br>`maternity`), ancak diğer arama motorları anlamayabilir.<br>Bu nedenle, standart `schema.org` numaralandırma değerlerini kullanmanız önerilir. |
| `sizeSystem` | `WearableSizeSystemEnumeration` veya `Text`<br>Ürünün beden ölçüsü sistemi (varsa). Desteklenen değerler:<br>- `https://schema.org/WearableSizeSystemAU`: Avustralya'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemBR`: Brezilya'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemCN`: Çin'deki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemDE`: Almanya'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemEurope`: Avrupa'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemFR`: Fransa'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemIT`: İtalya'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemJP`: Japonya'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemMX`: Meksika'daki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemUK`: Birleşik Krallık'taki beden ölçüsü sistemi.<br>- `https://schema.org/WearableSizeSystemUS`: ABD'deki beden ölçüsü sistemi.<br>URL ön eki olmayan kısa adlar da desteklenir (örneğin, `WearableSizeSystemAU`).<br>Google Merchant Center Yardım'daki<br>`size_system` öğesini de inceleyin.<br>Google, `size_system` için metin değerlerini de anlar (örneğin, `UR`, `BR`, `CN`, `DE`, `EU` vb.), ancak diğer arama motorları anlamayabilir. Bu nedenle, standart `schema.org` numaralandırma değerlerini kullanmanız önerilir. |

#### `PeopleAudience`

`PeopleAudience` öğesinin tam tanımını `schema.org/PeopleAudience` adresinde
bulabilirsiniz.

Bir ürün için önerilen kitleyi belirtirken aşağıdaki özellikleri kullanın.
Google Merchant Center Yardım'daki Desteklenen yapılandırılmış\
veri özellikleri ve değerleri bölümünü de inceleyin.

| Önerilen özellikler |
| --- |
| `suggestedGender` | `Text` veya `GenderType`<br>Ürünün uygun olduğu önerilen cinsiyet. Bu, aşağıdaki değerlerden biri olmalıdır:<br>- `https://schema.org/Male`<br>- `https://schema.org/Female`<br>- `Unisex`: Bu değer (büyük/küçük harfe duyarlı değil), schema.org standardında değildir ve `https://schema.org/` önekine sahip olmamalıdır.<br>Daha fazla bilgi için Google<br>Merchant Center Yardım'daki `Gender` öğesini inceleyin.<br>Google'ın `GenderType` değerlerini schema.org öneki olmadan tamamlayacağını unutmayın. Bu nedenle ham `male` ve `female` değerleri de kabul edilir. |
| `suggestedMaxAge` (veya `suggestedAge.maxValue`) | `Number`<br>Ürünün için önerilen maksimum yaş (yıl cinsinden). Google, ürünler için önerilen maksimum yaşları aşağıdaki sabit sayısal değer gruplarıyla eşleştirir:<br>- `0.25`: Yenidoğanlar için<br>- `1.0`: 3-12 ay için<br>- `5.0`: 1-5 yaş için<br>- `13.0`: Çocuklar için |
| `suggestedMinAge` (veya `suggestedAge.minValue`) | `Number`<br>Ürün için önerilen minimum yaş (yıl cinsinden). Google, ürünler için önerilen minimum yaşları aşağıdaki sabit sayısal değer gruplarıyla eşleştirir:<br>- `0`: Yenidoğanlar için<br>- `0.25`: 3-12 ay için<br>- `1.0`: 1-5 yaş için<br>- `5.0`: Çocuklar için<br>- `13.0`: Yetişkinler için |

#### `Certification`

`Certification` öğesinin tamtanımını `schema.org/Certification` adresinde bulabilirsiniz.

Sertifikayı belirtmek için aşağıdaki özellikleri kullanın.

| Zorunlu özellikler |
| --- |
| `issuedBy` | `Organization`<br>Sertifikanın verilmesinden sorumlu yetkili kuruluş veya sertifika kuruluşu. Kuruluşu belirtmek için `name` özelliğini kullanın. Şu anda aşağıdaki adlar desteklenmektedir:<br>- AB'deki enerji etiketleri için `EC` veya `European_Commission`<br>- Araçlara yönelik Fransa CO2 emisyon sınıfları için `ADEME`<br>- Araçlara yönelik Almanya CO2 emisyon sınıfları için `BMWK` |
| `name` | `Text`<br>Sertifikanın adı. Şu an için aşağıdaki değerleri destekliyoruz:<br>- AB Enerji Etiketlemesine İlişkin Avrupa Sicili (EPREL) veritabanındaki enerji verimliliği sertifikalarını temsil eden `EPREL`.<br>- Bir aracın genel CO2 sınıfı için `Vehicle_CO2_Class`<br>- Aküsü boş bir aracın CO2 sınıfı için `Vehicle_CO2_Class_Discharged_Battery` |

| Önerilen özellikler |
| --- |
| `certificationIdentification` | `Text`<br>Sertifikanın kodu. Örneğin, `https://example.com/product/dishwashers2019/123456` bağlantısına sahip EPREL sertifikasının kodu `123456.` şeklindedir. Kod, Avrupa Enerji Etiketleri için gereklidir. |
| `certificationRating` | `Rating`<br>Sertifikanın değeri. Bu özellik, `certificationIdentification` özelliğine sahip<br>sertifikalar (örneğin, EPREL kodu) için göz ardı<br>edilir. Belirli ülkelerde araç listelenirken gereken CO2 emisyon<br>sınıfını veya EPREL kodu mevcut olmadığında enerji verimlilik derecesini belirtmek için<br>`certificationRating` özelliğini kullanabilirsiniz. Aşağıdaki özellikler, `certificationRating` özelliğinin içine<br>yerleştirilebilir:<br>- `ratingValue`<br>- `bestRating`<br>- `worstRating`<br>`certificationRating` özelliği kullanılırken `ratingValue` özelliğinin<br>kullanılması gerekir. AB enerji verimlilik dereceleri için `bestRating` ve `worstRating`<br>özelliklerinin de kullanılması gerekir.<br>AB enerji verimlilik derecelerini belirten iç içe yerleştirilmiş<br>özelliklere sahip `certificationRating` özelliğinin bir örneğini aşağıda bulabilirsiniz:<br><br>CO2 emisyon sınıfını belirten iç içe yerleştirilmiş özelliklere<br>sahip `certificationRating` özelliğinin bir örneğini aşağıda bulabilirsiniz:<br> |

### Kargo

#### `OfferShippingDetails`

`OfferShippingDetails`, kullanıcıların, konumları ile şirketinizin gönderim politikalarına göre gönderim maliyetlerini ve tahmini teslim zaman aralıklarını görmelerini sağlar.
Ürünlerinizi gönderim ayrıntıları geliştirmelerine uygun hale getirmek için `Product` yapılandırılmış verilerine ek olarak aşağıdaki `OfferShippingDetails` özelliklerini ürün sayfalarınıza ekleyin.

Bazen satıcılar, ürünü bir teslimat hedefine gönderirken kullanıcılara birden fazla gönderim seçeneği sunabilir (örneğin, Ertesi Gün Ekspres Teslimat, 2 Günde Hızlandırılmış Teslimat ve Standart). Bu seçeneklerin her birini, tümü `shippingRate` ve `deliveryTime` özelliklerinin farklı kombinasyonlarına sahip birden fazla `shippingDetails` özelliği kullanarak modelleyebilirsiniz.

`OfferShippingDetails` gerekli olmasa da kargo ayrıntılarınızın, kargo ayrıntıları geliştirmesine uygun olmasını istiyorsanız aşağıdaki özellikler gereklidir.

`OfferShippingDetails` öğesinin tam tanımını schema.org/OfferShippingDetails adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `deliveryTime` | `ShippingDeliveryTime`<br>Siparişin alınmasından ürünün nihai müşteriye ulaşmasına kadar geçen toplam süre. Aşağıdaki özellikler, `deliveryTime` özelliğinin içine<br>yerleştirilebilir:<br>- `handlingTime`<br>- `transitTime`<br>Birden fazla `deliveryTime` belirtmeyin.<br>Google tarafından desteklenen `ShippingDeliveryTime` özelliklerinin<br>listesine de bakın. |
| `shippingDestination` | `DefinedRegion`<br>Gönderim hedeflerini belirtir. `shippingDestination.addressCountry` bilgilerini<br>belirtin.<br>Google tarafından desteklenen `DefinedRegion` özelliklerinin<br>listesine de bakın. |
| `shippingRate` | `MonetaryAmount`<br>Belirtilen hedefe gönderim maliyeti hakkında bilgi.<br>`shippingRate.currency` ile birlikte en az bir `shippingRate.value`<br>veya `shippingRate.maxValue` belirtilmelidir.<br>`OfferShippingDetails` başına yalnızca bir `shippingRate` belirtebilirsiniz. Ürününüzle ilgili birden fazla ücret göstermek için birden fazla `OfferShippingDetail` özelliği belirtin. |
| `shippingRate.currency` | `Text`<br>Gönderim maliyetinin, ISO 4217 biçiminde 3 harfli para birimi.<br>Para birimi, teklifin para birimiyle aynı olmalıdır. |
| `shippingRate.value` veya `shippingRate.maxValue` | `Number`<br>`shippingDestination` için gönderim maliyeti.<br>Değeri sağlamak için bir dize kullanılıyorsa para birimi simgeleri, binlik ayırıcı veya boşluk eklemeyin.<br>Ücretsiz gönderimi belirtmek için değeri `0` olarak ayarlayın. |

#### `DefinedRegion`

Birden fazla gönderim hizmetinde doğru gönderim maliyetini ve nakliye süresini
ayarlayabilmek için özel bölgeler oluşturmak amacıyla `DefinedRegion` kullanılır. Bu, şu anda Google
Merchant Center Yardım'daki Bölgeleri ayarlama bölümünde
açıklandığı üzere yalnızca kısıtlı
bir ülke grubu için desteklenmektedir.

| Zorunlu özellikler |
| --- |
| `addressCountry` | `Text`<br>ISO 3166-1 alfa-2 biçimindeki iki harfli ülke<br>kodu. |

| Önerilen özellikler |
| --- |
| `addressRegion` veya `postalCode` arasından birini seçin | Müşteri teslimat bölgesini tanımlar. Atlanırsa<br>tüm ülke tanımlanan bölge olur. Birden fazla bölge listelenebilir,<br>ancak bir `DefinedRegion` örneğinde bölgeleri belirtmeyle ilgili farklı yöntemleri<br>birleştiremezsiniz. |
| `addressRegion` | `Text`<br>Bu özelliği eklerseniz bölge, ülke ön eki olmadan 2 veya 3 basamaklı ISO 3166-2 alt bölüm kodu olmalıdır. Google Arama şu anda yalnızca ABD,<br>Avustralya ve Japonya'yı desteklemektedir. Örnekler: "NY" (ABD'deki New York eyaleti)<br>"NSW" (Avustralya'daki New South Wales eyaleti) veya "03" (Japonya'daki<br>Iwate bölgesi).<br>Hem bölge hem de posta kodu bilgisi vermeyin. |
| `postalCode` | `Text`<br>Posta kodu. Örneğin, 94043. Posta kodları şu anda Avustralya, Kanada<br>ve ABD için desteklenmektedir. |

#### `ShippingDeliveryTime`

`ShippingDeliveryTime`,
siparişin alınmasından ürünlerin nihai müşteriye ulaşmasına kadar geçen toplam süreyi paylaşmak
için kullanılır.

| Önerilen özellikler |
| --- |
| `handlingTime` | `QuantitativeValue` (gönderim süreleri için)<br>Siparişin alınmasından ürünlerin depodan çıkmasına kadar geçen ortalama<br>süre. |
| `transitTime` | `QuantitativeValue` (gönderim süreleri için)<br>Siparişin teslimat için gönderilmesinden ürünlerin nihai müşteriye ulaşmasına kadar geçen<br>ortalama süre. |

#### `QuantitativeValue` (gönderim süreleri için)

`QuantitativeValue`, gönderim sürelerini temsil etmek için burada kullanılır. Minimum ve
maksimum gün sayısı belirtilmelidir. (`QuantitativeValue`, özellikler için
farklı doğrulama kuralları içerecek şekilde birim fiyatlandırma için de kullanılır.)

| Zorunlu özellikler |
| --- |
| `maxValue` | `Number`<br>Maksimum gün sayısı. Değer, negatif olmayan tam sayı olmalıdır. |
| `minValue` | `Number`<br>Minimum gün sayısı. Değer, negatif olmayan tam sayı olmalıdır. |
| `unitCode` | `Text`<br>Minimum/maksimum değerlerin birimleri. Değer `DAY` veya `d` olmalıdır. |

### İadeler

#### `MerchantReturnPolicy`

Satıcı ürün listelemenizi, iade ücretleri ve ürünü iade etme zaman aralığı gibi iade politikası bilgilerini
göstermeye uygun hale getirmek için aşağıdaki özellikleri kullanın.

| Zorunlu özellikler |
| --- |
| `applicableCountry` | `Text`<br>İade politikasının geçerli olduğu ve iki harfli ISO 3166-1 alfa-2<br>ülke kodu biçimlendirmesini kullanan<br>ülke kodu. En fazla 50 ülke belirtebilirsiniz. |
| `returnPolicyCategory` | `MerchantReturnEnumeration`<br>İade politikasının türü. Aşağıdaki değerlerden birini kullanın:<br>- `https://schema.org/MerchantReturnFiniteReturnWindow`: Bir ürünün iade edilmesi için belirli bir gün sayısı vardır.<br>- `https://schema.org/MerchantReturnNotPermitted`: İadelere izin verilmez.<br>- `https://schema.org/MerchantReturnUnlimitedWindow`: Bir ürünün iade edilmesi için süre sınırı yoktur.<br>`MerchantReturnFiniteReturnWindow` kullanıyorsanız<br>`merchantReturnDays` özelliği zorunludur. |

| Önerilen özellikler |
| --- |
| `merchantReturnDays` | `Integer`<br>Bir ürünün iade edilebilmesi için teslimat tarihinden itibaren geçen gün sayısı. `returnPolicyCategory` öğesini `MerchantReturnFiniteReturnWindow` olarak ayarlarsanız bu özellik zorunludur. |
| `returnFees` | `ReturnFeesEnumeration`<br>İade ücretlerinin türü. Aşağıdaki desteklenen değerlerden birini kullanın:<br>- `https://schema.org/FreeReturn`: Tüketiciden ürünü iade ederken ücret alınmaz. Kullanılıyorsa `returnShippingFeesAmount` özelliğini eklemeyin.<br>- `https://schema.org/ReturnFeesCustomerResponsibility`: Tüketicinin, ürün iadesi kargolama işlemleriyle ilgilenmesi ve ödeme yapması gerekir. Kullanılıyorsa `returnShippingFeesAmount` özelliğini eklemeyin.<br>- `https://schema.org/ReturnShippingFees`: Satıcı, ürünü iade ederken tüketiciden kargo ücreti alır. `returnShippingFeesAmount` özelliğini kullanarak (sıfır olmayan) kargo ücretini belirtin. |
| `returnMethod` | `ReturnMethodEnumeration`<br>Sunulan iade yönteminin türü. Bu yalnızca `returnPolicyCategory` öğesini `MerchantReturnFiniteReturnWindow` veya<br>`MerchantReturnUnlimitedWindow` olarak ayarlarsanız<br>önerilir. Aşağıdaki değerlerden birini veya daha fazlasını kullanın:<br>- `https://schema.org/ReturnAtKiosk`: Ürün, gişeden iade edilebilir.<br>- `https://schema.org/ReturnByMail`: Ürün, postayla iade edilebilir.<br>- `https://schema.org/ReturnInStore`: Ürün, mağazadan iade edilebilir. |
| `returnShippingFeesAmount` | `MonetaryAmount`<br>Bir ürünü iade etmenin kargo maliyeti. Bu özellik yalnızca tüketicinin ürünü iade<br>ederken satıcıya ödeyeceği bir kargo ücreti varsa gereklidir. Bu durumda `returnFees`, `https://schema.org/ReturnShippingFees` olarak ayarlanmalıdır.<br>İade ücretsizse `returnFees`, `https://schema.org/FreeReturn` olarak ayarlanmalıdır.<br>Tüketicinin, ürün iadesi kargolama işlemleriyle ilgilenmesi ve ödeme yapması gerekiyorsa `returnFees`, `https://schema.org/ReturnFeesCustomerResponsibility` olarak ayarlanmalıdır. |

## Google ile kargo ve iade ayarlarını yapılandırmaya alternatif yaklaşımlar

Perakendecilerin kargo ve iade politikaları karmaşık olup sık sık değişebilir. Belirtimin yanı sıra kargo
ve iade ayrıntılarınızı işaretleme uygulayarak güncel tutmada sorun yaşıyorsanız ve bir Google
Merchant Center hesabınız varsa Google Merchant Center Yardım'da
kargo ayarları iade politikalarınızı
yapılandırmayı düşünün. Alternatif olarak, hesap düzeyinde kargo ve iade politikalarını Search Console'da yapılandırarak otomatik olarak Merchant Center'a eklenmesini sağlayabilirsiniz.

### Birden fazla kargo ve iade yapılandırmasını birleştirme

Kargo veya iade politikalarını birden fazla yerde tanımlarsanız Google aşağıdaki öncelik sırasını (en güçlüden en zayıfa) kullanır:

- Merchant Center'da gönderilen ürün düzeyindeki feed'ler
- Content API for Shopping'deki ayarlar
- Merchant Center veya Search Console'daki ayarlar
- Ürün düzeyinde satıcı ürün listeleme deneyimi işaretlemesi
- Kuruluş düzeyinde işaretleme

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

`Product` yapılandırılmış verileriyle ilgili iki Search Console raporu vardır:

- **Satıcı listelemeleri raporu**:
Alışveriş yapan tüketicilerin ürünleri satın alabileceği sayfalar içindir.
- **Ürün snippet'leri raporu**: Ürün yorumları ve toplayıcı siteler gibi ürünle ilgili diğer sayfalar içindir.

Her iki rapor da `Product` yapılandırılmış verileriyle ilgili uyarılar ve hatalar gösterse de ilişkili deneyimler için
farklı koşulları olması nedeniyle birbirinden farklıdır. Örneğin,
Satıcı listelemeleri raporu,
`Offer` yapılandırılmış verilerinin yer aldığı ürün snippet'leriyle ilgili
kontrolleri içerir. Bu nedenle,
Ürün snippet'leri
raporuna yalnızca satıcı harici listeleme sayfaları için bakılması gerekir.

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
