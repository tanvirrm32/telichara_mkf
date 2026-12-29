import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getTexts } from "@/lib/get-texts";
import { PageHero } from "@/components/Cards";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageGallery };
}

export default async function GalleryPage({
  searchParams,
}: { searchParams: Promise<{ category?: string }> }) {
  const { category } = process.env.STATIC_PREVIEW ? {} : await searchParams;
  const lang = "bn" as const;
  const d = await getTexts();
  const photos = await prisma.photo.findMany({
    where: category ? { category } : {},
    orderBy: { id: "desc" },
  });
  const cats = Object.entries(d.categories);
  return (
    <>
      <PageHero title={d.pageGallery} sub={d.slogan} />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap justify-center gap-2.5">
          <Link href="/gallery" className={`rounded-full px-5 py-2.5 font-bold transition ${!category ? "bg-deep text-cream" : "bg-white text-deep hover:bg-lime/40"}`}>{d.allLabel}</Link>
          {cats.map(([key, label]) => (
            <Link key={key} href={`/gallery?category=${key}`} className={`rounded-full px-5 py-2.5 font-bold transition ${category === key ? "bg-deep text-cream" : "bg-white text-deep hover:bg-lime/40"}`}>{label}</Link>
          ))}
        </div>
        {photos.length === 0 ? (
          <p className="py-12 text-center text-lg text-slate-500">{d.noResults}</p>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {photos.map((p) => (
              <figure key={p.id} className="group relative h-52 sm:h-72 overflow-hidden rounded-3xl shadow-md">
                <Image src={p.src} alt={p.captionBn} fill unoptimized={p.src.startsWith("data:")} className="object-cover transition duration-500 group-hover:scale-110" sizes="(max-width:1024px) 50vw, 33vw" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep-2/90 to-transparent px-5 pb-4 pt-12 font-bold text-cream">
                  {p.captionBn}
                  <span className="block text-sm font-semibold text-lime">{d.categories[p.category] ?? p.category}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
