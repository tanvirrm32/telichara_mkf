"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { prisma } from "./db";

export async function setLang(lang: "bn" | "en") {
  const store = await cookies();
  store.set("lang", lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  revalidatePath("/", "layout");
}

export type FormState = { ok: boolean; error?: string };

function req(form: FormData, key: string): string {
  return String(form.get(key) ?? "").trim();
}

export async function submitDonation(_prev: FormState, form: FormData): Promise<FormState> {
  const name = req(form, "name");
  const phone = req(form, "phone");
  const amount = parseInt(req(form, "amount"), 10);
  if (!name || !phone || !amount || amount <= 0) return { ok: false, error: "invalid" };
  await prisma.donation.create({
    data: {
      name, phone, amount,
      method: req(form, "method") || "bKash",
      trxId: req(form, "trxId"),
      note: req(form, "note"),
    },
  });
  return { ok: true };
}

export async function submitVolunteer(_prev: FormState, form: FormData): Promise<FormState> {
  const name = req(form, "name");
  const phone = req(form, "phone");
  if (!name || !phone) return { ok: false, error: "invalid" };
  await prisma.volunteer.create({
    data: {
      name, phone,
      email: req(form, "email"), area: req(form, "area"),
      interest: req(form, "interest"), message: req(form, "message"),
    },
  });
  return { ok: true };
}

export async function submitMessage(_prev: FormState, form: FormData): Promise<FormState> {
  const name = req(form, "name");
  const body = req(form, "body");
  if (!name || !body) return { ok: false, error: "invalid" };
  await prisma.message.create({
    data: {
      name, body,
      phone: req(form, "phone"), email: req(form, "email"),
      subject: req(form, "subject"),
    },
  });
  return { ok: true };
}

export async function subscribeNewsletter(_prev: FormState, form: FormData): Promise<FormState> {
  const email = req(form, "email").toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "invalid" };
  await prisma.subscriber.upsert({ where: { email }, update: {}, create: { email } });
  return { ok: true };
}
