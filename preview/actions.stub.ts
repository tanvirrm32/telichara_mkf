"use client";
// Static-preview stub: replaces src/lib/actions.ts only in the GitHub Pages
// preview build (see .github/workflows/pages.yml). Forms/language toggle are
// inert in preview; the full dynamic site uses the real server actions.
export type FormState = { ok: boolean; error?: string };
export async function setLang(_lang: "bn" | "en"): Promise<void> {}
export async function submitDonation(_prev: FormState, _form: FormData): Promise<FormState> { return { ok: true }; }
export async function submitVolunteer(_prev: FormState, _form: FormData): Promise<FormState> { return { ok: true }; }
export async function submitMessage(_prev: FormState, _form: FormData): Promise<FormState> { return { ok: true }; }
