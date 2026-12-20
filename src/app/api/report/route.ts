import { prisma } from "@/lib/db";
import { currentUser } from "@/lib/auth";


function csvCell(v: string | number): string {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(request: Request) {
  const user = await currentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const url = new URL(request.url);
  const month = url.searchParams.get("month") ?? "";
  const now = new Date();
  const [y, m] = (month || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`)
    .split("-").map(Number);
  const range = { gte: new Date(y, m - 1, 1), lt: new Date(y, m, 1) };

  const [activities, donations, volunteers] = await Promise.all([
    prisma.activity.findMany({ where: { date: range }, orderBy: { date: "asc" } }),
    prisma.donation.findMany({ where: { createdAt: range }, orderBy: { createdAt: "asc" } }),
    prisma.volunteer.findMany({ where: { createdAt: range }, orderBy: { createdAt: "asc" } }),
  ]);

  const lines: string[] = [];
  lines.push(`Telichara Manab Kalyan Foundation - Monthly Report ${y}-${String(m).padStart(2, "0")}`);
  lines.push("");
  lines.push("ACTIVITIES");
  lines.push("Date,Title (BN),Title (EN),Category,Location");
  for (const a of activities) {
    lines.push([a.date.toISOString().slice(0, 10), a.titleBn, a.titleEn, a.category, a.locationBn].map(csvCell).join(","));
  }
  lines.push("");
  lines.push("DONATIONS");
  lines.push("Date,Name,Phone,Amount (BDT),Method,TrxID,Status");
  for (const dn of donations) {
    lines.push([dn.createdAt.toISOString().slice(0, 10), dn.name, dn.phone, dn.amount, dn.method, dn.trxId, dn.status].map(csvCell).join(","));
  }
  lines.push("");
  lines.push("VOLUNTEERS");
  lines.push("Date,Name,Phone,Email,Area,Interest");
  for (const v of volunteers) {
    lines.push([v.createdAt.toISOString().slice(0, 10), v.name, v.phone, v.email, v.area, v.interest].map(csvCell).join(","));
  }

  return new Response("\uFEFF" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="telichara-report-${y}-${String(m).padStart(2, "0")}.csv"`,
    },
  });
}
