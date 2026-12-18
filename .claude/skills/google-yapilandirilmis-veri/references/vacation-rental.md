<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/vacation-rental?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Kiralık Yer Şema İşaretlemesi

# Kiralık yer (`VacationRental`) yapılandırılmış verileri

Kiralık yer listeleme sayfalarınıza yapılandırılmış veri eklediğinizde Google Arama, listelemenizi daha zengin
şekilde gösterebilir. Kullanıcılar ad, açıklama, resim, konum, puan, yorum ve daha fazlası gibi
listeleme bilgilerini doğrudan arama sonuçlarında görebilirler.

## Başlamadan Önce

Bu talimatlar, Google Teknik Hesap Yöneticisi'ne hali hazırda bağlanmış olup Hotel Center'a erişimi olan sitelere yöneliktir.
Kiralık yer girişlerinizi entegre etmek istiyorsanız kiralık yer talep formunu doldurabilirsiniz.
Formu doldurmanız, programla ilgilendiğinizi bize iletmeniz içindir. İlk Kullanıcılar Programı'na davet edileceğiniz garanti edilmez.

Bu özellik, belirli uygunluk ölçütlerini karşılayan sitelerle sınırlıdır ve entegrasyonu tamamlamak için ek adımlar gerekir. Kiralık yerlerinizi Google'da listeleme hakkında daha fazla bilgi edinmek için entegrasyon başlangıç kılavuzunu inceleyin.

## Yapılandırılmış veri ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Zorunlu özellikleri ekleyin. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Örnek

JSON-LD kullanılan basit bir kiralık yer listelemesi örneğini aşağıda bulabilirsiniz.

```
<html>
  <head>
    <title>My Beautiful Vacation Rental</title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "VacationRental",
        "additionalType": "HolidayVillageRental",
        "brand": {
          "@type": "Brand",
          "name": "brandIdName"
        },
        "containsPlace": {
          "@type": "Accommodation",
          "additionalType": "EntirePlace",
          "bed": [{
            "@type": "BedDetails",
            "numberOfBeds" : 1,
            "typeOfBed": "Queen"
          },
          {
            "@type": "BedDetails",
            "numberOfBeds" : 2,
            "typeOfBed": "Single"
          }],
         "occupancy": {
            "@type": "QuantitativeValue",
            "value" : 2
          },
          "amenityFeature": [
            {
              "@type": "LocationFeatureSpecification",
              "name": "ac",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "airportShuttle",
              "value": true
            },
            {
             "@type": "LocationFeatureSpecification",
              "name": "balcony",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "beachAccess",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "childFriendly",
              "value": true
            }
          ],
          "floorSize": {
            "@type": "QuantitativeValue",
            "value" : 75,
            "unitCode": "MTK"
          },
          "numberOfBathroomsTotal": 1,
          "numberOfBedrooms": 3,
          "numberOfRooms": 5
        },
        "identifier": "abc123",
        "latitude": "42.12345",
        "longitude": "101.12345",
        "name": "My Beautiful Vacation Rental",
        "address": {
          "addressCountry": "US",
          "addressLocality": "Mountain View",
          "addressRegion": "California",
          "postalCode": "94043",
          "streetAddress": "1600 Amphitheatre Pkwy, Unit 6E"
        },
        "aggregateRating": {
          "ratingValue": 4.5,
          "ratingCount": 10,
          "reviewCount": 3,
          "bestRating": 5
        },
        "image": [
          "https://example.com/mylisting/unit_image1.png",
          "https://example.com/mylisting/unit_image2.png",
          "https://example.com/mylisting/unit_image3.png",
          "https://example.com/mylisting/unit_image4.png",
          "https://example.com/mylisting/unit_image5.png",
          "https://example.com/mylisting/unit_image6.png",
          "https://example.com/mylisting/unit_image7.png",
          "https://example.com/mylisting/unit_image8.png"
        ],
        "checkinTime": "18:00:00+08:00",
        "checkoutTime": "11:00:00+08:00",
        "description": "A great Vacation Rental in the perfect neighborhood.",
        "knowsLanguage": ["en-US", "fr-FR"],
        "review": [{
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": 4,
            "bestRating": 5
          },
          "author": {
            "@type": "Person",
            "name": "Lillian Ruiz"
          },
          "datePublished": "2024-12-01",
          "contentReferenceTime": "2024-11-17"
        },
        {
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": 5,
            "bestRating": 5
          },
          "author": {
            "@type": "Person",
            "name": "John S."
          },
          "datePublished": "2024-10-01",
          "contentReferenceTime": "2024-09-28"
        }
      ]
      }
    </script>
  </head>
  <body></body>
  </html>
```

