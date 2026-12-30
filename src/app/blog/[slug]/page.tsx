import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { fmtDate } from "@/lib/i18n";
import { getTexts } from "@/lib/get-texts";
import { PostCard } from "@/components/Cards";


export async function generateStaticParams() {
  // Build must not fail if the database is unreachable at build time;
  // pages are force-dynamic (root layout) and render per-request anyway.
  try {
    const rows = await prisma.post.findMany({ where: { published: true }, select: { slug: true } });
    return rows.map((r) => ({ slug: r.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await prisma.post.findUnique({ where: { slug } });
  if (!p) return {};
  return { title: p.titleBn, description: p.excerptBn, openGraph: { images: p.image && !p.image.startsWith("data:") ? [p.image] : [] } };
}

export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lang = "bn" as const;
  const d = await getTexts();
  const p = await prisma.post.findUnique({ where: { slug } });
  if (!p || !p.published) notFound();
  const related = await prisma.post.findMany({
    where: { published: true, NOT: { id: p.id } },
    orderBy: { createdAt: "desc" }, take: 3,
  });
  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link href="/blog" className="font-bold text-leaf hover:underline">← {d.pageBlog}</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-gold px-4 py-1.5 font-bold text-deep-2">{d.blogCategories[p.category] ?? p.category}</span>
        <span className="font-semibold text-leaf">{fmtDate(lang, p.createdAt)}</span>
      </div>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold leading-tight text-deep">{p.titleBn}</h1>
      {p.image && (
        <div className="relative mt-8 h-72 sm:h-[28rem] overflow-hidden rounded-[2rem] shadow-xl">
          <Image src={p.image} alt={p.titleBn} fill priority unoptimized={p.image.startsWith("data:")} className="object-cover" sizes="(max-width:896px) 100vw, 896px" />
        </div>
      )}
      <div className="mt-7 space-y-5 text-lg leading-relaxed text-slate-700">
        {p.bodyBn.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
      </div>
      {related.length > 0 && (
        <>
          <h2 className="mt-10 text-3xl font-extrabold text-deep">{d.latestBlog}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((r) => <PostCard key={r.id} p={r} lang={lang} d={d} />)}
          </div>
        </>
      )}
    </article>
  );
}
