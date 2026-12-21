import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import FundProjectForm from "@/components/FundProjectForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function NewFundProject() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  return (<div><AdminHeader title="নতুন প্রকল্প" /><div className="mt-6"><FundProjectForm f={null} /></div></div>);
}
