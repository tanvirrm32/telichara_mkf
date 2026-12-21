import { cookies } from "next/headers";

export type Lang = "bn" | "en";

export async function getLang(): Promise<Lang> {
  if (process.env.STATIC_PREVIEW) return "bn";
  const store = await cookies();
  return store.get("lang")?.value === "en" ? "en" : "bn";
}

export const dict = {
  bn: {
    orgName: "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন",
    slogan: "মানুষের কল্যাণে, মানবতার পাশে",
    home: "হোম", about: "আমাদের সম্পর্কে", activities: "কার্যক্রম",
    gallery: "গ্যালারি", blog: "ব্লগ", donate: "অনুদান", contact: "যোগাযোগ",
    donateNow: "অনুদান দিন", volunteer: "স্বেচ্ছাসেবক হোন",
    heroTitle: "মানুষের কল্যাণে,", heroTitleAccent: "মানবতার পাশে",
    heroSub: "তেলিচাড়ার অসহায় মানুষের পাশে দাঁড়ানোই আমাদের অঙ্গীকার। খাদ্য, শীতবস্ত্র, শিক্ষা, চিকিৎসা ও বৃক্ষরোপণে আপনার সহযোগিতাই আমাদের শক্তি।",
    seeActivities: "আমাদের কার্যক্রম দেখুন",
    statFamilies: "পরিবার উপকৃত", statBlankets: "শীতবস্ত্র বিতরণ",
    statTrees: "গাছ রোপণ", statVolunteers: "স্বেচ্ছাসেবক",
    ourActivities: "আমাদের কার্যক্রম", latestActivities: "সাম্প্রতিক কার্যক্রম",
    latestBlog: "ব্লগ থেকে সর্বশেষ", galleryPreview: "ছবির গ্যালারি",
    viewAll: "সব দেখুন", readMore: "বিস্তারিত পড়ুন",
    searchPlaceholder: "খুঁজুন…", search: "খুঁজুন", all: "সব",
    donateBannerTitle: "আপনার ছোট অনুদান, কারও বড় আশা",
    donateBannerSub: "বিকাশে অনুদান পাঠান অথবা WhatsApp-এ যোগাযোগ করুন।",
    bkash: "বিকাশ (অনুদান)", whatsapp: "যোগাযোগ ও WhatsApp",
    quickMenu: "দ্রুত মেনু", contactUs: "যোগাযোগ করুন", rights: "সর্বস্বত্ব সংরক্ষিত",
    name: "আপনার নাম", phone: "মোবাইল নম্বর", email: "ইমেইল (ঐচ্ছিক)",
    amount: "অনুদানের পরিমাণ (টাকা)", method: "মাধ্যম", trxId: "ট্রানজেকশন আইডি (ঐচ্ছিক)",
    note: "মন্তব্য (ঐচ্ছিক)", submit: "জমা দিন", message: "আপনার বার্তা",
    subject: "বিষয়", area: "এলাকা", interest: "কোন কাজে আগ্রহী",
    successDonation: "ধন্যবাদ! আপনার অনুদানের তথ্য জমা হয়েছে। আমরা যাচাই করে নিশ্চিত করব।",
    successVolunteer: "ধন্যবাদ! আপনার স্বেচ্ছাসেবক আবেদন জমা হয়েছে। আমরা যোগাযোগ করব।",
    successMessage: "ধন্যবাদ! আপনার বার্তা পৌঁছেছে। শীঘ্রই উত্তর দেব।",
    noResults: "কোনো ফলাফল পাওয়া যায়নি।",
    noticeBoard: "নোটিশ বোর্ড", noticeBoardSub: "ফাউন্ডেশনের সর্বশেষ ঘোষণা ও নোটিশ",
    pinned: "গুরুত্বপূর্ণ",
    fundTitle: "তহবিলের হিসাব", fundSub: "স্বচ্ছতার জন্য আমাদের তহবিল ও প্রকল্পভিত্তিক খরচের হিসাব",
    totalFund: "মোট তহবিল", totalSpent: "মোট খরচ", remainingFund: "অবশিষ্ট তহবিল",
    project: "প্রকল্প", allocated: "বরাদ্দ", spent: "খরচ হয়েছে",
    categories: { food: "খাদ্য সহায়তা", winter: "শীতবস্ত্র", education: "শিক্ষা", health: "চিকিৎসা", tree: "বৃক্ষরোপণ", volunteer: "স্বেচ্ছাসেবক", other: "অন্যান্য" } as Record<string, string>,
    blogCategories: { general: "সাধারণ", announcement: "ঘোষণা", story: "আমাদের গল্প", report: "প্রতিবেদন" } as Record<string, string>,
  },
  en: {
    orgName: "Telichara Manab Kalyan Foundation",
    slogan: "For Human Welfare, Beside Humanity",
    home: "Home", about: "About Us", activities: "Activities",
    gallery: "Gallery", blog: "Blog", donate: "Donate", contact: "Contact",
    donateNow: "Donate Now", volunteer: "Become a Volunteer",
    heroTitle: "For Human Welfare,", heroTitleAccent: "Beside Humanity",
    heroSub: "Standing beside the helpless people of Telichara is our promise. Your support is our strength in food, winter clothing, education, healthcare and tree plantation.",
    seeActivities: "See Our Activities",
    statFamilies: "Families Helped", statBlankets: "Blankets Distributed",
    statTrees: "Trees Planted", statVolunteers: "Volunteers",
    ourActivities: "Our Activities", latestActivities: "Latest Activities",
    latestBlog: "Latest from the Blog", galleryPreview: "Photo Gallery",
    viewAll: "View All", readMore: "Read More",
    searchPlaceholder: "Search…", search: "Search", all: "All",
    donateBannerTitle: "Your Small Donation, Someone's Big Hope",
    donateBannerSub: "Send your donation via bKash or contact us on WhatsApp.",
    bkash: "bKash (Donation)", whatsapp: "Contact & WhatsApp",
    quickMenu: "Quick Menu", contactUs: "Contact Us", rights: "All rights reserved",
    name: "Your Name", phone: "Mobile Number", email: "Email (optional)",
    amount: "Donation Amount (BDT)", method: "Method", trxId: "Transaction ID (optional)",
    note: "Note (optional)", submit: "Submit", message: "Your Message",
    subject: "Subject", area: "Area", interest: "Area of Interest",
    successDonation: "Thank you! Your donation info has been recorded. We will verify and confirm.",
    successVolunteer: "Thank you! Your volunteer application has been submitted. We will contact you.",
    successMessage: "Thank you! Your message has been received. We will reply soon.",
    noResults: "No results found.",
    noticeBoard: "Notice Board", noticeBoardSub: "Latest announcements and notices from the foundation",
    pinned: "Important",
    fundTitle: "Fund Transparency", fundSub: "Our fund and project-wise spending, shared for transparency",
    totalFund: "Total Fund", totalSpent: "Total Spent", remainingFund: "Remaining Fund",
    project: "Project", allocated: "Allocated", spent: "Spent",
    categories: { food: "Food Assistance", winter: "Winter Clothing", education: "Education", health: "Healthcare", tree: "Tree Plantation", volunteer: "Volunteers", other: "Other" } as Record<string, string>,
    blogCategories: { general: "General", announcement: "Announcement", story: "Our Story", report: "Report" } as Record<string, string>,
  },
} as const;

export type Dict = (typeof dict)["bn"];
export function t(lang: Lang): Dict {
  return dict[lang] as Dict;
}
export function pick(lang: Lang, bn: string, en: string): string {
  return lang === "en" && en ? en : bn;
}
export function fmtDate(lang: Lang, d: Date): string {
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric", month: "long", year: "numeric",
  }).format(d);
}
export function fmtNum(lang: Lang, n: number | string): string {
  return Number(n).toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
}
