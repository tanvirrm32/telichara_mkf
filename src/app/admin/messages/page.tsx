import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deleteMessage, toggleMessageRead } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton } from "@/components/AdminTables";


export default async function AdminMessages() {
  await requireUser();
  const items = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminHeader title="যোগাযোগের বার্তা" />
      <div className="mt-6 space-y-4">
        {items.map((m) => (
          <div key={m.id} className={`rounded-3xl bg-white p-6 shadow-md shadow-deep/5 ${m.isRead ? "opacity-70" : "ring-2 ring-lime"}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-extrabold text-deep">{m.name} {m.subject && <span className="text-leaf">— {m.subject}</span>}</p>
                <p className="text-sm text-slate-500">{m.phone} {m.email} • {m.createdAt.toLocaleString("bn-BD")}</p>
              </div>
              <div className="flex gap-2">
                <form action={toggleMessageRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <button className="rounded-full bg-lime/40 px-4 py-1.5 font-bold text-deep hover:bg-lime transition">
                    {m.isRead ? "অপঠিত করুন" : "পঠিত করুন"}
                  </button>
                </form>
                <DeleteButton action={deleteMessage} id={m.id} />
              </div>
            </div>
            <p className="mt-3 leading-relaxed text-slate-700">{m.body}</p>
          </div>
        ))}
        {items.length === 0 && <p className="py-16 text-center text-slate-500">কোনো বার্তা নেই</p>}
      </div>
    </div>
  );
}
