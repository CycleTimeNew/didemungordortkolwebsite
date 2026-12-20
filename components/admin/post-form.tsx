"use client";

import Link from "next/link";
import { useActionState } from "react";
import { savePost } from "@/app/yonetim/actions";
import { Button, buttonClasses } from "@/components/ui/button";
import { categories } from "@/lib/blog-categories";

export type PostFormValues = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category?: string | null;
  published: boolean;
};

const inputClass = "mt-2 w-full rounded-xl border border-ink/25 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/70";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.9rem] text-danger">
      {message}
    </p>
  );
}

export function PostForm({ post }: { post?: PostFormValues }) {
  const [state, action, pending] = useActionState(savePost, undefined);
  const errors = state?.fieldErrors ?? {};
  // After a failed save, show what was typed rather than the stored version.
  const typed = state?.values;
  const current = {
    title: typed?.title ?? post?.title ?? "",
    slug: typed?.slug ?? post?.slug ?? "",
    excerpt: typed?.excerpt ?? post?.excerpt ?? "",
    content: typed?.content ?? post?.content ?? "",
    category: typed?.category ?? post?.category ?? "",
    published: typed ? typed.published === "on" : (post?.published ?? false),
  };

  return (
    <form action={action} className="max-w-[46rem] space-y-7" noValidate>
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}

      <div>
        <label htmlFor="title" className="text-[0.92rem] font-medium">
          Başlık
        </label>
        <input
          id="title"
          name="title"
          defaultValue={current.title}
          required
          maxLength={140}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-hata" : undefined}
          className={inputClass}
        />
        <FieldError id="title-hata" message={errors.title} />
      </div>

      <div>
        <label htmlFor="slug" className="text-[0.92rem] font-medium">
          Adres
        </label>
        <input
          id="slug"
          name="slug"
          defaultValue={current.slug}
          maxLength={96}
          spellCheck={false}
          autoCapitalize="none"
          placeholder="Boş bırakırsanız başlıktan üretilir"
          aria-invalid={Boolean(errors.slug)}
          aria-describedby={errors.slug ? "slug-hata slug-ipucu" : "slug-ipucu"}
          className={inputClass}
        />
        <p id="slug-ipucu" className="mt-2 text-[0.88rem] text-ink-soft">
          Yazının bağlantısında görünür: /blog/adres. Küçük harf, rakam ve tire kullanın.
        </p>
        <FieldError id="slug-hata" message={errors.slug} />
      </div>

      <div>
        <label htmlFor="excerpt" className="text-[0.92rem] font-medium">
          Özet
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          defaultValue={current.excerpt}
          rows={3}
          maxLength={320}
          aria-invalid={Boolean(errors.excerpt)}
          aria-describedby={errors.excerpt ? "excerpt-hata excerpt-ipucu" : "excerpt-ipucu"}
          className={inputClass}
        />
        <p id="excerpt-ipucu" className="mt-2 text-[0.88rem] text-ink-soft">
          Blog listesinde ve arama sonuçlarında görünen bir iki cümle.
        </p>
        <FieldError id="excerpt-hata" message={errors.excerpt} />
      </div>

      <div>
        <label htmlFor="content" className="text-[0.92rem] font-medium">
          Yazı
        </label>
        <textarea
          id="content"
          name="content"
          defaultValue={current.content}
          rows={22}
          aria-invalid={Boolean(errors.content)}
          aria-describedby={errors.content ? "content-hata content-ipucu" : "content-ipucu"}
          className={`${inputClass} font-mono leading-relaxed`}
        />
        <p id="content-ipucu" className="mt-2 text-[0.88rem] text-ink-soft">
          Markdown kullanabilirsiniz: ara başlık için satır başına ##, kalın için **metin**, liste için satır başına tire.
        </p>
        <FieldError id="content-hata" message={errors.content} />
      </div>

      <div>
        <label htmlFor="category" className="text-[0.92rem] font-medium">
          Kategori
        </label>
        <select
          id="category"
          name="category"
          defaultValue={current.category}
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-hata category-ipucu" : "category-ipucu"}
          className={inputClass}
        >
          <option value="">Otomatik (sitenin seçtiği kategori)</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
        <p id="category-ipucu" className="mt-2 text-[0.88rem] text-ink-soft">
          Yazının blogda hangi konu başlığı altında listeleneceği. Yazının adresi değişmez.
        </p>
        <FieldError id="category-hata" message={errors.category} />
      </div>

      <label className="flex items-start gap-3 text-[0.98rem]">
        <input type="checkbox" name="published" defaultChecked={current.published} className="mt-1 size-5 accent-forest" />
        <span>
          Yayında
          <span className="block text-[0.88rem] text-ink-soft">İşaretli değilse yazı taslak olarak kalır ve sitede görünmez.</span>
        </span>
      </label>

      <p role="alert" aria-live="polite" className="min-h-6 text-[0.92rem] text-danger">
        {state?.message}
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Kaydediliyor…" : "Yazıyı kaydet"}
        </Button>
        <Link href="/yonetim/yazilar" className={buttonClasses({ variant: "outline" })}>
          Vazgeç
        </Link>
      </div>
    </form>
  );
}
