"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "./db";
import { login, logout, requireUser, requireAdmin } from "./auth";
import { TEXT_FIELDS, settingKeyOf } from "./texts";

export type AdminFormState = { ok: boolean; error?: string };

function req(form: FormData, key: string): string {
  return String(form.get(key) ?? "").trim();
}
function slugify(text: string): string {
  const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return (base || "item") + "-" + Date.now().toString(36);
}

export async function adminLogin(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  const user = await login(req(form, "email"), req(form, "password"));
  if (!user) return { ok: false, error: "ইমেইল বা পাসওয়ার্ড ভুল" };
  redirect("/admin");
}

export async function adminLogout() {
  await logout();
  redirect("/admin/login");
}

// ---- Activities ----
export async function saveActivity(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireUser();
  const id = req(form, "id");
  const existing = id ? await prisma.activity.findUnique({ where: { id: Number(id) } }) : null;
  const keepEn = (key: string, old: string | undefined) =>
    form.has(key) ? req(form, key) : old ?? "";
  const data = {
    category: req(form, "category") || "other",
    titleBn: req(form, "titleBn"), titleEn: keepEn("titleEn", existing?.titleEn),
    excerptBn: req(form, "excerptBn"), excerptEn: keepEn("excerptEn", existing?.excerptEn),
    bodyBn: req(form, "bodyBn"), bodyEn: keepEn("bodyEn", existing?.bodyEn),
    image: req(form, "image") || "/photos/blanket_gather.jpg",
    locationBn: req(form, "locationBn"), locationEn: keepEn("locationEn", existing?.locationEn),
    subtitleBn: req(form, "subtitleBn"), subtitleEn: keepEn("subtitleEn", existing?.subtitleEn),
    budget: Math.max(0, Math.round(Number(req(form, "budget")) || 0)),
    progress: Math.min(100, Math.max(0, Math.round(Number(req(form, "progress")) || 0))),
    beneficiariesBn: req(form, "beneficiariesBn"), beneficiariesEn: keepEn("beneficiariesEn", existing?.beneficiariesEn),
    sortOrder: Math.round(Number(req(form, "sortOrder")) || 0),
    date: req(form, "date") ? new Date(req(form, "date")) : new Date(),
    published: form.get("published") === "on",
  };
  if (!data.titleBn) return { ok: false, error: "বাংলা শিরোনাম আবশ্যক" };
  if (id) {
    await prisma.activity.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.activity.create({ data: { ...data, slug: slugify(data.titleEn || data.titleBn) } });
  }
  revalidatePath("/", "layout");
  redirect("/admin/activities");
}

export async function deleteActivity(form: FormData) {
  await requireUser();
  await prisma.activity.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/", "layout");
}

// ---- Blog posts ----
export async function savePost(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireUser();
  const id = req(form, "id");
  const existing = id ? await prisma.post.findUnique({ where: { id: Number(id) } }) : null;
  const keepEn = (key: string, old: string | undefined) =>
    form.has(key) ? req(form, key) : old ?? "";
  const data = {
    category: req(form, "category") || "general",
    titleBn: req(form, "titleBn"), titleEn: keepEn("titleEn", existing?.titleEn),
    excerptBn: req(form, "excerptBn"), excerptEn: keepEn("excerptEn", existing?.excerptEn),
    bodyBn: req(form, "bodyBn"), bodyEn: keepEn("bodyEn", existing?.bodyEn),
    image: req(form, "image"),
    authorBn: req(form, "authorBn"), authorEn: keepEn("authorEn", existing?.authorEn),
    published: form.get("published") === "on",
  };
  if (!data.titleBn) return { ok: false, error: "বাংলা শিরোনাম আবশ্যক" };
  if (id) {
    await prisma.post.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.post.create({ data: { ...data, slug: slugify(data.titleEn || data.titleBn) } });
  }
  revalidatePath("/", "layout");
  redirect("/admin/blog");
}

export async function deletePost(form: FormData) {
  await requireUser();
  await prisma.post.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/", "layout");
}

