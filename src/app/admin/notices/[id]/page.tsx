import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import NoticeForm from "@/components/NoticeForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function EditNotice({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const n = await prisma.notice.findUnique({ where: { id: Number(id) } });
  if (!n) notFound();
  return (<div><AdminHeader title="নোটিশ এডিট" /><div className="mt-6"><NoticeForm n={n} /></div></div>);
}