## Uygunluk yönergeleri

Kiralık yer yapılandırılmış verilerinizin Google Arama'da kullanılmaya uygun olması için bu
yönergelere uymanız gerekir.

- Kiralık Yerler Politikaları
- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

## Yapılandırılmış veri türü tanımları

Aşağıdaki tablolarda, schema.org/VacationRental kullanarak kiralık yer listelemelerini işaretlemek için
kullanılabilecek özellikler ve bunların kullanımları listelenmektedir.
Yapılandırılmış verilerinizin gösterilmeye uygun olması için zorunlu özellikleri eklemeniz gerekir. İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### `VacationRental`

`VacationRental` öğesinin tam tanımını schema.org/VacationRental adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `containsPlace` | `<br>            Accommodation<br>`<br>Kiralık yer listelemesi; yatak sayısı, doluluk,<br>oda sayısı ve `amenityFeature`<br>özellikleri gibi ek ayrıntıları işaretlemek için bir Konaklama<br>öğesi içermelidir. |
| `containsPlace.occupancy` | `<br>          QuantitativeValue<br>`<br>Kiralık yer listelemesinde, konaklamasına izin verilen maksimum konuk sayısı hakkında bilgi.<br> |
| `containsPlace.occupancy.value` | `<br>          Integer<br>`<br>Kiralık yer listelemesinde, konaklamasına izin verilen konukların sayısal değeri. |
| `identifier` | `<br>            Text<br>`<br>Tesisin benzersiz tanımlayıcısı.<br>Ek kurallar:<br> <br>- Tanımlayıcı, listeleme içeriklerinden bağımsız olmalıdır. Örneğin tesis sahibi,<br>   listeleme adını veya yatak odası sayısını güncellediğinde bu tanımlayıcı değişmez.<br>   <br>- Farklı dillerdeki aynı listeleme için aynı tanımlayıcı kullanılmalıdır. |
| `image` | Tekrarlanan `URL`<br>Girişin bir veya daha fazla resmi. Listeleme en az 8 fotoğraf içermelidir (yatak odası,<br>banyo ve ortak alanın her birinden en az 1 tane resim olmalıdır).<br>Ayrıca, Tesis\<br>listelemesi resim koşullarına da uyun. |
| `latitude`<br> (veya `geo.latitude`) | `<br>            Number<br>`<br>Listeleme konumunun enlemi. Hassasiyet, en az 5 ondalık basamak olmalıdır. |
| `longitude`<br> (veya `geo.longitude`) | `<br>            Number<br>`<br>Listeleme konumunun boylamı. Hassasiyet, en az 5 ondalık basamak olmalıdır. |
| `name` | `<br>            Text<br>`<br>Kiralık yer listelemesinin adı. |

