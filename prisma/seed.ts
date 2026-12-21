import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";
import { writeFileSync, existsSync } from "fs";
import path from "path";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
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
    console.log("Admin user created. Credentials written to ADMIN-CREDENTIALS.txt");
  }

  // ---- Settings / stats ----
  const settings: Record<string, string> = {
    stat_families: "350",
    stat_blankets: "500",
    stat_trees: "1200",
    stat_volunteers: "60",
    bkash: "01734-950655",
    whatsapp: "01734-302351",
    email: "info@telichara.org",
    address_bn: "তেলিচাড়া, বাংলাদেশ",
    address_en: "Telichara, Bangladesh",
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
  for (const p of posts) {
    await prisma.post.upsert({ where: { slug: p.slug }, update: {}, create: p });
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
  await prisma.notice.deleteMany({
    where: { slug: { in: ["winter-clothing-2026", "volunteer-call", "website-launch"] } },
  });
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
    await prisma.notice.upsert({ where: { slug: n.slug }, update: n, create: n });
  }

  // ---- Expense categories (figures from user's reference design — editable from Admin > তহবিল) ----
  // Remove the old placeholder fund projects from earlier seeds.
  await prisma.fundProject.deleteMany({
    where: { slug: { in: ["winter", "food", "education", "health", "tree"] } },
  });
  const fundProjects = [
    { slug: "direct-humanitarian", nameBn: "প্রত্যক্ষ মানবিক প্রকল্প বাস্তবায়ন (শিক্ষা, ত্রাণ ও স্বাবলম্বীকরণ)", nameEn: "Direct Humanitarian Project Implementation (Education, Relief & Self-Reliance)", allocated: 0, spent: 1638000, sortOrder: 1 },
    { slug: "emergency-medical-reserve", nameBn: "জরুরি চিকিৎসা ও ব্লাড ব্যাংক রিজার্ভ ফান্ড", nameEn: "Emergency Medical & Blood Bank Reserve Fund", allocated: 0, spent: 214500, sortOrder: 2 },
    { slug: "logistics-audit", nameBn: "মাঠপর্যায়ের লজিস্টিকস ও নিরীক্ষা ব্যবস্থাপনা", nameEn: "Field Logistics & Audit Management", allocated: 0, spent: 97500, sortOrder: 3 },
  ];
  for (const fp of fundProjects) {
    await prisma.fundProject.upsert({ where: { slug: fp.slug }, update: fp, create: fp });
  }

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
