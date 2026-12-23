import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deletePost } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, Thumb, tableCls, thCls, tdCls } from "@/components/AdminTables";
import { getTexts } from "@/lib/get-texts";


export default async function AdminBlog() {
  const d = await getTexts();
  await requireUser();
  const items = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="ব্লগ পোস্ট" newHref="/admin/blog/new" newLabel="+ নতুন পোস্ট" />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>ছবি</th><th className={thCls}>শিরোনাম</th>
            <th className={thCls}>ক্যাটাগরি</th><th className={thCls}>তারিখ</th>
            <th className={thCls}>অবস্থা</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={tdCls}><Thumb src={p.image} alt={p.titleBn} /></td>
                <td className={`${tdCls} font-bold text-deep`}>{p.titleBn}</td>
                <td className={tdCls}>{d.blogCategories[p.category] ?? p.category}</td>
                <td className={tdCls}>{p.createdAt.toLocaleDateString("bn-BD")}</td>
                <td className={tdCls}>{p.published ? "✅ প্রকাশিত" : "খসড়া"}</td>
                <td className={tdCls}>
                  <div className="flex gap-2">
                    <Link href={`/admin/blog/${p.id}`} className="rounded-full bg-lime/40 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">এডিট</Link>
                    <DeleteButton action={deletePost} id={p.id} />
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
