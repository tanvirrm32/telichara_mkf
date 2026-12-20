import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getLang, t, pick, fmtDate } from "@/lib/i18n";
import { PostCard } from "@/components/Cards";


export async function generateStaticParams() {
  const rows = await prisma.post.findMany({ where: { published: true }, select: { slug: true } });
  return rows.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await prisma.post.findUnique({ where: { slug } });
  if (!p) return {};
  return { title: `${p.titleBn} | ${p.titleEn}`, description: p.excerptBn, openGraph: { images: p.image ? [p.image] : [] } };
}

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = await getLang();
  const d = t(lang);
  const p = await prisma.post.findUnique({ where: { slug } });
  if (!p || !p.published) notFound();
  const related = await prisma.post.findMany({
    where: { published: true, NOT: { id: p.id } },
    orderBy: { createdAt: "desc" }, take: 3,
  });
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link href="/blog" className="font-bold text-leaf hover:underline">← {d.blog}</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-gold px-4 py-1.5 font-bold text-deep-2">{d.blogCategories[p.category] ?? p.category}</span>
        <span className="font-semibold text-leaf">{fmtDate(lang, p.createdAt)}</span>
      </div>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight text-deep">{pick(lang, p.titleBn, p.titleEn)}</h1>
      {p.image && (
        <div className="relative mt-8 h-72 sm:h-[28rem] overflow-hidden rounded-[2rem] shadow-xl">
          <Image src={p.image} alt={pick(lang, p.titleBn, p.titleEn)} fill priority className="object-cover" sizes="(max-width:896px) 100vw, 896px" />
        </div>
      )}
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-slate-700">
        {pick(lang, p.bodyBn, p.bodyEn).split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-16 text-3xl font-extrabold text-deep">{d.latestBlog}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => <PostCard key={r.id} p={r} lang={lang} d={d} />)}
          </div>
        </>
      )}
    </article>
  );
}
