import Link from "next/link";
import Image from "next/image";
import { prisma, getSettings } from "@/lib/db";
import { getLang, t, fmtNum, fmtDate, pick } from "@/lib/i18n";
import CountUp from "@/components/CountUp";
import { ActivityCard, PostCard } from "@/components/Cards";


const categoryIcons: Record<string, string> = {
  food: "M4 11h16M5 11a7 7 0 0 1 14 0M3 19h18M12 4v2",
  winter: "M12 3v18M5 7l14 10M19 7L5 17M12 3l-2 3M12 3l2 3M12 21l-2-3M12 21l2-3",
  education: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13",
  health: "M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21zM8 12h2l1.5-3 2 5L15 12h2",
  tree: "M12 22v-7M12 15c-4 0-7-3-7-7 4 0 7 3 7 7zM12 11c0-4 3-7 7-7 0 4-3 7-7 7z",
  volunteer: "M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4a4 4 0 0 1 0 8M18 15c2.4.7 4 3 4 6",
};

export default async function HomePage() {
  const lang = await getLang();
  const d = t(lang);
  const settings = await getSettings();
  const [activities, posts, photos, notices, fundProjects] = await Promise.all([
    prisma.activity.findMany({ where: { published: true }, orderBy: { date: "desc" }, take: 3 }),
    prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.photo.findMany({ orderBy: { id: "desc" }, take: 8 }),
    prisma.notice.findMany({ where: { published: true }, orderBy: [{ pinned: "desc" }, { date: "desc" }], take: 5 }),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const totalFund = Number(settings.total_fund ?? 0);
  const totalSpent = fundProjects.reduce((sum, f) => sum + f.spent, 0);
  const remainingFund = totalFund - totalSpent;
  const money = (n: number) => `৳${fmtNum(lang, n)}`;

  const stats = [
    { value: settings.stat_families ?? "0", label: d.statFamilies },
    { value: settings.stat_blankets ?? "0", label: d.statBlankets },
    { value: settings.stat_trees ?? "0", label: d.statTrees },
    { value: settings.stat_volunteers ?? "0", label: d.statVolunteers },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-deep-2">
        <Image src="/photos/blanket_gather.jpg" alt={d.orgName} fill priority className="object-cover opacity-40" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-2/70 via-deep-2/40 to-deep-2" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 text-center">
          <Image src="/logo.png" alt={d.orgName} width={130} height={130} className="fade-up mx-auto rounded-full bg-white/95 p-1 shadow-2xl" />
          <h1 className="fade-up fade-up-1 mt-8 text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-cream">
            {d.heroTitle} <span className="text-lime">{d.heroTitleAccent}</span>
          </h1>
          <p className="fade-up fade-up-2 mx-auto mt-6 max-w-3xl text-lg sm:text-xl text-cream/85 leading-relaxed">{d.heroSub}</p>
          <div className="fade-up fade-up-3 mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="rounded-full bg-gold px-9 py-4 text-lg font-extrabold text-deep-2 shadow-xl hover:brightness-110 hover:-translate-y-0.5 transition">
              {d.donateNow}
            </Link>
            <Link href="/activities" className="rounded-full border-2 border-lime/80 px-9 py-4 text-lg font-bold text-lime hover:bg-lime hover:text-deep-2 transition">
              {d.seeActivities}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-deep">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl sm:text-5xl font-extrabold text-lime"><CountUp value={Number(s.value)} lang={lang} /></p>
              <p className="mt-2 font-semibold text-cream/85">{s.label}</p>
            </div>
          ))}
        </div>
      </section>


      {/* Notice board */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="rounded-[2rem] border-2 border-gold/60 bg-cream p-6 shadow-md shadow-deep/5 sm:p-10">
          <h2 className="flex items-center gap-3 text-3xl sm:text-4xl font-extrabold text-deep">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-deep-2">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l14-6v14L3 13v-2zM7 13v6a2 2 0 0 0 4 0v-5"/></svg>
            </span>
            {d.noticeBoard}
          </h2>
          <p className="mt-2 font-semibold text-deep/70">{d.noticeBoardSub}</p>
          <ul className="mt-8 divide-y divide-deep/10">
            {notices.map((n) => (
              <li key={n.id} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  {n.pinned && (
                    <span className="rounded-full bg-gold px-3 py-0.5 text-xs font-extrabold text-deep-2">📌 {d.pinned}</span>
                  )}
                  <h3 className="text-lg sm:text-xl font-bold text-deep">{pick(lang, n.titleBn, n.titleEn)}</h3>
                  <span className="text-sm font-semibold text-deep/50">{fmtDate(lang, n.date)}</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-deep/80">{pick(lang, n.bodyBn, n.bodyEn)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Activity categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-deep">{d.ourActivities}</h2>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {Object.entries(d.categories).filter(([k]) => k !== "other").map(([key, label]) => (
            <Link
              key={key}
              href={`/activities?category=${key}`}
              className="card-hover group rounded-3xl bg-white p-6 sm:p-8 text-center shadow-md shadow-deep/5"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-deep text-lime transition group-hover:bg-leaf group-hover:text-white">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d={categoryIcons[key]} />
                </svg>
              </span>
              <span className="mt-4 block text-lg sm:text-xl font-bold text-deep">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest activities */}
      <section className="bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-deep">{d.latestActivities}</h2>
            <Link href="/activities" className="shrink-0 font-bold text-leaf hover:underline">{d.viewAll} →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {activities.map((a) => <ActivityCard key={a.id} a={a} lang={lang} d={d} />)}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-deep">{d.galleryPreview}</h2>
          <Link href="/gallery" className="shrink-0 font-bold text-leaf hover:underline">{d.viewAll} →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((p) => (
            <Link key={p.id} href="/gallery" className="group relative h-44 sm:h-56 overflow-hidden rounded-2xl">
              <Image src={p.src} alt={lang === "en" ? p.captionEn : p.captionBn} fill className="object-cover transition duration-500 group-hover:scale-110" sizes="(max-width:1024px) 50vw, 25vw" />
            </Link>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-deep">{d.latestBlog}</h2>
            <Link href="/blog" className="shrink-0 font-bold text-leaf hover:underline">{d.viewAll} →</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {posts.map((p) => <PostCard key={p.id} p={p} lang={lang} d={d} />)}
          </div>
        </div>
      </section>


      {/* Fund transparency */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-center text-3xl sm:text-4xl font-extrabold text-deep">{d.fundTitle}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center font-semibold text-deep/70">{d.fundSub}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-6">
          <div className="rounded-3xl bg-deep p-7 text-center shadow-md shadow-deep/10">
            <p className="font-bold text-cream/80">{d.totalFund}</p>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-lime">{money(totalFund)}</p>
          </div>
          <div className="rounded-3xl bg-white p-7 text-center shadow-md shadow-deep/5">
            <p className="font-bold text-deep/60">{d.totalSpent}</p>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-deep">{money(totalSpent)}</p>
          </div>
          <div className="rounded-3xl bg-gold p-7 text-center shadow-md shadow-deep/10">
            <p className="font-bold text-deep-2/70">{d.remainingFund}</p>
            <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-deep-2">{money(remainingFund)}</p>
          </div>
        </div>
        <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-md shadow-deep/5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b bg-paper/70">
                  <th className="px-5 py-3.5 font-extrabold text-deep">{d.project}</th>
                  <th className="px-5 py-3.5 font-extrabold text-deep">{d.allocated}</th>
                  <th className="px-5 py-3.5 font-extrabold text-deep">{d.spent}</th>
                  <th className="px-5 py-3.5 font-extrabold text-deep">{d.remainingFund}</th>
                </tr>
              </thead>
              <tbody>
                {fundProjects.map((f) => (
                  <tr key={f.id} className="border-b last:border-0 hover:bg-paper/60">
                    <td className="px-5 py-4">
                      <p className="font-bold text-deep">{pick(lang, f.nameBn, f.nameEn)}</p>
                      <div className="mt-2 h-2 w-44 max-w-full overflow-hidden rounded-full bg-deep/10">
                        <div className="h-full rounded-full bg-leaf" style={{ width: `${f.allocated > 0 ? Math.min(100, Math.round((f.spent / f.allocated) * 100)) : 0}%` }} />
                      </div>
                    </td>
                    <td className="px-5 py-4 font-semibold text-deep/80">{money(f.allocated)}</td>
                    <td className="px-5 py-4 font-semibold text-deep/80">{money(f.spent)}</td>
                    <td className="px-5 py-4 font-bold text-leaf">{money(f.allocated - f.spent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Donation banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-deep px-6 py-14 text-center sm:px-12">
          <div className="absolute inset-0 opacity-25 bg-[radial-gradient(ellipse_at_center,rgba(242,193,78,0.5),transparent_65%)]" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-cream">{d.donateBannerTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-cream/85 text-lg">{d.donateBannerSub}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <span className="rounded-2xl bg-white/10 border border-white/20 px-6 py-4 text-cream">
                {d.bkash}: <strong className="text-gold text-xl">{settings.bkash}</strong>
              </span>
              <span className="rounded-2xl bg-white/10 border border-white/20 px-6 py-4 text-cream">
                {d.whatsapp}: <strong className="text-lime text-xl">{settings.whatsapp}</strong>
              </span>
            </div>
            <Link href="/donate" className="mt-8 inline-block rounded-full bg-gold px-10 py-4 text-lg font-extrabold text-deep-2 shadow-xl hover:brightness-110 transition">
              {d.donateNow}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
