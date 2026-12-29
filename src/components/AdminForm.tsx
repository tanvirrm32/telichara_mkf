"use client";

import { useActionState } from "react";
import type { AdminFormState } from "@/lib/admin-actions";
import ImageField from "./ImageField";

export type AdminField = {
  name: string; label: string; type?: string; required?: boolean;
  textarea?: boolean; rows?: number; options?: Array<[string, string]>;
  defaultValue?: string; checkbox?: boolean; checked?: boolean;
  image?: boolean; imageKeepPng?: boolean;
};

export default function AdminForm({
  action, fields, submitLabel, hidden,
}: {
  action: (prev: AdminFormState, form: FormData) => Promise<AdminFormState>;
  fields: AdminField[]; submitLabel: string;
  hidden?: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  const inputCls = "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-[16px]";
  return (
    <form action={formAction} className="space-y-4">
      {hidden && Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {fields.map((f) =>
        f.image ? (
          <ImageField key={f.name} name={f.name} label={f.label} defaultValue={f.defaultValue} required={f.required} keepPng={f.imageKeepPng} />
        ) : f.checkbox ? (
          <label key={f.name} className="flex items-center gap-3 font-bold text-deep">
            <input type="checkbox" name={f.name} defaultChecked={f.checked} className="h-5 w-5 accent-[#00a86b]" />
            {f.label}
          </label>
        ) : (
          <div key={f.name}>
            <label className="mb-1.5 block font-bold text-deep">{f.label}{f.required ? " *" : ""}</label>
            {f.textarea ? (
              <textarea name={f.name} required={f.required} rows={f.rows ?? 4} defaultValue={f.defaultValue} className={inputCls} />
            ) : f.options ? (
              <select name={f.name} defaultValue={f.defaultValue} className={inputCls}>
                {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            ) : (
              <input name={f.name} type={f.type ?? "text"} required={f.required} defaultValue={f.defaultValue} className={inputCls} />
            )}
          </div>
        )
      )}
      {state.error && <p className="font-semibold text-red-600">⚠ {state.error}</p>}
      {state.ok && <p className="font-bold text-leaf">✓ সংরক্ষিত হয়েছে</p>}
      <button disabled={pending} className="rounded-full bg-deep px-9 py-3.5 font-extrabold text-cream hover:bg-leaf transition disabled:opacity-60">
        {pending ? "…" : submitLabel}
      </button>
    </form>
  );
}
