import AdminForm, { type AdminField } from "./AdminForm";
import { saveActivity } from "@/lib/admin-actions";
import { dict } from "@/lib/i18n";

type A = {
  id: number; category: string; titleBn: string; titleEn: string;
  excerptBn: string; excerptEn: string; bodyBn: string; bodyEn: string;
  image: string; locationBn: string; locationEn: string; date: Date; published: boolean;
} | null;

export default function ActivityForm({ a }: { a: A }) {
  const fields: AdminField[] = [
    { name: "titleBn", label: "শিরোনাম (বাংলা)", required: true, defaultValue: a?.titleBn },
    { name: "titleEn", label: "Title (English)", defaultValue: a?.titleEn },
    { name: "category", label: "ক্যাটাগরি / Category", options: Object.entries(dict.bn.categories), defaultValue: a?.category ?? "other" },
    { name: "date", label: "তারিখ / Date", type: "date", defaultValue: a ? a.date.toISOString().slice(0, 10) : undefined },
    { name: "image", label: "ছবির পথ / Image path (যেমন /photos/food.jpg)", defaultValue: a?.image },
    { name: "locationBn", label: "স্থান (বাংলা)", defaultValue: a?.locationBn },
    { name: "locationEn", label: "Location (English)", defaultValue: a?.locationEn },
    { name: "excerptBn", label: "সংক্ষেপ (বাংলা)", textarea: true, rows: 2, defaultValue: a?.excerptBn },
    { name: "excerptEn", label: "Excerpt (English)", textarea: true, rows: 2, defaultValue: a?.excerptEn },
    { name: "bodyBn", label: "বিস্তারিত (বাংলা)", textarea: true, rows: 7, defaultValue: a?.bodyBn },
    { name: "bodyEn", label: "Details (English)", textarea: true, rows: 7, defaultValue: a?.bodyEn },
    { name: "published", label: "প্রকাশিত / Published", checkbox: true, checked: a ? a.published : true },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveActivity}
        fields={fields}
        submitLabel="সংরক্ষণ করুন / Save"
        hidden={a ? { id: String(a.id) } : undefined}
      />
    </div>
  );
}