// ---- Gallery ----
export async function savePhoto(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireUser();
  const src = req(form, "src");
  if (!src) return { ok: false, error: "ছবি আপলোড করুন" };
  await prisma.photo.create({
    data: {
      src, category: req(form, "category") || "other",
      captionBn: req(form, "captionBn"), captionEn: form.has("captionEn") ? req(form, "captionEn") : "",
    },
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function deletePhoto(form: FormData) {
  await requireUser();
  await prisma.photo.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/", "layout");
}

// ---- Inbox ----
export async function deleteMessage(form: FormData) {
  await requireUser();
  await prisma.message.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/admin/messages");
}
export async function toggleMessageRead(form: FormData) {
  await requireUser();
  const id = Number(req(form, "id"));
  const msg = await prisma.message.findUnique({ where: { id } });
  if (msg) await prisma.message.update({ where: { id }, data: { isRead: !msg.isRead } });
  revalidatePath("/admin/messages");
}
export async function deleteVolunteer(form: FormData) {
  await requireUser();
  await prisma.volunteer.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/admin/volunteers");
}
export async function deleteDonation(form: FormData) {
  await requireUser();
  await prisma.donation.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/admin/donations");
}
export async function confirmDonation(form: FormData) {
  await requireUser();
  await prisma.donation.update({
    where: { id: Number(req(form, "id")) },
    data: { status: "confirmed" },
  });
  revalidatePath("/admin/donations");
}

// ---- Settings / stats (Admin only) ----
export async function saveSettings(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const keys = [
    "hero_image", "logo_image",
    "bkash", "whatsapp", "email", "address_bn",
    "ticker_bn", "hero_title_bn", "hero_sub_bn",
    ...[1, 2, 3, 4].flatMap((i) => [
      `stat${i}_value`, `stat${i}_label_bn`, `stat${i}_sub_bn`,
    ]),
  ];
  for (const key of keys) {
    if (!form.has(key)) continue;
    const value = req(form, key);
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

// ---- Website texts (Admin > ওয়েবসাইটের লেখা, Admin only) ----
export async function saveTexts(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireAdmin();
  for (const field of TEXT_FIELDS) {
    if (!form.has(field.key)) continue;
    const key = settingKeyOf(field);
    const value = String(form.get(field.key) ?? "").trim();
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

// ---- Users (Admin only) ----
export async function createUser(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const name = req(form, "name");
  const email = req(form, "email").toLowerCase();
  const password = req(form, "password");
  const role = req(form, "role") === "ADMIN" ? "ADMIN" : "EDITOR";
  if (!name || !email || password.length < 8) {
    return { ok: false, error: "নাম, ইমেইল ও কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন" };
  }
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return { ok: false, error: "এই ইমেইল ইতিমধ্যে আছে" };
  await prisma.user.create({
    data: { name, email, role, passwordHash: await bcrypt.hash(password, 12) },
  });
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function deleteUser(form: FormData) {
  const me = await requireAdmin();
  const id = Number(req(form, "id"));
  if (id !== me.id) await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/users");
}

export async function changeMyPassword(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  const me = await requireUser();
  const current = req(form, "current");
  const next = req(form, "next");
  if (next.length < 8) return { ok: false, error: "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষর হতে হবে" };
  const ok = await bcrypt.compare(current, me.passwordHash);
  if (!ok) return { ok: false, error: "বর্তমান পাসওয়ার্ড ভুল" };
  await prisma.user.update({
    where: { id: me.id },
    data: { passwordHash: await bcrypt.hash(next, 12) },
  });
  return { ok: true };
}

// ---- Notices ----
export async function saveNotice(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireUser();
  const id = req(form, "id");
  const existing = id ? await prisma.notice.findUnique({ where: { id: Number(id) } }) : null;
  const keepEn = (key: string, old: string | undefined) =>
    form.has(key) ? req(form, key) : old ?? "";
  const data = {
    categoryBn: req(form, "categoryBn"), categoryEn: keepEn("categoryEn", existing?.categoryEn),
    titleBn: req(form, "titleBn"), titleEn: keepEn("titleEn", existing?.titleEn),
    bodyBn: req(form, "bodyBn"), bodyEn: keepEn("bodyEn", existing?.bodyEn),
    date: req(form, "date") ? new Date(req(form, "date")) : new Date(),
    pinned: form.get("pinned") === "on",
    published: form.get("published") === "on",
  };
  if (!data.titleBn) return { ok: false, error: "বাংলা শিরোনাম আবশ্যক" };
  if (id) {
    await prisma.notice.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.notice.create({ data: { ...data, slug: slugify(data.titleEn || data.titleBn) } });
  }
  revalidatePath("/", "layout");
  redirect("/admin/notices");
}

export async function deleteNotice(form: FormData) {
  await requireUser();
  await prisma.notice.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/", "layout");
}

// ---- Fund transparency (Admin only) ----
export async function saveFundSummary(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const numKeys = ["fund_total_income", "fund_total_expense", "fund_ongoing_collected", "fund_target", "fund_ongoing_projects"];
  const textKeys = ["fund_fiscal_bn", "fund_auditor_bn", "fund_reg_bn"];
  for (const key of numKeys) {
    if (!form.has(key)) continue;
    const value = String(Math.max(0, Math.round(Number(req(form, key)) || 0)));
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  for (const key of textKeys) {
    if (!form.has(key)) continue;
    const value = req(form, key);
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  // keep legacy total_fund in sync with total income
  const income = String(Math.max(0, Math.round(Number(req(form, "fund_total_income")) || 0)));
  await prisma.setting.upsert({ where: { key: "total_fund" }, update: { value: income }, create: { key: "total_fund", value: income } });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function saveFundProject(_prev: AdminFormState, form: FormData): Promise<AdminFormState> {
  await requireAdmin();
  const id = req(form, "id");
  const existing = id ? await prisma.fundProject.findUnique({ where: { id: Number(id) } }) : null;
  const data = {
    nameBn: req(form, "nameBn"),
    nameEn: form.has("nameEn") ? req(form, "nameEn") : existing?.nameEn ?? "",
    allocated: Math.max(0, Math.round(Number(req(form, "allocated")) || 0)),
    spent: Math.max(0, Math.round(Number(req(form, "spent")) || 0)),
    sortOrder: Math.round(Number(req(form, "sortOrder")) || 0),
  };
  if (!data.nameBn) return { ok: false, error: "প্রকল্পের বাংলা নাম আবশ্যক" };
  if (id) {
    await prisma.fundProject.update({ where: { id: Number(id) }, data });
  } else {
    await prisma.fundProject.create({ data: { ...data, slug: slugify(data.nameEn || data.nameBn) } });
  }
  revalidatePath("/", "layout");
  redirect("/admin/fund");
}

export async function deleteFundProject(form: FormData) {
  await requireAdmin();
  await prisma.fundProject.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/", "layout");
}

export async function deleteSubscriber(form: FormData) {
  await requireUser();
  await prisma.subscriber.delete({ where: { id: Number(req(form, "id")) } });
  revalidatePath("/admin/subscribers");
}
