<!-- Kaynak: https://developers.google.com/search/docs/appearance/site-names?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Google Arama'daki Site Adları

# Google Arama'ya site adı sağlama

Google bir sayfayı arama sonuçlarında listelediğinde, sayfanın alındığı sitenin adını gösterir.
Buna site adı denir. Site adının, her sayfada yer alan başlık bağlantılarından farklı olduğunu unutmayın (başlık bağlantıları her web sayfasına özeldir, site adı ise sitenin tamamı için geçerlidir).

## Özelliğin kullanılabilirliği

Site adları, hem mobil cihazlar hem de masaüstü için Google Arama'nın kullanılabildiği tüm dillerde kullanılabilir. Site adları; alan adı ve alt alan adı düzeyindeki sitelerde görünebilir
( teknik yönergelere göz atarak daha fazla bilgi edinebilirsiniz).

## Google Arama'daki site adları nasıl oluşturulur?

Google Arama sonuçları sayfasındaki site adları tamamen otomatik olarak oluşturulur. Bu bağlantılar
oluşturulurken sitenin ana sayfasındaki içerikler ve o sayfa için web’de görünen referanslar göz önünde bulundurulur.
Google Arama'daki site adının amacı, her sonucun kaynağını en iyi şekilde temsil edip açıklamaktır.

Site adı tercihinizi belirtmek için ana sayfanıza `WebSite` yapılandırılmış verileri
ekleyin. Site adı sistemimizde `og:site_name`, `<title>`, başlık öğeleri ve ana sayfadaki
diğer metinlerde yer alan içerikler de dikkate alınır. Ancak bir tercih
belirtmek istiyorsanız `WebSite` yapılandırılmış verileri en önemlisidir.

Otomatik olarak seçilen site adlarını manuel olarak değiştiremesek de birincil tercihiniz seçili olmadığında
otomatik sistemimizin göz önünde bulunduracağı alternatifler belirtebilirsiniz.

## Site adınızı seçme

- Sitenizin kimliğini doğru şekilde yansıtan ve kullanıcıları yanıltmayan **benzersiz**
**bir ad seçin**. Seçtiğiniz ad Arama içerik politikalarına uygun olmalıdır.
- Siteniz için **kısa ve yaygın olarak bilinen bir ad kullanın** (örneğin, "Google, Inc"
yerine "Google"). Site adının uzunluğuyla ilgili herhangi bir sınır olmasa da bazı cihazlarda uzun
site adları kesilebilir.
- **Genel bir ad kullanmaktan kaçının**. Sistemimiz, "İzmir'deki En İyi Diş Hekimleri" gibi genel bir adı,
çok iyi bilinen bir marka adı olmadığı sürece site adı olarak seçmez.
- **Sitenizin adını ana sayfanızda tutarlı bir şekilde kullanın**. Yapılandırılmış verilerde kullandığınız
site adı, sistemimizin dikkate aldığı ana sayfanızdaki diğer kaynaklarda
belirttiğiniz site adıyla tutarlı olmalıdır.
- **Alternatif bir ad girin**. Site adı sistemimiz, tercih ettiğiniz site adını kullanmaya
çalışsa da bazı durumlarda bu ad kullanılamaz. Örneğin, sistemimiz genellikle doğası gereği küresel olan iki farklı site için aynı site adını kullanmaz. Diğer
durumlarda sistemimiz, bir sitenin tam adından ziyade kısaltmasıyla tanındığını
belirleyebilir. Tercih ettiğiniz seçenek belirtilmezse `alternateName` özelliğini kullanarak alternatif bir ad belirtilmesi, Google'ın diğer seçenekleri dikkate almasına olanak tanır.

## Yapılandırılmış verileri kullanarak site adı ekleme

Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Bu bölümde teknik yönergeler ve zorunlu özelliklerinden bahsedilmekte, ayrıca site adı yapılandırılmış verilerinin nasıl
ekleneceği ve test edileceği ele alınmaktadır.

### Yönergeleri uygulayın

Google'ın site adınızı daha iyi anlamasına yardımcı olmak için Arama\
Yönergeleri, yapılandırılmış verilerle ilgili genel yönergeler,
site adınızı seçme ile ilgili yönergeler ve aşağıdaki teknik yönergeleri uygulayın:

#### Teknik yönergeler

- **Site başına yalnızca bir ad:** Google Arama şu anda site başına yalnızca bir site adını desteklemektedir. Buradaki _site_, alan adıyla veya
alt alan adıyla tanımlanmaktadır. Google Arama, site adlarını alt dizin düzeyinde desteklemez.
`www` veya `m` ile başlayan alt alan adlarının genellikle eşdeğer kabul edildiğini unutmayın.

**Desteklenir**: `https://example.com` (bu, alan adı düzeyinde bir ana sayfadır)

**Desteklenir**: `https://www.example.com` (bu, ayrıca alan adı düzeyinde ana sayfa olarak değerlendirilir)

**Desteklenir**: `https://m.example.com` (bu, ayrıca alan adı düzeyinde ana sayfa olarak değerlendirilir)

