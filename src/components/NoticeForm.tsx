import AdminForm from "@/components/AdminForm";
import { saveNotice } from "@/lib/admin-actions";
import type { Notice } from "@/generated/prisma/client";

export default function NoticeForm({ n }: { n: Notice | null }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveNotice}
        submitLabel="নোটিশ সংরক্ষণ করুন / Save Notice"
        hidden={n ? { id: String(n.id) } : undefined}
        fields={[
          { name: "categoryBn", label: "ক্যাটাগরি (বাংলা) — যেমন: জরুরি ঘোষণা", defaultValue: n?.categoryBn },
          { name: "categoryEn", label: "Category (English) — e.g. Urgent Announcement", defaultValue: n?.categoryEn },
          { name: "titleBn", label: "শিরোনাম (বাংলা)", required: true, defaultValue: n?.titleBn },
          { name: "titleEn", label: "Title (English)", defaultValue: n?.titleEn },
          { name: "bodyBn", label: "বিবরণ (বাংলা)", textarea: true, rows: 3, defaultValue: n?.bodyBn },
          { name: "bodyEn", label: "Details (English)", textarea: true, rows: 3, defaultValue: n?.bodyEn },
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
