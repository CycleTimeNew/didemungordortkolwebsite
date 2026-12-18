<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/dataset?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Veri Kümesi Yapılandırılmış Verisi

# Veri kümesi (`Dataset`,`DataCatalog`,`DataDownload`) yapılandırılmış verisi

Bir veri kümesinin adı, açıklaması, oluşturucusu ve dağıtım biçimleri gibi
destekleyici bilgileri yapılandırılmış veri olarak sağladığınızda söz konusu veri kümesini Veri Kümesi Arama
aracında bulmak daha kolay olur. Google'ın veri kümesi keşfine yaklaşımı, schema.org'dan ve veri kümelerini açıklayan sayfalara eklenebilecek diğer meta veri standartlarından faydalanır. Bu işaretlemenin amacı; yaşam bilimleri, sosyal bilimler, makine öğrenimi gibi alanlardan, şehre ve devlete ait verilerden elde edilen veri kümelerinin keşfedilmesini kolaylaştırmaktır.

Burada, veri kümesi olarak nitelendirilebilecek bazı örnekleri görebilirsiniz:

- Bazı veriler içeren bir tablo veya CSV dosyası
- Düzenlenmiş bir tablo koleksiyonu
- Veri içeren özel bir biçimdeki bir dosya
- Birlikte anlamlı bir veri kümesi oluşturan dosya koleksiyonu
- İşlemek üzere özel bir araca yüklemek isteyebileceğiniz, başka biçimde veriler içeren bir yapılandırılmış nesne
- Veri yakalayan resimler
- Eğitilmiş parametreler veya sinir ağı yapısı tanımları gibi makine öğrenimiyle ilgili dosyalar

## Yapılandırılmış veri ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Zorunlu özellikleri ekleyin. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Veri Kümesi Arama sonuçlarından veri kümesi silme

Veri Seti Arama sonuçlarında bir veri kümesinin görünmesini istemiyorsanız veri kümenizin nasıl dizine eklendiğini kontrol etmek için robots`meta`etiketini kullanın. Değişikliklerin Veri Kümesi Arama'ya yansımasının biraz zaman alabileceğini (tarama zamanlamasına bağlı olarak günler veya haftalar sürebilir) unutmayın.

## Veri kümesi keşfi konusundaki yaklaşımımız

Web sayfalarındaki veri kümeleriyle ilgili yapılandırılmış verileri, schema.org `Dataset` işaretlemesini veya W3C'nin Data Catalog Vocabulary (DCAT) biçiminde gösterilen eşdeğer yapıları kullanarak anlayabiliriz. Ayrıca, yapılandırılmış verilere yönelik deneysel desteği W3C CSVW doğrultusunda araştırıyoruz ve veri kümesi açıklamasına yönelik en iyi uygulamalar ortaya çıktıkça yaklaşımımızı geliştirmeyi ve uyarlamayı umuyoruz. Veri kümesi keşfi konusundaki yaklaşımımız hakkında daha fazla bilgi için Veri kümelerinin keşfini kolaylaştırma bölümüne bakın.

## Örnekler

Zengin Sonuçlar Testi'nde JSON-LD ve schema.org söz dizimini (tercih edilen) kullanan veri kümeleriyle ilgili bir örneği burada bulabilirsiniz. Aynı schema.org sözlüğü, RDFa 1.1 veya Mikro veri söz dizimlerinde de kullanılabilir.
Meta verileri açıklamak için W3C DCAT sözlüğünü de kullanabilirsiniz. Aşağıdaki örnek, gerçek bir veri kümesi açıklamasına dayanmaktadır.

JSON-LDRDFa

Bir JSON-LD veri kümesi örneğini burada bulabilirsiniz:

