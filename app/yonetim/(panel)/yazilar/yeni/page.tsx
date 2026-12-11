import type { Metadata } from "next";
import { Suspense } from "react";
import { PostForm } from "@/components/admin/post-form";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Yeni yazı" };

async function NewPost() {
  await requireAdmin();
  return <PostForm />;
}

export default function NewPostPage() {
  return (
    <>
      <h1 className="font-display text-[2.6rem] leading-tight">Yeni yazı</h1>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Yükleniyor…</p>}>
          <NewPost />
        </Suspense>
      </div>
    </>
  );
}
