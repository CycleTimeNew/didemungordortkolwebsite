<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Google Görseller SEO: Resim Meta Verisi

# Google Görseller'de resim meta verileri

Resim meta verisi belirttiğinizde Google Görseller'de resmi oluşturan kişinin kim olduğu, resmin nasıl kullanabileceği ve katkıda bulunanlar gibi resimle ilgili daha fazla ayrıntı gösterilebilir. Örneğin, lisanslama bilgilerini sağlamak, resmi Lisanslanabilir rozetine uygun hale getirebilir. Bu rozette lisansın bağlantısı ve resmin nasıl kullanılabileceği hakkında daha ayrıntılı bilgiler yer alır.

## Özelliğin kullanılabilirliği

Bu özellik hem mobil hem de masaüstü cihazlarda, Google Arama'nın kullanılabildiği tüm bölgelerde ve dillerde kullanılabilir.

## Web sayfalarınızı ve resimlerinizi hazırlama

Google'ın resimlerinizi keşfedip dizine ekleyebildiğinden emin olmak için:

- Kullanıcıların hesap sahibi olmaları veya giriş yapmaları gerekmeden resim içeren sayfalarınıza erişip görüntüleyebildiğinden emin olun.
- Googlebot’un resim içeren sayfalarınıza erişebildiğinden (bir robots.txt dosyası veya robots`meta` etiketi tarafından engellenmediğinden) emin olun.
Sitenizde engellenen tüm sayfaları sayfa dizine ekleme raporunda görebilir veya URL Denetleme aracını kullanarak belirli bir sayfayı test edebilirsiniz.

- Google'ın içeriğinizi keşfedebileceğinden emin olmak için Arama Yönergeleri'ni uygulayın.
- Resim SEO en iyi uygulamalarını izleyin.
- Google'a değişikliklerle ilgili bilgi vermek için site haritası gönderin.
Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Yapılandırılmış veriler veya IPTC fotoğraf meta verileri ekleme

Resim meta verilerinizi Google'a bildirmek için sitenizdeki her resme yapılandırılmış veriler veya IPTC fotoğraf meta verileri ekleyin. Aynı resim birden fazla sayfada yer alıyorsa resme göründüğü her sayfada yapılandırılmış veri veya IPTC fotoğraf meta verisi ekleyin.

Resminize fotoğraf meta verileri eklemenin iki yolu vardır. Lisanslanabilir rozeti gibi geliştirmelere uygun olmak için Google'a yalnızca bir tür bilgi sağlamanız gerekir. Aşağıdaki yöntemlerden herhangi biri yeterlidir:

- Yapılandırılmış veri: Yapılandırılmış veri, resim ile resmin işaretlemeyle birlikte göründüğü sayfa arasında bir ilişkilendirmedir. Aynı resim olsa bile, resmin kullanıldığı her örnek için yapılandırılmış veri eklemeniz gerekir.
- IPTC fotoğraf meta verisi: IPTC fotoğraf meta verisi, resmin içine yerleştirilir. Bu sayede resim ve meta veri bir arada tutularak bozulmadan sayfadan sayfaya taşınabilir. IPTC fotoğraf meta verisini resim başına yalnızca bir kez yerleştirmeniz gerekir.

Aşağıdaki şemada, lisans bilgilerinin Google Görseller'de nasıl görünebileceğine dair bir fikir edinebilirsiniz:

1. Bir resmin kullanımı için geçerli lisansı açıklayan sayfanın URL'si. Bu bilgiyi Schema.org `license` mülkü veya IPTC Web Statement of Rights alanı ile belirtin.
2. Kullanıcının söz konusu resmi nasıl lisanslayacağıyla ilgili bilgileri bulabileceği sayfanın URL'si. Bu bilgiyi Schema.org `acquireLicensePage` özelliğiyle veya IPTC Licensor URL (bir Licensor öğesinin) alanı ile belirtin.

### Yapılandırılmış veri

Resim meta verilerinizi, yapılandırılmış veri alanları ekleyerek Google'a bildirebilirsiniz. Yapılandırılmış veri, bir sayfa hakkında bilgi sağlamak ve sayfa içeriğini sınıflandırmak için kullanılan standart bir biçimdir. Yapılandırılmış veri konusunda yeniyseniz yapılandırılmış verinin nasıl çalıştığı hakkında daha fazla bilgi edinebilirsiniz.

Aşağıda, yapılandırılmış verinin nasıl oluşturulacağı, test edileceği ve yayınlanacağı hakkında bir genel bakış sunulmuştur.

