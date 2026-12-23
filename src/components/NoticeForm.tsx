import AdminForm from "@/components/AdminForm";
import { saveNotice } from "@/lib/admin-actions";
import type { Notice } from "@/generated/prisma/client";

export default function NoticeForm({ n }: { n: Notice | null }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveNotice}
        submitLabel="নোটিশ সংরক্ষণ করুন"
        hidden={n ? { id: String(n.id) } : undefined}
        fields={[
          { name: "categoryBn", label: "ক্যাটাগরি — যেমন: জরুরি ঘোষণা", defaultValue: n?.categoryBn },
          { name: "titleBn", label: "শিরোনাম", required: true, defaultValue: n?.titleBn },
          { name: "bodyBn", label: "বিবরণ", textarea: true, rows: 3, defaultValue: n?.bodyBn },
          {
            name: "date", label: "তারিখ", type: "date",
            defaultValue: n ? n.date.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10),
          },
          { name: "pinned", label: "📌 গুরুত্বপূর্ণ (সবার উপরে দেখাবে)", checkbox: true, checked: n?.pinned ?? false },
          { name: "published", label: "প্রকাশিত (ওয়েবসাইটে দেখাবে)", checkbox: true, checked: n?.published ?? true },
        ]}
      />
    </div>
  );
}
