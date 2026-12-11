import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonClasses } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Blog yazıları" };

type PostRow = { id: string; slug: string; title: string; published: boolean; published_at: string | null; updated_at: string };

async function Posts() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("posts")
    .select("id, slug, title, published, published_at, updated_at")
    .order("updated_at", { ascending: false })
    .limit(200);

  if (error) {
    return <p className="text-danger">Yazılar yüklenemedi. Sayfayı yenileyin; sorun sürerse birkaç dakika sonra yeniden deneyin.</p>;
  }

  const posts = (data ?? []) as PostRow[];
  if (posts.length === 0) {
    return <p className="max-w-[36rem] text-ink-soft">Henüz yazı yok. İlk yazınızı eklediğinizde burada ve sitedeki Blog sayfasında görünür.</p>;
  }

  return (
    <ul className="border-t border-ink/15">
      {posts.map((post) => (
        <li key={post.id} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-ink/15 py-5">
          <div className="min-w-0">
            <Link href={`/yonetim/yazilar/${post.id}`} className="font-display text-[1.5rem] leading-tight hover:text-forest">
              {post.title}
            </Link>
            <p className="mt-1 text-[0.9rem] text-ink-soft">
              {post.published && post.published_at ? `Yayında, ${formatDate(post.published_at)}` : "Taslak"}
            </p>
          </div>
          <div className="flex gap-5 text-[0.92rem]">
            {post.published ? (
              <Link href={`/blog/${post.slug}`} className="link-quiet text-ink-soft">
                Sitede gör
              </Link>
            ) : null}
            <Link href={`/yonetim/yazilar/${post.id}`} className="link-quiet">
              Düzenle
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function PostsPage() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[2.6rem] leading-tight">Blog yazıları</h1>
        <Link href="/yonetim/yazilar/yeni" className={buttonClasses()}>
          Yeni yazı
        </Link>
      </div>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Yazılar yükleniyor…</p>}>
          <Posts />
        </Suspense>
      </div>
    </>
  );
}
