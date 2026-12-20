import { z } from "zod";
import { categories, type CategorySlug } from "@/lib/blog-categories";

export const serviceOptions = [
  { value: "yetiskin", label: "Yetişkin terapisi" },
  { value: "cift", label: "Çift terapisi" },
  { value: "belirsiz", label: "Emin değilim" },
] as const;

const phonePattern = /^[+0-9 ()-]+$/;

export const appointmentSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Adınızı ve soyadınızı yazın.")
    .max(80, "Ad soyad en fazla 80 karakter olabilir."),
  phone: z
    .string()
    .trim()
    .min(1, "Telefon numaranızı yazın.")
    .max(20, "Telefon numarası çok uzun.")
    .refine((value) => phonePattern.test(value) && value.replace(/\D/g, "").length >= 10, {
      message: "Telefon numarasını alan koduyla yazın. Örnek: 0533 123 45 67",
    }),
  email: z
    .string()
    .trim()
    .max(120, "E-posta adresi çok uzun.")
    .refine((value) => value === "" || z.email().safeParse(value).success, {
      message: "E-posta adresini kontrol edin. Örnek: ad@ornek.com",
    }),
  service: z.enum(["yetiskin", "cift", "belirsiz"], { error: "Bir görüşme türü seçin." }),
  preferredTime: z.string().trim().max(120, "Bu alan en fazla 120 karakter olabilir."),
  note: z.string().trim().max(600, "Not en fazla 600 karakter olabilir."),
  consent: z.boolean().refine((value) => value, { message: "Devam etmek için aydınlatma metnini onaylayın." }),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200),
  // Time between opening and sending the form, measured in the browser.
  // Instant submissions are treated as automated.
  elapsedMs: z.number().nonnegative(),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const requestStatuses = [
  { value: "yeni", label: "Yeni" },
  { value: "iletisime_gecildi", label: "İletişime geçildi" },
  { value: "tamamlandi", label: "Tamamlandı" },
] as const;

export const requestStatusSchema = z.enum(["yeni", "iletisime_gecildi", "tamamlandi"]);

export const loginSchema = z.object({
  email: z.email("E-posta adresini kontrol edin."),
  password: z.string().min(1, "Şifrenizi yazın.").max(200),
});

export const postSchema = z.object({
  id: z.uuid().optional(),
  title: z.string().trim().min(3, "Başlık en az 3 karakter olmalı.").max(140, "Başlık en fazla 140 karakter olabilir."),
  slug: z
    .string()
    .trim()
    .max(96, "Adres en fazla 96 karakter olabilir.")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Adres yalnızca küçük harf, rakam ve tire içerebilir."),
  excerpt: z.string().trim().max(320, "Özet en fazla 320 karakter olabilir."),
  content: z.string().max(60000, "Yazı çok uzun."),
  // Empty means the site chooses the category itself; see lib/blog-categories.ts.
  category: z.enum(categories.map((category) => category.slug) as [CategorySlug, ...CategorySlug[]]).nullable(),
  published: z.boolean(),
});
