<!-- Kaynak: https://developers.google.com/search/docs/appearance/structured-data/profile-page?hl=tr (Google Arama Merkezi, CC BY 4.0; kod örnekleri Apache 2.0). Firecrawl ile 2026-12-18 tarihinde çekildi; mikro veri ve RDFa örnekleri çıkarıldı. -->
# Profil Sayfası (ProfilePage) Şema İşaretlemesi

# Profil sayfası (`ProfilePage`) yapılandırılmış verileri

`ProfilePage` işaretlemesi, içerik üreticilerin (kişiler veya kuruluşlar) kendi bakış
açılarını paylaştığı tüm siteler için tasarlanmıştır. Bu işaretlemeyi eklemek, Google Arama'nın online bir toplulukta yayın paylaşan içerik üreticileri anlamasına ve Tartışmalar ve Forumlar özelliği de dahil olmak üzere arama sonuçlarında ilgili topluluktaki daha iyi içerikleri göstermesine yardımcı olur.

Diğer yapılandırılmış veri özellikleri de `ProfilePage` işaretlemesine sahip sayfalara bağlanabilir. Örneğin,
Makale
ve Yemek tarifi yapılandırılmış verilerinin yazarları
vardır. Tartışma forumunda ve Soru-Cevap sayfası yapılandırılmış
verilerinde ise genellikle birden fazla yazar vardır.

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

Aşağıda, işaretleme içeren bir profil sayfası örneği verilmiştir:

JSON-LDMikro veri

