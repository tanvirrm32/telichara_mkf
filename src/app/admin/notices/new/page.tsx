import { requireUser } from "@/lib/auth";
import NoticeForm from "@/components/NoticeForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function NewNotice() {
  await requireUser();
  return (<div><AdminHeader title="নতুন নোটিশ" /><div className="mt-6"><NoticeForm n={null} /></div></div>);
}
