# Didem Üngör Dörtkol — Klinik Psikolog

Kişisel web sitesi: <https://klinikpsikologdidemungor.com> (ayrıca <https://didem.dortkol.app>)

Next.js (App Router), React, TypeScript, Tailwind CSS ve Motion ile yazıldı; Vercel'de yayınlanır.
`main` dalına yapılan her gönderim canlı siteyi günceller.

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/` | Ana sayfa |
| `/hakkimda` | Özgeçmiş, eğitim, deneyim, sertifikalar |
| `/uskudar-psikolog` | Üsküdar’daki klinik, ilk görüşme, ulaşım, saatler ve randevu |
| `/calisma-alanlarim` | Yetişkin ve çift terapisi, çalışılan konular |
| `/terapi-yaklasimim` | Bilişsel Davranışçı Terapi ve süreç |
| `/blog`, `/blog/[slug]` | Yazılar (veritabanından) |
| `/sozluk` | Psikoloji sözlüğü: yazılardaki kavramların kısa tanımları |
| `/iletisim` | Telefon, WhatsApp, e-posta, adres, saatler |
| `/randevu` | Randevu talebi |
| `/video` | Televizyon kayıtlarının listesi |
| `/video/soz-istanbulda-mevsimsel-depresyon` | Söz İstanbul'da kaydının izleme sayfası; oynatıcı sayfayla birlikte yüklenir |
| `/video/kanal-b-mevsimsel-depresyon` | Kanal B kaydının izleme sayfası; oynatıcı sayfayla birlikte yüklenir |
| `/kvkk` | Gizlilik ve KVKK aydınlatma metni |
| `/yonetim` | Yönetim paneli: talepler, blog yazıları ve site metinleri (girişle) |

Ayrıca `/sitemap.xml`, `/robots.txt`, `/llms.txt` ve her sayfada yapılandırılmış veri (JSON-LD) üretilir.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## İçeriği değiştirmek

- Panelden değişen metinler (`/yonetim/icerik`): ana sayfa başlığı ve altındaki cümle, Hakkımda giriş cümlesi ve
  paragrafları, çalışma alanları, sık sorulan sorular, iletişim bilgileri, çalışma saatleri. Kaydedilen metin
  veritabanında (`site_content` tablosu) durur ve sitede hemen görünür; yapılandırılmış veri ve `/llms.txt` de aynı
  metinden üretilir. Bir bölüm hiç değiştirilmemişse ya da veritabanına ulaşılamıyorsa `lib/content-schema.ts`
  içindeki özgün metin gösterilir. Yeni bir alanı panele taşımak için aynı dosyadaki şemaya ve
  `components/admin/content-form.tsx` içindeki forma eklenir.
- Değişmeyen bilgiler (ad, unvan, özgeçmiş listeleri, süreç adımları): `lib/site.ts`
- Diğer sayfa metinleri: `app/(site)/` altındaki ilgili `page.tsx`
- Renkler ve yazı ölçüleri: `app/globals.css`
- Logo (Ψ işareti): `components/brand-mark.tsx`, `app/icon.svg`

### Portre fotoğrafı

Kemerli çerçevelerde şu an bir natürmort görseli duruyor. Gerçek fotoğrafı kullanmak için:

1. Fotoğrafı `public/images/didem-portre.jpg` olarak ekleyin (dikey, en az 1400 piksel genişlik).
2. `lib/media.ts` dosyasında içe aktarılan görseli bununla değiştirin, `alt` metnini yazın ve `isPortrait` değerini `true` yapın.

Yapay zekâ ile üretilmiş ya da stok portre kullanılmaz.

## Sunucu tarafı (isteğe bağlı)

Site hiçbir ortam değişkeni olmadan derlenir ve çalışır. Bu durumda blog boş görünür, sayfalar koddaki özgün
metinleri gösterir, randevu sayfası WhatsApp seçeneğini gösterir. Aşağıdaki değişkenler eklendikçe özellikler açılır.

| Değişken | Ne için |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sitenin adresi (varsayılan `https://klinikpsikologdidemungor.com`); arama motorlarına bildirilen asıl adres |
| `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Blog, yönetim paneli, panelden değişen site metinleri, taleplerin saklanması |
| `APPOINTMENT_GATE_SECRET` | Talepleri yalnızca bu sunucunun kaydedebilmesi için gizli değer |
| `RESEND_API_KEY`, `RESEND_FROM`, `APPOINTMENT_NOTIFY_TO` | Yeni talep geldiğinde e-posta bildirimi |
| `APPOINTMENT_FORM` | `on`: formu e-posta bildirimi olmadan da göster. `off`: formu gizle |

Gizli değerler yalnızca Vercel proje ayarlarına girilir; depoya ya da sohbetlere yazılmaz.
Değişken ekledikten sonra yeniden yayınlama gerekir.

### Veritabanı kurulumu (Supabase)

1. `supabase/migrations/` altındaki dosyaları sırayla projede çalıştırın (`0001_init.sql`, ardından
   `0002_site_content.sql`).
2. Uzun, rastgele bir gizli değer üretin (`openssl rand -base64 48`). Değerin kendisini Vercel'de
   `APPOINTMENT_GATE_SECRET` olarak kaydedin; veritabanına yalnızca özetini yazın:

   ```sql
   insert into private.settings (gate_hash)
   values (encode(sha256(convert_to('GİZLİ_DEĞER', 'UTF8')), 'hex'));
   ```

3. Supabase panelinde Authentication bölümünden yönetici kullanıcısını oluşturun (e-postası onaylı olmalı)
   ve e-posta adresini küçük harfle yönetici listesine ekleyin:

   ```sql
   insert into private.admin_emails (email) values ('yonetici@ornek.com');
   ```

4. Authentication ayarlarında yeni üye kaydını kapatın.

### Güvenlik özeti

- Tarayıcı Supabase ya da Resend ile doğrudan konuşmaz; bütün çağrılar sunucuda yapılır.
- Ziyaretçiler yalnızca yayımlanmış yazıları ve sitede zaten görünen sayfa metinlerini okuyabilir; bunları yalnızca
  yönetici değiştirebilir. Panelden girilen her metin kaydedilirken ve gösterilirken biçim ve uzunluk denetiminden
  geçer; bağlantılar (telefon, WhatsApp, harita) girilen bilgiden sunucuda üretilir. Talep tablosuna doğrudan erişim
  yoktur; kayıt, gizli değeri bilen sunucunun çağırdığı bir veritabanı işleviyle yapılır.
- Talepler saatte kaynak başına 3, toplamda 40 ile sınırlıdır. IP adresi saklanmaz; yalnızca anahtarlı
  özeti bir gün tutulur.
- Bildirim e-postası kişisel veri içermez; ayrıntılar yalnızca giriş yapılan panelde görünür.
- Yönetici yetkisi veritabanında satır düzeyinde güvenlik (RLS) ile denetlenir.
- İçerik Güvenliği Politikası (CSP), HSTS ve diğer güvenlik başlıkları `next.config.ts` içindedir.
