import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { resetContent } from "@/app/yonetim/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { AboutForm, AreasForm, ContactForm, FaqForm, HomeForm, HoursForm } from "@/components/admin/content-form";
import { requireAdmin } from "@/lib/admin";
import { resolveSection, type SectionKey } from "@/lib/content-schema";
import { sectionBySlug } from "@/lib/content-sections";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Metni düzenle" };

type Params = Promise<{ bolum: string }>;

/** The form of one section, filled with what is stored or, without a stored value, with the text in the code. */
function SectionForm({ section, stored }: { section: SectionKey; stored: unknown }) {
  switch (section) {
    case "home":
      return <HomeForm initial={resolveSection("home", stored)} />;
    case "about":
      return <AboutForm initial={resolveSection("about", stored)} />;
    case "areas":
      return <AreasForm initial={resolveSection("areas", stored)} />;
    case "faq":
      return <FaqForm initial={resolveSection("faq", stored)} />;
    case "contact":
      return <ContactForm initial={resolveSection("contact", stored)} />;
    case "hours":
      return <HoursForm initial={resolveSection("hours", stored)} />;
  }
}

async function Editor({ params }: { params: Params }) {
  const { bolum } = await params;
  const { supabase } = await requireAdmin();
  const section = sectionBySlug(bolum);
  if (!section) notFound();

  const { data, error } = await supabase.from("site_content").select("value, updated_at").eq("section", section.key).maybeSingle();

  return (
    <>
      <p className="text-[0.92rem]">
        <Link href="/yonetim/icerik" className="link-quiet text-ink-soft">
          Site metinleri
        </Link>
      </p>
      <h1 className="mt-3 font-display text-[2.6rem] leading-tight">{section.title}</h1>
      <p className="mt-3 max-w-[40rem] text-ink-soft">{section.where}</p>
      <p className="mt-1.5 text-[0.88rem] text-ink-soft">
        {data ? `Son değişiklik: ${formatDateTime(data.updated_at as string)}` : "Şu anda sitede özgün metin görünüyor."}
      </p>

      <div className="mt-9">
        {error ? (
          <p className="text-danger">Metin yüklenemedi. Sayfayı yenileyin; sorun sürerse birkaç dakika sonra yeniden deneyin.</p>
        ) : (
          <>
            <SectionForm section={section.key} stored={data?.value} />
            {data ? (
              <form action={resetContent} className="mt-14 max-w-[46rem] border-t border-ink/15 pt-7">
                <input type="hidden" name="section" value={section.key} />
                <p className="max-w-[36rem] text-[0.92rem] text-ink-soft">
                  Bu bölümde yaptığınız değişiklikleri silip sitenin ilk hazırlandığı metne dönebilirsiniz.
                </p>
                <ConfirmButton
                  question={`“${section.title}” bölümündeki değişiklikleriniz silinsin ve özgün metne dönülsün mü?`}
                  className="mt-4 h-11 rounded-full border border-danger/40 px-5 text-[0.92rem] text-danger transition-colors duration-300 hover:border-danger"
                >
                  Özgün metne dön
                </ConfirmButton>
              </form>
            ) : null}
          </>
        )}
      </div>
    </>
  );
}

export default function EditContentPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Metin yükleniyor…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}
