import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { RequestBand } from "@/components/request-band";
import { getContent } from "@/lib/content";
import { glossaryTerms } from "@/lib/glossary";
import { pageMetadata } from "@/lib/metadata";
import { glossaryGraph } from "@/lib/structured-data";

const page = {
  title: "Psikoloji Sözlüğü",
  description: "Sitedeki yazılarda geçen psikoloji kavramlarının kısa tanımları. Genel bilgilendirme içindir; tanı koymaz.",
  path: "/sozluk",
};

export const metadata: Metadata = pageMetadata(page);

export default async function GlossaryPage() {
  const content = await getContent();

  return (
    <>
      <PageIntro
        crumb="Psikoloji Sözlüğü"
        title="Psikoloji sözlüğü"
        lead="Sitedeki yazılarda geçen psikoloji kavramlarının kısa tanımları. Genel bilgilendirme içindir; tanı koymaz."
      />

      <section className="pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="shell">
          <p className="mb-10 max-w-[40rem] text-ink-soft">
            Her madde, ilgili blog yazısındaki anlatımın kısa bir özetidir. Bir kavram hakkında daha ayrıntılı okumak için maddenin
            altındaki yazıya geçebilirsiniz.
          </p>
          <dl className="border-t border-ink/12">
            {glossaryTerms.map((term) => (
              <div key={term.slug} id={term.slug} className="scroll-mt-28 border-b border-ink/12 py-8">
                <dt className="display-md">{term.name}</dt>
                <dd className="mt-3 max-w-[42rem] text-ink-soft">
                  <p>{term.definition}</p>
                  <p className="mt-3 text-[0.95rem]">
                    İlgili yazı:{" "}
                    <Link href={`/blog/${term.postSlug}`} className="link-quiet text-ink">
                      {term.postTitle}
                    </Link>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RequestBand />
      <JsonLd data={glossaryGraph(content, glossaryTerms)} />
    </>
  );
}
