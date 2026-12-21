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
    total_fund: "500000",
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

  // ---- Notices (sample — replace from Admin > নোটিশ) ----
  const notices = [
    {
      slug: "winter-clothing-2026",
      titleBn: "শীতবস্ত্র বিতরণ কর্মসূচি চলমান",
      titleEn: "Winter Clothing Distribution Ongoing",
      bodyBn: "এই শীতে অসহায় ও বয়স্ক মানুষের মাঝে কম্বল ও শীতবস্ত্র বিতরণ চলছে। সহযোগিতা করতে বিকাশে অনুদান পাঠান অথবা WhatsApp-এ যোগাযোগ করুন।",
      bodyEn: "Blanket and winter clothing distribution for helpless and elderly people is ongoing this winter. To support, donate via bKash or contact us on WhatsApp.",
      date: new Date("2026-12-18"), pinned: true,
    },
    {
      slug: "volunteer-call",
      titleBn: "স্বেচ্ছাসেবক আহ্বান",
      titleEn: "Call for Volunteers",
      bodyBn: "ফাউন্ডেশনের কার্যক্রমে স্বেচ্ছাসেবক হিসেবে যুক্ত হতে চাইলে ওয়েবসাইটের স্বেচ্ছাসেবক ফর্মটি পূরণ করুন।",
      bodyEn: "If you want to join the foundation's work as a volunteer, please fill in the volunteer form on this website.",
      date: new Date("2026-12-15"), pinned: false,
    },
    {
      slug: "website-launch",
      titleBn: "ফাউন্ডেশনের ওয়েবসাইট চালু হয়েছে",
      titleEn: "Foundation Website Launched",
      bodyBn: "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশনের অফিসিয়াল ওয়েবসাইট চালু হয়েছে। কার্যক্রম, ব্লগ ও তহবিলের হিসাব এখন এখানেই দেখা যাবে।",
      bodyEn: "The official website of Telichara Manab Kalyan Foundation is now live. Activities, blog and fund accounts can now be seen here.",
      date: new Date("2026-12-20"), pinned: false,
    },
  ];
  for (const n of notices) {
    await prisma.notice.upsert({ where: { slug: n.slug }, update: {}, create: n });
  }

  // ---- Fund projects (PLACEHOLDER amounts — replace with real figures from Admin > তহবিল) ----
  const fundProjects = [
    { slug: "winter", nameBn: "শীতবস্ত্র বিতরণ", nameEn: "Winter Clothing", allocated: 150000, spent: 120000, sortOrder: 1 },
    { slug: "food", nameBn: "খাদ্য সহায়তা", nameEn: "Food Assistance", allocated: 120000, spent: 95000, sortOrder: 2 },
    { slug: "education", nameBn: "শিক্ষা সহায়তা", nameEn: "Education Support", allocated: 100000, spent: 60000, sortOrder: 3 },
    { slug: "health", nameBn: "চিকিৎসা সহায়তা", nameEn: "Medical Support", allocated: 70000, spent: 40000, sortOrder: 4 },
    { slug: "tree", nameBn: "বৃক্ষরোপণ", nameEn: "Tree Plantation", allocated: 60000, spent: 45000, sortOrder: 5 },
  ];
  for (const f of fundProjects) {
    await prisma.fundProject.upsert({ where: { slug: f.slug }, update: {}, create: f });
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
