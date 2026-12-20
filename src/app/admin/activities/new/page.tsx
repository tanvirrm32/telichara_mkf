import { requireUser } from "@/lib/auth";
import ActivityForm from "@/components/ActivityForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function NewActivity() {
  await requireUser();
  return (<div><AdminHeader title="নতুন কার্যক্রম" /><div className="mt-6"><ActivityForm a={null} /></div></div>);
}
