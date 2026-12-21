import Link from "next/link";
import Image from "next/image";
import { prisma, getSettings } from "@/lib/db";
import { getLang, t, fmtNum, fmtDate, pick } from "@/lib/i18n";
import CountUp from "@/components/CountUp";
import ProjectShowcase, { type ProjectItem } from "@/components/ProjectShowcase";
import ShareButton from "@/components/ShareButton";

export default async function HomePage() {
  const lang = await getLang();
  const d = t(lang);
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
  const bkash = settings.bkash || "01734-950655";
  const whatsapp = settings.whatsapp || "01734-302351";

  const heroTitle = pick(lang, settings.hero_title_bn ?? "", settings.hero_title_en ?? "") ||
    (lang === "en"
      ? "For Human Welfare, We Stand Beside You at Every Step in Telichara."
      : "মানবতার কল্যাণে, তেলিচাড়ার প্রতিটি পদক্ষেপে আমরা আপনার পাশে।");
  const heroSub = pick(lang, settings.hero_sub_bn ?? "", settings.hero_sub_en ?? "") || d.heroSub;
  const heroImage = settings.hero_image || "/photos/blanket_gather.jpg";
  const heroBadge1 = pick(lang, settings.hero_badge1_bn ?? "বিনামূল্যে চিকিৎসা ও রক্তদান সেবা", settings.hero_badge1_en ?? "Free Medical & Blood Donation Service");
  const heroBadge2 = pick(lang, settings.hero_badge2_bn ?? "জরুরি ত্রাণ কার্যক্রম", settings.hero_badge2_en ?? "Emergency Relief Work");
  const heroCaption = pick(lang, settings.hero_caption_bn ?? "মাঠপর্যায়ের চিত্র ০৩/০৫ · তেলিচাড়া ইউনিয়ন স্বাস্থ্য ক্যাম্প - ২০২৬", settings.hero_caption_en ?? "Field Photo 03/05 · Telichara Union Health Camp - 2026");
  const heroQuote = pick(lang, settings.hero_quote_bn ?? "গ্রামীণ প্রবীণ ও অসহায় মানুষের দোরগোড়ায় বিনামূল্যে বিশেষজ্ঞ চিকিৎসকের পরামর্শ, স্বাস্থ্য পরীক্ষা ও জীবনরক্ষাকারী ওষুধ পৌঁছে দেওয়া হচ্ছে", settings.hero_quote_en ?? "Free specialist doctor consultation, health check-ups and life-saving medicine are being delivered to the doorsteps of rural elderly and helpless people");

  const stats = [1, 2, 3, 4].map((i) => ({
    value: Number(settings[`stat${i}_value`] ?? 0),
    label: pick(lang, settings[`stat${i}_label_bn`] ?? "", settings[`stat${i}_label_en`] ?? ""),
    sub: pick(lang, settings[`stat${i}_sub_bn`] ?? "", settings[`stat${i}_sub_en`] ?? ""),
  }));

  const projectItems: ProjectItem[] = projects.map((p) => ({
    id: p.id,
    slug: p.slug,
    category: p.category,
    title: pick(lang, p.titleBn, p.titleEn),
    subtitle: pick(lang, p.subtitleBn, p.subtitleEn),
    excerpt: pick(lang, p.excerptBn, p.excerptEn),
    image: p.image,
    location: pick(lang, p.locationBn, p.locationEn),
    beneficiaries: pick(lang, p.beneficiariesBn, p.beneficiariesEn),
    budget: p.budget,
    progress: p.progress,
  }));

  return (
    <>
      {/* Hero */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <h1 className="hero-title fade-up text-4xl leading-[1.25] text-deep sm:text-5xl lg:text-[3.4rem]">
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

          <div className="fade-up fade-up-1 relative min-h-[380px] overflow-hidden rounded-[1.75rem] shadow-xl shadow-deep/15 sm:min-h-[500px]">
            <Image
              src={heroImage}
              alt={d.orgName}
              fill
              priority
              className="object-cover grayscale"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />
            <div className="absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-4 sm:p-5">
              <span className="rounded-full bg-black/55 px-3.5 py-1.5 text-sm font-bold text-white backdrop-blur">
                {heroBadge1}
              </span>
              <span className="rounded-full bg-black/55 px-3.5 py-1.5 text-sm font-bold text-white backdrop-blur">
                {heroBadge2}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <p className="text-sm font-extrabold text-gold-2">{heroCaption}</p>
              <p className="mt-2 text-lg font-bold leading-snug sm:text-xl">“{heroQuote}”</p>
              <div className="mt-4 flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-8 rounded-full bg-gold" />
                <span className="h-1.5 w-4 rounded-full bg-white/50" />
                <span className="h-1.5 w-4 rounded-full bg-white/50" />
                <span className="h-1.5 w-4 rounded-full bg-white/50" />
              </div>
            </div>
          </div>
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
            <p className="text-sm font-bold text-leaf">{d.fundKicker} · {pick(lang, settings.fund_fiscal_bn ?? "অর্থবছর ২০২৫-২০২৬", settings.fund_fiscal_en ?? "FY 2025-2026")}</p>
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
            <div className="mb-8 mt-4 space-y-5">
              {fundProjects.map((fp) => {
                const pct = totalIncome > 0 ? Math.round((fp.spent / totalIncome) * 100) : 0;
                return (
                  <div key={fp.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-bold leading-snug text-deep">{pick(lang, fp.nameBn, fp.nameEn)}</p>
                      <p className="shrink-0 font-extrabold text-deep">{money(fp.spent)} <span className="font-bold text-deep/50">({fmtNum(lang, pct)}%)</span></p>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-deep/10">
                      <div className="h-full rounded-full bg-deep" style={{ width: `${Math.min(100, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-deep/10 pt-5">
              <p className="pt-1 text-sm font-semibold text-deep/60">
                {d.auditorLabel}: {pick(lang, settings.fund_auditor_bn ?? "রহমান অ্যান্ড কোং (CA)", settings.fund_auditor_en ?? "Rahman & Co. (CA)")} · {d.regLabel}: {pick(lang, settings.fund_reg_bn ?? "ঢ-০৯৪৮২", settings.fund_reg_en ?? "Dha-09482")}
              </p>
              <p className="flex gap-4 pt-1 text-sm font-bold">
                <Link href="/contact" className="text-deep/70 hover:text-leaf hover:underline">{d.auditCert}</Link>
                <Link href="/donate" className="text-deep hover:text-leaf hover:underline">{d.detailedLedger} →</Link>
              </p>
            </div>
          </div>

          {/* RIGHT: Notice Board */}
          <div className="flex flex-col rounded-[1.75rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-9">
            <p className="text-sm font-bold text-leaf">{d.noticeKicker}</p>
            <div className="mt-2 flex items-start justify-between gap-3">
              <h2 className="serif-bn text-2xl leading-snug text-deep sm:text-[1.9rem]">📋 {d.noticeHeading}</h2>
              <p className="shrink-0 pt-1.5 font-bold text-deep/60">{d.totalNotices.replace("{n}", fmtNum(lang, noticeCount))}</p>
            </div>
            <div className="mb-6 mt-5 divide-y divide-deep/10">
              {notices.map((n, i) => (
                <details key={n.id} open={i === 0} className="group py-4 first:pt-1">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-bold text-[#c77f1a]">
                        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold align-middle" />
                        {pick(lang, n.categoryBn, n.categoryEn)}{n.categoryBn || n.categoryEn ? " · " : ""}{fmtDate(lang, n.date)}
                      </span>
                      <span className="shrink-0 text-sm font-bold text-deep/60">
                        <span className="group-open:hidden">{d.expand} +</span>
                        <span className="hidden group-open:inline">{d.collapse} −</span>
                      </span>
                    </span>
                    <span className="mt-1.5 block text-lg font-extrabold leading-snug text-deep">{pick(lang, n.titleBn, n.titleEn)}</span>
                  </summary>
                  <div className="mt-3 rounded-2xl border border-deep/10 bg-[#fdfaf2] p-4 leading-relaxed text-deep/85">
                    {pick(lang, n.bodyBn, n.bodyEn)}
                  </div>
                </details>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-deep/10 pt-5">
              <Link href="/admin/notices" className="pt-1 text-sm font-bold text-deep/70 hover:text-leaf hover:underline">{d.addNoticeLink}</Link>
              <Link href="/volunteer" className="pt-1 text-sm font-bold text-deep hover:text-leaf hover:underline">{d.volunteerContactLink} →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-extrabold text-leaf">{d.projectsKicker}</p>
              <h2 className="serif-bn mt-2 text-4xl text-deep sm:text-5xl">{d.projectsHeading}</h2>
              <p className="mt-3 text-lg leading-relaxed text-deep/70">{d.projectsSub}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="rounded-full bg-white px-5 py-2.5 font-bold text-deep ring-1 ring-deep/15">
                {d.activeProjects}: {fmtNum(lang, projectItems.length)}{lang === "bn" ? "টি" : ""} · {d.totalCollected}: {money(totalIncome)}
              </p>
              <Link
                href="/activities"
                className="rounded-full bg-deep px-6 py-3 font-extrabold text-white shadow-md shadow-deep/20 transition hover:bg-leaf"
              >
                {d.allProjectsLedger} →
              </Link>
            </div>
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
                const title = pick(lang, p.titleBn, p.titleEn);
                const author = pick(lang, p.authorBn, p.authorEn);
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
                        {pick(lang, p.excerptBn, p.excerptEn)}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-deep/10 pt-4 [margin-top:auto]">
                        <Link href={`/blog/${p.slug}`} className="pt-1 font-extrabold text-leaf hover:underline">
                          {d.readFull} →
                        </Link>
                        <span className="pt-1">
                          <ShareButton title={title} label={d.shareBlog} />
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
                {d.bkash}: <strong className="text-xl font-extrabold text-gold-2">{bkash}</strong>
              </span>
              <a
                href={`https://wa.me/88${whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/25 bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/15"
              >
                {d.whatsapp}: <strong className="text-xl font-extrabold text-lime">{whatsapp}</strong>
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
