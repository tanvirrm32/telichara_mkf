import Image from "next/image";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { deletePhoto, savePhoto } from "@/lib/admin-actions";
import { AdminHeader, DeleteButton } from "@/components/AdminTables";
import AdminForm from "@/components/AdminForm";
import { dict } from "@/lib/i18n";


export default async function AdminGallery() {
  await requireUser();
  const photos = await prisma.photo.findMany({ orderBy: { id: "desc" } });
  return (
    <div>
      <AdminHeader title="গ্যালারি" />
      <div className="mt-6 rounded-3xl bg-white p-6 shadow-md shadow-deep/5 sm:p-8">
        <h2 className="mb-4 text-xl font-extrabold text-deep">নতুন ছবি যোগ করুন</h2>
        <p className="mb-4 text-slate-500">ছবি public/photos ফোল্ডারে রেখে পথ লিখুন, যেমন /photos/food.jpg</p>
        <AdminForm
          action={savePhoto}
          submitLabel="ছবি যোগ করুন / Add Photo"
          fields={[
            { name: "src", label: "ছবির পথ / Image path", required: true },
            { name: "category", label: "ক্যাটাগরি", options: Object.entries(dict.bn.categories), defaultValue: "other" },
            { name: "captionBn", label: "ক্যাপশন (বাংলা)" },
            { name: "captionEn", label: "Caption (English)" },
          ]}
        />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
        {photos.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-3xl bg-white shadow-md shadow-deep/5">
            <div className="relative h-44">
              <Image src={p.src} alt={p.captionBn} fill className="object-cover" sizes="(max-width:1024px) 50vw, 33vw" />
            </div>
            <div className="flex items-center justify-between gap-2 p-4">
              <div className="min-w-0">
                <p className="truncate font-bold text-deep">{p.captionBn || p.src}</p>
                <p className="text-sm text-slate-500">{dict.bn.categories[p.category] ?? p.category}</p>
              </div>
              <DeleteButton action={deletePhoto} id={p.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
