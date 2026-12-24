"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions";

type Field = {
  name: string; label: string; type?: string; required?: boolean;
  textarea?: boolean; options?: string[]; placeholder?: string; defaultValue?: string;
};

export default function PublicForm({
  action, fields, submitLabel, successText, errorText,
}: {
  action: (prev: FormState, form: FormData) => Promise<FormState>;
  fields: Field[]; submitLabel: string; successText: string; errorText: string;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false });
  if (state.ok) {
    return (
      <div className="rounded-3xl bg-leaf/10 border border-leaf/30 p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf text-white">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
        </div>
        <p className="mt-4 text-lg font-bold text-deep">{successText}</p>
      </div>
    );
  }
  const inputCls = "w-full rounded-2xl border border-slate-300 bg-white px-5 py-3.5 text-[16px]";
  return (
    <form action={formAction} className="space-y-4">
      {fields.map((f) => (
        <div key={f.name}>
          <label className="mb-1.5 block font-bold text-deep">{f.label}{f.required ? " *" : ""}</label>
          {f.textarea ? (
            <textarea name={f.name} required={f.required} rows={4} placeholder={f.placeholder} className={inputCls} />
          ) : f.options ? (
            <select name={f.name} className={inputCls}>
              {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} defaultValue={f.defaultValue} className={inputCls} />
          )}
        </div>
      ))}
      {state.error && <p className="font-semibold text-red-600">⚠ {state.error === "invalid" ? errorText : state.error}</p>}
      <button disabled={pending} className="w-full rounded-full bg-deep py-4 text-lg font-extrabold text-cream hover:bg-leaf transition disabled:opacity-60">
        {pending ? "…" : submitLabel}
      </button>
    </form>
  );
}
