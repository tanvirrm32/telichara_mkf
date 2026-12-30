import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { writeFileSync, existsSync } from "fs";
import path from "path";
import { TEXT_FIELDS, settingKeyOf } from "../src/lib/texts";

// Seed runs at build time on Vercel (scripts/prepare-build.mjs) against
// Neon Postgres, and locally against whatever DATABASE_URL points to.
// Prefer the direct (unpooled) URL for seeding when available.
// IMPORTANT: every write below is create-only (upsert update: {}), so
// re-running the seed on every deploy NEVER overwrites admin edits.
const seedUrl =
  process.env.DATABASE_URL_UNPOOLED ??
  process.env.POSTGRES_URL_NON_POOLING ??
  process.env.DATABASE_URL;
if (!seedUrl || !(seedUrl.startsWith("postgres://") || seedUrl.startsWith("postgresql://"))) {
  throw new Error("Seed requires a Postgres DATABASE_URL (postgres://…).");
}
const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: seedUrl }),
});

async function main() {
  // One-time legacy design migration (placeholder cleanup + project
  // recategorisation below) must run only on the FIRST seed of a fresh
  // database. Once this marker exists, seed is purely create-only and
  // can never delete or overwrite admin-edited content on redeploy.
  const legacyDone = await prisma.setting.findUnique({
    where: { key: "seed_legacy_design_v1" },
  });

  // ---- Admin user ----
  const existing = await prisma.user.findUnique({ where: { email: "admin@telichara.org" } });
  if (!existing) {
    const password = process.env.ADMIN_PASSWORD ?? randomBytes(12).toString("base64url") + "!9";
    await prisma.user.create({
      data: {
        name: "Admin",
        email: "admin@telichara.org",
        passwordHash: await bcrypt.hash(password, 12),
        role: "ADMIN",
      },
    });
    const credPath = path.join(process.cwd(), "ADMIN-CREDENTIALS.txt");
    if (!existsSync(credPath)) {
      writeFileSync(
        credPath,
        `Telichara Manab Kalyan Foundation — Admin Login\n` +
          `URL: /admin/login\nEmail: admin@telichara.org\nPassword: ${password}\n\n` +
          `Keep this file private. Change the password after first login (Admin > Settings).\n`,
        { mode: 0o600 }
      );
    }
    if (process.env.ADMIN_PASSWORD) {
      console.log("Admin user created from ADMIN_PASSWORD env var.");
    } else {
      console.warn(
        "WARNING: ADMIN_PASSWORD env var not set — a random admin password was generated" +
          (process.env.VERCEL
            ? " and written to ADMIN-CREDENTIALS.txt on an ephemeral filesystem; it will be LOST. Set ADMIN_PASSWORD in Vercel and delete the admin user row, then redeploy."
            : "; see ADMIN-CREDENTIALS.txt.")
      );
    }
  }

  // ---- Settings / stats ----
  const settings: Record<string, string> = {
    stat_families: "350",
    stat_blankets: "500",
    stat_trees: "1200",
    stat_volunteers: "60",
    bkash: "01734-950655",
    whatsapp: "01734-302351",
    email: "info@telicharamkf.org",
    address_bn: "তেলিচাড়া, বোয়ালিয়া, কটিয়াদী, কিশোরগঞ্জ",
    address_en: "Telichara, Boalia, Katiadi, Kishoreganj",
    total_fund: "1950000",
    fund_total_income: "1950000",
    fund_total_expense: "1852500",
    fund_ongoing_collected: "2620000",
    fund_target: "3570000",
    fund_ongoing_projects: "10",
    fund_fiscal_bn: "অর্থবছর ২০২৫-২০২৬",
    fund_fiscal_en: "FY 2025-2026",
    fund_auditor_bn: "রহমান অ্যান্ড কোং (CA)",
    fund_auditor_en: "Rahman & Co. (CA)",
    fund_reg_bn: "ঢ-০৯৪৮২",
    fund_reg_en: "Dha-09482",
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  // ---- Activities ----
  const activities = [
    {
      slug: "winter-blanket-distribution",
      category: "winter",
      titleBn: "শীতার্ত মানুষের মাঝে শীতবস্ত্র বিতরণ",
      titleEn: "Winter Blanket Distribution for the Needy",
      excerptBn: "শীতের কষ্ট লাঘবে অসহায় ও বয়স্ক মানুষের হাতে তুলে দেওয়া হলো উষ্ণ কম্বল।",
      excerptEn: "Warm blankets were handed to helpless and elderly people to ease the winter hardship.",
      bodyBn: "প্রচণ্ড শীতে তেলিচাড়ার অসহায়, বয়স্ক ও নিম্ন-আয়ের পরিবারের পাশে দাঁড়িয়েছে তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন। স্বেচ্ছাসেবকদের উপস্থিতিতে শীতার্ত মানুষের হাতে উষ্ণ কম্বল তুলে দেওয়া হয়।\n\nআপনাদের সহযোগিতাই এই উদ্যোগকে সম্ভব করেছে। ভবিষ্যতেও আমরা শীতার্ত মানুষের পাশে থাকতে চাই।",
      bodyEn: "In the severe winter, Telichara Manab Kalyan Foundation stood beside helpless, elderly and low-income families of Telichara. Warm blankets were handed over in the presence of our volunteers.\n\nYour support made this initiative possible. We want to keep standing beside people in winter.",
      image: "/photos/blanket_woman.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-12-10"),
    },
    {
      slug: "food-assistance-program",
      category: "food",
      titleBn: "অসহায় পরিবারের হাতে খাদ্য সহায়তা",
      titleEn: "Food Assistance for Helpless Families",
      excerptBn: "নিম্ন-আয়ের পরিবারের মাঝে খাদ্যসামগ্রীর প্যাকেট বিতরণ করা হয়েছে।",
      excerptEn: "Food packages were distributed among low-income families.",
      bodyBn: "অসহায় ও নিম্ন-আয়ের পরিবারের খাবারের কষ্ট কিছুটা লাঘব করতে খাদ্য সহায়তা কর্মসূচি পরিচালনা করেছে ফাউন্ডেশন। প্রতিটি পরিবারের হাতে চালসহ নিত্যপ্রয়োজনীয় খাদ্যসামগ্রীর প্যাকেট তুলে দেওয়া হয়।\n\nএকটি ছোট অনুদানও একটি পরিবারের খাবারের ব্যবস্থা করতে পারে।",
      bodyEn: "The foundation ran a food assistance program to ease the hardship of helpless and low-income families. Each family received a package of rice and daily essentials.\n\nEven a small donation can arrange food for a family.",
      image: "/photos/food.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-11-22"),
    },
    {
      slug: "tree-plantation-drive",
      category: "tree",
      titleBn: "বৃক্ষরোপণ কর্মসূচি: সবুজ তেলিচাড়া",
      titleEn: "Tree Plantation Drive: Green Telichara",
      excerptBn: "পরিবেশ রক্ষায় তরুণ স্বেচ্ছাসেবকদের নিয়ে বিভিন্ন স্থানে গাছের চারা রোপণ করা হয়েছে।",
      excerptEn: "Saplings were planted at several places with young volunteers to protect the environment.",
      bodyBn: "পরিবেশ রক্ষা ও সবুজ ভবিষ্যতের জন্য ফাউন্ডেশনের তরুণ স্বেচ্ছাসেবকরা মিলে বিভিন্ন স্থানে গাছের চারা রোপণ করেছেন। বয়স্কদের অংশগ্রহণ এই উদ্যোগকে আরও অর্থবহ করেছে।\n\nআজকের একটি চারা আগামী দিনের ছায়া, অক্সিজেন আর আশ্রয়।",
      bodyEn: "For environmental protection and a green future, young volunteers of the foundation planted saplings at several places. Participation of elders made the initiative more meaningful.\n\nToday's sapling is tomorrow's shade, oxygen and shelter.",
      image: "/photos/tree_group.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-10-05"),
    },
    {
      slug: "community-meeting-and-planning",
      category: "volunteer",
      titleBn: "সামাজিক সভা ও ভবিষ্যৎ পরিকল্পনা",
      titleEn: "Community Meeting and Future Planning",
      excerptBn: "এলাকার মানুষের সঙ্গে বসে ফাউন্ডেশনের ভবিষ্যৎ পরিকল্পনা নিয়ে আলোচনা হয়েছে।",
      excerptEn: "Future plans of the foundation were discussed sitting with local people.",
      bodyBn: "ফাউন্ডেশনের কার্যক্রম ও ভবিষ্যৎ পরিকল্পনা নিয়ে এলাকার গণ্যমান্য ব্যক্তি ও সাধারণ মানুষের সঙ্গে মতবিনিময় সভা অনুষ্ঠিত হয়েছে। নিয়মিত সহায়তা, শিক্ষা, চিকিৎসা ও স্বেচ্ছাসেবক গঠনের বিষয়ে সবার মতামত নেওয়া হয়।",
      bodyEn: "A discussion meeting was held with respected locals and general people about the foundation's activities and future plans. Opinions were taken on regular support, education, healthcare and forming volunteers.",
      image: "/photos/meeting.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-09-18"),
    },
    {
      slug: "blankets-for-elderly",
      category: "winter",
      titleBn: "বয়স্কদের হাতে কম্বল তুলে দেওয়া হলো",
      titleEn: "Blankets Handed to the Elderly",
      excerptBn: "সম্মানিত বয়স্ক মানুষের হাতে শীতবস্ত্র তুলে দিলেন ফাউন্ডেশনের স্বেচ্ছাসেবকরা।",
      excerptEn: "Volunteers handed winter blankets to respected elderly people.",
      bodyBn: "শীতের রাতে বয়স্ক মানুষের কষ্ট সবচেয়ে বেশি। তাই ফাউন্ডেশনের পক্ষ থেকে সম্মানিত বয়স্কদের হাতে উষ্ণ কম্বল তুলে দেওয়া হয়েছে। তাদের হাসিই আমাদের অনুপ্রেরণা।",
      bodyEn: "Elderly people suffer most on winter nights. So the foundation handed warm blankets to respected elders. Their smile is our inspiration.",
      image: "/photos/blanket_elder.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-12-12"),
    },
    {
      slug: "volunteer-team-gathering",
      category: "volunteer",
      titleBn: "স্বেচ্ছাসেবক দলের মিলনমেলা",
      titleEn: "Volunteer Team Gathering",
      excerptBn: "ফাউন্ডেশনের স্বেচ্ছাসেবকরা একত্রিত হয়ে আগামী কার্যক্রমের প্রস্তুতি নিয়েছেন।",
      excerptEn: "Foundation volunteers gathered to prepare for upcoming activities.",
      bodyBn: "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশনের প্রাণ হলো এর স্বেচ্ছাসেবকরা। আগামী কার্যক্রমের প্রস্তুতি ও দায়িত্ব বণ্টন নিয়ে স্বেচ্ছাসেবক দলের মিলনমেলা অনুষ্ঠিত হয়েছে। আপনিও স্বেচ্ছাসেবক হিসেবে যুক্ত হতে পারেন।",
      bodyEn: "The volunteers are the soul of Telichara Manab Kalyan Foundation. A gathering was held to prepare upcoming activities and share responsibilities. You can join as a volunteer too.",
      image: "/photos/team.jpg",
      locationBn: "তেলিচাড়া",
      locationEn: "Telichara",
      date: new Date("2026-11-30"),
    },
  ];
  for (const a of activities) {
    await prisma.activity.upsert({ where: { slug: a.slug }, update: {}, create: a });
  }

  // ---- Blog posts ----
  const posts = [
    {
      slug: "our-journey-begins",
      category: "story",
      titleBn: "আমাদের পথচলা শুরু যেভাবে",
      titleEn: "How Our Journey Began",
      excerptBn: "তেলিচাড়া আমাদের আপন ঠিকানা — এই ভাবনা থেকেই শুরু ফাউন্ডেশনের পথচলা।",
      excerptEn: "Telichara is our own address — from this thought began the foundation's journey.",
      bodyBn: "আমাদের সবারই একটা পরিচয় আছে, একটা শেকড় আছে। তেলিচাড়া আমাদের সেই আপন ঠিকানা। এই এলাকার মানুষের সুখ-দুঃখের সঙ্গে আমরা সবাই জড়িয়ে আছি।\n\nএই ভাবনা থেকেই শুরু হয়েছিল তেলিচাড়া মানব কল্যাণ ফাউন্ডেশনের পথচলা। আমাদের উদ্দেশ্য খুব সহজ — আশপাশে এমন কেউ যেন অসহায় অবস্থায় না থাকে, যার পাশে দাঁড়ানোর মতো কেউ নেই।",
      bodyEn: "We all have an identity, a root. Telichara is that own address of ours. We are all connected with the joys and sorrows of its people.\n\nFrom this thought began the journey of Telichara Manab Kalyan Foundation. Our goal is simple — no one around us should remain helpless with nobody to stand beside them.",
      image: "/photos/blanket_gather.jpg",
      createdAt: new Date("2026-12-01"),
    },
    {
      slug: "small-donation-big-hope",
      category: "announcement",
      titleBn: "আপনার ছোট অনুদান, কারও বড় আশা",
      titleEn: "Your Small Donation, Someone's Big Hope",
      excerptBn: "একটি ছোট অনুদান হতে পারে শিক্ষার্থীর পড়াশোনা, পরিবারের খাবার কিংবা অসুস্থের চিকিৎসা।",
      excerptEn: "A small donation can be a student's education, a family's food or a patient's treatment.",
      bodyBn: "আপনি দেশে থাকুন কিংবা প্রবাসে, আপনার সামর্থ্য অনুযায়ী একটু সহযোগিতা আমাদের জন্য অনেক মূল্যবান।\n\nআপনার একটি ছোট অনুদান হয়তো কোনো শিক্ষার্থীর পড়াশোনায় কাজে আসবে, কোনো অসহায় পরিবারের খাবারের ব্যবস্থা করবে, কিংবা অসুস্থ কোনো মানুষের চিকিৎসার পথ সহজ করবে।\n\nঅনুদান পাঠাতে বিকাশ করুন: 01734-950655। যোগাযোগ ও WhatsApp: 01734-302351।",
      bodyEn: "Wherever you live, at home or abroad, a little support within your ability is very valuable to us.\n\nYour small donation may help a student's education, arrange food for a helpless family, or ease treatment for a sick person.\n\nTo donate via bKash: 01734-950655. Contact & WhatsApp: 01734-302351.",
      image: "/photos/food.jpg",
      createdAt: new Date("2026-12-08"),
    },
    {
      slug: "future-plans-2027",
      category: "report",
      titleBn: "আমাদের ভবিষ্যৎ পরিকল্পনা",
      titleEn: "Our Future Plans",
      excerptBn: "নিয়মিত সহায়তা, শিক্ষা, বিনামূল্যে চিকিৎসা, বৃক্ষরোপণ ও আত্মনির্ভরশীলতার উদ্যোগ।",
      excerptEn: "Regular support, education, free healthcare, tree plantation and self-reliance initiatives.",
      bodyBn: "আমাদের ভবিষ্যৎ পরিকল্পনার মধ্যে রয়েছে অসহায় ও নিম্ন-আয়ের পরিবারের জন্য নিয়মিত সহায়তা, দরিদ্র ও মেধাবী শিক্ষার্থীদের পাশে দাঁড়ানো, বিনামূল্যে চিকিৎসাসেবা ও স্বাস্থ্য সচেতনতামূলক কার্যক্রম।\n\nপাশাপাশি বৃক্ষরোপণ, পরিবেশ রক্ষা, তরুণদের স্বেচ্ছাসেবামূলক কাজে যুক্ত করা এবং অসহায় মানুষকে আত্মনির্ভরশীল করে তোলার উদ্যোগ নিতে চাই।",
      bodyEn: "Our future plans include regular support for helpless and low-income families, standing beside poor and meritorious students, free medical care and health awareness programs.\n\nAlongside, we want tree plantation, environmental protection, engaging youth in volunteering, and making helpless people self-reliant.",
      image: "/photos/tree_pond.jpg",
      createdAt: new Date("2026-12-15"),
    },
  ];
  // Legacy placeholder posts: only seeded on a fresh database, then
  // replaced by the design posts below. Guarded so they never resurrect
  // on redeploy after the one-time legacy cleanup has run.
  if (!legacyDone) {
    for (const p of posts) {
      await prisma.post.upsert({ where: { slug: p.slug }, update: {}, create: p });
    }
  }

  // ---- Gallery photos ----
  const photos = [
    { src: "/photos/blanket_gather.jpg", category: "winter", captionBn: "শীতবস্ত্র বিতরণ অনুষ্ঠান", captionEn: "Winter blanket distribution event" },
    { src: "/photos/blanket_woman.jpg", category: "winter", captionBn: "শীতার্ত মায়ের হাতে কম্বল", captionEn: "Blanket for a mother in winter" },
    { src: "/photos/blanket_elder.jpg", category: "winter", captionBn: "বয়স্কদের হাতে শীতবস্ত্র", captionEn: "Winter clothing for the elderly" },
    { src: "/photos/food.jpg", category: "food", captionBn: "খাদ্য সহায়তা বিতরণ", captionEn: "Food assistance distribution" },
    { src: "/photos/tree_pond.jpg", category: "tree", captionBn: "পুকুরপাড়ে বৃক্ষরোপণ", captionEn: "Tree plantation by the pond" },
    { src: "/photos/tree_close.jpg", category: "tree", captionBn: "চারা রোপণে স্বেচ্ছাসেবকরা", captionEn: "Volunteers planting a sapling" },
    { src: "/photos/tree_group.jpg", category: "tree", captionBn: "সবাই মিলে বৃক্ষরোপণ", captionEn: "Planting trees together" },
    { src: "/photos/meeting.jpg", category: "volunteer", captionBn: "সামাজিক সভা", captionEn: "Community meeting" },
    { src: "/photos/team.jpg", category: "volunteer", captionBn: "স্বেচ্ছাসেবক দল", captionEn: "Volunteer team" },
    { src: "/photos/group.jpg", category: "volunteer", captionBn: "ফাউন্ডেশন পরিবার", captionEn: "Foundation family" },
  ];
  if ((await prisma.photo.count()) === 0) {
    await prisma.photo.createMany({ data: photos });
  }

  // ---- Notices (from user's reference design — editable from Admin > নোটিশ) ----
  // Remove the old placeholder sample notices from earlier seeds.
  if (!legacyDone) {
    await prisma.notice.deleteMany({
      where: { slug: { in: ["winter-clothing-2026", "volunteer-call", "website-launch"] } },
    });
  }
  const notices = [
    {
      slug: "winter-blanket-registration-2026",
      categoryBn: "জরুরি ঘোষণা", categoryEn: "Urgent Announcement",
      titleBn: "শীতবস্ত্র ও কম্বল বিতরণ কর্মসূচি ২০২৬-এর নিবন্ধন ও তহবিল সংগ্রহ শুরু",
      titleEn: "Registration & Fund Collection Started for Winter Clothing and Blanket Distribution Programme 2026",
      bodyBn: "তেলিচাড়া ইউনিয়নের ৯টি ওয়ার্ডের অসহায় ও প্রবীণ শীতার্ত মানুষের জন্য ১,০০০টি উন্নতমানের কম্বল ও শীতবস্ত্র বিতরণের তালিকা প্রস্তুতির কাজ চলছে। ওয়ার্ড প্রতিনিধিদের আগামী ২০ নভেম্বরের মধ্যে যাচাইকৃত তালিকা জমা দেওয়ার অনুরোধ করা হলো।",
      bodyEn: "Preparation of the beneficiary list is under way to distribute 1,000 quality blankets and winter clothing to helpless and elderly people suffering in the cold across the 9 wards of Telichara Union. Ward representatives are requested to submit the verified list by 20 November.",
      date: new Date("2026-11-15"), pinned: true,
    },
    {
      slug: "eye-diabetes-camp-2026",
      categoryBn: "মেডিকেল ক্যাম্প", categoryEn: "Medical Camp",
      titleBn: "তেলিচাড়া ইউনিয়ন পরিষদ প্রাঙ্গণে দিনব্যাপী বিনামূল্যে চক্ষু ও ডায়াবেটিস ক্যাম্প",
      titleEn: "Day-long Free Eye and Diabetes Camp at Telichara Union Parishad Premises",
      bodyBn: "আগামী শনিবার সকাল ৯টা থেকে বিকেল ৪টা পর্যন্ত অভিজ্ঞ চিকিৎসকদের তত্ত্বাবধানে বিনামূল্যে চোখ পরীক্ষা ও ডায়াবেটিস স্ক্রিনিং করা হবে। সেবা নিতে জাতীয় পরিচয়পত্রের ফটোকপি সঙ্গে আনুন; প্রবীণ ও অসচ্ছল রোগীদের অগ্রাধিকার দেওয়া হবে।",
      bodyEn: "Free eye check-ups and diabetes screening by experienced doctors will be held next Saturday from 9 AM to 4 PM. Please bring a photocopy of your National ID card; elderly and underprivileged patients will get priority.",
      date: new Date("2026-11-22"), pinned: false,
    },
    {
      slug: "scholarship-2026",
      categoryBn: "শিক্ষাবৃত্তি বিজ্ঞপ্তি", categoryEn: "Scholarship Notice",
      titleBn: "মেধাবী ও অসচ্ছল শিক্ষার্থীদের বার্ষিক শিক্ষাবৃত্তি ২০২৬-এর আবেদন গ্রহণ",
      titleEn: "Applications Open for Annual Scholarship 2026 for Meritorious and Underprivileged Students",
      bodyBn: "এসএসসি ও এইচএসসি পর্যায়ের মেধাবী ও অসচ্ছল শিক্ষার্থীদের কাছ থেকে বার্ষিক শিক্ষাবৃত্তির আবেদন গ্রহণ করা হচ্ছে। সর্বশেষ পরীক্ষার ফলাফল ও অভিভাবকের আয়ের সনদসহ আবেদনপত্র ফাউন্ডেশন কার্যালয়ে অথবা WhatsApp-এ জমা দিন।",
      bodyEn: "Applications are being accepted for the annual scholarship from meritorious and underprivileged SSC and HSC students. Submit your application with the latest exam result and guardian's income certificate at the foundation office or via WhatsApp.",
      date: new Date("2026-11-28"), pinned: false,
    },
    {
      slug: "quarterly-meeting-audit-2026",
      categoryBn: "সাধারণ সভা ও অডিট", categoryEn: "General Meeting & Audit",
      titleBn: "কার্যনির্বাহী কমিটি ও প্রবাসী উপদেষ্টা পরিষদের ত্রৈমাসিক সাধারণ সভা",
      titleEn: "Quarterly General Meeting of the Executive Committee and Expatriate Advisory Council",
      bodyBn: "কার্যনির্বাহী কমিটি ও প্রবাসী উপদেষ্টা পরিষদের ত্রৈমাসিক সাধারণ সভায় আয়-ব্যয়ের হিসাব, অডিট প্রতিবেদন ও আগামী প্রকল্পের পরিকল্পনা উপস্থাপন করা হবে। প্রবাসী উপদেষ্টারা অনলাইনে যুক্ত হতে পারবেন; সভার লিংক আগেই জানিয়ে দেওয়া হবে।",
      bodyEn: "The income and expenditure accounts, audit report and upcoming project plans will be presented at the quarterly general meeting of the Executive Committee and Expatriate Advisory Council. Expatriate advisors may join online; the meeting link will be shared in advance.",
      date: new Date("2026-12-05"), pinned: false,
    },
  ];
  for (const n of notices) {
    await prisma.notice.upsert({ where: { slug: n.slug }, update: {}, create: n });
  }

  // ---- Expense categories (figures from user's reference design — editable from Admin > তহবিল) ----
  // Remove the old placeholder fund projects from earlier seeds.
  if (!legacyDone) {
    await prisma.fundProject.deleteMany({
      where: { slug: { in: ["winter", "food", "education", "health", "tree"] } },
    });
  }
  const fundProjects = [
    { slug: "direct-humanitarian", nameBn: "প্রজেক্ট - ০১ (সমাজের আলো)", nameEn: "Project - 01 (Light of Society)", allocated: 0, spent: 1638000, sortOrder: 1 },
    { slug: "emergency-medical-reserve", nameBn: "প্রজেক্ট - ০২ (আশার আলো)", nameEn: "Project - 02 (Light of Hope)", allocated: 0, spent: 214500, sortOrder: 2 },
    { slug: "logistics-audit", nameBn: "প্রজেক্ট - ০৩ (আলোকিত সমাজ)", nameEn: "Project - 03 (Enlightened Society)", allocated: 0, spent: 97500, sortOrder: 3 },
  ];
  for (const fp of fundProjects) {
    await prisma.fundProject.upsert({ where: { slug: fp.slug }, update: {}, create: fp });
  }


  // ---- Design (Telichara_MKF.pdf) settings: ticker, hero, stats ----
  const designSettings: Record<string, string> = {
    email: "info@telicharamkf.org",
    address_bn: "তেলিচাড়া, বোয়ালিয়া, কটিয়াদী, কিশোরগঞ্জ",
    address_en: "Telichara, Boalia, Katiadi, Kishoreganj",
    ticker_bn: "তেলিচাড়া ইউনিয়নের ৯টি ওয়ার্ডের অসহায় ও প্রবীণ শীতার্ত মানুষের জন্য ১,০০০টি উন্নতমানের কম্বল ও শীতবস্ত্র বিতরণের তালিকা প্রস্তুতির কাজ চলছে। ওয়ার্ড প্রতিনিধিদের আগামী ২০ নভেম্বরের মধ্যে যাচাইকৃত তালিকা জমা দেওয়ার অনুরোধ করা হলো।",
    ticker_en: "Preparation of the beneficiary list is under way to distribute 1,000 quality blankets and winter clothing to helpless and elderly people across the 9 wards of Telichara Union. Ward representatives are requested to submit the verified list by 20 November.",
    hero_title_bn: "মানবতার কল্যাণে, তেলিচাড়ার প্রতিটি পদক্ষেপে আমরা আপনার পাশে।",
    hero_title_en: "For Human Welfare, We Stand Beside You at Every Step in Telichara.",
    hero_sub_bn: "সুবিধাবঞ্চিত শিশুদের শিক্ষা নিশ্চিতকরণ, ২৪/৭ জরুরি রক্তদান ও বিনামূল্যে চিকিৎসা ক্যাম্প, দুর্যোগকালীন খাদ্য সহায়তা এবং গ্রামীণ তরুণ ও নারীদের কারিগরি প্রশিক্ষণের মাধ্যমে একটি স্বাবলম্বী তেলিচাড়া গড়তে আমরা নিরলস কাজ করছি।",
    hero_sub_en: "Through education for underprivileged children, 24/7 emergency blood donation and free medical camps, disaster-time food assistance, and technical training for rural youth and women, we work tirelessly to build a self-reliant Telichara.",
    hero_image: "/photos/blanket_gather.jpg",
    stat1_value: "5420",
    stat1_label_bn: "উপকৃত মানুষ ও পরিবার", stat1_label_en: "People & Families Helped",
    stat1_sub_bn: "২০২৬ থেকে শুরু", stat1_sub_en: "Since 2026",
    stat2_value: "24",
    stat2_label_bn: "সফল মানবিক প্রকল্প", stat2_label_en: "Successful Humanitarian Projects",
    stat2_sub_bn: "", stat2_sub_en: "",
    stat3_value: "145",
    stat3_label_bn: "সক্রিয় স্বেচ্ছাসেবী ও প্রবাসী সদস্য", stat3_label_en: "Active Volunteers & Expatriate Members",
    stat3_sub_bn: "স্থানীয় তরুণ ও প্রবাসী উপদেষ্টা পরিষদ", stat3_sub_en: "Local youth & expatriate advisory council",
    stat4_value: "1280",
    stat4_label_bn: "গাছ রোপণ", stat4_label_en: "Trees Planted",
    stat4_sub_bn: "পরিবেশ রক্ষার্থে আমাদের ক্ষুদ্র প্রচেষ্টা", stat4_sub_en: "Our small effort to protect the environment",
  };
  for (const [key, value] of Object.entries(designSettings)) {
    await prisma.setting.upsert({ where: { key }, update: {}, create: { key, value } });
  }

  // ---- Website texts registry defaults (Admin > ওয়েবসাইটের লেখা) ----
  // Create-only: admin edits are never overwritten by a redeploy.
  for (const field of TEXT_FIELDS) {
    const key = settingKeyOf(field);
    await prisma.setting.upsert({
      where: { key },
      update: {},
      create: { key, value: field.default },
    });
  }

  // ---- Projects (design): recategorise existing activities + add new ----
  const projectUpdates: Array<Record<string, unknown> & { slug: string }> = [
    { slug: "winter-blanket-distribution", category: "education_relief", subtitleBn: "শীতার্ত ও প্রবীণ মানুষের জন্য উষ্ণ কম্বল ও শীতবস্ত্র", subtitleEn: "Warm blankets and winter clothing for people suffering in the cold", budget: 450000, progress: 78, beneficiariesBn: "১,০০০+ শীতার্ত মানুষ", beneficiariesEn: "1,000+ people in winter", sortOrder: 2 },
    { slug: "blankets-for-elderly", category: "education_relief", subtitleBn: "সম্মানিত প্রবীণদের হাতে শীতবস্ত্র", subtitleEn: "Winter clothing for respected elders", budget: 180000, progress: 90, beneficiariesBn: "৩০০+ প্রবীণ", beneficiariesEn: "300+ elders", sortOrder: 3 },
    { slug: "food-assistance-program", category: "food_housing", subtitleBn: "অসহায় পরিবারের জন্য খাদ্যসামগ্রীর প্যাকেট", subtitleEn: "Food packages for helpless families", budget: 520000, progress: 85, beneficiariesBn: "৬৫০+ পরিবার", beneficiariesEn: "650+ families", sortOrder: 4 },
    { slug: "tree-plantation-drive", category: "self_reliance", subtitleBn: "সবুজ ও স্বাবলম্বী তেলিচাড়া গড়ার উদ্যোগ", subtitleEn: "Building a green and self-reliant Telichara", budget: 120000, progress: 70, beneficiariesBn: "১,২৮০+ গাছ", beneficiariesEn: "1,280+ trees", sortOrder: 8 },
    { slug: "community-meeting-and-planning", category: "self_reliance", subtitleBn: "এলাকার মানুষের সঙ্গে ভবিষ্যৎ পরিকল্পনা", subtitleEn: "Future planning with local people", budget: 60000, progress: 100, beneficiariesBn: "৯টি ওয়ার্ড", beneficiariesEn: "9 wards", sortOrder: 9 },
    { slug: "volunteer-team-gathering", category: "self_reliance", subtitleBn: "সক্রিয় স্বেচ্ছাসেবী ও প্রবাসী সদস্যদের দল", subtitleEn: "Team of active volunteers and expatriate members", budget: 80000, progress: 95, beneficiariesBn: "১৪৫+ সদস্য", beneficiariesEn: "145+ members", sortOrder: 10 },
  ];
  if (!legacyDone) {
    for (const u of projectUpdates) {
      const { slug, ...data } = u;
      await prisma.activity.updateMany({ where: { slug }, data: data as never });
    }
  }
  const newProjects = [
    {
      slug: "kormosongsthaner-sujog-srishti",
      category: "self_reliance",
      titleBn: "কর্মসংস্থানের সুযোগ সৃষ্টি",
      titleEn: "Creating Employment Opportunities",
      subtitleBn: "সেলাই মেশিন বিতরণ, কারিগরি প্রশিক্ষণ ও ক্ষুদ্র ব্যবসায় সুদমুক্ত মূলধন সহায়তা",
      subtitleEn: "Sewing machine distribution, technical training and interest-free capital support for small businesses",
      excerptBn: "দারিদ্র্যের স্থায়ী সমাধান হলো কর্মসংস্থান। আমরা গ্রামীণ নারীদের দর্জি বিজ্ঞান প্রশিক্ষণ শেষে বিনামূল্যে সেলাই মেশিন প্রদান করি এবং কর্মক্ষম বেকার যুবকদের মুদি দোকান, অটো রিকশা বা পরিবহন প্রকল্প চালুর জন্য এককালীন যাকাত ও স্বাবলম্বীকরণ তহবিল প্রদান করি।",
      excerptEn: "The permanent solution to poverty is employment. We provide free sewing machines to rural women after tailoring training, and one-time Zakat and self-reliance funds to unemployed youth to start grocery shops, auto-rickshaws or transport projects.",
      bodyBn: "দারিদ্র্যের স্থায়ী সমাধান হলো কর্মসংস্থান। আমরা গ্রামীণ নারীদের দর্জি বিজ্ঞান প্রশিক্ষণ শেষে বিনামূল্যে সেলাই মেশিন প্রদান করি এবং কর্মক্ষম বেকার যুবকদের মুদি দোকান, অটো রিকশা বা পরিবহন প্রকল্প চালুর জন্য এককালীন যাকাত ও স্বাবলম্বীকরণ তহবিল প্রদান করি।\n\nতেলিচাড়া যুব প্রশিক্ষণ কেন্দ্রে নিয়মিত সেলাই ও কারিগরি প্রশিক্ষণ চলছে, যাতে প্রশিক্ষণার্থীরা নিজের পায়ে দাঁড়াতে পারেন।",
      bodyEn: "The permanent solution to poverty is employment. We provide free sewing machines to rural women after tailoring training, and one-time Zakat and self-reliance funds to unemployed youth to start grocery shops, auto-rickshaws or transport projects.\n\nRegular sewing and technical training runs at the Telichara Youth Training Centre so trainees can stand on their own feet.",
      image: "/photos/team.jpg",
      locationBn: "বাস্তবচিত্র: তেলিচাড়া যুব প্রশিক্ষণ কেন্দ্র",
      locationEn: "Field photo: Telichara Youth Training Centre",
      beneficiariesBn: "১২০+ স্বাবলম্বী পরিবার",
      beneficiariesEn: "120+ self-reliant families",
      budget: 650000, progress: 82, sortOrder: 1,
      date: new Date("2026-11-01"),
    },
    {
      slug: "free-eye-health-camp",
      category: "health_care",
      titleBn: "বিনামূল্যে চক্ষু ও স্বাস্থ্যসেবা ক্যাম্প",
      titleEn: "Free Eye and Healthcare Camp",
      subtitleBn: "প্রবীণ গ্রামবাসীর জন্য বিনামূল্যে চোখ পরীক্ষা ও চিকিৎসা",
      subtitleEn: "Free eye check-ups and treatment for elderly villagers",
      excerptBn: "বিশেষজ্ঞ চিকিৎসকদের তত্ত্বাবধানে বিনামূল্যে চক্ষু পরীক্ষা, ডায়াবেটিস স্ক্রিনিং ও ওষুধ বিতরণ করা হয়।",
      excerptEn: "Free eye examinations, diabetes screening and medicine distribution under specialist doctors.",
      bodyBn: "তেলিচাড়া ইউনিয়ন পরিষদ প্রাঙ্গণে দিনব্যাপী বিনামূল্যে চক্ষু ও ডায়াবেটিস ক্যাম্প অনুষ্ঠিত হয়েছে। প্রবীণ ও অসচ্ছল রোগীদের অগ্রাধিকার দিয়ে চোখ পরীক্ষা, স্বাস্থ্য পরামর্শ ও প্রয়োজনীয় ওষুধ দেওয়া হয়।",
      bodyEn: "A day-long free eye and diabetes camp was held at the Telichara Union Parishad premises. Elderly and underprivileged patients received priority eye check-ups, health advice and necessary medicine.",
      image: "/photos/blanket_elder.jpg",
      locationBn: "তেলিচাড়া ইউনিয়ন পরিষদ প্রাঙ্গণ",
      locationEn: "Telichara Union Parishad Premises",
      beneficiariesBn: "৩৫০ জন প্রবীণ",
      beneficiariesEn: "350 elderly people",
      budget: 280000, progress: 100, sortOrder: 5,
      date: new Date("2026-11-10"),
    },
    {
      slug: "emergency-blood-donation-service",
      category: "health_care",
      titleBn: "২৪/৭ জরুরি রক্তদান সেবা",
      titleEn: "24/7 Emergency Blood Donation Service",
      subtitleBn: "জরুরি মুহূর্তে রক্তদাতা খুঁজে দেওয়ার স্বেচ্ছাসেবী নেটওয়ার্ক",
      subtitleEn: "Volunteer network to find blood donors in emergencies",
      excerptBn: "দিন-রাত যেকোনো সময় জরুরি রক্তের প্রয়োজনে আমাদের স্বেচ্ছাসেবী রক্তদাতারা পাশে দাঁড়ান।",
      excerptEn: "Our volunteer blood donors stand beside patients whenever emergency blood is needed, day or night.",
      bodyBn: "জরুরি চিকিৎসায় রক্তের অভাবে যেন কোনো প্রাণ ঝরে না যায়, সে লক্ষ্যে ফাউন্ডেশনের স্বেচ্ছাসেবী রক্তদাতাদের একটি সক্রিয় নেটওয়ার্ক গড়ে তোলা হয়েছে। WhatsApp-এ যোগাযোগ করলেই রক্তদাতা খুঁজে দেওয়ার চেষ্টা করা হয়।",
      bodyEn: "So that no life is lost for lack of blood in emergency treatment, the foundation has built an active network of volunteer blood donors. Contact us on WhatsApp and we will try to find a donor.",
      image: "/photos/group.jpg",
      locationBn: "তেলিচাড়া ও আশপাশের এলাকা",
      locationEn: "Telichara and nearby areas",
      beneficiariesBn: "২৪/৭ সেবা",
      beneficiariesEn: "24/7 service",
      budget: 90000, progress: 88, sortOrder: 6,
      date: new Date("2026-10-20"),
    },
    {
      slug: "ramadan-food-pack-distribution",
      category: "food_housing",
      titleBn: "রমজান খাদ্য প্যাকেট বিতরণ",
      titleEn: "Ramadan Food Pack Distribution",
      subtitleBn: "অসহায় পরিবারের জন্য রমজানের খাদ্যসামগ্রী",
      subtitleEn: "Ramadan food supplies for helpless families",
      excerptBn: "রমজানে অসহায় ও নিম্ন-আয়ের পরিবারের হাতে খাদ্যসামগ্রীর প্যাকেট তুলে দেওয়া হয়।",
      excerptEn: "Food packages are handed to helpless and low-income families during Ramadan.",
      bodyBn: "পবিত্র রমজানে যেন কোনো পরিবার অনাহারে না থাকে, সে লক্ষ্যে অসহায় পরিবারের মাঝে চাল, ডাল, তেলসহ নিত্যপ্রয়োজনীয় খাদ্যসামগ্রীর প্যাকেট বিতরণ করা হয়।",
      bodyEn: "So that no family goes hungry in the holy month of Ramadan, packages of rice, lentils, oil and daily essentials are distributed among helpless families.",
      image: "/photos/food.jpg",
      locationBn: "তেলিচাড়া ইউনিয়নের ৯টি ওয়ার্ড",
      locationEn: "9 wards of Telichara Union",
      beneficiariesBn: "৫০০+ পরিবার",
      beneficiariesEn: "500+ families",
      budget: 480000, progress: 64, sortOrder: 7,
      date: new Date("2026-09-25"),
    },
  ];
  for (const p of newProjects) {
    await prisma.activity.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }

  // ---- Blog posts (design): replace earlier seed posts ----
  if (!legacyDone) {
    await prisma.post.deleteMany({
      where: { slug: { in: ["our-journey-begins", "small-donation-big-hope", "future-plans-2027"] } },
    });
  }
  const designPosts = [
    {
      slug: "education-materials-scholarship-420-students",
      category: "education",
      titleBn: "তেলিচাড়ার ৪২০ জন সুবিধাবঞ্চিত শিক্ষার্থীর মাঝে নতুন শিক্ষাবর্ষের শিক্ষা উপকরণ ও বৃত্তি প্রদান",
      titleEn: "Education Materials and Scholarships for 420 Underprivileged Students of Telichara for the New Academic Year",
      excerptBn: "অর্থাভাবে যেন তেলিচাড়ার কোনো শিক্ষার্থীর পড়াশোনা থেমে না যায়—সেই লক্ষ্যে এ বছর ৯টি ওয়ার্ডের ৪২০ জন শিক্ষার্থীর হাতে তুলে দেওয়া হয়েছে খাতা-কলম ও নগদ শিক্ষাবৃত্তি।",
      excerptEn: "So that no student's education in Telichara stops for lack of money, notebooks, pens and cash scholarships were handed to 420 students across 9 wards this year.",
      bodyBn: "অর্থাভাবে যেন তেলিচাড়ার কোনো শিক্ষার্থীর পড়াশোনা থেমে না যায়—সেই লক্ষ্যে এ বছর ৯টি ওয়ার্ডের ৪২০ জন সুবিধাবঞ্চিত শিক্ষার্থীর হাতে তুলে দেওয়া হয়েছে নতুন শিক্ষাবর্ষের শিক্ষা উপকরণ ও নগদ শিক্ষাবৃত্তি।\n\nআপনাদের সহযোগিতাই এই উদ্যোগকে সম্ভব করেছে। মেধাবী ও অসচ্ছল শিক্ষার্থীদের পাশে আমরা আগামীতেও থাকতে চাই।",
      bodyEn: "So that no student's education in Telichara stops for lack of money, education materials and cash scholarships for the new academic year were handed to 420 underprivileged students across 9 wards.\n\nYour support made this initiative possible. We want to keep standing beside meritorious and underprivileged students.",
      image: "/photos/meeting.jpg",
      authorBn: "উপস্থাপক: মাহমুদুল হাসান",
      authorEn: "Presented by: Mahmudul Hasan",
      createdAt: new Date("2026-11-18"),
    },
    {
      slug: "free-eye-camp-350-elders",
      category: "health",
      titleBn: "বিনামূল্যে চক্ষু ও স্বাস্থ্যসেবা ক্যাম্প: ৩৫০ জন প্রবীণ গ্রামবাসীর চোখের আলো ফেরানোর গল্প",
      titleEn: "Free Eye and Healthcare Camp: The Story of Restoring Sight to 350 Elderly Villagers",
      excerptBn: "বিনামূল্যে চিকিৎসাসেবার মাধ্যমে বিনামূল্যে চক্ষু ও ডায়াবেটিস ক্যাম্পে শত শত প্রবীণ গ্রামবাসীর চোখ পরীক্ষা ও চিকিৎসা করা হয়েছে।",
      excerptEn: "Through free healthcare services, hundreds of elderly villagers received eye examinations and treatment at the free eye and diabetes camp.",
      bodyBn: "তেলিচাড়া ইউনিয়ন পরিষদ প্রাঙ্গণে দিনব্যাপী বিনামূল্যে চক্ষু ও ডায়াবেটিস ক্যাম্পে ৩৫০ জন প্রবীণ গ্রামবাসীর চোখ পরীক্ষা, স্বাস্থ্য পরামর্শ ও প্রয়োজনীয় ওষুধ দেওয়া হয়েছে।\n\nগ্রামীণ প্রবীণ ও অসহায় মানুষের দোরগোড়ায় বিনামূল্যে বিশেষজ্ঞ চিকিৎসকের পরামর্শ পৌঁছে দেওয়াই আমাদের লক্ষ্য।",
      bodyEn: "At the day-long free eye and diabetes camp at Telichara Union Parishad premises, 350 elderly villagers received eye check-ups, health advice and necessary medicine.\n\nOur goal is to deliver free specialist doctor consultation to the doorsteps of rural elderly and helpless people.",
      image: "/photos/blanket_elder.jpg",
      authorBn: "ডা. নুসরাত জাহান মুক্তি",
      authorEn: "Dr. Nusrat Jahan Mukti",
      createdAt: new Date("2026-11-10"),
    },
    {
      slug: "sewing-training-30-women-employment",
      category: "self_reliance",
      titleBn: "নারী ও যুব স্বাবলম্বীকরণ প্রকল্প: সেলাই প্রশিক্ষণ শেষে ৩০ জন নারীর কর্মসংস্থান নিশ্চিতকরণ",
      titleEn: "Women and Youth Self-Reliance Project: Employment Ensured for 30 Women After Sewing Training",
      excerptBn: "শুধুমাত্র এককালীন ত্রাণ নয়, বরং স্থায়ী কর্মসংস্থান তৈরির লক্ষ্যে ৩ মাস মেয়াদি সেলাই প্রশিক্ষণ শেষে ৩০ জন অসহায় নারীর হাতে বিনামূল্যে সেলাই মেশিন তুলে দেওয়া হয়েছে।",
      excerptEn: "Not just one-time relief, but lasting employment: after a 3-month sewing course, free sewing machines were handed to 30 helpless women.",
      bodyBn: "শুধুমাত্র এককালীন ত্রাণ নয়, বরং স্থায়ী কর্মসংস্থান তৈরির লক্ষ্যে ৩ মাস মেয়াদি সেলাই প্রশিক্ষণ শেষে ৩০ জন অসহায় নারীর হাতে বিনামূল্যে সেলাই মেশিন তুলে দেওয়া হয়েছে।\n\nদারিদ্র্যের স্থায়ী সমাধান হলো কর্মসংস্থান—এই বিশ্বাস থেকেই আমাদের স্বাবলম্বীকরণ প্রকল্প।",
      bodyEn: "Not just one-time relief, but lasting employment: after a 3-month sewing course, free sewing machines were handed to 30 helpless women.\n\nThe permanent solution to poverty is employment — this belief drives our self-reliance project.",
      image: "/photos/team.jpg",
      authorBn: "ফাউন্ডেশন প্রতিবেদন দল",
      authorEn: "Foundation Reporting Team",
      createdAt: new Date("2026-11-01"),
    },
  ];
  for (const p of designPosts) {
    await prisma.post.upsert({ where: { slug: p.slug }, update: {}, create: p });
  }


  await prisma.setting.upsert({
    where: { key: "seed_legacy_design_v1" },
    update: {},
    create: { key: "seed_legacy_design_v1", value: "done" },
  });

  console.log("Seed complete:", {
    activities: await prisma.activity.count(),
    posts: await prisma.post.count(),
    photos: await prisma.photo.count(),
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
