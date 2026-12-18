<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# İçerik Haritası (BreadcrumbList) İşaretlemesi Nasıl Eklenir?

# İçerik haritası (`BreadcrumbList`) yapılandırılmış verileri

Bir sayfadaki içerik haritası yolu, sayfanın site hiyerarşisindeki konumunu belirtir ve kullanıcıların bir siteyi etkili bir şekilde anlamasına ve keşfetmesine yardımcı olabilir. Bir kullanıcı, içerik haritası yolundaki son içerik haritasından başlayarak, her seferinde bir seviye ilerleyip site hiyerarşisinin en üstüne kadar gidebilir.

## Özelliğin kullanılabilirliği

Bu özellik, Google Arama'nın kullanılabildiği tüm bölgelerde ve dillerde masaüstü cihazlarda kullanılabilir.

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

Google Arama, arama sonuçlarındaki sayfadan alınan bilgileri kategorilere ayırmak için bir web sayfasının gövdesindeki içerik haritası işaretlemesini kullanır. Aşağıdaki kullanım durumlarında gösterildiği gibi, genellikle kullanıcılar bir sayfaya çok farklı türlerde arama sorgularından ulaşabilir. Her arama aynı web sayfasını döndürebilir ancak içerik haritası, içeriği Google Arama sorgusunun bağlamında sınıflandırır. Kurgusal bir kitap ödülünün kazananlarına ait sayfada aşağıdaki içerik haritası yolları kullanılabilir:

### Tek içerik haritası yolu

Sayfaya yönlendiren tek bir içerik haritası yolu varsa sayfa aşağıdaki içerik haritası yolunu belirtebilir:

Kitaplar› Bilim Kurgu›
Ödül Kazananlar

JSON-LDRDFaMikro veriHTML

Söz konusu içerik haritasını desteklemek için bir JSON-LD örneğini burada bulabilirsiniz:

```
<html>
  <head>
    <title>Award Winners</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Books",
        "item": "https://example.com/books"
      },{
        "@type": "ListItem",
        "position": 2,
        "name": "Science Fiction",
        "item": "https://example.com/books/sciencefiction"
      },{
        "@type": "ListItem",
        "position": 3,
        "name": "Award Winners"
      }]
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

Söz konusu içerik haritasını desteklemek için bir RDFa örneğini burada bulabilirsiniz:

Söz konusu içerik haritasını desteklemek için bir Mikro veri örneğini burada bulabilirsiniz:

Aşağıda, görsel tasarımın parçası olarak sayfada yer alan bir HTML içerik haritası bloğu örneği verilmiştir.

### Çoklu içerik haritası yolu

Sitenizdeki bir sayfaya gitmenin birden fazla yolu varsa tek bir sayfa için çoklu içerik haritası yolu belirtebilirsiniz. Aşağıda, ödüllü kitaplar hakkındaki sayfaya götüren bir içerik haritası yolu örneği verilmiştir:

Kitaplar› Bilim Kurgu›
Ödül Kazananlar

Aşağıda, aynı sayfaya götüren başka bir içerik haritası yolu verilmiştir:

Edebiyat›
Ödül Kazananlar

JSON-LDRDFaMikro veriHTML

Aşağıda, çoklu içerik haritası yollarını destekleyen JSON-LD örneği verilmiştir:

```
<html>
  <head>
    <title>Award Winners</title>
    <script type="application/ld+json">
    [{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Books",
        "item": "https://example.com/books"
      },{
        "@type": "ListItem",
        "position": 2,
        "name": "Science Fiction",
        "item": "https://example.com/books/sciencefiction"
      },{
        "@type": "ListItem",
        "position": 3,
        "name": "Award Winners"
      }]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [{
        "@type": "ListItem",
        "position": 1,
        "name": "Literature",
        "item": "https://example.com/literature"
      },{
        "@type": "ListItem",
        "position": 2,
        "name": "Award Winners"
      }]
    }]
    </script>
  </head>
  <body>
  </body>
