import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteVolunteer } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";


export default async function AdminVolunteers() {
  await requireUser();
  const items = await prisma.volunteer.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="স্বেচ্ছাসেবক আবেদন" />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>নাম</th><th className={thCls}>মোবাইল / ইমেইল</th>
            <th className={thCls}>এলাকা</th><th className={thCls}>আগ্রহ</th>
            <th className={thCls}>তারিখ</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {items.map((v) => (
              <tr key={v.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={`${tdCls} font-bold text-deep`}>{v.name}{v.message && <span className="block text-sm font-normal text-slate-500">{v.message}</span>}</td>
                <td className={tdCls}>{v.phone}{v.email && <span className="block text-sm text-slate-500">{v.email}</span>}</td>
                <td className={tdCls}>{v.area}</td>
                <td className={tdCls}>{v.interest}</td>
                <td className={tdCls}>{v.createdAt.toLocaleDateString("bn-BD")}</td>
                <td className={tdCls}><DeleteButton action={deleteVolunteer} id={v.id} /></td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500">কোনো আবেদন নেই</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