```
<html>
  <head>
    <title>NCDC Storm Events Database</title>
    <script type="application/ld+json">
    {
      "@context":"https://schema.org/",
      "@type":"Dataset",
      "name":"NCDC Storm Events Database",
      "description":"Storm Data is provided by the National Weather Service (NWS) and contain statistics on...",
      "url":"https://catalog.data.gov/dataset/ncdc-storm-events-database",
      "sameAs":"https://gis.ncdc.noaa.gov/geoportal/catalog/search/resource/details.page?id=gov.noaa.ncdc:C00510",
      "identifier": ["https://doi.org/10.1000/182",
                     "https://identifiers.org/ark:/12345/fk1234"],
      "keywords":[
         "ATMOSPHERE > ATMOSPHERIC PHENOMENA > CYCLONES",
         "ATMOSPHERE > ATMOSPHERIC PHENOMENA > DROUGHT",
         "ATMOSPHERE > ATMOSPHERIC PHENOMENA > FOG",
         "ATMOSPHERE > ATMOSPHERIC PHENOMENA > FREEZE"
      ],
      "license" : "https://creativecommons.org/publicdomain/zero/1.0/",
      "isAccessibleForFree" : true,
      "hasPart" : [
        {
          "@type": "Dataset",
          "name": "Sub dataset 01",
          "description": "Informative description of the first subdataset...",
          "license" : "https://creativecommons.org/publicdomain/zero/1.0/",
          "creator":{
             "@type":"Organization",
             "name": "Sub dataset 01 creator"
          }
        },
        {
          "@type": "Dataset",
          "name": "Sub dataset 02",
          "description": "Informative description of the second subdataset...",
          "license" : "https://creativecommons.org/publicdomain/zero/1.0/",
          "creator":{
             "@type":"Organization",
             "name": "Sub dataset 02 creator"
          }
        }
      ],
      "creator":{
         "@type":"Organization",
         "url": "https://www.ncei.noaa.gov/",
         "name":"OC/NOAA/NESDIS/NCEI > National Centers for Environmental Information, NESDIS, NOAA, U.S. Department of Commerce",
         "contactPoint":{
            "@type":"ContactPoint",
            "contactType": "customer service",
            "telephone":"+1-828-271-4800",
            "email":"ncei.orders@noaa.gov"
         }
      },
      "funder":{
         "@type": "Organization",
         "sameAs": "https://ror.org/00tgqzw13",
         "name": "National Weather Service"
      },
      "includedInDataCatalog":{
         "@type":"DataCatalog",
         "name":"data.gov"
      },
      "distribution":[
         {
            "@type":"DataDownload",
            "encodingFormat":"CSV",
            "contentUrl":"https://www.ncdc.noaa.gov/stormevents/ftp.jsp"
         },
         {
            "@type":"DataDownload",
            "encodingFormat":"XML",
            "contentUrl":"https://gis.ncdc.noaa.gov/all-records/catalog/search/resource/details.page?id=gov.noaa.ncdc:C00510"
         }
      ],
      "temporalCoverage":"1950-01-01/2013-12-18",
      "spatialCoverage":{
         "@type":"Place",
         "geo":{
            "@type":"GeoShape",
            "box":"18.0 -65.0 72.0 172.0"
         }
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Aşağıda, DCAT sözlüğünü kullanan bir RDFa veri kümesi örneği verilmiştir (Zengin Sonuçlar Testi'nde desteklenmez):

## Yönergeler

Siteler, yapılandırılmış veri yönergelerine uymalıdır. Yapılandırılmış veri yönergelerine ek olarak, aşağıdaki site haritasının yanı sıra kaynak ve köken ile ilgili en iyi uygulamaları öneririz.

### Site haritası en iyi uygulamaları

Google’ın URL’lerinizi bulmasına yardımcı olmak için bir site haritası dosyası kullanın. Site haritası dosyalarının ve `sameAs` işaretlemesinin kullanılması, veri kümesi açıklamalarının sitenizde nasıl yayınlandığını belgelemeye yardımcı olur.

Bir veri kümesi havuzunuz varsa muhtemelen en az iki sayfa türünüz olur: her bir veri kümesi için standart ("açılış") sayfalar ve birden fazla veri kümesinin listelendiği sayfalar (örneğin, arama sonuçları veya bazı veri kümelerinin alt kümeleri). Standart sayfalara bir veri kümesiyle ilgili yapılandırılmış veri eklemenizi öneririz. Arama sonuçları sayfalarındaki girişler gibi veri kümesinin birden çok kopyasına yapılandırılmış veri eklerseniz standart sayfaya bağlantı vermek için `sameAs` özelliğini kullanın.

### Kaynak ve köken en iyi uygulamaları

Açık veri kümelerinin yeniden yayınlanması, toplanması ve başka veri kümelerine dayanması yaygın görülen bir durumdur.
Bu, bir veri kümesinin başka bir veri kümesinin kopyası olduğu veya başka bir veri kümesine dayandığı durumları göstermek için kullandığımız yaklaşımın bir ilk taslağıdır.

- Veri kümesi veya açıklamanın başka yerde yayınlanmış materyallerin yeniden yayını olduğu durumlarda, orijinale en uygun standart URL’leri belirtmek için `sameAs` özelliğini kullanın. `sameAs` değerinin, veri kümesinin kimliğini açık bir şekilde belirtmesi gerekir. Diğer bir deyişle, iki farklı veri kümesi için aynı `sameAs` değerini kullanmayın.
- Yeniden yayınlanan veri kümesinin (meta verileri dahil) önemli ölçüde değiştiği durumlarda `isBasedOn` özelliğini kullanın.
- Bir veri kümesi birkaç orijinalden türetildiğinde veya toplandığında `isBasedOn` özelliğini kullanın.
- Alakalı Dijital Nesne tanımlayıcılarını (DOI'ler) veya Kompakt Tanımlayıcıları eklemek için `identifier` özelliğini kullanın. Veri kümesinde birden fazla tanımlayıcı varsa `identifier` özelliğini tekrarlayın. JSON-LD kullanılıyorsa bu, JSON listesi söz dizimi kullanılarak gösterilir.

Önerilerimizi, özellikle köken açıklaması, sürüm oluşturma ve zaman serisi yayınlarıyla ilişkili tarihlerle ilgili geri bildirimlere dayanarak daha iyi hale getirmeyi umuyoruz. Lütfen topluluk tartışmalarına katılın.

### Metin özelliği önerileri

Tüm metin özelliklerini en fazla 5.000 karakter ile sınırlandırmanızı öneririz. Google Veri Seti Arama, metin özelliklerinin yalnızca ilk 5.000 karakterini kullanır. Adlar ve başlıklar genellikle birkaç kelimeden veya kısa bir cümleden oluşur.

## Bilinen Hatalar ve Uyarılar

Google'ın Zengin Sonuçlar Testi'nde ve diğer doğrulama sistemlerinde hatalar veya uyarılarla karşılaşabilirsiniz. Doğrulama sistemleri, kuruluşların iletişim bilgilerinin `contactType` içermesi gerektiğini de belirtebilir; faydalı değerler arasında `customer service`, `emergency`, `journalist`, `newsroom` ve `public engagement` bulunur.
Ayrıca, `mainEntity` özelliği için beklenmedik bir değer olan `csvw:Table` hatalarını yok sayabilirsiniz.

## Yapılandırılmış veri türü tanımları

İçeriğinizin zengin sonuç olarak görüntülenmeye uygun olması için gereken özellikleri eklemeniz gerekir.
İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

İşaretlemenizi doğrulamak için Zengin Sonuçlar Testi'ni kullanabilirsiniz.

Buradaki asıl amaç, bir veri kümesi ile ilgili bilgileri (kümenin meta verileri) açıklamak ve içeriklerini temsil etmektir. Örneğin, veri kümesi meta verileri, veri kümesinin ne hakkında olduğunu, hangi değişkenleri ölçtüğünü, kimin tarafından oluşturulduğunu ve benzer bilgileri belirtir. Örneğin, değişkenler için belirli değerler içermez.

### `Dataset`

`Dataset` öğesinin tam tanımını schema.org/Dataset adresinde bulabilirsiniz.

Lisans, yayınlanma zamanı, DOI'si veya farklı bir veri havuzundaki veri kümesi standart sürümünü işaret eden bir `sameAs` özelliği gibi veri kümesinin yayınlanmasıyla ilgili ek bilgileri açıklayabilirsiniz. Köken ve lisans bilgileri sağlayan veri kümeleri için `identifier`, `license` ve `sameAs` ekleyin.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `description` | `Text`<br>Veri kümesini açıklayan kısa bir özet.<br>**Yönergeler**<br>- Özet, 50-5.000 karakter uzunluğunda olmalıdır.<br>- Özet, Markdown söz dizimini içermelidir. Yerleştirilmiş resimlerin, mutlak yol URL'leri kullanmaları gerekir (göreli yollar yerine).<br>- JSON-LD biçimini kullanırken yeni satırları `\n` (iki karakter: ters eğik çizgi ve küçük "n" harfi) ile belirtin. |
| `name` | `Text`<br>Veri kümesinin açıklayıcı adı. Örneğin, "Kuzey Yarım Küre'de kar kalınlığı".<br>**Yönergeler**<br>- Farklı veri kümeleri için mümkün olduğunca benzersiz adlar kullanın.<br>**Önerilen**: İki farklı veri kümesi için `<br>               "Snow depth in the Northern Hemisphere"` ve `"Snow depth in the Southern Hemisphere"`.<br>**Önerilmeyen**: İki farklı veri kümesi için `"Snow depth"` ve `"Snow depth"`. |

| Önerilen özellikler |
| --- |
| `alternateName` | `Text`<br>Bu veri kümesini tanımlamak için kullanılmış olan takma adlar veya kısaltmalar gibi alternatif adlar. Örneğin (JSON-LD biçiminde):<br> |
| `creator` | `Person` veya<br> `Organization`<br>Bu veri kümesinin üreticisi veya yazarı. Kullanıcıları benzersiz bir şekilde tanımlamak için `Person` türünün `sameAs` özelliğinin değeri olarak ORCID ID'yi kullanın. Kurum ve kuruluşları benzersiz bir şekilde tanımlamak için ROR ID'yi kullanın.<br>Örneğin (JSON-LD biçiminde):<br> |
| `citation` | `Text` veya `CreativeWork`<br>Alıntı yapılan veri kümesinin kendisine ek olarak veri sağlayıcısı tarafından önerilen akademik makaleleri tanımlar. Veri kümesinin kendisi için olan alıntıyı, `name`, `identifier`, `creator` ve `publisher` gibi diğer özelliklerle sağlayın.<br>Örneğin bu özellik, veri tanımlayıcısı, veri kağıdı veya bu veri kümesi için tamamlayıcı materyal olan bir makale gibi ilgili akademik yayını benzersiz şekilde tanımlayabilir. Örnekler (JSON-LD biçiminde):<br><br><br><br><br>**Ek yönergeler**<br>- Bu özelliği, veri kümesinin kendisi için alıntı bilgilerini sağlamak amacıyla kullanmayın. Bu alan, veri setinin kendisini değil, ilgili akademik makaleleri tanımlamak içindir. Veri kümesinin kendisini alıntılamak için gereken bilgileri sağlarken, bu özellik yerine `name`, `identifier`, `creator` ve `publisher` özelliklerini kullanın.<br>- Alıntı özelliğini bir alıntı snippet'iyle doldururken, mümkün olduğunda makale tanımlayıcısını (DOI gibi) sağlayın.<br>   <br>  **Önerilen**: ` "Doe J (2014) Influence of X.<br>                 Biomics 1(1). https://doi.org/10.1111/111"`<br>  <br>  **Önerilmeyen**: `"Doe J (2014) Influence of X.<br>                 Biomics 1(1)."` |
| `funder` | `Person` veya<br> `Organization`<br>Bu veri kümesi için maddi destek sağlayan bir kişi veya kuruluş. Kullanıcıları benzersiz bir şekilde tanımlamak için `Person` türünün `sameAs` özelliğinin değeri olarak ORCID ID'yi kullanın. Kurum ve kuruluşları benzersiz bir şekilde tanımlamak için ROR ID'yi kullanın.<br>Örneğin (JSON-LD biçiminde):<br> |
| `hasPart` veya `isPartOf` | `URL` veya<br> `Dataset`<br>Veri kümesi daha küçük veri kümelerinden oluşan bir koleksiyonsa<br>bu ilişkiyi belirtmek için `hasPart` özelliğini kullanın. Tersine, veri kümesi daha büyük bir veri kümesinin<br>parçasıysa `isPartOf` özelliğini kullanın. Her iki özellik de bir URL veya `Dataset` örneği<br>biçiminde olabilir. Değer olarak `Dataset` kullanılıyorsa bağımsız<br>bir `Dataset` için gereken tüm özellikleri içermelidir.<br>Örnekler:<br><br> |
| `identifier` | `URL`, `Text` veya `PropertyValue`<br>DOI veya Kompakt Tanımlayıcı gibi bir tanımlayıcı. Veri kümesinde birden fazla tanımlayıcı varsa `identifier` özelliğini tekrarlayın. JSON-LD kullanılıyorsa bu, JSON listesi söz dizimi kullanılarak gösterilir. |
| `isAccessibleForFree` | `Boolean`<br>Veri kümesinin ücretsiz olarak erişilebilir olup olmadığı. |
| `keywords` | `Text`<br>Veri kümesini özetleyen anahtar kelimeler. |
| `license` | `URL` veya `CreativeWork`<br>Veri kümesinin dağıtımını belirleyen bir lisans. Örneğin:<br><br><br>**Ek yönergeler**<br>- Kullanılan lisansın belirli bir sürümünü açıkça tanımlayan bir URL sağlayın.<br>   <br>  **Önerilen**<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  **Önerilmeyen**<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>   |
| `measurementTechnique` | `Text` veya `URL`<br>`variableMeasured` özelliğinde açıklanan değişkenlere karşılık gelebilen veri kümesinde kullanılan teknik, teknoloji veya metodoloji. |
| `sameAs` | `URL`<br>Veri kümesinin kimliğini açık bir şekilde tanımlayan bir referans web sayfasının URL'si. |
| `spatialCoverage` | `Text` veya `Place`<br>Veri kümesinin uzamsal yönünü açıklayan tek bir nokta sağlayabilirsiniz. Bu özelliği yalnızca veri kümesi uzamsal bir boyuta sahipse ekleyin. Örneğin, tüm ölçümlerin toplandığı tek bir nokta veya bir alan için sınırlayıcı kutunun koordinatları.<br>**Noktalar**<br><br>**Şekiller**<br>Farklı şekillerdeki alanları açıklamak için `GeoShape` özelliğini kullanın. Örneğin, bir sınırlayıcı kutu belirtmek için.<br><br>**`box`, `circle`, `line` veya `polygon` özelliklerinin içindeki noktalar, enlem ve boylama (bu sırayla) karşılık gelen, boşlukla ayrılmış iki değer çifti olarak ifade edilmelidir.**<br>**Adlandırılmış konumlar**<br> |
| `temporalCoverage` | `Text`<br>Veri kümesindeki veriler belirli bir zaman aralığını kapsar. Bu özelliği yalnızca veri kümesi geçici bir boyuta sahipse ekleyin. Schema.org, zaman aralıklarını ve zaman noktalarını açıklamak için ISO 8601 standardını kullanır. Veri kümesi aralığına bağlı olarak tarihleri farklı biçimde tanımlayabilirsiniz. Açık uçlu aralıkları iki ondalık işaretiyle (`..`) belirtin.<br> <br>**Tek tarih**<br><br>**Dönem**<br><br>**Açık uçlu dönem**<br> |
| `variableMeasured` | `Text` veya `PropertyValue`<br>Bu veri kümesinin ölçtüğü değişken. Örneğin, sıcaklık veya basınç. |
| `version` | `Text` veya `Number`<br>Veri kümesinin sürüm numarası. |
| `url` | `URL`<br>Veri kümesini açıklayan bir sayfanın konumu. |

### `DataCatalog`

`DataCatalog` öğesinin tam tanımını schema.org/DataCatalog adresinde bulabilirsiniz.

Veri kümeleri genellikle başka birçok veri kümesi içeren veri havuzlarında yayınlanır. Aynı veri kümesi, böyle birden fazla veri havuzuna dahil edilebilir. Aşağıdaki özellikleri kullanıp doğrudan başvuruda bulunarak bu veri kümesinin ait olduğu Data Catalog'a referans verebilirsiniz.

| Önerilen özellikler |
| --- |
| `includedInDataCatalog` | `DataCatalog`<br>Veri kümesinin ait olduğu katalog. |

### `DataDownload`

`DataDownload` öğesinin tam tanımını schema.org/DataDownload adresinde bulabilirsiniz. Dataset özelliklerine ek olarak, indirme seçenekleri sunan veri kümeleri için aşağıdaki özellikleri ekleyin.

URL genellikle veri kümesini tanımlayan açılış sayfasını işaret ettiğinden `distribution` özelliği, veri kümesinin kendisinin nasıl alınacağını açıklar. `distribution` özelliği, verilerin nereden alınacağını ve hangi biçimde olacağını açıklar. Bu özelliğin birkaç değeri olabilir: Örneğin, bir CSV sürümünün bir URL'si vardır ve bir Excel sürümü başka bir URL'de bulunmaktadır.

| Zorunlu özellikler |
| --- |
| `distribution.contentUrl` | `URL`<br>İndirme bağlantısı. |

| Önerilen özellikler |
| --- |
| `distribution` | `DataDownload`<br>Veri kümesi indirme dosyasının konumunun ve indirilecek dosya biçiminin açıklaması. |
| `distribution.encodingFormat` | `Text` veya `URL`<br>Dağıtımın dosya biçimi. |

### Tablo biçiminde veri kümeleri

Tablo biçiminde veri kümesi, öncelikle bir satır ve sütun ızgarası şeklinde düzenlenir.
Tablo biçiminde veri kümelerini yerleştiren sayfalar için temel yaklaşıma dayanarak, daha belirgin bir işaretleme de oluşturabilirsiniz. Şu anda, HTML sayfasındaki kullanıcı odaklı tablo biçimli içeriğe paralel olarak sağlanan bir CSVW ("Web’deki CSV", bkz. W3C) çeşidini anlıyoruz.

Burada, CSVW JSON-LD biçiminde kodlanmış küçük bir tabloyu gösteren bir örneği görebilirsiniz. Zengin Sonuçlar Testi'nde bazı bilinen hatalar bulunmaktadır.

```
<html>
  <head>
    <title>American Humane Association</title>
    <script type="application/ld+json">
    {
      "@context": ["https://schema.org", {"csvw": "https://www.w3.org/ns/csvw#"}],
      "@type": "Dataset",
      "name":"AMERICAN HUMANE ASSOCIATION",
      "description": "ProPublica's Nonprofit Explorer lets you view summaries of 2.2 million tax returns from tax-exempt organizations and see financial details such as their executive compensation and revenue and expenses. You can browse raw IRS data released since 2013 and access over 9.4 million tax filing documents going back as far as 2001.",
      "publisher": {
        "@type": "Organization",
        "name": "ProPublica"
      },
      "mainEntity" : {
        "@type" : "csvw:Table",
        "csvw:tableSchema": {
          "csvw:columns": [
            {
              "csvw:name": "Year",
              "csvw:datatype": "string",
              "csvw:cells": [
                {
                  "csvw:value": "2024",
                  "csvw:primaryKey": "2024"
                },
                {
                  "csvw:value": "2024",
                  "csvw:primaryKey": "2024"
                }]
            },
            {
              "csvw:name": "Organization name",
              "csvw:datatype": "string",
              "csvw:cells": [
                {
                  "csvw:value": "AMERICAN HUMANE ASSOCIATION",
                  "csvw:primaryKey": "2024"
                },
                {
                  "csvw:value": "AMERICAN HUMANE ASSOCIATION",
                  "csvw:primaryKey": "2024"
                }]
            },
            {
              "csvw:name": "Organization address",
              "csvw:datatype": "string",
              "csvw:cells": [
                {
                  "csvw:value": "1400 16TH STREET NW",
                  "csvw:primaryKey": "2024"
                },
                {
                  "csvw:value": "1400 16TH STREET NW",
                  "csvw:primaryKey": "2024"
                }]
            },
            {
              "csvw:name": "Organization NTEE Code",
              "csvw:datatype": "string",
              "csvw:cells": [
                {
                  "csvw:value": "D200",
                  "csvw:notes": "Animal Protection and Welfare",
                  "csvw:primaryKey": "2024"
                },
                {
                  "csvw:value": "D200",
                  "csvw:notes": "Animal Protection and Welfare",
                  "csvw:primaryKey": "2024"
                }]
            },
            {
              "csvw:name": "Total functional expenses ($)",
              "csvw:datatype": "integer",
              "csvw:cells": [
                {
                  "csvw:value": "13800212",
                  "csvw:primaryKey": "2024"
                },
                {
                  "csvw:value": "13800212",
                  "csvw:primaryKey": "2024"
                }]
            }]
        }
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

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

### Belirli veri kümesi, Veri Kümesi Arama sonuçlarında görünmüyor

**Sorunun nedeni**: Sitenizde veri kümelerini açıklayan sayfada yapılandırılmış veriler yoktur veya sayfa henüz taranmamıştır.

**Sorunu düzeltme**

1. Veri Seti Arama sonuçlarında görmeyi beklediğiniz sayfanın bağlantısını kopyalayıp Zengin Sonuçlar Testi'ne yapıştırın. "Sayfa bu test tarafından bilinen zengin sonuçlar için uygun değil" veya "Tüm işaretleme zengin sonuçlar için uygun değil" mesajı görüntüleniyorsa bu, sayfada veri kümesi işaretlemesi bulunmadığı veya işaretlemenin hatalı olduğu anlamına gelir. Bu sorunu, Yapılandırılmış veri ekleme bölümüne bakarak düzeltebilirsiniz.
2. Sayfada işaretleme varsa henüz taranmamış olabilir. Search Console ile tarama durumunu kontrol edebilirsiniz.

### Sonuçlara göre şirket logosu eksik veya doğru görünmüyor

**Sorunun nedeni**: Sayfanızda kuruluş logoları için schema.org işaretlemesi eksik olabilir veya işletmeniz Google ile oluşturulmamış olabilir.

**Sorunu düzeltme**

1. Sayfanıza yapılandırılmış logo verileri ekleyin.
2. İşletme bilgilerinizi Google ile oluşturun.