```
<html>
  <head>
    <title>Angelo Huff on Cool Forum Platform</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "dateCreated": "2024-12-23T12:34:00-05:00",
      "dateModified": "2024-12-26T14:53:00-05:00",
      "mainEntity": {
        "@type": "Person",
        "name": "Angelo Huff",
        "alternateName": "ahuff23",
        "identifier": "123475623",
        "interactionStatistic": [{
          "@type": "InteractionCounter",
          "interactionType": "https://schema.org/FollowAction",
          "userInteractionCount": 1
        },{
          "@type": "InteractionCounter",
          "interactionType": "https://schema.org/LikeAction",
          "userInteractionCount": 5
        }],
        "agentInteractionStatistic": {
          "@type": "InteractionCounter",
          "interactionType": "https://schema.org/WriteAction",
          "userInteractionCount": 2346
        },
        "description": "Defender of Truth",
        "image": "https://example.com/avatars/ahuff23.jpg",
        "sameAs": [
          "https://www.example.com/real-angelo",
          "https://example.com/profile/therealangelohuff"
        ]
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Yönergeler

Profil sayfası yapılandırılmış verilerinizin Google Arama'da kullanılmaya uygun olması için aşağıdaki yönergeleri
uygulamanız gerekir:

- Yapılandırılmış verilerle ilgili genel yönergeler
- Arama Yönergeleri
- İçerik Yönergeleri
- Teknik Yönergeler

### İçerik yönergeleri

- Sayfanın asıl odak noktası, web sitesinin tamamıyla ilişkili tek bir kişi veya
kuruluş olmalıdır. Burada, profil sayfalarıyla ilgili bazı örnekler verilmiştir:

**Geçerli kullanım örnekleri**:

  - Forum veya sosyal medya sitesindeki kullanıcı profili sayfası
  - Haber sitesindeki yazar sayfası
  - Blog sitesindeki "Hakkımda" sayfası
  - Şirket web sitesindeki çalışan sayfası

**Geçersiz kullanım örnekleri**:
  - Mağazanın ana sayfası (genellikle profil bilgileri dışı birçok bilgi içerir)
  - Kuruluş inceleme sitesi (kuruluş, web sitesiyle ilişkili değildir)

### Teknik yönergeler

Profil sayfası, içerik üreticinin son etkinliğini de içeriyorsa tam içeriğin ve işaretlemenin
bulunduğu sayfaya referans vermek için bu nesnelerdeki URL'leri kullanarak işaretleme ekleyebilirsiniz. Örneğin,
olası bir işaretleme yapısı şu şekildedir:

```
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@id": "#main-author",
    "@type": "Person",
    "name": "Marlo Smith"
  },
  "hasPart": [{
    "@type": "Article",
    "headline": "Things to see in NJ",
    "url": "https://example.com/things-to-see-nj",
    "datePublished": "2014-02-23T18:34:00Z",
    "author": { "@id": "#main-author" }
  }]
}
```

## Yapılandırılmış veri türü tanımları

Yapılandırılmış verilerinizin, arama sonuçlarında görüntülenmeye uygun olması için gereken özellikleri eklemeniz
gerekir. Profil sayfalarınız hakkında daha fazla bilgi ekleyerek daha iyi bir kullanıcı deneyimi sağlamak için önerilen özellikleri de dahil edebilirsiniz.

### `ProfilePage`

`ProfilePage` öğesinin tam tanımını schema.org/ProfilePage adresinde bulabilirsiniz.

| Zorunlu özellikler |
| --- |
| `mainEntity` | `Person` veya<br>`Organization`<br>Bu profil sayfasının ilgili olduğu kişi veya kuruluş. Bu özellik, sayfanın asıl odak<br>noktasının bu gerçek veya tüzel kişiyle ilgili bilgiler olduğunu gösterir.<br>Bu bilgi mevcutsa (yani sayfanın bir kişiyi mi yoksa bir kuruluşu mu temsil ettiğini biliyorsanız)<br>doğru türü kullanmaya çalışın. Aksi takdirde, varsayılan değeri `Person` olarak ayarlayın<br>(örneğin, hesap türü bilinmiyorsa). |

| Önerilen özellikler |
| --- |
| `dateCreated` | `DateTime`<br>Varsa ISO 8601 tarih biçiminde belirtilen, profilin oluşturulduğu<br>tarih ve<br>saat. |
| `dateModified` | `DateTime`<br>Varsa ISO 8601 tarih biçiminde belirtilen, profildeki bilgilerin değiştirildiği<br>tarih ve<br>saat. İdeal olarak, bu yalnızca profilde gerçek kişiler tarafından düzenlenen meta veri değişikliklerini<br>temsil eder (örneğin, bu profile referans verilen yerlere yönlendiren ekstra bağlantılar eklemek bir<br>değişiklik değildir). |

### `Person` veya `Organization`

Hem schema.org/Person
hem de schema.org/Organization,
Google tarafından kullanılan ortak özelliklere sahiptir.

| Zorunlu özellikler |
| --- |
| `name` | `Text`<br>Kişi veya kuruluşun birincil olarak tanımlanma şekli. Gerçek adlar için bu alanı<br>(ve sosyal medya kullanıcı adları için `alternateName`) kullanmanızı öneririz. Bununla birlikte,<br>söz konusu kişinin sitenizde tanımlanmasının tek yolu buysa sosyal medya kullanıcı adını belirtmek<br>için bu alanı kullanabilirsiniz. |

| Önerilen özellikler |
| --- |
| `agentInteractionStatistic` | `InteractionCounter`<br>Varsa profil sayfasındaki gerçek veya tüzel kişinin kendi davranışıyla ilgili kullanıcı istatistikleri.<br>Google, aşağıdaki `interactionTypes` öğelerini tanır:<br>- https://schema.org/FollowAction:<br>   Takip edilen diğer hesapların sayısı.<br>- https://schema.org/LikeAction:<br>   Beğenme sayısı (genellikle başka bir gerçek veya tüzel kişiye ait yayınların).<br>- https://schema.org/WriteAction:<br>   Yayın sayısı.<br>- https://schema.org/ShareAction:<br>   Yayınların yeniden paylaşılma sayısı. |
| `alternateName` | `Text`<br>Varsa alternatif bir herkese açık tanımlayıcı. Örneğin, `name` alanında kişinin gerçek<br>adı kullanılıyorsa sosyal medya kullanıcı adı. |
| `description` | `Text`<br>Varsa kullanıcının künyesi veya geçerli yeterlilik belgesi. |
| `identifier` | `Text`<br>Varsa sitenizde kullanılan herhangi bir benzersiz tanımlayıcı. Bu, sitenizin bir kullanıcıyı, sosyal medya adı değişse bile tanımlamak için kullandığı dahili bir veritabanı kimliği olabilir. |
| `image` | `URL` veya<br>`ImageObject`<br>Varsa içerik üreticinin profil resminin URL'si veya `ImageObject` değeri. Resim yoksa bu<br>alana varsayılan resim, simge veya yer tutucu görsel eklemeyin.<br>Ek resim yönergeleri:<br> <br>- Resim URL'leri taranabilmeli ve dizine eklenebilmelidir. Google'ın URL'lerinize erişip erişemediğini kontrol etmek için URL Denetleme aracını kullanın.<br>- Resimler, işaretlenmiş içeriği göstermelidir.<br>- Resimler, Google Görseller tarafından desteklenen bir dosya biçiminde olmalıdır.<br>- En iyi sonuçları elde etmek için şu en boy oranlarına sahip yüksek çözünürlüklü (genişlik ve yükseklik çarpımı en az 50 bin piksel olan) birden çok resim sağlamanızı öneririz: 16x9, 4x3 ve 1x1.<br>Örneğin:<br> |
| `interactionStatistic` | `InteractionCounter`<br>Varsa profil sayfasındaki gerçek veya tüzel kişiye uygulanan kullanıcı istatistikleri. Yalnızca profil<br>sayfasının barındırıldığı platformla ilgili istatistikleri ekleyin (içerik üreticinin ana sayfasında<br>100.000 takipçisi olduğunu belirtmeyin).<br>Google, aşağıdaki `interactionTypes` öğelerini tanır:<br>- https://schema.org/FollowAction:<br>   Takipçi sayısı.<br>- https://schema.org/LikeAction:<br>   Bu gerçek veya tüzel kişinin beğeni sayısı.<br>- https://schema.org/BefriendAction:<br>   Çift yönlü bir ilişki. |
| `sameAs` | `URL`<br>Varsa diğer harici profillerin veya profil ana sayfalarının URL'si. |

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
