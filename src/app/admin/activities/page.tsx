import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteActivity } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, Thumb, tableCls, thCls, tdCls } from "@/components/AdminTables";
import { getTexts } from "@/lib/get-texts";


export default async function AdminActivities() {
  const d = await getTexts();
  await requireUser();
  const items = await prisma.activity.findMany({ orderBy: [{ sortOrder: "asc" }, { date: "desc" }] });
  return (
    <div>
      <AdminHeader title="প্রকল্পসমূহ" newHref="/admin/activities/new" newLabel="+ নতুন প্রকল্প" />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>ছবি</th><th className={thCls}>শিরোনাম</th>
            <th className={thCls}>ক্যাটাগরি</th><th className={thCls}>তারিখ</th>
            <th className={thCls}>অবস্থা</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {items.map((a) => (
              <tr key={a.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={tdCls}><Thumb src={a.image} alt={a.titleBn} /></td>
                <td className={`${tdCls} font-bold text-deep`}>{a.titleBn}</td>
                <td className={tdCls}>{d.categories[a.category] ?? a.category}</td>
                <td className={tdCls}>{a.date.toLocaleDateString("bn-BD")}</td>
                <td className={tdCls}>{a.published ? "✅ প্রকাশিত" : "খসড়া"}</td>
                <td className={tdCls}>
                  <div className="flex gap-2">
                    <Link href={`/admin/activities/${a.id}`} className="rounded-full bg-lime/40 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">এডিট</Link>
                    <DeleteButton action={deleteActivity} id={a.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
