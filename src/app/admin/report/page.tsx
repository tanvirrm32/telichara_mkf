import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { AdminHeader, tableCls, thCls, tdCls } from "@/components/AdminTables";


export default async function AdminReport({
  searchParams,
}: { searchParams: Promise<{ month?: string }> }) {
  await requireUser();
  const { month } = await searchParams;
  const now = new Date();
  const [y, m] = (month ?? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`)
    .split("-").map(Number);
  const start = new Date(y, m - 1, 1);
  const end = new Date(y, m, 1);
  const range = { gte: start, lt: end };

  const [activities, donations, volunteers, messages, posts] = await Promise.all([
    prisma.activity.findMany({ where: { date: range }, orderBy: { date: "asc" } }),
    prisma.donation.findMany({ where: { createdAt: range }, orderBy: { createdAt: "asc" } }),
    prisma.volunteer.count({ where: { createdAt: range } }),
    prisma.message.count({ where: { createdAt: range } }),
    prisma.post.count({ where: { createdAt: range } }),
  ]);
  const confirmedTotal = donations.filter((dn) => dn.status === "confirmed").reduce((s, dn) => s + dn.amount, 0);
  const monthValue = `${y}-${String(m).padStart(2, "0")}`;

  const summary = [
    { label: "কার্যক্রম", value: activities.length },
    { label: "ব্লগ পোস্ট", value: posts },
    { label: "অনুদান রেকর্ড", value: donations.length },
    { label: "নিশ্চিত অনুদান মোট", value: `৳${confirmedTotal.toLocaleString("bn-BD")}` },
    { label: "নতুন স্বেচ্ছাসেবক", value: volunteers },
    { label: "বার্তা", value: messages },
  ];

  return (
    <div>
      <AdminHeader title="মাসিক রিপোর্ট" />
      <form method="get" className="mt-6 flex flex-wrap items-center gap-3">
        <input type="month" name="month" defaultValue={monthValue}
          className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold" />
        <button className="rounded-full bg-deep px-7 py-3 font-bold text-cream hover:bg-leaf transition">দেখুন</button>
        <a href={`/api/report?month=${monthValue}`}
          className="rounded-full bg-gold px-7 py-3 font-extrabold text-deep-2 hover:brightness-110 transition">
          CSV ডাউনলোড
        </a>
      </form>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {summary.map((s) => (
          <div key={s.label} className="rounded-3xl bg-white p-6 shadow-md shadow-deep/5">
            <p className="text-3xl font-extrabold text-deep">{s.value}</p>
            <p className="mt-1 font-semibold text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-extrabold text-deep">এই মাসের কার্যক্রম</h2>
      <div className="mt-4 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b"><th className={thCls}>তারিখ</th><th className={thCls}>শিরোনাম</th><th className={thCls}>ক্যাটাগরি</th></tr></thead>
          <tbody>
            {activities.map((a) => (
              <tr key={a.id} className="border-b last:border-0">
                <td className={tdCls}>{a.date.toLocaleDateString("bn-BD")}</td>
                <td className={`${tdCls} font-bold text-deep`}>{a.titleBn}</td>
                <td className={tdCls}>{a.category}</td>
              </tr>
            ))}
            {activities.length === 0 && <tr><td colSpan={3} className="px-4 py-8 text-center text-slate-500">এই মাসে কোনো কার্যক্রম নেই</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-2xl font-extrabold text-deep">এই মাসের অনুদান</h2>
      <div className="mt-4 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b"><th className={thCls}>তারিখ</th><th className={thCls}>নাম</th><th className={thCls}>পরিমাণ</th><th className={thCls}>মাধ্যম</th><th className={thCls}>অবস্থা</th></tr></thead>
          <tbody>
            {donations.map((dn) => (
              <tr key={dn.id} className="border-b last:border-0">
                <td className={tdCls}>{dn.createdAt.toLocaleDateString("bn-BD")}</td>
                <td className={`${tdCls} font-bold text-deep`}>{dn.name}</td>
                <td className={tdCls}>৳{dn.amount.toLocaleString("bn-BD")}</td>
                <td className={tdCls}>{dn.method}</td>
                <td className={tdCls}>{dn.status === "confirmed" ? "নিশ্চিত" : "যাচাই বাকি"}</td>
              </tr>
            ))}
            {donations.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">এই মাসে কোনো অনুদান নেই</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
