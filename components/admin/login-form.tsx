"use client";

import { useActionState } from "react";
import { signIn } from "@/app/yonetim/actions";
import { Button } from "@/components/ui/button";

const inputClass = "mt-2 h-12 w-full rounded-xl border border-ink/25 bg-white px-4 text-base text-ink placeholder:text-ink-soft/70";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(signIn, undefined);
  const message = state?.message ?? notice;

  return (
    <form action={action} className="space-y-5" noValidate>
      <div>
        <label htmlFor="email" className="text-[0.92rem] font-medium">
          E-posta
        </label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state?.values?.email}
          autoComplete="username"
          spellCheck={false}
          required
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className="text-[0.92rem] font-medium">
          Şifre
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </div>
      <p role="alert" aria-live="polite" className="min-h-6 text-[0.92rem] text-danger">
        {message}
      </p>
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Giriş yapılıyor…" : "Giriş yap"}
      </Button>
    </form>
  );
}
