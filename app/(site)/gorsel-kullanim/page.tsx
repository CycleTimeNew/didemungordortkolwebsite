import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { getContent } from "@/lib/content";
import { copyrightYear, site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/structured-data";

/*
 * The terms the footer's "Tüm hakları saklıdır" stands for, written out for
 * the site's pictures. Every picture's structured data names this page as its
 * license; the contact page is where permission is asked for.
 */
const page = {
  title: "Görsel Kullanım Hakları",
  description:
    "Sitedeki fotoğraflar, logo ve yazı kapak görselleri telif hakkıyla korunur; tüm hakları saklıdır. Kullanım izni için iletişim sayfasından yazabilirsiniz.",
  path: "/gorsel-kullanim",
};

export const metadata: Metadata = pageMetadata(page);

export default async function PictureRightsPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro
        crumb="Görsel Kullanım Hakları"
        title="Görsel kullanım hakları"
        lead="Bu sayfa, sitedeki görsellerin hangi koşullarda kullanılabileceğini açıklar."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <div className="prose-site">
            <h2>Kapsam</h2>
            <p>
              Bu sitedeki fotoğraflar, logo ve blog yazılarının kapak görselleri <span translate="no">{site.name}</span> adına telif
              hakkıyla korunur: © {copyrightYear} <span translate="no">{site.name}</span>. Tüm hakları saklıdır.
            </p>

            <h2>Kullanım koşulları</h2>
            <p>
              Görseller önceden yazılı izin alınmadan kopyalanamaz, çoğaltılamaz, değiştirilemez ve başka bir sitede ya da yayında
              kullanılamaz. Bu sitede görsellerin herkese açık bir lisansla (ör. Creative Commons) kullanımına izin verilmez.
            </p>

            <h2>İzin almak için</h2>
            <p>
              Bir görseli kullanmak istiyorsanız, hangi görseli nerede ve hangi amaçla kullanmak istediğinizi belirterek{" "}
              <Link href="/iletisim">iletişim sayfasındaki</Link> kanallardan yazabilirsiniz.
            </p>

            <p>
              <Link href="/">Ana sayfaya dönün</Link>
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={pageGraph(content, { ...page, trail: [{ name: "Görsel Kullanım Hakları", path: page.path }] })} />
    </>
  );
}
