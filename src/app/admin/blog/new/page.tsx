import { requireUser } from "@/lib/auth";
import PostForm from "@/components/PostForm";
import { AdminHeader } from "@/components/AdminTables";

export default async function NewPost() {
  await requireUser();
  return (<div><AdminHeader title="নতুন ব্লগ পোস্ট" /><div className="mt-6"><PostForm p={null} /></div></div>);
}
