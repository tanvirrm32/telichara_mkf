import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { getTexts } from "@/lib/get-texts";
import { PostCard, PageHero, SearchFilter } from "@/components/Cards";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageBlog };
}

export default async function BlogPage({
  searchParams,
}: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q, category } = process.env.STATIC_PREVIEW ? {} : await searchParams;
  const lang = "bn" as const;
  const d = await getTexts();
  const items = await prisma.post.findMany({
    where: {
      published: true,
      ...(category ? { category } : {}),
      ...(q ? { OR: [
        { titleBn: { contains: q } }, { titleEn: { contains: q } },
        { excerptBn: { contains: q } }, { excerptEn: { contains: q } },
        { bodyBn: { contains: q } }, { bodyEn: { contains: q } },
      ] } : {}),
    },
    orderBy: { createdAt: "desc" },
  });
  return (
    <>
      <PageHero title={d.pageBlog} sub={d.slogan} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SearchFilter action="/blog" q={q} category={category} categories={d.blogCategories} d={d} />
        {items.length === 0 ? (
          <p className="py-20 text-center text-lg text-slate-500">{d.noResults}</p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => <PostCard key={p.id} p={p} lang={lang} d={d} />)}
          </div>
        )}
      </section>
    </>
  );
}