1. Zorunlu özellikleri ekleyin. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Genel yapılandırılmış veri yönergelerini uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın.
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin.
    Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

#### Örnekler

##### Tek resim

Tek bir resim içeren sayfa örneğini burada bulabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
    <title>Black labrador puppy</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "ImageObject",
      "contentUrl": "https://example.com/photos/1x1/black-labrador-puppy.jpg",
      "license": "https://example.com/license",
      "acquireLicensePage": "https://example.com/how-to-use-my-images",
      "creditText": "Labrador PhotoLab",
      "creator": {
        "@type": "Person",
        "name": "Brixton Brownstone"
       },
      "copyrightNotice": "Clara Kent"
    }
    </script>
  </head>
  <body>
    <img alt="Black labrador puppy" src="https://example.com/photos/1x1/black-labrador-puppy.jpg">
    <p><a href="https://example.com/license">License</a></p>
    <p><a href="https://example.com/how-to-use-my-images">How to use my images</a></p>
    <p><b>Photographer</b>: Brixton Brownstone</p>
    <p><b>Copyright</b>: Clara Kent</p>
    <p><b>Credit</b>: Labrador PhotoLab</p>
  </body>
</html>
```

##### `srcset` etiketinde tek resim

Bir `srcset` etiketinde tek bir resim içeren sayfa örneğini burada bulabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
    <title>Black labrador puppy</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "ImageObject",
      "contentUrl": "https://example.com/photos/320/black-labrador-puppy-800w.jpg",
      "license": "https://example.com/license",
      "acquireLicensePage": "https://example.com/how-to-use-my-images",
      "creditText": "Labrador PhotoLab",
      "creator": {
        "@type": "Person",
        "name": "Brixton Brownstone"
       },
      "copyrightNotice": "Clara Kent"
    }
    </script>
  </head>
  <body>
    <img srcset="https://example.com/photos/320/black-labrador-puppy-320w.jpg 320w,
                   https://example.com/photos/480/black-labrador-puppy-480w.jpg 480w,
                   https://example.com/photos/800/black-labrador-puppy-800w.jpg 800w"
           sizes="(max-width: 320px) 280px,
                  (max-width: 480px) 440px,
                  800px"
           src="https://example.com/photos/320/black-labrador-puppy-800w.jpg"
           alt="Black labrador puppy"><br>
    <p><a href="https://example.com/license">License</a></p>
    <p><a href="https://example.com/how-to-use-my-images">How to use my images</a></p>
    <p><b>Photographer</b>: Brixton Brownstone</p>
    <p><b>Copyright</b>: Clara Kent</p>
    <p><b>Credit</b>: Labrador PhotoLab</p>
  </body>
</html>
```

##### Bir sayfada birden çok resim

Birden fazla resim içeren sayfa örneğini burada bulabilirsiniz.

JSON-LDRDFaMikro veri

```
<html>
  <head>
    <title>Photos of black labradors</title>
    <script type="application/ld+json">
    [{
      "@context": "https://schema.org/",
      "@type": "ImageObject",
      "contentUrl": "https://example.com/photos/1x1/black-labrador-puppy.jpg",
      "license": "https://example.com/license",
      "acquireLicensePage": "https://example.com/how-to-use-my-images",
      "creditText": "Labrador PhotoLab",
      "creator": {
        "@type": "Person",
        "name": "Brixton Brownstone"
       },
      "copyrightNotice": "Clara Kent"
    },
   {
      "@context": "https://schema.org/",
      "@type": "ImageObject",
      "contentUrl": "https://example.com/photos/1x1/adult-black-labrador.jpg",
      "license": "https://example.com/license",
      "acquireLicensePage": "https://example.com/how-to-use-my-images",
      "creditText": "Labrador PhotoLab",
      "creator": {
        "@type": "Person",
        "name": "Brixton Brownstone"
       },
      "copyrightNotice": "Clara Kent"
    }]
    </script>
  </head>
  <body>
    <h2>Black labrador puppy</h2>
    <img alt="Black labrador puppy" src="https://example.com/photos/1x1/black-labrador-puppy.jpg">
    <p><a href="https://example.com/license">License</a></p>
    <p><a href="https://example.com/how-to-use-my-images">How to use my images</a></p>
    <p><b>Photographer</b>: Brixton Brownstone</p>
    <p><b>Copyright</b>: Clara Kent</p>
    <p><b>Credit</b>: Labrador PhotoLab</p>
    <h2>Adult black labrador</h2>
    <img alt="Adult black labrador" src="https://example.com/photos/1x1/adult-black-labrador.jpg">
    <p><a href="https://example.com/license">License</a></p>
    <p><a href="https://example.com/how-to-use-my-images">How to use my images</a></p>
    <p><b>Photographer</b>: Brixton Brownstone</p>
    <p><b>Copyright</b>: Clara Kent</p>
    <p><b>Credit</b>: Labrador PhotoLab</p>
  </body>
</html>
```

