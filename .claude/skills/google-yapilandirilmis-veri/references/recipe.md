<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/recipe?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Yemek Tarifi Şema İşaretlemesi

# Yemek tarifi (`Recipe`,`HowTo`,`ItemList`) yapılandırılmış verisi

Google'a, yapılandırılmış verilerle hazırladığınız yemek tarifini anlatarak kullanıcıların tarifinizi bulmasına yardımcı olun.
Yorumcu puanları, yemek pişirme ve hazırlık süreleri ile beslenme
bilgileri gibi bilgileri verdiğinizde Google, tarifinizi daha iyi anlayabilir ve ilginç yöntemlerle kullanıcılara
sunabilir. Yemek tarifleri Google Arama sonuçlarında ve Google
Görseller'de görünebilir.

İçeriğinizi nasıl işaretlediğinize bağlı olarak yemek tarifleriniz aşağıdaki geliştirmeler için uygun olabilir:

| **Yemek tarifi geliştirmeleri** |
| --- |
| **Yemek tarifi barındırma bandı**: Kullanıcıların, yemek tarifi galerinizin sayfalarını keşfetmesine yardımcı olmak için<br> `ItemList` yapılandırılmış veriler ekleyin. |  |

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

Burada, JSON-LD kodu kullanan yemek tarifleriyle ilgili bazı örnekler verilmiştir.

### Arama'da Yemek Tarifi

Burada, Arama'da gösterilmeye uygun bir sayfa örneği verilmiştir.

```
<html>
  <head>
    <title>Non-Alcoholic Piña Colada</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Recipe",
      "name": "Non-Alcoholic Piña Colada",
      "image": [
      "https://example.com/photos/1x1/photo.jpg",
      "https://example.com/photos/4x3/photo.jpg",
      "https://example.com/photos/16x9/photo.jpg"
      ],
      "author": {
        "@type": "Person",
        "name": "Mary Stone"
      },
      "datePublished": "2024-03-10",
      "description": "This non-alcoholic pina colada is everyone's favorite!",
      "recipeCuisine": "American",
      "prepTime": "PT1M",
      "cookTime": "PT2M",
      "totalTime": "PT3M",
      "keywords": "non-alcoholic",
      "recipeYield": "4 servings",
      "recipeCategory": "Drink",
      "nutrition": {
        "@type": "NutritionInformation",
        "calories": "120 calories"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": 5,
        "ratingCount": 18
      },
      "recipeIngredient": [
        "400ml of pineapple juice",
        "100ml cream of coconut",
        "ice"
      ],
      "recipeInstructions": [
        {
          "@type": "HowToStep",
          "name": "Blend",
          "text": "Blend 400ml of pineapple juice and 100ml cream of coconut until smooth.",
          "url": "https://example.com/non-alcoholic-pina-colada#step1",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step1.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Fill",
          "text": "Fill a glass with ice.",
          "url": "https://example.com/non-alcoholic-pina-colada#step2",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step2.jpg"
        },
        {
          "@type": "HowToStep",
          "name": "Pour",
          "text": "Pour the pineapple juice and coconut mixture over ice.",
          "url": "https://example.com/non-alcoholic-pina-colada#step3",
          "image": "https://example.com/photos/non-alcoholic-pina-colada/step3.jpg"
        }
      ],
      "video": {
        "@type": "VideoObject",
        "name": "How to Make a Non-Alcoholic Piña Colada",
        "description": "This is how you make a non-alcoholic piña colada.",
        "thumbnailUrl": [
          "https://example.com/photos/1x1/photo.jpg",
          "https://example.com/photos/4x3/photo.jpg",
          "https://example.com/photos/16x9/photo.jpg"
         ],
        "contentUrl": "https://www.example.com/video123.mp4",
        "embedUrl": "https://www.example.com/videoplayer?video=123",
        "uploadDate": "2024-02-05T08:00:00+08:00",
        "duration": "PT1M33S",
        "interactionStatistic": {
          "@type": "InteractionCounter",
          "interactionType": { "@type": "WatchAction" },
          "userInteractionCount": 2347
        },
        "expires": "2024-02-05T08:00:00+08:00"
       }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

### Bant

`itemList` yapılandırılmış verileri içeren bir tarif özeti sayfası (tarif listesi içeren bir sayfa) örneğini burada bulabilirsiniz. Bu içerik, Arama sonuçlarında bir ızgarada görüntülenmeye uygun olabilir.

```
<html>
  <head>
    <title>Grandma's Best Pie Recipes</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://example.com/apple-pie.html"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "url": "https://example.com/blueberry-pie.html"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "url": "https://example.com/cherry-pie.html"
        }]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

