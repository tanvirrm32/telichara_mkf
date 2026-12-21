import AdminForm, { type AdminField } from "./AdminForm";
import { savePost } from "@/lib/admin-actions";
import { dict } from "@/lib/i18n";

type P = {
  id: number; category: string; titleBn: string; titleEn: string;
  excerptBn: string; excerptEn: string; bodyBn: string; bodyEn: string;
  image: string; authorBn: string; authorEn: string; published: boolean;
} | null;

export default function PostForm({ p }: { p: P }) {
  const fields: AdminField[] = [
    { name: "titleBn", label: "শিরোনাম (বাংলা)", required: true, defaultValue: p?.titleBn },
    { name: "titleEn", label: "Title (English)", defaultValue: p?.titleEn },
    { name: "category", label: "ক্যাটাগরি / Category", options: Object.entries(dict.bn.blogCategories), defaultValue: p?.category ?? "general" },
    { name: "image", label: "ছবির পথ / Image path (যেমন /photos/food.jpg)", defaultValue: p?.image },
    { name: "authorBn", label: "লেখক (বাংলা)", defaultValue: p?.authorBn },
    { name: "authorEn", label: "Author (English)", defaultValue: p?.authorEn },
    { name: "excerptBn", label: "সংক্ষেপ (বাংলা)", textarea: true, rows: 2, defaultValue: p?.excerptBn },
    { name: "excerptEn", label: "Excerpt (English)", textarea: true, rows: 2, defaultValue: p?.excerptEn },
    { name: "bodyBn", label: "বিস্তারিত (বাংলা)", textarea: true, rows: 8, defaultValue: p?.bodyBn },
    { name: "bodyEn", label: "Details (English)", textarea: true, rows: 8, defaultValue: p?.bodyEn },
    { name: "published", label: "প্রকাশিত / Published", checkbox: true, checked: p ? p.published : true },
  ];
  return (
    <div className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
      <AdminForm action={savePost} fields={fields} submitLabel="সংরক্ষণ করুন / Save" hidden={p ? { id: String(p.id) } : undefined} />
    </div>
  );
}