| Önerilen özellikler |
| --- |
| `additionalType` | `<br>            Text<br>`<br>Kiralık yer listelemesinin türü. Önerilen değerlerden bazıları aşağıda verilmiştir:<br> <br>- `Apartment`<br>- `Bungalow`<br>- `Cabin`<br>- `Chalet`<br>- `Cottage`<br>- `Gite`<br>- `HolidayVillageRental`<br>- `House`<br>- `Villa`<br>- `VacationRental`<br>Bu değerlerin tam tanımlarını, Konaklama\<br>işletmelerine yönelik kategoriler bölümünde bulabilirsiniz. |
| `address` | `<br>            PostalAddress<br>`<br>Kiralık yerin tam fiziksel konumu.<br>Kiralık yerin açık adresini, şehir, eyalet veya bölge bilgilerini ve posta kodunu girin. Geçerli durumlarda daire veya apartman numarasını girin.<br>Posta kutularının veya sadece posta gönderilebilen adreslerin tam fiziksel adres olarak kabul edilmediğini unutmayın.<br> |
| `address.addressCountry` | `<br>          Text<br>`<br>İki harfli ISO 3166-1 alfa-2 ülke kodunun<br>kullanıldığı, kiralık yerinizin bulunduğu ülke. |
| `address.addressLocality` | `<br>            Text<br>`<br>Kiralık yerinizin bulunduğu şehir. |
| `address.addressRegion` | `<br>          Text<br>`<br>Kiralık yerinizin bulunduğu eyalet, bölge veya ilin adı. |
| `address.postalCode` | `<br>        Text<br>`<br>Kiralık yerinizin posta kodu. |
| `address.streetAddress` | `<br>            Text<br>`<br>Varsa daire veya apartman numarası dahil olmak üzere kiralık yerinizin tam açık adresi. |
| `aggregateRating` | `<br>          AggregateRating<br>`<br>Kiralık yer puanı ortalaması birden fazla puana veya yoruma göre belirlenir. Yorum snippet'i yönergelerini uygulayın. Gerekli ve önerilen toplam puan özelliklerinin listesine uyun. |
| `brand` | `<br>          Brand<br>`<br>Bu tesisle ilişkili marka kimliği. Tesislerinizi markalarla ilişkilendirme ve marka<br>simgeleri ile görünen adlarınızı ilgili marka kimliklerine bağlama hakkında daha fazla bilgi<br>edinmek için Hotel Center dokümanlarını inceleyebilirsiniz.<br> <br> |
| `checkinTime` | `<br>          Time<br>`<br>Bir kişinin, konaklama tesisine en erken giriş yapabileceği, ISO 8601\<br>biçiminde belirtilen zaman.<br> <br>Örnek: `14:30:00+08:00` |
| `checkoutTime` | `<br>          Time<br>`<br>Bir kişinin, konaklama tesisine en geç giriş yapabileceği, ISO 8601 biçiminde belirtilen zaman.<br>Örnek: `14:30:00+08:00` |
| `containsPlace.additionalType` | `<br>          Text<br>`<br>Bu konaklamanın oda türü. Aşağıdaki değerlerden birini kullanın:<br> <br>- `EntirePlace`<br>- `PrivateRoom`<br>- `SharedRoom` |
| `containsPlace.amenityFeature` | Yinelenen
`amenityFeature`

Tesisin belirli bir özelliğe veya imkanlara sahip olup olmadığını gösterir. Boole örnekleri şu kalıbı izler:

**Boole değerleri**

`amenityFeature.name` özelliği için aşağıdaki değerlerden birini kullanın. Listelemeler
İngilizce olmasa bile değerler İngilizce olmalıdır.

|     |     |
| --- | --- |
| `ac` | Tesisin klimalı olup olmadığını gösterir. |
| `airportShuttle` | Tesis sahibinin, havaalanına veya diğer terminallere çift yönlü ulaşım imkanı sağlayıp sağlamadığını gösterir. |
| `balcony` | Tesisin balkonlu olup olmadığını gösterir. |
| `beachAccess` | Tesisin, yakındaki bir halk plajına erişim imkanının olup olmadığını gösterir. |
| `childFriendly` | Tesisin çocuklar için uygun olup olmadığını gösterir. |
| `crib` | Tesisin beşik temin edip olmadığını gösterir. |
| `elevator` | Tesiste asansör olup olmadığını gösterir. |
| `fireplace` | Tesiste şömine olup olmadığını gösterir. |
| `freeBreakfast` | Tesiste kahvaltı hizmeti sunulup sunulmadığını gösterir. |
| `gymFitnessEquipment` | Tesiste spor salonu veya fitness ekipmanı olup olmadığını gösterir. |
| `heating` | Tesiste ısıtma olup olmadığını gösterir. |
| `hotTub` | Tesiste jakuzi olup olmadığını gösterir. |
| `instantBookable` | Ödeme yaparak tesiste anında rezervasyon yapılıp yapılamayacağını gösterir. Bunun alternatifi, onay beklenmesidir. |
| `ironingBoard` | Tesiste ütü masası olup olmadığını gösterir. |
| `kitchen` | Tesiste mutfak olup olmadığını gösterir. |
| `microwave` | Tesiste mikrodalga fırın olup olmadığını gösterir. |
| `outdoorGrill` | Tesiste ızgara olup olmadığını gösterir. |
| `ovenStove` | Tesiste fırın veya ocak olup olmadığıdır. |
| `patio` | Tesiste veranda olup olmadığını gösterir. |
| `petsAllowed` | Konukların tesise evcil hayvan getirmesine izin verilip verilmediğini gösterir. |
| `pool` | Tesiste havuz olup olmadığıdır. |
| `privateBeachAccess` | Tesisin halka açık olmayan bir plaja özel erişim imkanının olup olmadığını gösterir. |
| `selfCheckinCheckout` | Tesisin kendi kendine giriş ve çıkış yapmayı destekleyip desteklemediğini gösterir. |
| `smokingAllowed` | Odada sigara içilmesine izin verilip verilmediğini gösterir. |

