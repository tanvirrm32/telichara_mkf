import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteSubscriber } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";

export default async function AdminSubscribers() {
  await requireUser();
  const items = await prisma.subscriber.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title={`নিউজলেটার সদস্য (${items.length})`} />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead>
            <tr className="border-b">
              <th className={thCls}>ইমেইল</th>
              <th className={thCls}>যুক্ত হয়েছেন</th>
              <th className={thCls}>কাজ</th>
            </tr>
          </thead>
          <tbody>
            {items.map((s) => (
              <tr key={s.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={`${tdCls} font-bold text-deep`}>{s.email}</td>
                <td className={tdCls}>{s.createdAt.toLocaleString("bn-BD")}</td>
                <td className={tdCls}>
                  <DeleteButton action={deleteSubscriber} id={s.id} />
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td className={`${tdCls} py-10 text-center text-slate-500`} colSpan={3}>
                  এখনো কেউ নিউজলেটারে যুক্ত হননি
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
