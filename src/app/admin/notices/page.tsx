import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteNotice } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";

export default async function AdminNotices() {
  await requireUser();
  const items = await prisma.notice.findMany({
    orderBy: [{ pinned: "desc" }, { date: "desc" }],
  });
  return (
    <div>
      <AdminHeader title="নোটিশ বোর্ড" newHref="/admin/notices/new" newLabel="+ নতুন নোটিশ" />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>শিরোনাম</th><th className={thCls}>তারিখ</th>
            <th className={thCls}>অবস্থা</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {items.map((n) => (
              <tr key={n.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={`${tdCls} font-bold text-deep`}>
                  {n.pinned ? "📌 " : ""}{n.titleBn}
                </td>
                <td className={tdCls}>{n.date.toLocaleDateString("bn-BD")}</td>
                <td className={tdCls}>{n.published ? "✅ প্রকাশিত" : "খসড়া"}</td>
                <td className={tdCls}>
                  <div className="flex gap-2">
                    <Link href={`/admin/notices/${n.id}`} className="rounded-full bg-lime/40 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">এডিট</Link>
                    <DeleteButton action={deleteNotice} id={n.id} />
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
