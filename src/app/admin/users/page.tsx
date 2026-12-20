import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { createUser, deleteUser } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton, tableCls, thCls, tdCls } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";


export default async function AdminUsers() {
  const me = await requireUser();
  if (me.role !== "ADMIN") redirect("/admin");
  const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
  return (
    <div>
      <AdminHeader title="ব্যবহারকারী" />
      <div className="mt-6 overflow-x-auto rounded-3xl bg-white shadow-md shadow-deep/5">
        <table className={tableCls}>
          <thead><tr className="border-b">
            <th className={thCls}>নাম</th><th className={thCls}>ইমেইল</th>
            <th className={thCls}>ভূমিকা</th><th className={thCls}>কাজ</th>
          </tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b last:border-0">
                <td className={`${tdCls} font-bold text-deep`}>{u.name}</td>
                <td className={tdCls}>{u.email}</td>
                <td className={tdCls}><span className="rounded-full bg-lime/50 px-3 py-1 text-sm font-extrabold text-deep-2">{u.role}</span></td>
                <td className={tdCls}>{u.id !== me.id && <DeleteButton action={deleteUser} id={u.id} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
        <h2 className="mb-4 text-xl font-extrabold text-deep">নতুন ব্যবহারকারী যোগ করুন</h2>
        <AdminForm
          action={createUser}
          submitLabel="ব্যবহারকারী তৈরি করুন / Create User"
          fields={[
            { name: "name", label: "নাম / Name", required: true },
            { name: "email", label: "ইমেইল / Email", type: "email", required: true },
            { name: "password", label: "পাসওয়ার্ড / Password (কমপক্ষে ৮ অক্ষর)", type: "password", required: true },
            { name: "role", label: "ভূমিকা / Role", options: [["EDITOR", "Editor (কনটেন্ট এডিট)"], ["ADMIN", "Admin (সব ক্ষমতা)"]], defaultValue: "EDITOR" },
          ]}
        />
      </div>
    </div>
  );
}
