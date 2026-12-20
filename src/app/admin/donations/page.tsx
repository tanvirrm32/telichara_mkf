import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteDonation, confirmDonation } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";


export default async function AdminDonations() {
  await requireUser();
  const items = await prisma.donation.findMany({ orderBy: { createdAt: "desc" } });
  const total = items.filter((i) => i.status === "confirmed").reduce((s, i) => s + i.amount, 0);
  return (
    <div>
      <AdminHeader title={`অনুদান রেকর্ড (নিশ্চিত মোট ৳${total.toLocaleString("bn-BD")})`} />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>নাম</th><th className={thCls}>মোবাইল</th>
            <th className={thCls}>পরিমাণ</th><th className={thCls}>মাধ্যম / TrxID</th>
            <th className={thCls}>তারিখ</th><th className={thCls}>অবস্থা</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {items.map((dn) => (
              <tr key={dn.id} className="border-b last:border-0 hover:bg-paper/60">
                <td className={`${tdCls} font-bold text-deep`}>{dn.name}{dn.note && <span className="block text-sm font-normal text-slate-500">{dn.note}</span>}</td>
                <td className={tdCls}>{dn.phone}</td>
                <td className={`${tdCls} font-extrabold text-deep`}>৳{dn.amount.toLocaleString("bn-BD")}</td>
                <td className={tdCls}>{dn.method}{dn.trxId && <span className="block text-sm text-slate-500">{dn.trxId}</span>}</td>
                <td className={tdCls}>{dn.createdAt.toLocaleDateString("bn-BD")}</td>
                <td className={tdCls}>{dn.status === "confirmed" ? "✅ নিশ্চিত" : "⏳ যাচাই বাকি"}</td>
                <td className={tdCls}>
                  <div className="flex gap-2">
                    {dn.status !== "confirmed" && (
                      <form action={confirmDonation}>
                        <input type="hidden" name="id" value={dn.id} />
                        <button className="rounded-full bg-lime/50 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">নিশ্চিত করুন</button>
                      </form>
                    )}
                    <DeleteButton action={deleteDonation} id={dn.id} />
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={7} className="px-4 py-10 text-center text-slate-500">কোনো অনুদান রেকর্ড নেই</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
