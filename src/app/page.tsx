import Link from "next/link";
import Image from "next/image";
import { prisma, getSettings } from "@/lib/db";
import { fmtNum, fmtDate } from "@/lib/i18n";
import { getTexts } from "@/lib/get-texts";
import CountUp from "@/components/CountUp";
import ProjectShowcase, { type ProjectItem } from "@/components/ProjectShowcase";
import HeroCarousel from "@/components/HeroCarousel";
import ShareButton from "@/components/ShareButton";

export default async function HomePage() {
  const lang = "bn" as const;
  const d = await getTexts();
  const settings = await getSettings();
  const [projects, posts, postCount, notices, noticeCount, fundProjects] = await Promise.all([
    prisma.activity.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { date: "desc" }],
      take: 30,
    }),
    prisma.post.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.post.count({ where: { published: true } }),
    prisma.notice.findMany({ where: { published: true }, orderBy: [{ pinned: "desc" }, { date: "asc" }], take: 10 }),
    prisma.notice.count({ where: { published: true } }),
    prisma.fundProject.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  const totalIncome = Number(settings.fund_total_income ?? settings.total_fund ?? 1950000);
  const totalExpense = Number(settings.fund_total_expense ?? 1852500);
  const ongoingCollected = Number(settings.fund_ongoing_collected ?? 2620000);
  const fundTarget = Number(settings.fund_target ?? 3570000);
  const ongoingProjects = Number(settings.fund_ongoing_projects ?? 10);
  const expensePct = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;
  const money = (n: number) => `৳ ${fmtNum(lang, n)}`;
  const bkash = d.bkashNumber;
  const whatsapp = d.whatsappNumber;

  const heroTitle = d.heroHeading;
  const heroSub = d.heroDescription;
  const heroImage = settings.hero_image || "/photos/blanket_gather.jpg";
  const heroSlideTexts = [1, 2, 3, 4, 5].map((i) => ({
    caption: d[`slide${i}Caption`],
    quote: d[`slide${i}Quote`],
  }));
  const heroSlideImages = [
    heroImage,
    "/photos/blanket_elder.jpg",
    "/photos/food.jpg",
    "/photos/tree_group.jpg",
    "/photos/group.jpg",
  ];
  const padNum = (n: number) =>
    String(n).padStart(2, "0").replace(/\d/g, (c) => "০১২৩৪৫৬৭৮৯"[Number(c)]);
  const heroSlides = heroSlideImages.map((src, i) => ({
    src,
    caption: `${d.slidePrefix} ${padNum(i + 1)}/${padNum(heroSlideImages.length)} · ${heroSlideTexts[i].caption}`,
    quote: heroSlideTexts[i].quote,
  }));

  const stats = [1, 2, 3, 4].map((i) => ({
    value: Number(d[`stat${i}Value`] ?? 0),
    label: d[`stat${i}Label`],
    sub: d[`stat${i}Sub`],
  }));

  const projectItems: ProjectItem[] = projects.map((p) => ({
    id: p.id,
    slug: p.slug,
    category: p.category,
    title: p.titleBn,
    subtitle: p.subtitleBn,
    excerpt: p.excerptBn,
    image: p.image,
    location: p.locationBn,
    beneficiaries: p.beneficiariesBn,
  }));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        {/* Graphical background: eight-point star lattice + leaf motif in site colours */}
        <div aria-hidden="true" className="hero-graphical-bg pointer-events-none absolute inset-0 overflow-hidden">
          {/* soft colour glows */}
          <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-deep/10 blur-3xl" />
          <div className="absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          {/* geometric lattice */}
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="hero-star-lattice" width="112" height="112" patternUnits="userSpaceOnUse">
                <g fill="none" stroke="#06351f" strokeOpacity="0.09" strokeWidth="1.2">
                  <path d="M56 14 L66 46 L98 56 L66 66 L56 98 L46 66 L14 56 L46 46 Z" />
                  <circle cx="56" cy="56" r="10" />
                  <path d="M0 0 L18 18 M112 0 L94 18 M0 112 L18 94 M112 112 L94 94" />
                </g>
                <g fill="none" stroke="#f5a800" strokeOpacity="0.14" strokeWidth="1">
                  <path d="M56 34 L63 49 L78 56 L63 63 L56 78 L49 63 L34 56 L49 49 Z" />
                  <circle cx="0" cy="0" r="7" />
                  <circle cx="112" cy="0" r="7" />
                  <circle cx="0" cy="112" r="7" />
                  <circle cx="112" cy="112" r="7" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-star-lattice)" />
          </svg>
          {/* large faint leaf motif (foundation nature theme), right side */}
          <svg
            className="absolute -right-24 top-1/2 hidden h-[36rem] w-[36rem] -translate-y-1/2 rotate-12 text-deep/[0.07] md:block"
            viewBox="0 0 200 200"
            fill="currentColor"
          >
            <path d="M170 20C90 25 35 75 28 160c-1 12 2 20 2 20s8 3 20 2c85-7 135-62 140-142 1-12-2-20-2-20s-8-3-18 0Z" opacity="0.55" />
            <path
              d="M38 162C70 110 115 68 168 34"
              fill="none"
              stroke="#faf7f0"
              strokeOpacity="0.5"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          {/* thin gold ring accents */}
          <div className="absolute -left-20 bottom-10 h-56 w-56 rounded-full border-2 border-gold/20" />
          <div className="absolute -left-8 bottom-22 h-32 w-32 rounded-full border border-deep/10" />
          {/* fade into page background */}
          <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-transparent to-paper" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <h1 className="hero-title fade-up text-[2.1rem] leading-[1.35] text-deep sm:text-[3rem] lg:text-[3.4rem]">
              {heroTitle}
            </h1>
            <p className="fade-up fade-up-1 mt-6 max-w-xl text-lg leading-relaxed text-deep/75">
              {heroSub}
            </p>
            <div className="fade-up fade-up-2 mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/donate"
                className="rounded-full bg-gold px-8 py-4 text-lg font-extrabold text-deep-2 shadow-lg shadow-gold/30 transition hover:bg-gold-2"
              >
                {d.heroCtaDonate} →
              </Link>
              <Link
                href="/activities"
                className="rounded-full bg-deep/5 px-8 py-4 text-lg font-bold text-deep ring-1 ring-deep/15 transition hover:bg-deep hover:text-white"
              >
                {d.seeActivities}
              </Link>
            </div>
            <p className="fade-up fade-up-3 mt-4 text-sm font-semibold text-deep/55">{d.heroNote}</p>
          </div>

          <HeroCarousel slides={heroSlides} alt={d.orgName} />
        </div>
      </section>

      {/* Stats */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl border-t border-deep/10 px-4 py-12 sm:px-6 sm:py-16">
          <h2 className="serif-bn text-3xl text-deep sm:text-4xl">{d.statsHeading}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) =>
              i === 0 ? (
                <div key={i} className="rounded-[1.5rem] bg-deep p-6 shadow-lg shadow-deep/20 sm:p-7">
                  <p className="text-4xl font-extrabold text-gold-2 sm:text-5xl">
                    <CountUp value={s.value} lang={lang} />
                  </p>
                  <p className="mt-2 text-lg font-bold text-white">{s.label}</p>
                  {s.sub && <p className="mt-1 text-sm font-semibold text-white/65">{s.sub}</p>}
                </div>
              ) : (
                <div key={i} className="rounded-[1.5rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-7">
                  <p className="text-4xl font-extrabold text-deep sm:text-5xl">
                    <CountUp value={s.value} lang={lang} />
                  </p>
                  <p className="mt-2 text-lg font-bold text-deep">{s.label}</p>
                  {s.sub && <p className="mt-1 text-sm font-semibold text-deep/55">{s.sub}</p>}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Fund transparency + Notice board */}
      <section className="bg-[#f3efe4]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-8">
          {/* LEFT: Income & Expenditure */}
          <div className="flex flex-col rounded-[1.75rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-9">
            <p className="text-sm font-bold text-leaf">{d.fundKicker} · {d.fundFiscal}</p>
            <h2 className="serif-bn mt-2 text-2xl leading-snug text-deep sm:text-[1.9rem]">{d.fundHeading}</h2>
            <a href="/api/fund-csv" className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border-2 border-deep/25 px-5 py-2 font-bold text-deep transition hover:border-leaf hover:text-leaf">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16" /></svg>
              {d.downloadCsv}
            </a>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-deep p-5">
                <p className="text-sm font-bold leading-snug text-cream/85">{d.totalIncome}</p>
                <p className="mt-2 text-[1.65rem] font-extrabold leading-tight text-gold-2">{money(totalIncome)}</p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-cream/70">{d.incomeNote}</p>
              </div>
              <div className="rounded-2xl border border-deep/10 bg-[#fdfaf2] p-5">
                <p className="text-sm font-bold leading-snug text-deep/60">{d.totalExpense}</p>
                <p className="mt-2 text-[1.65rem] font-extrabold leading-tight text-deep">{money(totalExpense)}</p>
                <p className="mt-1.5 text-sm font-bold leading-snug text-leaf">{fmtNum(lang, expensePct)}% {d.expenseNote}</p>
              </div>
              <div className="rounded-2xl border border-deep/10 bg-[#fdfaf2] p-5">
                <p className="text-sm font-bold leading-snug text-deep/60">{d.ongoingCollected.replace("{n}", fmtNum(lang, ongoingProjects))}</p>
                <p className="mt-2 text-[1.65rem] font-extrabold leading-tight text-deep">{money(ongoingCollected)}</p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-deep/60">{d.targetLabel}: {money(fundTarget)}</p>
              </div>
            </div>
            <div className="mt-8 flex items-baseline justify-between gap-3">
              <h3 className="font-extrabold text-deep">{d.expenseBreakdown}</h3>
              <p className="text-sm font-semibold text-deep/50">{d.percentAmount}</p>
            </div>
            <div className="mt-4 space-y-5">
              {fundProjects.map((fp) => {
                const pct = totalIncome > 0 ? Math.round((fp.spent / totalIncome) * 100) : 0;
                return (
                  <div key={fp.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-bold leading-snug text-deep">{fp.nameBn}</p>
                      <p className="shrink-0 font-extrabold text-deep">{money(fp.spent)} <span className="font-bold text-deep/50">({fmtNum(lang, pct)}%)</span></p>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-deep/10">
                      <div className="h-full rounded-full bg-deep" style={{ width: `${Math.min(100, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Notice Board */}
          <div className="flex flex-col rounded-[1.75rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-9">
            <p className="text-sm font-bold text-leaf">{d.noticeKicker}</p>
            <div className="mt-2 flex items-start justify-between gap-3">
              <h2 className="serif-bn text-2xl leading-snug text-deep sm:text-[1.9rem]">📋 {d.noticeHeading}</h2>
              <p className="shrink-0 pt-1.5 font-bold text-deep/60">{d.totalNotices.replace("{n}", fmtNum(lang, noticeCount))}</p>
            </div>
            <div className="mt-5 divide-y divide-deep/10">
              {notices.map((n, i) => (
                <details key={n.id} open={i === 0} className="group py-4 first:pt-1">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-bold text-[#c77f1a]">
                        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold align-middle" />
                        {n.categoryBn}{n.categoryBn ? " · " : ""}{fmtDate(lang, n.date)}
                      </span>
                      <span className="shrink-0 text-sm font-bold text-deep/60">
                        <span className="group-open:hidden">{d.expand} +</span>
                        <span className="hidden group-open:inline">{d.collapse} −</span>
                      </span>
                    </span>
                    <span className="mt-1.5 block text-lg font-extrabold leading-snug text-deep">{n.titleBn}</span>
                  </summary>
                  <div className="mt-3 rounded-2xl border border-deep/10 bg-[#fdfaf2] p-4 leading-relaxed text-deep/85">
                    {n.bodyBn}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="serif-bn text-4xl text-deep sm:text-5xl">{d.projectsHeading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-deep/70">{d.projectsSub}</p>
          </div>
          <div className="mt-9">
            <ProjectShowcase projects={projectItems} lang={lang} d={d} />
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="bg-paper pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-[1.75rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <p className="text-sm font-extrabold text-leaf">{d.blogKicker}</p>
                <h2 className="serif-bn mt-2 text-3xl text-deep sm:text-4xl">{d.blogHeading}</h2>
                <p className="mt-2 text-[17px] leading-relaxed text-deep/70">{d.blogSub}</p>
              </div>
              <Link
                href="/blog"
                className="rounded-full bg-gold px-6 py-3 font-extrabold text-deep-2 shadow-md shadow-gold/30 transition hover:bg-gold-2"
              >
                {d.allBlogPosts} ({fmtNum(lang, postCount)}) →
              </Link>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {posts.map((p, i) => {
                const title = p.titleBn;
                const author = p.authorBn;
                return (
                  <article key={p.id} className="card-hover flex flex-col overflow-hidden rounded-[1.5rem] border border-deep/10 bg-white">
                    <Link href={`/blog/${p.slug}`} className="relative block h-52 overflow-hidden">
                      {p.image && (
                        <Image
                          src={p.image}
                          alt={title}
                          fill
                          className={`object-cover transition duration-500 hover:scale-105 ${i === 0 ? "grayscale" : ""}`}
                          sizes="(max-width:768px) 100vw, 33vw"
                        />
                      )}
                      <span className="absolute bottom-3 left-3 rounded-md bg-deep px-2.5 py-1 text-sm font-bold text-white">
                        {d.blogCategories[p.category] ?? p.category}
                      </span>
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-sm font-semibold text-deep/55">
                        {fmtDate(lang, p.createdAt)}{author ? ` · ${author}` : ""}
                      </p>
                      <h3 className="mt-2 text-xl font-extrabold leading-snug text-deep">
                        <Link href={`/blog/${p.slug}`} className="hover:text-leaf">{title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-deep/70">
                        {p.excerptBn}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-deep/10 pt-4 [margin-top:auto]">
                        <Link href={`/blog/${p.slug}`} className="pt-1 font-extrabold text-leaf hover:underline">
                          {d.readFull} →
                        </Link>
                        <span className="pt-1">
                          <ShareButton title={title} label={d.shareBlog} copiedLabel={d.shareCopied} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="bg-paper pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-[2rem] bg-deep px-6 py-14 text-center shadow-xl shadow-deep/25 sm:px-12 sm:py-16">
            <h2 className="serif-bn text-3xl text-white sm:text-[2.6rem] sm:leading-snug">{d.donateBannerTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{d.donateBannerSub}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <span className="rounded-2xl border border-white/25 bg-white/10 px-6 py-4 font-semibold text-white">
                {d.bkashLabel}: <strong className="text-xl font-extrabold text-gold-2">{bkash}</strong>
              </span>
              <a
                href={`https://wa.me/88${whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/25 bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/15"
              >
                {d.whatsappLabel}: <strong className="text-xl font-extrabold text-lime">{whatsapp}</strong>
              </a>
            </div>
            <Link
              href="/donate"
              className="mt-9 inline-block rounded-full bg-gold px-12 py-4 text-lg font-extrabold text-deep-2 shadow-lg shadow-gold/30 transition hover:bg-gold-2"
            >
              {d.donateNow}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
