import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { BrandMark } from "@/components/brand-mark";
import { hasSupabase } from "@/lib/env";

export const metadata: Metadata = { title: "Giriş" };

type Search = Promise<{ durum?: string | string[] }>;

async function LoginPanel({ searchParams }: { searchParams: Search }) {
  const { durum } = await searchParams;

  if (!hasSupabase) {
    return (
      <p className="text-[0.98rem] leading-relaxed text-ink-soft">
        Yönetim paneli henüz kurulmadı. Veritabanı bağlantısı eklendiğinde bu sayfadan giriş yapabilirsiniz.
      </p>
    );
  }

  return <LoginForm notice={durum === "yetkisiz" ? "Bu hesabın yönetim yetkisi yok." : undefined} />;
}

export default function LoginPage({ searchParams }: { searchParams: Search }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[26rem] flex-col justify-center px-6 py-16">
      <BrandMark className="size-12 text-forest" />
      <h1 className="mt-6 font-display text-[2.4rem] leading-tight">Yönetim girişi</h1>
      <p className="mt-2 text-[0.98rem] text-ink-soft">Randevu taleplerini ve blog yazılarını buradan yönetirsiniz.</p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Yükleniyor…</p>}>
          <LoginPanel searchParams={searchParams} />
        </Suspense>
      </div>
      <p className="mt-10 text-[0.92rem]">
        <Link href="/" className="link-quiet text-ink-soft">
          Siteye dön
        </Link>
      </p>
    </main>
  );
}
