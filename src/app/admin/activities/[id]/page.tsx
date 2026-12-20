import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import ActivityForm from "@/components/ActivityForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function EditActivity({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const a = await prisma.activity.findUnique({ where: { id: Number(id) } });
  if (!a) notFound();
  return (<div><AdminHeader title="কার্যক্রম এডিট" /><div className="mt-6"><ActivityForm a={a} /></div></div>);
}