İşaretlemenizin Arama sonuçlarında görünmeye
uygun olması için yapılandırılmış verilerle ilgili genel kurallara uymanız gerekir.

Aşağıdaki yönergeler `Recipe` yapılandırılmış verileri için geçerlidir.

- Belirli bir yemeğin hazırlanmasıyla ilgili içerik için `Recipe` yapılandırılmış verileri kullanın. Örneğin,
"yüz peelingi" veya "parti fikirleri" bir yemek için geçerli adlar değildir.
- Yemek tariflerinizin bir
bantta veya ızgarada görünmesi için aşağıdaki
kurallara uymanız gerekir:
   - Listenizle ilgili tarifleri özetlemek için `ItemList` yapılandırılmış verileri sağlayın.
     `ItemList` yapılandırılmış verilerini ayrı olarak veya yapılandırılmış tarif verileriyle birlikte
     sağlayabilirsiniz.
  - Sitenizde, koleksiyondaki tüm tarifleri listeleyen bir özet sayfası olmalıdır. Örneğin,
     bir kullanıcı Arama sonuçlarından özet bağlantısını tıkladığında
     sitenizde aramasıyla ilgili tariflerin listelendiği bir sayfaya doğru şekilde yönlendirilir.

## Yapılandırılmış veri türü tanımları

İçeriğinizin Google Arama'da zengin sonuç olarak görüntülenmeye uygun olması için gerekli
özellikleri eklemeniz gerekir. İçeriğiniz hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak
için önerilen özellikleri de dahil edebilirsiniz.

### `Recipe`

Tarif içeriğinizi, schema.org `Recipe` türünün aşağıdaki özellikleriyle işaretleyin. `Recipe` öğesinin tanımını
ayrıntılı şekilde
schema.org/Recipe adresinde bulabilirsiniz.
Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `image` | `URL` veya `ImageObject`<br>Tamamlanmış yemeğin resmi.<br>Ek resim yönergeleri:<br> <br>- Resim URL'leri taranabilmeli ve dizine eklenebilmelidir. Google'ın URL'lerinize erişip erişemediğini kontrol etmek için URL Denetleme aracını kullanın.<br>- Resimler, işaretlenmiş içeriği göstermelidir.<br>- Resimler, Google Görseller tarafından desteklenen bir dosya biçiminde olmalıdır.<br>- En iyi sonuçları elde etmek için şu en boy oranlarına sahip yüksek çözünürlüklü (genişlik ve yükseklik çarpımı en az 50 bin piksel olan) birden çok resim sağlamanızı öneririz: 16x9, 4x3 ve 1x1.<br>Örneğin:<br> |
| `name` | `Text`<br>Yemeğin adı. |

