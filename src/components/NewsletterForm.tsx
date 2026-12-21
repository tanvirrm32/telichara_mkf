"use client";

import { useActionState } from "react";
import { subscribeNewsletter, type FormState } from "@/lib/actions";
import type { Dict } from "@/lib/i18n-client";

export default function NewsletterForm({ d }: { d: Dict }) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    subscribeNewsletter,
    { ok: false }
  );
  if (state.ok) {
    return (
      <p className="rounded-2xl border border-lime/40 bg-lime/10 px-4 py-3 font-bold text-lime">
        ✓ {d.newsletterSuccess}
      </p>
    );
  }
  return (
    <form action={formAction} className="space-y-3">
      <label className="sr-only" htmlFor="newsletter-email">{d.newsletterPlaceholder}</label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder={d.newsletterPlaceholder}
        className="w-full rounded-xl border border-white/25 bg-white/5 px-4 py-3 text-[15px] text-white placeholder:text-white/50"
      />
      {state.error && <p className="text-sm font-semibold text-red-300">⚠ {d.newsletterError}</p>}
      <button
        disabled={pending}
        className="w-full rounded-xl bg-gold px-4 py-3 font-extrabold text-deep-2 transition hover:bg-gold-2 disabled:opacity-60"
      >
        {pending ? "…" : d.newsletterButton}
      </button>
    </form>
  );
}
