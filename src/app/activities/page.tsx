import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { getTexts } from "@/lib/get-texts";
import { ActivityCard, PageHero, SearchFilter } from "@/components/Cards";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageActivities };
}

export default async function ActivitiesPage({
  searchParams,
}: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const { q, category } = process.env.STATIC_PREVIEW ? {} : await searchParams;
  const lang = "bn" as const;
  const d = await getTexts();
  const items = await prisma.activity.findMany({
    where: {
      published: true,
      ...(category ? { category } : {}),
      ...(q ? { OR: [
        { titleBn: { contains: q } }, { titleEn: { contains: q } },
        { excerptBn: { contains: q } }, { excerptEn: { contains: q } },
      ] } : {}),
    },
    orderBy: { date: "desc" },
  });
  return (
    <>
      <PageHero title={d.pageActivities} sub={d.slogan} />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SearchFilter action="/activities" q={q} category={category} categories={d.categories} d={d} />
        {items.length === 0 ? (
          <p className="py-20 text-center text-lg text-slate-500">{d.noResults}</p>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((a) => <ActivityCard key={a.id} a={a} lang={lang} d={d} />)}
          </div>
        )}
      </section>
    </>
  );
}
