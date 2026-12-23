import { prisma, getSettings } from "@/lib/db";
import { buildTexts } from "@/lib/texts";

function csvCell(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Public fund transparency CSV (linked from the home page download button).
export async function GET() {
  const [settings, categories] = await Promise.all([
    getSettings(),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const d = buildTexts(settings);
  const totalIncome = Number(settings.fund_total_income ?? settings.total_fund ?? 1950000);
  const totalExpense = Number(settings.fund_total_expense ?? 1852500);
  const ongoingCollected = Number(settings.fund_ongoing_collected ?? 2620000);
  const target = Number(settings.fund_target ?? 3570000);
  const ongoingProjects = Number(settings.fund_ongoing_projects ?? 10);

  const lines: string[] = [];
  lines.push(`${d.orgName} — ${d.fundHeading}`);
  lines.push(`অর্থবছর,${csvCell(d.fundFiscal)}`);
  lines.push("");
  lines.push("বিবরণ,পরিমাণ (টাকা)");
  lines.push([d.totalIncome, totalIncome].map(csvCell).join(","));
  lines.push([d.totalExpense, totalExpense].map(csvCell).join(","));
  lines.push([d.ongoingCollected.replace("{n}", String(ongoingProjects)), ongoingCollected].map(csvCell).join(","));
  lines.push([d.targetLabel, target].map(csvCell).join(","));
  lines.push("");
  lines.push(d.expenseBreakdown);
  lines.push("খাত,ব্যয় (টাকা),শতাংশ");
  for (const c of categories) {
    const pct = totalIncome > 0 ? Math.round((c.spent / totalIncome) * 100) : 0;
    lines.push([c.nameBn, c.spent, `${pct}%`].map(csvCell).join(","));
  }
  lines.push("");
  lines.push(`নিরীক্ষক,${csvCell(d.fundAuditor)}`);
  lines.push(`সমাজসেবা নিবন্ধন,${csvCell(d.fundReg)}`);

  return new Response("\uFEFF" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="telichara-fund-accounts.csv"`,
    },
  });
}
