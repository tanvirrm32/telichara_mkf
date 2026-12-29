import Link from "next/link";
import Image from "next/image";

export function AdminHeader({ title, newHref, newLabel }: { title: string; newHref?: string; newLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-3xl font-extrabold text-deep">{title}</h1>
      {newHref && (
        <Link href={newHref} className="rounded-full bg-deep px-6 py-3 font-bold text-cream hover:bg-leaf transition">
          {newLabel}
        </Link>
      )}
    </div>
  );
}

export function DeleteButton({ action, id, label = "ডিলিট" }: {
  action: (form: FormData) => Promise<void>; id: number; label?: string;
}) {
  return (
    <form action={action} className="inline">
      <input type="hidden" name="id" value={id} />
      <button className="rounded-full bg-red-50 px-4 py-1.5 font-bold text-red-600 hover:bg-red-100 transition">{label}</button>
    </form>
  );
}

export function Thumb({ src, alt }: { src: string; alt: string }) {
  if (!src) return <span className="text-slate-400">—</span>;
  return (
    <span className="relative block h-14 w-20 overflow-hidden rounded-xl">
      <Image src={src} alt={alt} fill unoptimized={src.startsWith("data:")} className="object-cover" sizes="80px" />
    </span>
  );
}

export const tableCls = "w-full min-w-[640px] text-left";
export const thCls = "px-4 py-3 text-sm font-extrabold text-slate-500";
export const tdCls = "px-4 py-3 align-middle";
