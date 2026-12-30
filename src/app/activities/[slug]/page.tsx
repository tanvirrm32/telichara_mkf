import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/i18n";
import { getTexts } from "@/lib/get-texts";
import { ActivityCard } from "@/components/Cards";


export async function generateStaticParams() {
  // Build must not fail if the database is unreachable at build time;
  // pages are force-dynamic (root layout) and render per-request anyway.
  try {
    const rows = await prisma.activity.findMany({ where: { published: true }, select: { slug: true } });
    return rows.map((r) => ({ slug: r.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await prisma.activity.findUnique({ where: { slug } });
  if (!a) return {};
  return { title: a.titleBn, description: a.excerptBn, openGraph: { images: a.image.startsWith("data:") ? [] : [a.image] } };
}

export default async function ActivityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = "bn" as const;
  const d = await getTexts();
  const a = await prisma.activity.findUnique({ where: { slug } });
  if (!a || !a.published) notFound();
  const related = await prisma.activity.findMany({
    where: { published: true, category: a.category, NOT: { id: a.id } },
    orderBy: { date: "desc" }, take: 3,
  });
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link href="/activities" className="font-bold text-leaf hover:underline">← {d.pageActivities}</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-lime px-4 py-1.5 font-bold text-deep-2">{d.categories[a.category] ?? a.category}</span>
        <span className="font-semibold text-leaf">{fmtDate(lang, a.date)}</span>
        {a.locationBn && <span className="text-slate-500">📍 {a.locationBn}</span>}
      </div>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight text-deep">{a.titleBn}</h1>
      <div className="relative mt-8 h-72 sm:h-[28rem] overflow-hidden rounded-[2rem] shadow-xl">
        <Image src={a.image} alt={a.titleBn} fill priority unoptimized={a.image.startsWith("data:")} className="object-cover" sizes="(max-width:896px) 100vw, 896px" />
      </div>
      <div className="mt-7 space-y-5 text-lg leading-relaxed text-slate-700">
        {a.bodyBn.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="mt-12 rounded-[2rem] bg-deep px-6 py-10 text-center">
        <h3 className="text-2xl font-extrabold text-cream">{d.donateBannerTitle}</h3>
        <Link href={d.donateUrl} className="mt-5 inline-block rounded-full bg-gold px-9 py-3.5 font-extrabold text-deep-2 hover:brightness-110 transition">{d.donateNow}</Link>
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-10 text-3xl font-extrabold text-deep">{d.latestActivities}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => <ActivityCard key={r.id} a={r} lang={lang} d={d} />)}
          </div>
        </>
      )}
    </article>
  );
}
