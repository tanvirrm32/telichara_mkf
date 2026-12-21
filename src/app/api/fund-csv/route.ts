import { prisma, getSettings } from "@/lib/db";

function csvCell(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Public fund transparency CSV (linked from the home page "হিসাব ডাউনলোড (CSV)" button).
export async function GET() {
  const [settings, categories] = await Promise.all([
    getSettings(),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const totalIncome = Number(settings.fund_total_income ?? settings.total_fund ?? 1950000);
  const totalExpense = Number(settings.fund_total_expense ?? 1852500);
  const ongoingCollected = Number(settings.fund_ongoing_collected ?? 2620000);
  const target = Number(settings.fund_target ?? 3570000);
  const ongoingProjects = Number(settings.fund_ongoing_projects ?? 10);

  const lines: string[] = [];
  lines.push("তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন — টোটাল আয়-ব্যয়ের হিসাব (Income & Expenditure)");
  lines.push(`অর্থবছর / Fiscal Year,${csvCell(settings.fund_fiscal_bn ?? "অর্থবছর ২০২৫-২০২৬")}`);
  lines.push("");
  lines.push("বিবরণ (বাংলা),Description (English),পরিমাণ (টাকা) / Amount (BDT)");
  lines.push(["মোট সংগৃহীত আয়", "Total Income", totalIncome].map(csvCell).join(","));
  lines.push(["মোট প্রকল্প ব্যয়", "Total Expense", totalExpense].map(csvCell).join(","));
  lines.push([`চলমান ${ongoingProjects}টি প্রকল্পে সংগৃহীত`, `Collected for ${ongoingProjects} Ongoing Projects`, ongoingCollected].map(csvCell).join(","));
  lines.push(["লক্ষ্যমাত্রা", "Target", target].map(csvCell).join(","));
  lines.push("");
  lines.push("খাতওয়ারী ব্যয়ের বিবরণী / Expense Breakdown by Category");
  lines.push("খাত (বাংলা),Category (English),ব্যয় (টাকা) / Amount (BDT),শতাংশ / Percent of Income");
  for (const c of categories) {
    const pct = totalIncome > 0 ? Math.round((c.spent / totalIncome) * 100) : 0;
    lines.push([c.nameBn, c.nameEn, c.spent, `${pct}%`].map(csvCell).join(","));
  }
  lines.push("");
  lines.push(`নিরীক্ষক / Auditor,${csvCell(settings.fund_auditor_bn ?? "রহমান অ্যান্ড কোং (CA)")}`);
  lines.push(`সমাজসেবা নিবন্ধন / Social Welfare Registration,${csvCell(settings.fund_reg_bn ?? "ঢ-০৯৪৮২")}`);

  return new Response("\uFEFF" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="telichara-fund-accounts.csv"`,
    },
  });
}
