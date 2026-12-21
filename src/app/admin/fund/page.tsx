import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma, getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteFundProject, saveTotalFund } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";

export default async function AdminFund() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const [settings, projects] = await Promise.all([
    getSettings(),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const totalFund = Number(settings.total_fund ?? 0);
  const totalSpent = projects.reduce((sum, f) => sum + f.spent, 0);
  const bn = (n: number) => `৳${n.toLocaleString("bn-BD")}`;
  return (
    <div className="space-y-8">
      <div>
        <AdminHeader title="তহবিলের হিসাব" newHref="/admin/fund/new" newLabel="+ নতুন প্রকল্প" />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-deep p-6 text-center">
            <p className="font-bold text-cream/80">মোট তহবিল</p>
            <p className="mt-1 text-3xl font-extrabold text-lime">{bn(totalFund)}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-center shadow-md shadow-deep/5">
            <p className="font-bold text-deep/60">মোট খরচ</p>
            <p className="mt-1 text-3xl font-extrabold text-deep">{bn(totalSpent)}</p>
          </div>
          <div className="rounded-3xl bg-gold p-6 text-center">
            <p className="font-bold text-deep-2/70">অবশিষ্ট তহবিল</p>
            <p className="mt-1 text-3xl font-extrabold text-deep-2">{bn(totalFund - totalSpent)}</p>
          </div>
        </div>
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <AdminForm
            action={saveTotalFund}
            submitLabel="মোট তহবিল সংরক্ষণ করুন / Save Total Fund"
            fields={[
              { name: "total_fund", label: "মোট তহবিল (টাকা)", type: "number", defaultValue: settings.total_fund ?? "0" },
            ]}
          />
        </div>
      </div>
      <div className="overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>প্রকল্প</th><th className={thCls}>বরাদ্দ</th>
            <th className={thCls}>খরচ হয়েছে</th><th className={thCls}>অবশিষ্ট</th>
            <th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {projects.map((f) => (
              <tr key={f.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={`${tdCls} font-bold text-deep`}>{f.nameBn}</td>
                <td className={tdCls}>{bn(f.allocated)}</td>
                <td className={tdCls}>{bn(f.spent)}</td>
                <td className={`${tdCls} font-bold text-leaf`}>{bn(f.allocated - f.spent)}</td>
                <td className={tdCls}>
                  <div className="flex gap-2">
                    <Link href={`/admin/fund/${f.id}`} className="rounded-full bg-lime/40 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">এডিট</Link>
                    <DeleteButton action={deleteFundProject} id={f.id} />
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
