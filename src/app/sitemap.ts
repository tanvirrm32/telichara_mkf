import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";


export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [activities, posts] = await Promise.all([
    prisma.activity.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    prisma.post.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
  ]);
  const staticPages = ["", "/about", "/activities", "/gallery", "/blog", "/donate", "/volunteer", "/contact"];
  return [
    ...staticPages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...activities.map((a) => ({ url: `${base}/activities/${a.slug}`, lastModified: a.updatedAt })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
