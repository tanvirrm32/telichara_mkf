import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getLang, t, pick, fmtDate } from "@/lib/i18n";
import { ActivityCard } from "@/components/Cards";


export async function generateStaticParams() {
  const rows = await prisma.activity.findMany({ where: { published: true }, select: { slug: true } });
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = await prisma.activity.findUnique({ where: { slug } });
  if (!a) return {};
  return { title: `${a.titleBn} | ${a.titleEn}`, description: a.excerptBn, openGraph: { images: [a.image] } };
}

export default async function ActivityDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = await getLang();
  const d = t(lang);
  const a = await prisma.activity.findUnique({ where: { slug } });
  if (!a || !a.published) notFound();
  const related = await prisma.activity.findMany({
    where: { published: true, category: a.category, NOT: { id: a.id } },
    orderBy: { date: "desc" }, take: 3,
  });
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href="/activities" className="font-bold text-leaf hover:underline">← {d.activities}</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-lime px-4 py-1.5 font-bold text-deep-2">{d.categories[a.category] ?? a.category}</span>
        <span className="font-semibold text-leaf">{fmtDate(lang, a.date)}</span>
        {pick(lang, a.locationBn, a.locationEn) && <span className="text-slate-500">📍 {pick(lang, a.locationBn, a.locationEn)}</span>}
      </div>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight text-deep">{pick(lang, a.titleBn, a.titleEn)}</h1>
      <div className="relative mt-8 h-72 sm:h-[28rem] overflow-hidden rounded-[2rem] shadow-xl">
        <Image src={a.image} alt={pick(lang, a.titleBn, a.titleEn)} fill priority className="object-cover" sizes="(max-width:896px) 100vw, 896px" />
      </div>
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-slate-700">
        {pick(lang, a.bodyBn, a.bodyEn).split("\n\n").map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="mt-12 rounded-[2rem] bg-deep px-6 py-10 text-center">
        <h3 className="text-2xl font-extrabold text-cream">{d.donateBannerTitle}</h3>
        <Link href="/donate" className="mt-5 inline-block rounded-full bg-gold px-9 py-3.5 font-extrabold text-deep-2 hover:brightness-110 transition">{d.donateNow}</Link>
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-16 text-3xl font-extrabold text-deep">{d.latestActivities}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => <ActivityCard key={r.id} a={r} lang={lang} d={d} />)}
          </div>
        </>
      )}
    </article>
  );
}
