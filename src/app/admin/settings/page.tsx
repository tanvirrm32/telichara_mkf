import { redirect } from "next/navigation";
import { getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { saveSettings, changeMyPassword } from "@/lib/admin-actions";
import { AdminHeader } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";


export default async function AdminSettings() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const s = await getSettings();
  return (
    <div className="space-y-8">
      <div>
        <AdminHeader title="সেটিংস ও পরিসংখ্যান" />
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={saveSettings}
            submitLabel="সংরক্ষণ করুন / Save Settings"
            fields={[
              { name: "stat_families", label: "পরিবার উপকৃত (সংখ্যা)", type: "number", defaultValue: s.stat_families },
              { name: "stat_blankets", label: "শীতবস্ত্র বিতরণ (সংখ্যা)", type: "number", defaultValue: s.stat_blankets },
              { name: "stat_trees", label: "গাছ রোপণ (সংখ্যা)", type: "number", defaultValue: s.stat_trees },
              { name: "stat_volunteers", label: "স্বেচ্ছাসেবক (সংখ্যা)", type: "number", defaultValue: s.stat_volunteers },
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
