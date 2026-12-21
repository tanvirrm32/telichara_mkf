import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma, getSettings } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteFundProject, saveFundSummary } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";

export default async function AdminFund() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const [settings, projects] = await Promise.all([
    getSettings(),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const totalIncome = Number(settings.fund_total_income ?? settings.total_fund ?? 1950000);
  const totalExpense = Number(settings.fund_total_expense ?? 1852500);
  const ongoingCollected = Number(settings.fund_ongoing_collected ?? 2620000);
  const bn = (n: number) => `৳ ${n.toLocaleString("bn-BD")}`;
  return (
    <div className="space-y-8">
      <div>
        <AdminHeader title="তহবিলের হিসাব (আয়-ব্যয়)" newHref="/admin/fund/new" newLabel="+ নতুন ব্যয়ের খাত" />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-deep p-6 text-center">
            <p className="font-bold text-cream/80">মোট সংগৃহীত আয়</p>
            <p className="mt-1 text-3xl font-extrabold text-gold">{bn(totalIncome)}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-center shadow-md shadow-deep/5">
            <p className="font-bold text-deep/60">মোট প্রকল্প ব্যয়</p>
            <p className="mt-1 text-3xl font-extrabold text-deep">{bn(totalExpense)}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-center shadow-md shadow-deep/5">
            <p className="font-bold text-deep/60">চলমান প্রকল্পে সংগৃহীত</p>
            <p className="mt-1 text-3xl font-extrabold text-deep">{bn(ongoingCollected)}</p>
          </div>
        </div>
        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
          <h2 className="mb-5 text-xl font-extrabold text-deep">হোম পেজের আয়-ব্যয় কার্ডের তথ্য</h2>
          <AdminForm
            action={saveFundSummary}
            submitLabel="হিসাব সংরক্ষণ করুন / Save Fund Summary"
            fields={[
              { name: "fund_total_income", label: "মোট সংগৃহীত আয় (টাকা)", type: "number", defaultValue: settings.fund_total_income ?? "1950000" },
              { name: "fund_total_expense", label: "মোট প্রকল্প ব্যয় (টাকা)", type: "number", defaultValue: settings.fund_total_expense ?? "1852500" },
              { name: "fund_ongoing_projects", label: "চলমান প্রকল্পের সংখ্যা", type: "number", defaultValue: settings.fund_ongoing_projects ?? "10" },
              { name: "fund_ongoing_collected", label: "চলমান প্রকল্পে সংগৃহীত (টাকা)", type: "number", defaultValue: settings.fund_ongoing_collected ?? "2620000" },
              { name: "fund_target", label: "লক্ষ্যমাত্রা (টাকা)", type: "number", defaultValue: settings.fund_target ?? "3570000" },
              { name: "fund_fiscal_bn", label: "অর্থবছর (বাংলা)", defaultValue: settings.fund_fiscal_bn ?? "অর্থবছর ২০২৫-২০২৬" },
              { name: "fund_fiscal_en", label: "Fiscal Year (English)", defaultValue: settings.fund_fiscal_en ?? "FY 2025-2026" },
              { name: "fund_auditor_bn", label: "নিরীক্ষক (বাংলা)", defaultValue: settings.fund_auditor_bn ?? "রহমান অ্যান্ড কোং (CA)" },
              { name: "fund_auditor_en", label: "Auditor (English)", defaultValue: settings.fund_auditor_en ?? "Rahman & Co. (CA)" },
              { name: "fund_reg_bn", label: "সমাজসেবা নিবন্ধন নম্বর (বাংলা)", defaultValue: settings.fund_reg_bn ?? "ঢ-০৯৪৮২" },
              { name: "fund_reg_en", label: "Registration No. (English)", defaultValue: settings.fund_reg_en ?? "Dha-09482" },
            ]}
          />
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-xl font-extrabold text-deep">খাতওয়ারী ব্যয়ের বিবরণী</h2>
        <div className="overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
          <table className={tableCls}>
            <thead><tr className="border-b">
              <th className={thCls}>ব্যয়ের খাত</th><th className={thCls}>ব্যয়ের পরিমাণ</th>
              <th className={thCls}>আয়ের শতাংশ</th><th className={thCls}>কাজ</th>
            </tr></thead>
            <tbody>
              {projects.map((f) => (
                <tr key={f.id} className="border-b last:border-0 hover:bg-paper/60">
                  <td className={`${tdCls} font-bold text-deep`}>{f.nameBn}</td>
                  <td className={tdCls}>{bn(f.spent)}</td>
                  <td className={`${tdCls} font-bold text-leaf`}>
                    {totalIncome > 0 ? Math.round((f.spent / totalIncome) * 100).toLocaleString("bn-BD") : "০"}%
                  </td>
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
    </div>
  );
}
