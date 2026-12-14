import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin";
import { sectionBySlug, sections } from "@/lib/content-sections";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Site metinleri" };

type Query = Promise<{ durum?: string | string[]; bolum?: string | string[] }>;

/** What happened to the section the admin has just come back from. */
function Notice({ status, slug }: { status?: string; slug?: string }) {
  const section = slug ? sectionBySlug(slug) : undefined;
  if (!section || !status) return null;

  if (status === "hata") {
    return (
      <p role="alert" className="mb-8 max-w-[46rem] rounded-xl border border-danger/30 bg-danger/5 px-5 py-4 text-[0.95rem] text-danger">
        “{section.title}” özgün metne döndürülemedi. Birkaç dakika sonra yeniden deneyin.
      </p>
    );
  }
  if (status !== "kaydedildi" && status !== "sifirlandi") return null;

  return (
    <p role="status" className="mb-8 max-w-[46rem] rounded-xl border border-forest/25 bg-forest/5 px-5 py-4 text-[0.95rem]">
      {status === "kaydedildi" ? `“${section.title}” kaydedildi ve yayımlandı.` : `“${section.title}” özgün metne döndürüldü.`}{" "}
      <Link href={section.view} className="link-quiet font-medium">
        Sitede gör
      </Link>
    </p>
  );
}

async function Sections({ searchParams }: { searchParams: Query }) {
  const { durum, bolum } = await searchParams;
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_content").select("section, updated_at");

  if (error) {
    return <p className="text-danger">Metinler yüklenemedi. Sayfayı yenileyin; sorun sürerse birkaç dakika sonra yeniden deneyin.</p>;
  }

  const changed = new Map((data ?? []).map((row) => [row.section as string, row.updated_at as string]));

  return (
    <>
      <Notice status={typeof durum === "string" ? durum : undefined} slug={typeof bolum === "string" ? bolum : undefined} />
      <ul className="border-t border-ink/15">
        {sections.map((section) => {
          const updatedAt = changed.get(section.key);
          return (
            <li key={section.key} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-b border-ink/15 py-6">
              <div className="min-w-0 max-w-[40rem]">
                <Link href={`/yonetim/icerik/${section.slug}`} className="font-display text-[1.5rem] leading-tight hover:text-forest">
                  {section.title}
                </Link>
                <p className="mt-1.5 text-[0.95rem] text-ink-soft">{section.where}</p>
                <p className="mt-1.5 text-[0.88rem] text-ink-soft">
                  {updatedAt ? `Son değişiklik: ${formatDateTime(updatedAt)}` : "Özgün metin; henüz değiştirilmedi."}
                </p>
              </div>
              <div className="flex gap-5 text-[0.92rem]">
                <Link href={section.view} className="link-quiet text-ink-soft">
                  Sitede gör
                </Link>
                <Link href={`/yonetim/icerik/${section.slug}`} className="link-quiet">
                  Düzenle
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function ContentPage({ searchParams }: { searchParams: Query }) {
  return (
    <>
      <h1 className="font-display text-[2.6rem] leading-tight">Site metinleri</h1>
      <p className="mt-3 max-w-[40rem] text-ink-soft">
        Sitede en sık değişen metinler ve bilgiler. Bir bölümü kaydettiğinizde sitede hemen görünür; arama motorlarına verilen bilgiler de aynı
        metinden güncellenir.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Metinler yükleniyor…</p>}>
          <Sections searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
