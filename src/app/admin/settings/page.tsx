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
        <AdminHeader title="সেটিংস" />
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
          ওয়েবসাইটের সব লেখা, নম্বর, ঠিকানা ও হিরোর ছবি এখন{" "}
          <strong>ওয়েবসাইটের লেখা</strong> পাতা থেকে বদলানো যাবে। এখানে লোগো বদলাতে পারবেন।
        </p>
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={saveSettings}
            submitLabel="সংরক্ষণ করুন"
            fields={[
              { name: "logo_image", label: "লোগো ছবি", image: true, imageKeepPng: true, defaultValue: s.logo_image || "/logo.png" },
            ]}
          />
        </div>
      </div>
      <div>
        <AdminHeader title="আমার পাসওয়ার্ড বদলান" />
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={changeMyPassword}
            submitLabel="পাসওয়ার্ড বদলান"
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