**Desteklenir**: `https://news.example.com` (bu, alan adı düzeyinde bir ana sayfadır)

**Desteklenmez**: `https://example.com/news` (bu, alt dizin düzeyinde bir ana sayfadır)

- **Yapılandırılmış veriler, bir sitenin ana sayfasında olmalıdır:** `WebSite` yapılandırılmış verileri, sitenin ana sayfasında
olmalıdır. Ana sayfa, alan adı veya alt alan adı düzeyindeki kök URI'sını ifade eder. Örneğin, `https://example.com` alan adının ana sayfası iken `https://example.com/de/index.html` ana sayfa değildir.

- **Ana sayfa Google tarafından taranabilir olmalıdır:** Ana sayfanızdaki içeriğe engellendiği
için erişimimiz yoksa site
adı oluşturamayabiliriz.
- **Kopya ana sayfaları olan siteler:** Aynı içerik için kopya ana sayfalarınız varsa (örneğin, ana sayfanızın HTTP ve HTTPS sürümleri ya da
www ve www olmayan sürümleri) yalnızca standart sayfada değil, tüm sayfa kopyalarında aynı yapılandırılmış
verileri kullandığınızdan emin olun.
- **`WebSite` yapılandırılmış verileri sitenizde mevcutsa** site adı özelliklerini aynı düğüme yerleştirdiğinizden emin olun. Başka bir deyişle, mümkünse ana sayfanızda fazladan bir `WebSite` yapılandırılmış veri bloğu oluşturmaktan kaçının.

### Zorunlu site adı özelliklerini ekleme

Zorunlu özellikleri, web sitenizin ana sayfasına JSON-LD, RDFa veya mikro veri biçiminde ekleyin. Bu işaretlemeyi sitenizin her sayfasına değil, yalnızca ana sayfasına eklemeniz gerekir.

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Web sitesinin adı. Adın, site adınızı seçme ile ilgili yönergelere uyduğundan emin olun. |
| `url` | `URL`<br>Site ana sayfasının URL'si. Bu URL'yi, sitenizin<br>alan adının veya alt alan<br>adının standart ana sayfasına ayarlayın.<br>Örneğin, `https://example.com/` veya `https://news.example.com/` |

Aşağıda, zorunlu alanları içeren `WebSite` yapılandırılmış verilerinin bir örneği verilmiştir:

JSON-LDMikro veri

```
<html>
  <head>
    <title>Example: A Site about Examples</title>
    <script type="application/ld+json">
    {
      "@context" : "https://schema.org",
      "@type" : "WebSite",
      "name" : "Example",
      "url" : "https://example.com/"
    }
  </script>
  </head>
  <body>
  </body>
</html>
```

### Alternatif bir site adı ekleme

Site adınızın alternatif bir sürümünü (örneğini kısaltma veya daha kısa bir ad) sağlamak isterseniz bunu `alternateName` özelliğini ekleyerek yapabilirsiniz. Bu işlem isteğe bağlıdır.

| Önerilen özellikler |
| --- |
| `alternateName` | `Text`<br>Varsa web sitesinin alternatif adı (örneğin, sitenizle ilgili yaygın olarak bilinen bir kısaltma veya daha kısa bir ad varsa). Adın, site adınızı seçme\<br>ile ilgili yönergelere uyduğundan emin olun.<br> <br>Birden fazla alternatif ad belirtebilirsiniz. Bu adları, en önemli olan ilk<br>sırada olacak şekilde tercihinize göre belirtin. Örneğin:<br> <br>```<br><script type="application/ld+json"><br>  {<br>    "@context": "https://schema.org",<br>    "@type": "WebSite",<br>    "name": "Burnt Toast",<br>    "alternateName": ["BT", "B-T", "Burnt Toast Shop"],<br>    "url": "https://www.example.com/"<br>  }<br></script><br>``` |

Aşağıda, tüm zorunlu ve önerilen alanları içeren `WebSite` yapılandırılmış verilerine ait bir örnek verilmiştir:

JSON-LDMikro veri

```
<html>
  <head>
    <title>Example: A Site about Examples</title>
    <script type="application/ld+json">
    {
      "@context" : "https://schema.org",
      "@type" : "WebSite",
      "name" : "Example Company",
      "alternateName" : "EC",
      "url" : "https://example.com/"
    }
  </script>
  </head>
  <body>
  </body>
</html>
```

### Yapılandırılmış verileri test etme

