import AdminForm, { type AdminField } from "./AdminForm";
import { saveActivity } from "@/lib/admin-actions";
import { getTexts } from "@/lib/get-texts";

type A = {
  id: number; category: string; titleBn: string; titleEn: string;
  excerptBn: string; excerptEn: string; bodyBn: string; bodyEn: string;
  image: string; locationBn: string; locationEn: string; date: Date; published: boolean;
  subtitleBn: string; subtitleEn: string; budget: number; progress: number;
  beneficiariesBn: string; beneficiariesEn: string; sortOrder: number;
} | null;

export default async function ActivityForm({ a }: { a: A }) {
  const d = await getTexts();
  const fields: AdminField[] = [
    { name: "titleBn", label: "শিরোনাম", required: true, defaultValue: a?.titleBn },
    { name: "category", label: "প্রকল্প ক্যাটাগরি", options: [...Object.entries(d.projectCategories), ...Object.entries(d.categories).filter(([k]) => !(k in d.projectCategories))], defaultValue: a?.category ?? "education_relief" },
    { name: "subtitleBn", label: "উপশিরোনাম", defaultValue: a?.subtitleBn },
    { name: "budget", label: "বাজেট (টাকা)", type: "number", defaultValue: a ? String(a.budget) : "0" },
    { name: "progress", label: "অগ্রগতি % / Progress % (0-100)", type: "number", defaultValue: a ? String(a.progress) : "0" },
    { name: "beneficiariesBn", label: "উপকারভোগী", defaultValue: a?.beneficiariesBn },
    { name: "sortOrder", label: "ক্রম / Sort order (ছোট = আগে)", type: "number", defaultValue: a ? String(a.sortOrder) : "0" },
    { name: "date", label: "তারিখ", type: "date", defaultValue: a ? a.date.toISOString().slice(0, 10) : undefined },
    { name: "image", label: "ছবির পথ / Image path (যেমন /photos/food.jpg)", defaultValue: a?.image },
    { name: "locationBn", label: "স্থান", defaultValue: a?.locationBn },
    { name: "excerptBn", label: "সংক্ষেপ", textarea: true, rows: 2, defaultValue: a?.excerptBn },
    { name: "bodyBn", label: "বিস্তারিত", textarea: true, rows: 7, defaultValue: a?.bodyBn },
    { name: "published", label: "প্রকাশিত", checkbox: true, checked: a ? a.published : true },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm
        action={saveActivity}
        fields={fields}
        submitLabel="সংরক্ষণ করুন"
        hidden={a ? { id: String(a.id) } : undefined}
      />
    </div>
  );
}
