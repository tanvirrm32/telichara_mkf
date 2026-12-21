import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";


export default async function AdminDashboard() {
  await requireUser();
  const now = new Date();
  const [posts, activities, photos, messages, unread, volunteers, donations, donationSum, subscribers] =
    await Promise.all([
      prisma.post.count(),
      prisma.activity.count(),
      prisma.photo.count(),
      prisma.message.count(),
      prisma.message.count({ where: { isRead: false } }),
      prisma.volunteer.count(),
      prisma.donation.count(),
      prisma.donation.aggregate({ _sum: { amount: true }, where: { status: "confirmed" } }),
      prisma.subscriber.count(),
    ]);

  // Last 6 months activity + donation counts for chart
  const months: Array<{ label: string; activities: number; donations: number }> = [];
  for (let i = 5; i >= 0; i--) {
    const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const [a, dn] = await Promise.all([
      prisma.activity.count({ where: { date: { gte: start, lt: end } } }),
      prisma.donation.count({ where: { createdAt: { gte: start, lt: end } } }),
    ]);
    months.push({
      label: start.toLocaleDateString("bn-BD", { month: "short" }),
      activities: a, donations: dn,
    });
  }
  const maxVal = Math.max(1, ...months.map((m) => Math.max(m.activities, m.donations)));

  const cards = [
    { label: "মোট প্রকল্প", value: activities, href: "/admin/activities" },
    { label: "ব্লগ পোস্ট", value: posts, href: "/admin/blog" },
    { label: "গ্যালারি ছবি", value: photos, href: "/admin/gallery" },
    { label: "অনুদান (নিশ্চিত মোট ৳)", value: donationSum._sum.amount ?? 0, href: "/admin/donations" },
    { label: "অনুদান রেকর্ড", value: donations, href: "/admin/donations" },
    { label: "স্বেচ্ছাসেবক আবেদন", value: volunteers, href: "/admin/volunteers" },
    { label: "বার্তা (অপঠিত)", value: `${messages} (${unread})`, href: "/admin/messages" },
    { label: "নিউজলেটার সদস্য", value: subscribers, href: "/admin/subscribers" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-deep">ড্যাশবোর্ড</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card-hover rounded-3xl bg-white p-6 shadow-md shadow-deep/5">
            <p className="text-3xl font-extrabold text-deep">{c.value}</p>
            <p className="mt-1 font-semibold text-slate-500">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
        <h2 className="text-xl font-extrabold text-deep">গত ৬ মাস: কার্যক্রম ও অনুদান</h2>
        <div className="mt-3 flex gap-5 text-sm font-semibold">
          <span className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-leaf" /> কার্যক্রম</span>
          <span className="flex items-center gap-2"><span className="h-3 w-3 rounded bg-gold" /> অনুদান</span>
        </div>
        <div className="mt-6 flex h-52 items-end gap-3 sm:gap-6">
          {months.map((m) => (
            <div key={m.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-40 w-full items-end justify-center gap-1.5">
                <div className="w-5 rounded-t-lg bg-leaf sm:w-8" style={{ height: `${(m.activities / maxVal) * 100}%` }} title={String(m.activities)} />
                <div className="w-5 rounded-t-lg bg-gold sm:w-8" style={{ height: `${(m.donations / maxVal) * 100}%` }} title={String(m.donations)} />
              </div>
              <span className="text-sm font-semibold text-slate-500">{m.label}</span>
              <span className="text-xs text-slate-400">{m.activities} / {m.donations}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/activities/new" className="rounded-full bg-deep px-6 py-3 font-bold text-cream hover:bg-leaf transition">+ নতুন প্রকল্প</Link>
        <Link href="/admin/blog/new" className="rounded-full bg-deep px-6 py-3 font-bold text-cream hover:bg-leaf transition">+ নতুন ব্লগ পোস্ট</Link>
        <Link href="/admin/report" className="rounded-full border-2 border-deep px-6 py-3 font-bold text-deep hover:bg-deep hover:text-cream transition">মাসিক রিপোর্ট</Link>
      </div>
    </div>
  );
}