#### Yapılandırılmış veri türü tanımları

`ImageObject` öğesinin tam tanımı schema.org/ImageObject adresinde sağlanmaktadır.

Google tarafından desteklenen özellikler şunlardır:

| Zorunlu özellikler |
| --- |
| `contentUrl` | `URL`<br>Asıl resim içeriğinin URL'si. Google, fotoğraf meta verilerinin hangi resim için geçerli olduğunu belirlemek için `contentUrl` özelliğini kullanır. |
| `creator` veya `creditText` veya `copyrightNotice` veya `license` | `contentUrl` özelliğine ek olarak aşağıdaki özelliklerden birini de eklemeniz gerekir:<br>- `creator`<br>- `creditText`<br>- `copyrightNotice`<br>- `license` |

| Önerilen özellikler |
| --- |
| `acquireLicensePage` | `URL`<br>Kullanıcının söz konusu resmi nasıl lisanslayacağıyla ilgili bilgileri bulabileceği sayfanın URL'si. Aşağıda birkaç örnek verilmiştir:<br> <br>- Kullanıcının söz konusu resim için spesifik çözünürlükleri veya kullanım haklarını seçebileceği ödeme yapma sayfası<br>- Sizinle nasıl iletişim kuralacağını açıklayan genel bir sayfa |
| `creator` | `Organization`<br>veya `Person`<br>Resmi oluşturan kişi. Bu, genellikle fotoğrafçıdır ancak bir şirket ya da kuruluş olabilir (uygunsa). |
| `creator.name` | `Text`<br>Resmi oluşturan kişinin adı. |
| `creditText` | `Text`<br>Resim yayınlanırken katkıda bulunan olarak listelenen kişi ve/veya kuruluşun adı. |
| `copyrightNotice` | `Text`<br>Bu fotoğrafın fikri mülkiyetini belirten telif hakkı bildirimi. Bu bilgi fotoğrafın telif hakkının mevcut sahibini tanımlar. |
| `license` | `URL`<br>Bir resmin kullanımı için geçerli lisansı açıklayan sayfanın URL'si. Örneğin bu, web sitenizde bulunan şartlar ve koşullar olabilir. Uygun olduğunda bu, Creative Commons lisansı da olabilir (ör. BY-NC 4.0).<br> <br>Resim belirtmek amacıyla yapılandırılmış veri kullanıyorsanız Lisanslanabilir rozeti ile gösterilmeye uygun olması için resminize `license` mülkü eklemelisiniz. Bilgisine sahipseniz `acquireLicensePage` mülkünü de eklemenizi öneririz. |

### IPTC fotoğraf meta verileri

Alternatif olarak, IPTC fotoğraf meta verisini doğrudan bir resmin içine yerleştirebilirsiniz. Resim meta verilerinizi yönetmek için meta veri yönetimi yazılımı kullanmanızı öneririz.
Aşağıdaki tabloda Google'ın çıkardığı özellikler yer almaktadır:

