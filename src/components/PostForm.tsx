import AdminForm, { type AdminField } from "./AdminForm";
import { savePost } from "@/lib/admin-actions";
import { getTexts } from "@/lib/get-texts";

type P = {
  id: number; category: string; titleBn: string; titleEn: string;
  excerptBn: string; excerptEn: string; bodyBn: string; bodyEn: string;
  image: string; authorBn: string; authorEn: string; published: boolean;
} | null;

export default async function PostForm({ p }: { p: P }) {
  const d = await getTexts();
  const fields: AdminField[] = [
    { name: "titleBn", label: "শিরোনাম", required: true, defaultValue: p?.titleBn },
    { name: "category", label: "ক্যাটাগরি", options: Object.entries(d.blogCategories), defaultValue: p?.category ?? "general" },
    { name: "image", label: "ছবির পথ / Image path (যেমন /photos/food.jpg)", defaultValue: p?.image },
    { name: "authorBn", label: "লেখক", defaultValue: p?.authorBn },
    { name: "excerptBn", label: "সংক্ষেপ", textarea: true, rows: 2, defaultValue: p?.excerptBn },
    { name: "bodyBn", label: "বিস্তারিত", textarea: true, rows: 8, defaultValue: p?.bodyBn },
    { name: "published", label: "প্রকাশিত", checkbox: true, checked: p ? p.published : true },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm action={savePost} fields={fields} submitLabel="সংরক্ষণ করুন" hidden={p ? { id: String(p.id) } : undefined} />
    </div>
  );
}
