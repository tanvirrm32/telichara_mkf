import { redirect } from "next/navigation";
import { getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { saveSettings, changeMyPassword } from "@/lib/admin-actions";
import { AdminHeader } from "@/components/AdminTables";
import AdminForm, { type AdminField } from "@/components/AdminForm";

export default async function AdminSettings() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const s = await getSettings();

  const statFields: AdminField[] = [1, 2, 3, 4].flatMap((i) => [
    { name: `stat${i}_value`, label: `পরিসংখ্যান ${i} — সংখ্যা`, type: "number", defaultValue: s[`stat${i}_value`] },
    { name: `stat${i}_label_bn`, label: `পরিসংখ্যান ${i} — লেবেল (বাংলা)`, defaultValue: s[`stat${i}_label_bn`] },
    { name: `stat${i}_label_en`, label: `Stat ${i} — Label (English)`, defaultValue: s[`stat${i}_label_en`] },
    { name: `stat${i}_sub_bn`, label: `পরিসংখ্যান ${i} — ছোট লেখা (বাংলা)`, defaultValue: s[`stat${i}_sub_bn`] },
    { name: `stat${i}_sub_en`, label: `Stat ${i} — Subtext (English)`, defaultValue: s[`stat${i}_sub_en`] },
  ]);

  return (
    <div className="space-y-8">
      <div>
        <AdminHeader title="সেটিংস, হোমপেজ ও পরিসংখ্যান" />
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={saveSettings}
            submitLabel="সংরক্ষণ করুন / Save Settings"
            fields={[
              { name: "ticker_bn", label: "আপডেট নিউজ টিকার (বাংলা)", textarea: true, rows: 2, defaultValue: s.ticker_bn },
              { name: "ticker_en", label: "News Ticker (English)", textarea: true, rows: 2, defaultValue: s.ticker_en },
              { name: "hero_title_bn", label: "হিরো শিরোনাম (বাংলা)", textarea: true, rows: 2, defaultValue: s.hero_title_bn },
              { name: "hero_title_en", label: "Hero Title (English)", textarea: true, rows: 2, defaultValue: s.hero_title_en },
              { name: "hero_sub_bn", label: "হিরো বর্ণনা (বাংলা)", textarea: true, rows: 3, defaultValue: s.hero_sub_bn },
              { name: "hero_sub_en", label: "Hero Description (English)", textarea: true, rows: 3, defaultValue: s.hero_sub_en },
              { name: "hero_image", label: "হিরো ছবির পথ (যেমন /photos/blanket_gather.jpg)", defaultValue: s.hero_image },
              { name: "hero_badge1_bn", label: "হিরো ছবির ব্যাজ ১ (বাংলা)", defaultValue: s.hero_badge1_bn },
              { name: "hero_badge1_en", label: "Hero Badge 1 (English)", defaultValue: s.hero_badge1_en },
              { name: "hero_badge2_bn", label: "হিরো ছবির ব্যাজ ২ (বাংলা)", defaultValue: s.hero_badge2_bn },
              { name: "hero_badge2_en", label: "Hero Badge 2 (English)", defaultValue: s.hero_badge2_en },
              { name: "hero_caption_bn", label: "হিরো ছবির ক্যাপশন (বাংলা)", defaultValue: s.hero_caption_bn },
              { name: "hero_caption_en", label: "Hero Caption (English)", defaultValue: s.hero_caption_en },
              { name: "hero_quote_bn", label: "হিরো ছবির উক্তি (বাংলা)", textarea: true, rows: 2, defaultValue: s.hero_quote_bn },
              { name: "hero_quote_en", label: "Hero Quote (English)", textarea: true, rows: 2, defaultValue: s.hero_quote_en },
              ...statFields,
              { name: "bkash", label: "বিকাশ নম্বর (অনুদান)", defaultValue: s.bkash },
              { name: "whatsapp", label: "WhatsApp নম্বর", defaultValue: s.whatsapp },
              { name: "email", label: "ইমেইল", defaultValue: s.email },
              { name: "address_bn", label: "ঠিকানা (বাংলা)", defaultValue: s.address_bn },
              { name: "address_en", label: "Address (English)", defaultValue: s.address_en },
            ]}
          />
        </div>
      </div>
      <div>
        <AdminHeader title="আমার পাসওয়ার্ড বদলান" />
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={changeMyPassword}
            submitLabel="পাসওয়ার্ড বদলান / Change Password"
            fields={[
              { name: "current", label: "বর্তমান পাসওয়ার্ড", type: "password", required: true },
              { name: "next", label: "নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)", type: "password", required: true },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