| Önerilen özellikler |
| --- |
| Telif Hakkı Bildirimi | Bu fotoğrafın fikri mülkiyetini belirten telif hakkı bildirimi. Bu bilgi fotoğrafın telif hakkının mevcut sahibini tanımlar. |
| Oluşturan | Resmi oluşturan kişi. Bu, genellikle fotoğrafçının adıdır ancak bir şirket veya kuruluşun adı da olabilir (uygunsa). |
| Kredi Limiti | Resim yayınlanırken katkıda bulunan olarak listelenen kişi ve/veya kuruluşun adı. |
| Dijital Kaynak Türü | Resmi oluşturmak için kullanılan dijital kaynağın türü. Google, aşağıdaki IPTC `NewsCodes` özelliğini destekler:<br> <br>- `trainedAlgorithmicMedia`:<br>   Resim, örneklenmiş içerikten türetilen bir modelle algoritmik olarak oluşturuldu.<br>- `compositeSynthetic`:<br>   Resim, en az bir sentetik öğe içeren bir karışım veya bileşik.<br>- `algorithmicMedia`:<br>   Resim, örneklenmiş eğitim verilerine dayalı olmayıp yalnızca bir algoritma tarafından oluşturuldu (ör. matematiksel formül kullanılarak yazılım tarafından oluşturulan bir resim).<br>- `compositeWithTrainedAlgorithmicMedia`:<br>   Resim, eğitilmiş algoritmik medyanın, boyama işlemleriyle ilgili bilgi edinebilirsiniz. |
| Licensor URL | Kullanıcının söz konusu resmi nasıl lisanslayacağıyla ilgili bilgileri bulabileceği sayfanın URL'si. Licensor URL bir resim nesnesinin değil Licensor nesnesinin özelliği olmalıdır. Aşağıda birkaç örnek verilmiştir:<br> <br>- Kullanıcının spesifik çözünürlükleri seçebileceği söz konusu resim için bir ödeme yapma sayfası<br>- Sizinle nasıl iletişim kuralacağını açıklayan genel bir sayfa |
| Web Statement of Rights | Bir resmin kullanımı için geçerli lisansı ve isteğe bağlı olarak diğer hakları açıklayan sayfanın URL'si. Örneğin bu, web sitenizde bulunan şartlar ve koşullar olabilir. Uygun olduğunda bu, Creative Commons lisansı da olabilir (ör. BY-NC 4.0).<br> <br>Resminizin Lisanslanabilir rozetiyle gösterilmeye uygun olması amacıyla resminiz için Web Statement of Rights alanını eklemeniz gerekir. Bu bilgiye sahipseniz Licensor URL alanını da eklemenizi öneririz. |

### C2PA meta verilerinin Google Arama sonuçlarında görünme şekli

Bir resim, C2PA
meta verisi içeriyorsa
Google bu ayrıntıları ayıklayabilir ve " Bu görsel hakkında" özelliğinde, resmin nasıl
oluşturulduğu veya yapay zeka araçlarıyla düzenlenip düzenlenmediği gibi bilgileri gösterebilir.
Bu meta veriler, genellikle aşağıdaki
koşulları karşılayan
uygulama, cihaz veya hizmet (ör. fotoğraf düzenleme yazılımı, kameranın kendisi ya da resimleri değiştiren
veya oluşturan diğer hizmetler) olan bir imzalayandan gelir:

- Uygulama, cihaz veya hizmet, C2PA 2.1 veya sonraki bir sürümü kullanmalıdır.
- Resmin manifest dosyası, C2PA Güven Listesi'ndeki sertifika yetkilisinden alınmış bir
sertifika ile
imzalanmalıdır.

## Sorun giderme

Google Görseller'de resim meta verisini kullanmayla ilgili sorun yaşıyorsanız size yardımcı olabilecek bazı kaynaklar aşağıda verilmiştir.

- Bu özellikle ilgili sorular için Google Görseller'deki Resim Lisansı hakkında SSS bölümünü inceleyin.
- Yapılandırılmış verilerinizde bir hata olabilir. Yapılandırılmış veri hatalarının listesini kontrol edin.
- Sayfanıza yönelik bir yapılandırılmış veri manuel işlemi varsa sayfadaki yapılandırılmış veriler dikkate alınmaz (sayfa Google Arama sonuçlarında görünmeye devam edebilir). Yapılandırılmış veri sorunlarını düzeltmek için Manuel İşlemler raporunu kullanın.

- İçeriğinizin kurallara uygun olup olmadığını belirlemek için yönergeleri tekrar inceleyin.

- Eksik zengin sonuçlar/toplam zengin sonuç sayısında düşüş sorununu giderin.
- Tarama ve dizine ekleme hakkında genel sorular için Google Arama tarama ve dizine ekleme için SSS bölümüne bakın.

- Google Arama Merkezi Ofis Saatlerinde soru sorun.
- Google Arama Merkezi forumunda soru yayınlayın.
IPTC fotoğraf meta verileriyle ilgili yardım için sorunuzu onların forumunda yayınlayın.

## Resim meta verilerini kaldırmak sorun olur mu?

Resim dosyası boyutunu küçülttüğünden, resim meta verilerini kaldırmak web sayfalarının daha hızlı yüklenmesine yardımcı olur. Ancak, bazı yargı alanlarında meta verileri kaldırmak yasalara aykırı olabileceğinden dikkatli olun. Resim meta verileri, web üzerinde resim hakkında telif hakkı ve lisans bilgilerini sağlar. Google, en azından resim hakları bilgileri ve kimliğiyle ilgili önemli meta verileri tutmanızı önerir. Örneğin, doğru ilişkilendirme sağlamak için mümkün olduğunda creator (içerik üretici), credit line (hak sahipleri) ve copyright notice (telif hakkı uyarısı) IPTC alanlarını tutmaya çalışın.
