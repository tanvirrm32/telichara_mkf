import AdminForm from "@/components/AdminForm";
import { saveFundProject } from "@/lib/admin-actions";
import type { FundProject } from "@/generated/prisma/client";

export default function FundProjectForm({ f }: { f: FundProject | null }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveFundProject}
        submitLabel="ব্যয়ের খাত সংরক্ষণ করুন / Save Expense Category"
        hidden={f ? { id: String(f.id) } : undefined}
        fields={[
          { name: "nameBn", label: "ব্যয়ের খাতের নাম (বাংলা)", required: true, defaultValue: f?.nameBn },
          { name: "nameEn", label: "Expense Category Name (English)", defaultValue: f?.nameEn },
          { name: "spent", label: "ব্যয়ের পরিমাণ (টাকা)", type: "number", defaultValue: String(f?.spent ?? 0) },
          { name: "sortOrder", label: "ক্রম (ছোট সংখ্যা আগে দেখাবে)", type: "number", defaultValue: String(f?.sortOrder ?? 0) },
        ]}
      />
    </div>
  );
}
