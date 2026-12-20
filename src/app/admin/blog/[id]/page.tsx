import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import PostForm from "@/components/PostForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  await requireUser();
  const { id } = await params;
  const p = await prisma.post.findUnique({ where: { id: Number(id) } });
  if (!p) notFound();
  return (<div><AdminHeader title="ব্লগ পোস্ট এডিট" /><div className="mt-6"><PostForm p={p} /></div></div>);
}
