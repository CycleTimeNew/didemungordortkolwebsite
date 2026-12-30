import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { getContent } from "@/lib/content";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/structured-data";

const page = {
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  description: "6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca hazırlanan gizlilik ve aydınlatma metni.",
  path: "/kvkk",
};

export const metadata: Metadata = pageMetadata(page);

export default async function PrivacyPage() {
  const content = await getContent();
  const { address, email, mailHref } = content.contact;

  return (
    <>
      <PageIntro crumb="Gizlilik ve KVKK"
        title="Gizlilik ve KVKK aydınlatma metni"
        lead="Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 10. maddesi uyarınca, bu web sitesini ziyaret eden ve iletişime geçen kişileri bilgilendirmek amacıyla hazırlanmıştır."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <div className="prose-site">
            <p className="text-[0.95rem] text-ink-soft">Son güncelleme: 30 Aralık 2026</p>

            <h2>Veri sorumlusu</h2>
            <p>
              Klinik Psikolog <span translate="no">{site.name}</span>, {address.street}, {address.building}, {address.district} /{" "}
              {address.city}. E-posta: <a href={mailHref}>{email}</a>
            </p>

            <h2>Bu web sitesi</h2>
            <p>
              Bu site bilgilendirme ve randevu talebi amacıyla hazırlanmıştır. Sitede üyelik, reklam ya da ziyaretçi takibi yapan bir analiz
              aracı kullanılmaz; ziyaretçilerin cihazına takip çerezi yerleştirilmez. Yalnızca yönetim paneline giriş yapan yetkili kişi
              için oturum çerezi kullanılır.
            </p>
            <p>
              Site, barındırma hizmeti sağlayıcısı tarafından güvenlik ve hizmetin sürdürülmesi amacıyla teknik erişim kayıtları (ör. IP
              adresi, tarayıcı bilgisi) tutabilir.
            </p>
            <p>
              İletişim sayfasındaki harita Google tarafından sunulur ve yalnızca “Haritayı göster” düğmesine bastığınızda yüklenir. Harita
              yüklendiğinde tarayıcınız Google’a bağlanır; Google bu sırada IP adresiniz gibi teknik verileri işleyebilir ve çerez
              kullanabilir. Düğmeye basmadığınız sürece harita için Google ile bir bağlantı kurulmaz.
            </p>
            <p>
              Sitedeki videolar, bir Google hizmeti olan YouTube tarafından sunulur ve YouTube’un gizliliği artırılmış oynatıcısıyla
              (youtube-nocookie.com) gösterilir. Blog yazılarındaki videolar yalnızca “Videoyu oynat” düğmesine bastığınızda yüklenir.{" "}
              <Link href="/video/soz-istanbulda-mevsimsel-depresyon">Söz İstanbul’da programının video sayfasında</Link> ise oynatıcı,
              siz bir düğmeye basmadan, sayfa açılırken yüklenir. Oynatıcı yüklendiğinde tarayıcınız YouTube’a ve Google’a bağlanır; IP
              adresiniz ve tarayıcı bilginiz gibi teknik veriler, sunucuları yurt dışında bulunabilen bu hizmete iletilir. Google bu
              verileri kendi gizlilik politikasına göre işleyebilir ve cihazınızda çerez veya benzeri kayıtlar kullanabilir.
            </p>

            <h2>Randevu talebi formu</h2>
            <p>Sitedeki randevu talebi formunu doldurduğunuzda aşağıdaki veriler işlenir:</p>
            <ul>
              <li>Adınız ve soyadınız</li>
              <li>Telefon numaranız ve, yazdıysanız, e-posta adresiniz</li>
              <li>Seçtiğiniz görüşme türü ve size ulaşılması için belirttiğiniz zaman</li>
              <li>Yazdıysanız, kısa notunuz</li>
            </ul>
            <p>
              Bu veriler yalnızca talebinizi yanıtlamak ve randevu planlamak amacıyla, formu gönderirken verdiğiniz açık rızaya ve bir
              sözleşmenin kurulmasıyla doğrudan ilgili olması hukuki sebebine dayanılarak işlenir. Kayıtlara yalnızca veri sorumlusu
              erişebilir. Talebiniz yanıtlandıktan ve randevu planlaması tamamlandıktan sonra bu kayıtlar silinir.
            </p>
            <p>
              Formun kötüye kullanılmasını önlemek amacıyla, IP adresinizden türetilen ve tek başına sizi tanımlamayan bir özet değer
              talep kaydıyla birlikte saklanır; IP adresinizin kendisi kaydedilmez. Yeni bir talep geldiğinde veri sorumlusuna gönderilen
              bildirim e-postası kişisel verilerinizi içermez.
            </p>

            <h2>E-posta, WhatsApp veya telefon ile iletişim</h2>
            <p>
              Bu yollarla iletişime geçtiğinizde adınız, iletişim bilginiz ve mesajınızda paylaştığınız bilgiler, talebinizi yanıtlamak ve
              randevu planlamak amacıyla işlenir. Bu işleme, KVKK’nın 5. maddesindeki bir sözleşmenin kurulması veya ifasıyla doğrudan
              ilgili olması ve veri sorumlusunun meşru menfaati hukuki sebeplerine dayanır.
            </p>

            <h2>Sağlık bilgileriniz</h2>
            <p>
              Sağlık bilgileriniz özel nitelikli kişisel veridir. Form ya da mesajlaşma yoluyla ayrıntılı sağlık bilgisi paylaşmamanızı; bu
              bilgileri görüşme sırasında aktarmanızı öneririz. Terapi sürecinde işlenen veriler, mesleki gizlilik ilkeleri ve KVKK’nın 6.
              maddesi çerçevesinde korunur.
            </p>

            <h2>Aktarım</h2>
            <p>
              Kişisel verileriniz, kanunen yetkili kamu kurumlarının talepleri dışında üçüncü kişilerle paylaşılmaz. Sitenin barındırıldığı
              ve form kayıtlarının saklandığı hizmet sağlayıcıların, ayrıca kullandığınız iletişim kanalının (e-posta veya WhatsApp hizmet
              sağlayıcısı) sunucuları yurt dışında bulunabilir.
            </p>

            <h2>Haklarınız</h2>
            <p>
              KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, amacına
              uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini,
              kanundaki şartlar çerçevesinde silinmesini veya yok edilmesini isteme, itiraz etme ve zarara uğramanız hâlinde giderilmesini
              talep etme haklarına sahipsiniz. Verdiğiniz açık rızayı dilediğiniz zaman geri alabilirsiniz.
            </p>
            <p>
              Başvurularınızı yukarıdaki e-posta adresine iletebilirsiniz. Başvurular en geç 30 gün içinde yanıtlanır.
            </p>

            <p>
              <Link href="/">Ana sayfaya dönün</Link>
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={pageGraph(content, { ...page, trail: [{ name: "Gizlilik ve KVKK", path: page.path }] })} />
    </>
  );
}
