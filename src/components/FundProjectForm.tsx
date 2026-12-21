import AdminForm from "@/components/AdminForm";
import { saveFundProject } from "@/lib/admin-actions";
import type { FundProject } from "@/generated/prisma/client";

export default function FundProjectForm({ f }: { f: FundProject | null }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveFundProject}
        submitLabel="প্রকল্প সংরক্ষণ করুন / Save Project"
        hidden={f ? { id: String(f.id) } : undefined}
        fields={[
          { name: "nameBn", label: "প্রকল্পের নাম (বাংলা)", required: true, defaultValue: f?.nameBn },
          { name: "nameEn", label: "Project Name (English)", defaultValue: f?.nameEn },
          { name: "allocated", label: "বরাদ্দ (টাকা)", type: "number", defaultValue: String(f?.allocated ?? 0) },
          { name: "spent", label: "খরচ হয়েছে (টাকা)", type: "number", defaultValue: String(f?.spent ?? 0) },
          { name: "sortOrder", label: "ক্রম (ছোট সংখ্যা আগে দেখাবে)", type: "number", defaultValue: String(f?.sortOrder ?? 0) },
        ]}
      />
    </div>
  );
}
