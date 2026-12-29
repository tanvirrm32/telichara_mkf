import Link from "next/link";
import { redirect } from "next/navigation";
import { getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { saveTexts } from "@/lib/admin-actions";
import { AdminHeader } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";
import { TEXT_GROUPS, buildTexts } from "@/lib/texts";

export default async function AdminTexts({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const { tab } = await searchParams;
  const group = TEXT_GROUPS.find((g) => g.id === tab) ?? TEXT_GROUPS[0];
  const settings = await getSettings();
  const d = buildTexts(settings);
  return (
    <div className="space-y-6">
      <div>
        <AdminHeader title="ওয়েবসাইটের লেখা" />
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
          ওয়েবসাইটের সব লেখা ও ছবি এখান থেকে বদলানো যাবে। উপরের ট্যাব থেকে
          বিভাগ বেছে নিন, লেখা বা ছবি বদলে নিচের <strong>সংরক্ষণ করুন</strong>{" "}
          বাটনে চাপ দিলেই ওয়েবসাইটে নতুন লেখা দেখা যাবে। প্রকল্প, ব্লগ, নোটিশ ও
          তহবিলের হিসাব আগের মতোই আলাদা পাতা থেকে বদলানো যাবে।
        </p>
      </div>

      {/* Section tabs (scrollable sideways on mobile) */}
      <nav
        aria-label="লেখার বিভাগ"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]"
      >
        {TEXT_GROUPS.map((g) => {
          const active = g.id === group.id;
          return (
            <Link
              key={g.id}
              href={`/admin/texts?tab=${g.id}`}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 font-bold transition ${
                active
                  ? "bg-deep text-cream shadow-md shadow-deep/20"
                  : "bg-white text-deep ring-1 ring-deep/15 hover:bg-deep/5"
              }`}
            >
              {g.title}
            </Link>
          );
        })}
      </nav>

      <div>
        <h2 className="text-2xl font-extrabold text-deep">{group.title}</h2>
        <div className="mt-4 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            key={group.id}
            action={saveTexts}
            submitLabel="সংরক্ষণ করুন"
            fields={group.fields.map((field) => ({
              name: field.key,
              label: field.label,
              image: field.image,
              imageKeepPng: field.imageKeepPng,
              textarea:
                !field.image &&
                (field.multiline || field.default.length > 90),
              rows: field.default.length > 160 ? 3 : 2,
              defaultValue: d[field.key],
            }))}
          />
        </div>
      </div>
    </div>
  );
}
