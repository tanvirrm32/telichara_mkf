import Link from "next/link";
import Image from "next/image";
import { pick, fmtDate, type Lang, type Dict } from "@/lib/i18n";

export type ActivityItem = {
  id: number; slug: string; category: string;
  titleBn: string; titleEn: string; excerptBn: string; excerptEn: string;
  image: string; date: Date;
};
export type PostItem = {
  id: number; slug: string; category: string;
  titleBn: string; titleEn: string; excerptBn: string; excerptEn: string;
  image: string; createdAt: Date;
};

export function ActivityCard({ a, lang, d }: { a: ActivityItem; lang: Lang; d: Dict }) {
  return (
    <Link href={`/activities/${a.slug}`} className="card-hover group block overflow-hidden rounded-3xl bg-white shadow-md shadow-deep/5">
      <div className="relative h-52 overflow-hidden">
        <Image src={a.image} alt={pick(lang, a.titleBn, a.titleEn)} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
        <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-sm font-bold text-deep-2">
          {d.categories[a.category] ?? a.category}
        </span>
      </div>
      <div className="p-5">
        <p className="text-sm text-leaf font-semibold">{fmtDate(lang, a.date)}</p>
        <h3 className="mt-1.5 text-xl font-bold leading-snug text-deep">{pick(lang, a.titleBn, a.titleEn)}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-slate-600">{pick(lang, a.excerptBn, a.excerptEn)}</p>
        <span className="mt-3 inline-block font-bold text-leaf">{d.readMore} →</span>
      </div>
    </Link>
  );
}

export function PostCard({ p, lang, d }: { p: PostItem; lang: Lang; d: Dict }) {
  return (
    <Link href={`/blog/${p.slug}`} className="card-hover group block overflow-hidden rounded-3xl bg-white shadow-md shadow-deep/5">
      {p.image && (
        <div className="relative h-52 overflow-hidden">
          <Image src={p.image} alt={pick(lang, p.titleBn, p.titleEn)} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-sm font-bold text-deep-2">
            {d.blogCategories[p.category] ?? p.category}
          </span>
        </div>
      )}
      <div className="p-5">
        <p className="text-sm text-leaf font-semibold">{fmtDate(lang, p.createdAt)}</p>
        <h3 className="mt-1.5 text-xl font-bold leading-snug text-deep">{pick(lang, p.titleBn, p.titleEn)}</h3>
        <p className="mt-2 line-clamp-2 text-[15px] text-slate-600">{pick(lang, p.excerptBn, p.excerptEn)}</p>
        <span className="mt-3 inline-block font-bold text-leaf">{d.readMore} →</span>
      </div>
    </Link>
  );
}

export function PageHero({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="bg-deep text-center px-4 py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(200,243,29,0.35),transparent_65%)]" />
      <div className="relative fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-cream">{title}</h1>
        {sub && <p className="mx-auto mt-4 max-w-2xl text-cream/80 text-lg">{sub}</p>}
      </div>
    </section>
  );
}

export function SearchFilter({
  action, q, category, categories, d,
}: {
  action: string; q?: string; category?: string;
  categories: Record<string, string>; d: Dict;
}) {
  return (
    <form action={action} method="get" className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="search" name="q" defaultValue={q ?? ""} placeholder={d.searchPlaceholder}
        className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 text-[16px]"
      />
      <select name="category" defaultValue={category ?? ""} className="rounded-full border border-slate-300 bg-white px-4 py-3 font-semibold">
        <option value="">{d.all}</option>
        {Object.entries(categories).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>
      <button className="rounded-full bg-deep px-7 py-3 font-bold text-cream hover:bg-leaf transition">{d.search}</button>
    </form>
  );
}
