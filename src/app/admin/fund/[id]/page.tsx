import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import FundProjectForm from "@/components/FundProjectForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function EditFundProject({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const { id } = await params;
  const f = await prisma.fundProject.findUnique({ where: { id: Number(id) } });
  if (!f) notFound();
  return (<div><AdminHeader title="প্রকল্প এডিট" /><div className="mt-6"><FundProjectForm f={f} /></div></div>);
}
