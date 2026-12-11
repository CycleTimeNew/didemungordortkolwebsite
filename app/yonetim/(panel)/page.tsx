import type { Metadata } from "next";
import { Suspense } from "react";
import { deleteRequest } from "@/app/yonetim/actions";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { StatusSelect } from "@/components/admin/status-select";
import { requireAdmin } from "@/lib/admin";
import { formatDateTime } from "@/lib/utils";
import { serviceOptions } from "@/lib/validation";

export const metadata: Metadata = { title: "Randevu talepleri" };

type RequestRow = {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  email: string;
  service: string;
  preferred_time: string;
  note: string;
  status: string;
};

function serviceLabel(value: string) {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}

async function Requests() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("appointment_requests")
    .select("id, created_at, full_name, phone, email, service, preferred_time, note, status")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    return <p className="text-danger">Talepler yüklenemedi. Sayfayı yenileyin; sorun sürerse birkaç dakika sonra yeniden deneyin.</p>;
  }

  const requests = (data ?? []) as RequestRow[];
  if (requests.length === 0) {
    return <p className="max-w-[36rem] text-ink-soft">Henüz talep yok. Sitedeki randevu formundan gönderilen talepler burada listelenir.</p>;
  }

  const waiting = requests.filter((request) => request.status === "yeni").length;

  return (
    <>
      <p className="text-ink-soft">
        {requests.length} talep, {waiting} tanesi yanıt bekliyor.
      </p>
      <ul className="mt-8 border-t border-ink/15">
        {requests.map((request) => (
          <li key={request.id} className="grid gap-x-10 gap-y-5 border-b border-ink/15 py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-[1.6rem] leading-tight">{request.full_name}</h2>
              <p className="mt-1 text-[0.9rem] text-ink-soft">{formatDateTime(request.created_at)}</p>
              <p className="mt-3 text-[0.98rem]">
                <a href={`tel:${request.phone.replace(/[^+\d]/g, "")}`} className="link-quiet">
                  {request.phone}
                </a>
              </p>
              {request.email ? (
                <p className="mt-1 break-all text-[0.98rem]">
                  <a href={`mailto:${request.email}`} className="link-quiet">
                    {request.email}
                  </a>
                </p>
              ) : null}
            </div>

            <dl className="space-y-3 text-[0.98rem] md:col-span-5">
              <div>
                <dt className="text-[0.85rem] text-ink-soft">Görüşme türü</dt>
                <dd>{serviceLabel(request.service)}</dd>
              </div>
              {request.preferred_time ? (
                <div>
                  <dt className="text-[0.85rem] text-ink-soft">Uygun olduğu zaman</dt>
                  <dd>{request.preferred_time}</dd>
                </div>
              ) : null}
              {request.note ? (
                <div>
                  <dt className="text-[0.85rem] text-ink-soft">Not</dt>
                  <dd className="whitespace-pre-line break-words">{request.note}</dd>
                </div>
              ) : null}
            </dl>

            <div className="flex flex-col gap-3 md:col-span-3">
              <StatusSelect id={request.id} status={request.status} name={request.full_name} />
              <form action={deleteRequest}>
                <input type="hidden" name="id" value={request.id} />
                <ConfirmButton
                  question={`${request.full_name} adlı kişinin talebi kalıcı olarak silinsin mi?`}
                  className="h-11 w-full rounded-full border border-danger/40 px-4 text-[0.92rem] text-danger transition-colors duration-300 hover:border-danger"
                >
                  Talebi sil
                </ConfirmButton>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function RequestsPage() {
  return (
    <>
      <h1 className="font-display text-[2.6rem] leading-tight">Randevu talepleri</h1>
      <p className="mt-2 max-w-[40rem] text-[0.95rem] text-ink-soft">
        Görüşme tamamlandığında veya talep geri çekildiğinde kaydı silin; kişisel veriler gereğinden uzun saklanmamalıdır.
      </p>
      <div className="mt-8">
        <Suspense fallback={<p className="text-ink-soft">Talepler yükleniyor…</p>}>
          <Requests />
        </Suspense>
      </div>
    </>
  );
}