| Önerilen özellikler |
| --- |
| `aggregateRating` | `AggregateRating`<br>Öğeye atanan ortalama yorum puanı için ek açıklama. Yorum snippet'i yönergelerini uygulayın ve hem zorunlu hem de önerilen `AggregateRating` özelliklerinin listesine uyun.<br>`Recipe` yapılandırılmış verileri tek bir yorum içerirse yorumcunun adı geçerli bir kişi veya kuruluş olmalıdır. Örneğin, "Malzemelerde %50 indirim" geçerli bir yorumcu adı değildir. |
| `author` | `Person`<br>veya `Organization`<br>Yemek tarifini yazan kişinin veya kuruluşun adı. Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymaya dikkat edin. |
| `cookTime` | `Duration`<br>Varsa yemeğin gerçek pişme süresi ( ISO 8601 biçiminde).<br> <br>Her zaman `prepTime` ile birlikte kullanın. |
| `datePublished` | `Date`<br>Varsa, ISO 8601 biçiminde tarifin yayınlandığı tarih. |
| `description` | `Text`<br>Yemeğin açıklandığı kısa bir özet. |
| `keywords` | `Text`<br>Tarifiniz için mevsim ("yaz"), tatil ("Şeker Bayramı") gibi terimler veya başka açıklamalar ("pratik", "kolay", "özgün").<br>**Ek yönergeler**<br>- Anahtar kelime listesindeki birden fazla girişi virgüllerle ayırın.<br>- Aslında `recipeCategory` veya `recipeCuisine` olan bir etiketi kullanmayın.<br>   <br>  <br>  <br>  **Önerilmeyen**<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  **Önerilen**:<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>   |
| `nutrition.calories` | `Energy`<br>Bu tarifle oluşturulan her bir porsiyondaki toplam kalori<br>miktarı. `nutrition.calories` tanımlıysa porsiyon sayısıyla birlikte<br>`recipeYield` tanımlanmalıdır. |
| `prepTime` | `Duration`<br>Varsa, yemeğin malzemelerini ve çalışma alanını hazırlamak için gereken süre ( ISO 8601 biçiminde).<br>Her zaman `cookTime` ile birlikte kullanın. |
| `recipeCategory` | `Text`<br>Tarifinizin ilgili olduğu öğün veya yemek türü. Örneğin: "akşam yemeği", "ana yemek" veya "tatlı, atıştırmalık". |
| `recipeCuisine` | `Text`<br>Tarifinizle ilişkili bölge. Örneğin, "Fransız", "Akdeniz" veya "Amerikan". |
| `recipeIngredient` | `Text`<br>Yemek tarifinde kullanılan malzeme. <br>Örneğin:<br><br>**Ek yönergeler**:<br>- Yalnızca tarifi yapmak için gereken malzeme metnini ekleyin.<br>- Malzemenin tanımı gibi gereksiz bilgileri eklemeyin. |
| `recipeInstructions` | `HowToStep`, `HowToSection` veya `Text`<br>Yemeği yapmak için gerçekleştirilecek adımlar.<br>`recipeInstructions` değerini ayarlamak için kullanabileceğiniz çeşitli seçenekler vardır. `HowToStep` kullanmanızı öneririz. `HowToSection` ayrıca, tarifin bölümleri olduğunda HowToStep'leri gruplamak için de kullanılabilir.<br>- **`HowToStep`**: Bu yemek tarifinin adımlarını `HowToStep` ile belirtin.<br>   <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>- **`HowToSection` (yalnızca bir tarifte birden fazla bölüm varsa)**: Adımları birden fazla bölümde gruplamak için kullanın. Örnek için bkz. `HowToSection`.<br>   <br>- **Tek veya tekrarlanan metin özelliği**: Bir veya daha fazla adım içeren bir metin bloku. Google tüm adımları tek bir bölüm olarak işler. Tekrarlanan özellik değerleri tek bir metin blokunda sıralanır. Google, daha sonra tek metin blokunu otomatik olarak ayrı adımlara bölmeyi dener. Google, bölüm adlarını, adım numaralarını, anahtar kelimeleri ve tarif adımı metninde yanlış şekilde gösterilebilecek diğer her şeyi bulup kaldırmaya çalışır. En iyi sonuçları elde etmek için adımları `HowToStep` etiketini kullanarak bir şekilde belirtmenizi öneririz.<br>   <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>**Ek yönergeler**<br>- Başka bir yere ait olan meta verileri eklemeyin. Özellikle, yazarı belirtmek için `author`, mutfağı belirtmek için `recipeCuisine`, kategori için `recipeCategory` ve diğer anahtar kelimeler için `keywords` özelliklerini kullanın.<br>- Yalnızca yemeğin nasıl yapılacağıyla ilgili metin ekleyin,<br>   "Yol Tarifi", "Videoyu izle", "1. Adım" gibi başka metinler eklemeyin. Bu kelime öbeklerini yapılandırılmış verilerin dışında belirtin.<br>   <br>  **Önerilmeyen**<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  **Önerilen**:<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>   |
| `recipeYield` | `Text` veya `Integer`<br>Varsa, tarifle hazırlanan miktar. Bu tariften elde edilen porsiyon sayısını yalnızca bir sayıyla belirtin. Farklı bir birim (örneğin, öğe sayısı) kullanmak istiyorsanız ek getiri ekleyebilirsiniz. Bu, porsiyon başına besin bilgileri (`nutrition.calories` gibi) belirtirseniz gereklidir.<br> <br>Örnek<br> |
| `totalTime` | `Duration`<br>Varsa, ISO 8601 biçiminde belirtilen, yemeği pişmeye hazırlamak için gereken süre.<br> <br>`totalTime` veya `cookTime` ile `prepTime` öğelerinin bir birleşimini kullanın. |
| `video` | `VideoObject`<br>Yemek hazırlama adımlarını gösteren bir video. Zorunlu ve önerilen<br>Video özellikleri listesine uyun. |

### `HowToSection`

Bir tarifle ilgili talimatların bir bölümünü oluşturan bir dizi adımı (veya alt bölümü)
gruplandırmak için `HowToSection` kullanın. `HowToSection` öğesini doğrudan
`recipeInstructions` özelliğinin tanımı içinde veya başka bir `HowToSection` öğesine ait bir `itemListElement` olarak
belirtin.

`HowToSection` türü, tek bir tarifin bir bölümünü tanımlar ve bir veya
daha fazla adımdan oluşur. Aynı yemekle ilgili farklı tarifler tanımlamak için `HowToSection`
kullanmayın; bunun yerine, tek bir tarifin parçası olarak `HowToSection` kullanın. Bir yemekle
ilgili birden fazla tarifin listelenmesi için birden fazla `Recipe` nesnesi kullanın. Örneğin, elmalı turta yapmanın birden fazla yolunu belirtmek için, bunları `HowToSection` nesneleri olarak değil, birden çok `Recipe` nesnesi olarak listeleyin.