1. Söz dizimi hatası olmadığından emin olmak için işaretlemenizi bir şema test aracıyla doğrulayın. Bunun için örneğin Şema İşaretleme Doğrulayıcı'yı kullanabilirsiniz. Site adları, Zengin Sonuçlar Testi'nde desteklenmez.
2. Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın ana sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` veya giriş yapma zorunluluğu tarafından engellenmediğinden emin olun.

3. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

## Tercih ettiğiniz site adı seçili değilse yapmanız gerekenler

Sistemimiz genellikle, belirtildiğinde `WebSite` yapılandırılmış verilerindeki tercih edilen bir site adını
kullanmaya çalışır. Ancak, sistemimiz sağladığınız ada daha az güvenirse bazen diğer\
kaynakları kullanarak site adları oluşturabilir veya bir alan adını ya da alt alan adını
gösterebilir.

Tercih ettiğiniz site adı otomatik sistemimiz tarafından seçilmezse aşağıdaki adımları deneyin:

1. Aşağıdakileri doğrulayın:
   - Ana sayfanızdaki `WebSite` yapılandırılmış verileri içinde
      yer alan site adı, siteniz için tercih edilen addır.
   - `WebSite` yapılandırılmış verilerinizde yapılandırılmış\
      veri hataları yoktur.
      Söz dizimi hatası olmadığından (Zengin Sonuçlar Testi site adlarını desteklemez) emin olmak için bir şema test aracı kullanın. Bunun için örneğin Şema İşaretleme Doğrulayıcı'yı kullanabilirsiniz.
   - Yapılandırılmış verileriniz yönergelerimize uygundur.
   - Ana sayfanızdaki başka kaynaklarda da siteniz için tercih edilen adın kullanıldığından emin olun.
   - Bir alt dizin için site adı oluşturmaya çalışmadığınızı onaylayın. Site adları,
      alt dizinlerde desteklenmez (örneğin `https://example.com/news`, alt dizin düzeyinde
      bir ana sayfadır ve kendi site adı olamaz). Daha fazla
      bilgi için teknik yönergelerimizi inceleyin.
2. Yönlendirmelerinizin istenen şekilde çalıştığından ve Googlebot'un, yönlendirme hedefine erişebildiğinden
    emin olun. Ardından bu sayfanın yeniden taranmasını isteyin.
    Sayfanız Googlebot’un görebildiği bir sayfaya yönlendiriyorsa site adı, yönlendirme hedefini yansıtır.

3. Sitenizin HTTP ve HTTPS gibi birden fazla sürümü varsa tutarlı bir şekilde aynı site adını kullandığınızdan emin olun.

4. Site adı yapılandırılmış verilerinizi güncellediyseniz Google'ın yeni bilgileri yeniden taraması ve
    işlemesi için zaman tanıyın. Taramanın, sistemlerimizin içeriklerin ne sıklıkta yenilenmesi gerektiğini
    belirlediğine bağlı olarak birkaç gün ila birkaç hafta sürebileceğini unutmayın.
    URL Denetleme aracını kullanarak sayfanın yeniden taranmasını talep edebilirsiniz.

Yönergeye uymanıza rağmen tercih ettiğiniz site adı hâlâ seçili değilse aşağıdaki seçeneklerden birini kullanın:

1. **Öncelikle, `alternateName` özelliğini kullanarak alternatif bir ad girmeyi deneyin**.
    Site adı sistemimiz, tercih ettiğiniz ada yeteri kadar güvenmezse alternatif olan seçeneği
    mutlaka dikkate alır.

2. **Yedek seçenek olarak alan adınızı veya alt alan adınızı sağlayın.** Alan adınızı veya alt alan
    adınızı yedek seçenek olarak sağlamak için alan adınızı veya alt alan adınızı alternatif adınız olarak ekleyin.
    Sistemimizin bunu bir site adı tercihi olarak algılaması için alan adınızın veya alt alan
    adınızın tamamen küçük harfli olması gerekir (örneğin, `Example.com` değil `example.com`). Tercih
    ettiğiniz ad seçili değilse sistemimiz mutlaka bu adı göz önünde bulundurur. Bu örnekte Burnt Toast en çok tercih edilen seçenektir. Ardından BT gelir ve son ad tercihi olarak example.com alan adıyla sona erer:

```
<script type="application/ld+json">
     {
       "@context": "https://schema.org",
       "@type": "WebSite",
       "name": "Burnt Toast",
       "alternateName": ["BT", "B-T", "Burnt Toast Shop", "example.com"],
       "url": "https://www.example.com/"
     }
</script>
```

3. **Bu da işe yaramazsa son çare geçici bir seçenek olarak alan adınızı veya alt alan**
**adınızı (tamamı küçük harfli) tercih ettiğiniz ad olarak sağlamayı**
**deneyin.** Tercih ettiğiniz ad olarak alan adınızı veya alt alan adınızı sağlarsanız sistemimiz genellikle
    bu adı seçer (ancak bunu yalnızca son çare olarak kullanmanızı öneririz). Bu
    örnekte, tek tercih example.com alan adıdır:

```
<script type="application/ld+json">
     {
       "@context": "https://schema.org",
       "@type": "WebSite",
       "name": "example.com",
       "url": "https://www.example.com/"
     }
</script>
```

Sorun giderme adımlarını denemenize rağmen sorun yaşamaya devam ediyorsanız
Google Arama Merkezi Yardım Topluluğu'nda soru yayınlayın.
Bu sayede, sistemlerimizde yapacağımız olası iyileştirmeler hakkında bilgi edinebiliriz.
