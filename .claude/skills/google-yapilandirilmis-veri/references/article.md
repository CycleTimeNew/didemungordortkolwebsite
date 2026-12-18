<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/article?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Makale Şema İşaretlemesi Hakkında Bilgi Edinme

# Makale (`Article`,`NewsArticle`,`BlogPosting`) yapılandırılmış verisi

Haber, blog ve spor makale sayfalarınıza `Article` yapılandırılmış verileri eklerseniz Google, web sayfasını daha iyi anlayabilir. Böylece, Google Arama'daki ve diğer mülklerdeki (ör. Google Haberler ve Google Asistan) arama sonuçlarında makale için daha iyi başlık metni, resimler ve tarih bilgileri gösterebilir.
En çok okunan haberler gibi Google Haberler özelliklerini kullanabilmek için işaretleme şartı olmasa da Google'a içeriğinizin neyle ilgili olduğunu (ör. haber makalesi olduğunu, yazarının kim olduğunu veya makalenin başlığını) daha açık bir şekilde belirtmek için `Article` ekleyebilirsiniz.

## Örnek

`Article` yapılandırılmış verilerinin yer aldığı bir sayfa örneğini burada bulabilirsiniz.

JSON-LDMikro veri

```
<html>
  <head>
    <title>Title of a News Article</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "headline": "Title of a News Article",
      "image": [
        "https://example.com/photos/1x1/photo.jpg",
        "https://example.com/photos/4x3/photo.jpg",
        "https://example.com/photos/16x9/photo.jpg"
       ],
      "datePublished": "2024-01-05T08:00:00+08:00",
      "dateModified": "2024-02-05T09:20:00+08:00",
      "author": [{
          "@type": "Person",
          "name": "Jane Doe",
          "url": "https://example.com/profile/janedoe123"
        },{
          "@type": "Person",
          "name": "John Doe",
          "url": "https://example.com/profile/johndoe123"
      }]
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

1. Web sayfanız için geçerli olan tüm önerilen özellikleri ekleyin. Zorunlu özellik yoktur. İçeriğiniz için geçerli olan özellikleri eklemeniz yeterlidir. Kullandığınız biçime bağlı olarak sayfada yapılandırılmış verilerin nereye ekleneceğini öğrenin.

2. Yönergeleri uygulayın.
3. Zengin Sonuçlar Testini kullanarak kodunuzu doğrulayın
    ve kritik hataları düzeltin. Ayrıca, araçta işaretlenmiş olabilecek kritik olmayan sorunları düzeltmek de yapılandırılmış verilerinizin kalitesini iyileştirmeye yardımcı olabilir (ancak bunların düzeltilmesi, zengin sonuçlara uygunluk için gerekli değildir).
4. Yapılandırılmış verinizi içeren birkaç sayfa dağıtıp Google'ın sayfayı nasıl gördüğünü test etmek için URL Denetleme aracını kullanın. Google'ın sayfanıza erişebildiğinden ve bir robots.txt dosyası, `noindex` etiketi veya giriş gereksinimleri tarafından engellenmediğinden emin olun. Sayfa düzgün görünüyorsa Google'dan URL'lerinizi yeniden taramasını isteyebilirsiniz.

5. İleride yapılacak değişiklikler konusunda Google'a bilgi vermeye devam etmek için site haritası gönderin. Bu işlemi Search Console Sitemap API ile otomatikleştirebilirsiniz.

## Yönergeler

Yapılandırılmış verilerin Google Arama sonuçlarına dahil edilmeye uygun olması için bu yönergeleri uygulamanız gerekir.

- Arama Yönergeleri
- Yapılandırılmış verilerle ilgili genel yönergeler
- Teknik yönergeler

### Teknik yönergeler

- Çok parçalı makalelerde `rel=canonical` öğesinin tek tek her sayfaya veya bir "tümünü göster" sayfasına (çok bölümlü bir dizinin 1. sayfasına değil) işaret ettiğinden emin olun. Standartlaştırma hakkında daha fazla bilgi edinin.
- Web sitesi içeriğinize aboneliğe dayalı erişim sunarsanız veya kullanıcılar kayıt yoluyla içeriğinize erişim sağlayabiliyorsa abonelik ve ödeme duvarlı içerik için yapılandırılmış veriler eklemeyi düşünün.

## Yapılandırılmış veri türü tanımları

Web sayfanız için geçerli olan, önerilen özelliklerden ne kadar çok eklerseniz Google, sayfanızı o kadar iyi anlar. Zorunlu özellik yoktur. İçeriğiniz için geçerli olan özellikleri eklemeniz yeterlidir.

### `Article` nesne

Makale nesneleri şu schema.org türlerinden birine dayalı olmalıdır: `Article`,
`NewsArticle`, `BlogPosting`.

Google tarafından desteklenen özellikler şunlardır:

| Önerilen özellikler |
| --- |
| `author` | `Person` veya `Organization`<br>Makalenin yazarı. Google'ın çeşitli özellikler kullanarak yazarları en iyi şekilde anlamasına yardımcı olmak için yazar işaretlemesiyle ilgili en iyi uygulamalara uymanızı öneririz. |
| `author.name` | `Text`<br>Yazarın adı. |
| `author.url` | `URL`<br>Makalenin yazarını benzersiz şekilde tanımlayan bir web sayfasına bağlantı. Örneğin, yazarın<br>sosyal medya sayfası, "hakkımda" sayfası veya biyografi sayfası.<br>URL dahili bir profil sayfasıysa bu yazarı, profil sayfası yapılandırılmış verilerini<br>kullanarak işaretlemenizi öneririz. |
| `dateModified` | `DateTime`<br>ISO 8601 biçiminde belirtilen, makalenin son olarak değiştirildiği tarih ve saat.<br>Saat dilimi bilgilerini sağlamanızı öneririz. Aksi takdirde, varsayılan olarak Googlebot tarafından kullanılan saat dilimi seçilir.<br>Google'a daha doğru tarih bilgisi sağlamak isterseniz `dateModified` özelliğini ekleyin.<br>Zengin Sonuçlar Testi, yalnızca siteniz için geçerli olduğuna karar verdiğinizde önerildiğinden bu özellik için bir uyarı göstermez. |
| `datePublished` | `DateTime`<br>ISO 8601 biçiminde belirtilen, makalenin ilk kez yayınlandığı tarih ve saat.<br>Saat dilimi bilgilerini sağlamanızı öneririz. Aksi takdirde, varsayılan olarak Googlebot tarafından kullanılan saat dilimi seçilir.<br>Google'a daha doğru tarih bilgisi sağlamak isterseniz `datePublished` özelliğini ekleyin. Zengin Sonuçlar Testi, yalnızca siteniz için geçerli olduğuna karar verdiğinizde önerildiğinden bu özellik için bir uyarı göstermez. |
| `headline` | `Text`<br>Makalenin başlığı. Uzun başlıklar bazı cihazlarda kısaltılabileceğinden kısa ve öz bir başlık kullanmanız önerilir. |
| `image` | Tekrarlanan `ImageObject` veya `URL`<br>Makaleyi temsil eden bir resmin URL'si. Logolar veya başlıklar yerine<br>makaleyle alakalı resimler kullanın.<br>Ek resim yönergeleri:<br> <br>- Resim URL'leri taranabilmeli ve dizine eklenebilmelidir. Google'ın URL'lerinize erişip erişemediğini kontrol etmek için URL Denetleme aracını kullanın.<br>- Resimler, işaretlenmiş içeriği göstermelidir.<br>- Resimler, Google Görseller tarafından desteklenen bir dosya biçiminde olmalıdır.<br>- En iyi sonuçları elde etmek için şu en boy oranlarına sahip yüksek çözünürlüklü (genişlik ve yükseklik çarpımı en az 50 bin piksel olan) birden çok resim sağlamanızı öneririz: 16x9, 4x3 ve 1x1.<br>Örneğin:<br> |

## Yazar işaretlemesi en iyi uygulamaları

Google'ın, içeriğin yazarını en iyi şekilde anlayıp göstermesine yardımcı olmak için işaretlemede yazarları belirlerken aşağıdaki en iyi uygulamaları izlemenizi öneririz:

| Yazar işaretleme en iyi uygulamaları |
| --- |
| ### İşaretlemeye tüm yazarları dahil edin | Web sayfasında yazar olarak sunulan tüm yazarların işaretlemeye dahil edildiğinden emin olun. |
| ### Birden fazla yazar belirtin | Birden fazla yazar belirtirken her yazarı kendi `author` alanında listeleyin:<br> <br><br>Aynı `author` alanında birden fazla yazarı birleştirmeyin:<br> <br> |
| ### Ek alanlar kullanın | Google'ın, yazarın kim olduğunu daha iyi anlamasına yardımcı olmak için `type` ve `url` (veya `sameAs`) özelliklerini kullanmanızı kesinlikle öneririz. `url` veya `sameAs` özellikleri için geçerli URL'ler kullanın.<br> <br>Örneğin, yazar bir kişiyse yazar hakkında daha fazla bilgi sağlayan bir sayfaya bağlantı verebilirsiniz.<br> <br><br>Yazar bir kuruluş ise kuruluşun ana sayfasına bağlantı oluşturabilirsiniz.<br> <br> |
| ### Yazarın adını yalnızca `author.name` özelliğinde belirtin | `author.name` özelliğinde yalnızca yazarın adını belirtin. Başka bilgi eklemeyin. Daha ayrıntılı açıklamak gerekirse aşağıdaki bilgileri eklemeyin:<br> <br>- Yayıncının adı. Yayıncının adı için bunun yerine `publisher` özelliğini kullanın.<br>- Yazarın iş unvanı. Bu tür ifadeler için bunun yerine uygun özelliği ( `jobTitle`) kullanın.<br>- Saygı ifade eden önek veya sonek. Bu tür ifadeler için bunun yerine uygun özelliği ( `honorificPrefix` veya `honorificSuffix`) kullanın.<br>- Tanıtım kelimeleri (örneğin, "yayınlayan" gibi kelimeler eklemeyin).<br> |
| ### Uygun `Type` özelliğini kullanın | Kişiler için `Person` türünü, kuruluşlar için `Organization` türünü kullanın. `Thing` türünü veya yanlış türü kullanmayın (Örneğin, kişi için `Organization` türünü kullanmayın). |

Aşağıda, yazar işaretleme en iyi uygulamalarının kullanıldığı bir örnek verilmiştir:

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