`HowToSection` öğesinin tam tanımını schema.org/HowToSection adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `itemListElement` | `HowToStep`<br>Bölüm ve/veya alt bölümler için ayrıntılı adımların listesi. Örneğin, bir pizza tarifinde, hamurun<br>yapılmasıyla ilgili adımlar, malzemelerin hazırlanması için bir bölüm<br>ve karıştırıp pişirilmesi aşaması için de başka bir bölüm olabilir.<br>Örnek:<br> |
| `name` | `Text`<br>Bölümün adı. |

### `HowToStep`

İçeriğiniz için uygunsa tarifin bir kısmının nasıl yapacağınızı açıklayan bir veya daha fazla cümleyi gruplandırmak için `HowToStep` etiketini kullanın. Cümleleri içeren `text` özelliğini tanımlayın
veya dönüşümlü olarak her bir cümle için `HowToDirection` veya `HowToTip`
ile `itemListElement` özeliğini tanımlayın.

Yemek tarifinizin adımlarını HowToStep türünün
aşağıdaki özellikleriyle işaretleyin. Bir `HowToStep` özelliğini doğrudan `recipeInstructions` özelliğinin tanımında veya `HowToSection` için `itemListElement` olarak belirtin.

`HowToStep` öğesinin tam tanımını
schema.org/HowToStep adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `itemListElement` | `HowToDirection` veya `HowToTip`<br>Tarifler veya ipuçları dahil olmak üzere ayrıntılı alt adımların listesi.<br>`text` kullanılıyorsa isteğe bağlıdır. |
| `text` | `Text`<br>Bu adımla ilgili tam talimat metni.<br>`itemListElement` kullanılıyorsa isteğe bağlıdır. Ek kurallar:<br>- "Yalnızca talimat metni ekleyin, "Yol Tarifi", "Videoyu izle", "1. Adım"<br>   gibi başka metinler eklemeyin. Bu kelime öbeklerini, işaretlenmiş özelliğin dışında belirtin.<br>   <br>  <br>  <br>  **Önerilmeyen**<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  **Önerilen**:<br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>   |

| Önerilen özellikler |
| --- |
| `image` | `ImageObject` veya `URL`<br>Adımla ilgili bir resim. Ek resim yönergeleri:<br> <br>- Resim URL'leri taranabilmeli ve dizine eklenebilmelidir.<br>- Resimler, işaretlenmiş içeriği göstermelidir.<br>- Resimler .jpg, .png veya .gif biçiminde olmalıdır |
| `name` | `Text`<br>Adımı özetleyen kelime veya kısa ifade. Örneğin, "Elmalı turta hamurunu hazırlama".<br>Açıklayıcı olmayan metin (örneğin, "1. Adım: \[metin\]") veya başka bir adım sayısı biçimi<br>(örneğin, "1. \[metin\]") kullanmayın. |
| `url` | `URL`<br>Doğrudan adıma bağlanan bir `URL` (varsa). Örneğin, bir sabit bağlantı parçası. |
| `video` | `VideoObject` veya `Clip`<br>Bu adım için bir video veya videonun bir klibi. <br>`VideoObject` için, zorunlu ve<br>önerilen<br>Video<br>veya Klip özellikleri listesini izleyin. |

### `HowToDirection` ve `HowToTip`

Varsa, yol tariflerini veya ipuçlarını açıklamak için `HowToDirection` ve `HowToTip` öğelerini kullanın.
Aynı zorunlu ve önerilen özelliklere sahiptirler.

`HowToDirection` ve `HowToTip` öğelerinin tam tanımlarını schema.org/HowToDirection ve schema.org/HowToTip adreslerinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `text` | `Text`<br>Tarifin veya ipucunun metni. |

### `ItemList`

Tarifin özelliklerine ek olarak, ana makineye özel listeler için aşağıdaki özellikleri ekleyin. `ItemList` zorunlu değildir, ancak tarifinizin bir ana makine bandına uygun olmasını istiyorsanız aşağıdaki özellikleri eklemeniz gerekir. Barındırma bandı hakkında daha fazla bilgi için bkz.
Bant.

`ItemList` öğesinin tam tanımını schema.org/ItemList adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `itemListElement` | `ListItem`<br>Tek öğe sayfası için ek açıklama. |
| `ListItem.position` | `Integer`<br>Listedeki öğe sayfasının konum sırası. Örneğin:<br> |
| `ListItem.url` | `URL`<br>Öğe sayfasının standart URL'si. Her öğenin benzersiz bir URL’si olmalıdır. |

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
