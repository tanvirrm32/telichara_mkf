import { redirect } from "next/navigation";
import { getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { saveTexts } from "@/lib/admin-actions";
import { AdminHeader } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";
import { TEXT_GROUPS, buildTexts } from "@/lib/texts";

export default async function AdminTexts() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const settings = await getSettings();
  const d = buildTexts(settings);
  return (
    <div className="space-y-10">
      <div>
        <AdminHeader title="ওয়েবসাইটের লেখা" />
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
          ওয়েবসাইটের সব লেখা এখান থেকে বদলানো যাবে। যে বিভাগের লেখা বদলাবেন,
          সেই বিভাগের নিচের <strong>সংরক্ষণ করুন</strong> বাটনে চাপ দিলেই ওয়েবসাইটে
          নতুন লেখা দেখা যাবে। প্রকল্প, ব্লগ, নোটিশ ও তহবিলের হিসাব আগের মতোই
          আলাদা পাতা থেকে বদলানো যাবে।
        </p>
      </div>
      {TEXT_GROUPS.map((group) => (
        <div key={group.id}>
          <h2 className="text-2xl font-extrabold text-deep">{group.title}</h2>
          <div className="mt-4 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
            <AdminForm
              action={saveTexts}
              submitLabel="সংরক্ষণ করুন"
              fields={group.fields.map((field) => ({
                name: field.key,
                label: field.label,
                textarea: field.multiline || field.default.length > 90,
                rows: field.default.length > 160 ? 3 : 2,
                defaultValue: d[field.key],
              }))}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