</html>
```

Aşağıda, çoklu içerik haritası yollarını destekleyen RDFa örneği verilmiştir:

Aşağıda, çoklu içerik haritası yollarını destekleyen Mikro veri örneği verilmiştir:

Aşağıda, görsel tasarımın parçası olarak sayfada yer alan bir HTML içerik haritası bloğu örneği verilmiştir.

## Yönergeler

Google Arama’da içerik haritasıyla görünmeye uygun olmak için aşağıdaki yönergeleri uygulamalısınız.

- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler

URL yapısını yansıtmak yerine, söz konusu web sayfasına giden tipik bir kullanıcı yolunu temsil eden içerik haritaları sağlamanızı öneririz. Hem üst düzey yol (sitenizin alan adı veya ana makine adı) hem de sayfanın kendisi için `ListItem` içerik haritası eklemeniz gerekmez.

## Yapılandırılmış veri türü tanımları

İçerik haritasını belirtmek için en az iki `ListItems` içeren bir `BreadcrumbList` tanımlayın. İçeriğinizin, içerik haritalarınızla görüntülenmeye uygun olması için zorunlu özellikleri eklemelisiniz.

### `BreadcrumbList`

`BreadcrumbList` listedeki tüm öğeleri içeren kapsayıcı öğedir. `BreadcrumbList` öğesinin tam tanımını schema.org/BreadcrumbList adresinde bulabilirsiniz.
Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `itemListElement` | `ListItem`<br>Belirli bir sırada listelenmiş içerik haritası dizisi. Her içerik haritasını bir `ListItem` ile belirtin. Örneğin:<br> |

### `ListItem`

`ListItem` listedeki bağımsız bir öğeyle ilgili ayrıntıları içerir. `ListItem` öğesinin tam tanımını schema.org/ListItem adresinde bulabilirsiniz.
Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `item` | `URL` veya <br>`Thing` alt türü<br>İçerik haritasını temsil eden web sayfasının URL'si. `item` öğesini belirtmenin iki yolu vardır:<br>- `URL`: Sayfanın URL'sini belirtin. Örneğin:<br>   <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>  <br>- `Thing`: Kullandığınız işaretleme biçimine dayalı olarak URL'yi belirtmek için bir kimlik kullanın:<br>  <br>  - **JSON-LD**: URL'yi belirtmek için `@id` kullanın.<br>  - **Mikro veri**: URL'yi belirtmek için `href` veya `itemid` kullanabilirsiniz.<br>  - **RDFa**: URL'yi belirtmek için `about`, `href` veya `resource` kullanabilirsiniz.<br>İçerik haritası, içerik haritası yolundaki son öğeyse `item` zorunlu değildir. `item` son öğeye dahil edilmezse Google, bunu içeren sayfanın URL'sini kullanır. |
| `name` | `Text`<br>Kullanıcı için görüntülenen içerik haritasının başlığı. `item` belirtmek için `URL` yerine `name` içeren bir `Thing` kullanıyorsanız `name` zorunlu değildir. |
| `position` | `Integer`<br>İçerik haritasının, içerik haritası yolundaki konumu. Konum 1, yolun başlangıcını belirtir. |

## Monitor rich results with Search Console

Search Console is a tool that helps you monitor how your pages perform in Google Search.
You don't have to sign up for Search Console to be included in Google Search results,
but it can help you understand and improve how Google sees your site. We
recommend checking Search Console in the following cases:

1. After deploying structured data for the first time
2. After releasing new templates or updating your code
3. Analyzing traffic periodically

### After deploying structured data for the first time

After Google has indexed your pages, look for issues using the relevant
Rich result status report.
Ideally, there will be an increase of valid items, and no increase in invalid items. If you find issues
in your structured data:

1. Fix the invalid items.
2. Inspect a live URL to check if the issue persists.
3. Request validation using the status report.

### After releasing new templates or updating your code

When you make significant changes to your website, monitor for increases in structured data invalid items.

- If you see an **increase in invalid items**, perhaps you rolled out a new template that doesn't work, or your site interacts with the existing
template in a new and bad way.
- If you see a **decrease in valid items** (not matched by an increase in invalid items), perhaps you are
no longer embedding structured data in your pages. Use the URL Inspection tool to learn what is causing the issue.

### Analyzing traffic periodically

Analyze your Google Search traffic using the Performance Report.
The data will show you how often your page appears as a rich result in Search, how often users click on it and what is
the average position you appear on search results. You can also automatically pull these
results with the Search Console API.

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
