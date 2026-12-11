"use client";

import { useRef } from "react";
import { setRequestStatus } from "@/app/yonetim/actions";
import { requestStatuses } from "@/lib/validation";

/** Status of one request. Saves as soon as another value is chosen. */
export function StatusSelect({ id, status, name }: { id: string; status: string; name: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <form ref={formRef} action={setRequestStatus}>
      <input type="hidden" name="id" value={id} />
      <label className="sr-only" htmlFor={`durum-${id}`}>
        {name} için durum
      </label>
      <select
        id={`durum-${id}`}
        name="status"
        defaultValue={status}
        onChange={() => formRef.current?.requestSubmit()}
        className="h-11 w-full rounded-full border border-ink/25 bg-white px-4 text-[0.92rem] text-ink"
      >
        {requestStatuses.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </form>
  );
}
