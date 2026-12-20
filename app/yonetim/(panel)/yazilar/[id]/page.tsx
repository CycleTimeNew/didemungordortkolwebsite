import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { z } from "zod";
import { deletePost } from "@/app/yonetim/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { PostForm, type PostFormValues } from "@/components/admin/post-form";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Yazıyı düzenle" };

type Params = Promise<{ id: string }>;

async function EditPost({ params }: { params: Params }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  if (!z.uuid().safeParse(id).success) notFound();

  const { data } = await supabase.from("posts").select("id, title, slug, excerpt, content, category, published").eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as PostFormValues & { id: string };

  return (
    <>
      <PostForm post={post} />
      <form action={deletePost} className="mt-14 max-w-[46rem] border-t border-ink/15 pt-7">
        <input type="hidden" name="id" value={post.id} />
        <ConfirmButton
          question={`“${post.title}” başlıklı yazı kalıcı olarak silinsin mi?`}
          className="h-11 rounded-full border border-danger/40 px-5 text-[0.92rem] text-danger transition-colors duration-300 hover:border-danger"
        >
          Yazıyı sil
        </ConfirmButton>
      </form>
    </>
  );
}

export default function EditPostPage({ params }: { params: Params }) {
  return (
    <>
      <h1 className="font-display text-[2.6rem] leading-tight">Yazıyı düzenle</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Yazı yükleniyor…</p>}>
          <EditPost params={params} />
        </Suspense>
      </div>
    </>
  );
}