| `tv` | Tesiste televizyon olup olmadığını gösterir. |
| `washerDryer` | Tesiste çamaşır yıkama imkanı olup olmadığını gösterir. |
| `wheelchairAccessible` | Tesisin tekerlekli sandalye kullanımına uygun olup olmadığını gösterir. |
| `wifi` | Tesiste kablosuz ağ olup olmadığını gösterir. |

**Boole olmayan değerler**

`amenityFeature` için aşağıdaki Boole olmayan `name` ve `value` çiftlerini de
destekliyoruz. Listelemeler İngilizce olmasa bile her iki değer de İngilizce olmalıdır.

Boole olmayan değerler şu kalıbı izler:

|     |     |
| --- | --- |
| `<br>                internetType<br>` | Tesiste kullanılabilen internet türü. Önerilen değerlerden bazıları aşağıda verilmiştir:<br> <br>- `Free`<br>- `Paid`<br>- `None`<br> |
| `<br>            parkingType<br>` | Tesiste bulunan otopark türü. Önerilen değerlerden bazıları aşağıda verilmiştir:<br> <br>- `Free`<br>- `Paid`<br>- `None`<br> |
| `<br>            poolType<br>` | Tesiste bulunan havuz türü. Önerilen değerlerden bazıları aşağıda verilmiştir:<br> <br>- `Indoor`<br>- `Outdoor`<br>- `None`<br> |
| `<br>            licenseNum<br>` | Dünyanın belirli bölgelerindeki tesisler için gösterilmesi gereken lisans numarası<br>(turist veya işletme). Bu numara tekrarlanabilir. Birden fazla lisansınız varsa lisans yetkilisini<br>bağlam olarak eklemenizi öneririz (örneğin: `Paris: 123456ABC`).<br> <br> | |
| `containsPlace.bed` | Tekrarlanan `BedDetails`<br>Listelemedeki yatak türü ve sayısı hakkında bilgi.<br> <br> |
| `containsPlace.bed.numberOfBeds` | `Integer`<br>Listelemedeki yatak sayısı. |
| `containsPlace.bed.typeOfBed` | `Text`<br>Listelemedeki yatak türü. Önerilen değerlerden bazıları aşağıda verilmiştir:<br> <br>- `CaliforniaKing`<br>- `King`<br>- `Queen`<br>- `Full`<br>- `Double`<br>- `SemiDouble`<br>- `Single` |
| `containsPlace.floorSize` | `<br>          QuantitativeValue<br>`<br>Konaklama biriminin boyutu. `unitCode` özelliğinin değerleri kullanılarak belirtilmelidir:<br> <br>- Fitkare için: `FTK` veya `SQFT`<br>- Metrekare için: `MTK` veya `SQM`<br> |
| `containsPlace.numberOfBathroomsTotal` | `<br>        Integer<br>`<br>Listelemedeki toplam banyo sayısı. RESO'da belgelenen<br>gayrimenkul kurallarına uyun ve<br>basit toplamlı banyo sayısını kullanın. Örneğin, iki tam banyo ve bir yarım banyo<br>bulunan bir tesiste toplam banyo sayısı 2,5 olur. |
| `containsPlace.numberOfBedrooms` | `<br>        Integer<br>`<br>Listelemedeki toplam yatak odası sayısı. |
| `containsPlace.numberOfRooms` | `<br>          Integer<br>`<br>Listelemedeki toplam oda sayısı. |
| `description` | `<br>          Text<br>`<br>Tesisle ilgili açıklama. |
| `knowsLanguage` | `<br>          Repeated Text<br>`<br>Tesis sahibinin konuşabildiği diller. IETF BCP 47 standardındaki `en-US` veya `fr-FR` gibi dil kodlarını<br>kullanın. |
| `review` | `<br>          Repeated Review<br>`<br>Listelemeyle ilgili bir veya daha fazla kullanıcı yorumu. Yorum snippet'i yönergelerini<br>uygulayın ve hem zorunlu hem de önerilen yorum\<br>özelliklerinin<br>listesine uyun.<br> <br> |
| `review.contentReferenceTime` | `<br>            DateTime<br>`<br>Yazarın konaklamaya başlayacağı tarih. |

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
