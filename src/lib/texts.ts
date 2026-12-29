// Central registry of every user-visible text on the public site.
// Defaults are the current Bengali wording; values saved from
// Admin > ওয়েবসাইটের লেখা (Setting table) override them.
// `settingKey` maps a field onto a pre-existing settings key where one
// already existed (ticker, hero, stats, contact numbers, fund fiscal…),
// otherwise the value is stored under `text_<key>`.

export type TextField = {
  key: string;
  label: string;
  default: string;
  settingKey?: string;
  multiline?: boolean;
  allowEmpty?: boolean;
  image?: boolean;
  imageKeepPng?: boolean;
};

export type TextGroup = { id: string; title: string; fields: TextField[] };

const f = (
  key: string,
  label: string,
  def: string,
  extra: Partial<TextField> = {}
): TextField => ({ key, label, default: def, ...extra });

export const TEXT_GROUPS: TextGroup[] = [
  {
    id: "header",
    title: "হেডার ও মেনু",
    fields: [
      f("orgName", "প্রতিষ্ঠানের নাম", "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন"),
      f("logoImage", "লোগো ছবি", "/logo.png", { settingKey: "logo_image", image: true, imageKeepPng: true }),
      f("slogan", "স্লোগান", "মানুষের কল্যাণে, মানবতার পাশে"),
      f("navHome", "মেনু — মূলপাতা", "মূলপাতা"),
      f("navAbout", "মেনু — আমাদের সম্পর্কে", "আমাদের সম্পর্কে"),
      f("navProjects", "মেনু — প্রকল্পসমূহ", "প্রকল্পসমূহ"),
      f("navGallery", "মেনু — প্রচার ও গ্যালারি", "প্রচার ও গ্যালারি"),
      f("navBlog", "মেনু — ব্লগ", "ব্লগ"),
      f("navTransparency", "মেনু — স্বচ্ছতা ও যোগাযোগ", "স্বচ্ছতা ও যোগাযোগ"),
      f("donateNow", "অনুদান বাটনের লেখা", "অনুদান দিন"),
      f("menuLabel", "মোবাইল মেনু বাটনের নাম (স্ক্রিন রিডার)", "মেনু"),
    ],
  },
  {
    id: "ticker",
    title: "আপডেট নিউজ টিকার",
    fields: [
      f("tickerLabel", "টিকার ব্যাজের লেখা", "আপডেট নিউজঃ"),
      f(
        "tickerText",
        "টিকারে চলমান লেখা",
        "তেলিচাড়া ইউনিয়নের ৯টি ওয়ার্ডের অসহায় ও প্রবীণ শীতার্ত মানুষের জন্য ১,০০০টি উন্নতমানের কম্বল ও শীতবস্ত্র বিতরণের তালিকা প্রস্তুতির কাজ চলছে। ওয়ার্ড প্রতিনিধিদের আগামী ২০ নভেম্বরের মধ্যে যাচাইকৃত তালিকা জমা দেওয়ার অনুরোধ করা হলো।",
        { settingKey: "ticker_bn", multiline: true }
      ),
      f("whatsappWord", "টিকারে WhatsApp শব্দটি", "WhatsApp"),
    ],
  },
  {
    id: "hero",
    title: "হিরো (প্রথম অংশ ও স্লাইড)",
    fields: [
      f(
        "heroHeading",
        "হিরো বড় শিরোনাম",
        "মানবতার কল্যাণে, তেলিচাড়ার প্রতিটি পদক্ষেপে আমরা আপনার পাশে।",
        { settingKey: "hero_title_bn", multiline: true }
      ),
      f(
        "heroDescription",
        "হিরো বর্ণনা",
        "সুবিধাবঞ্চিত শিশুদের শিক্ষা নিশ্চিতকরণ, ২৪/৭ জরুরি রক্তদান ও বিনামূল্যে চিকিৎসা ক্যাম্প, দুর্যোগকালীন খাদ্য সহায়তা এবং গ্রামীণ তরুণ ও নারীদের কারিগরি প্রশিক্ষণের মাধ্যমে একটি স্বাবলম্বী তেলিচাড়া গড়তে আমরা নিরলস কাজ করছি।",
        { settingKey: "hero_sub_bn", multiline: true }
      ),
      f("heroCtaDonate", "হিরো অনুদান বাটন", "পাশে দাঁড়ান (দান করুন)"),
      f("seeActivities", "হিরো কার্যক্রম বাটন", "আমাদের কার্যক্রম দেখুন"),
      f("heroNote", "বাটনের নিচের ছোট লেখা", "বিকাশ ও নগদে তাৎক্ষণিক অনুদান দেওয়ার ব্যবস্থা রয়েছে"),
      f("slidePrefix", "স্লাইড ক্যাপশনের শুরু (নম্বরের আগে)", "মাঠপর্যায়ের চিত্র"),
      f("slide1Image", "স্লাইড ১ — ছবি", "/photos/blanket_gather.jpg", { settingKey: "hero_image", image: true }),
      f("slide1Caption", "স্লাইড ১ — ক্যাপশন", "শীতবস্ত্র বিতরণ কর্মসূচি - ২০২৬"),
      f("slide1Quote", "স্লাইড ১ — উক্তি", "শীতার্ত অসহায় মানুষের হাতে উষ্ণ কম্বল ও শীতবস্ত্র পৌঁছে দিয়ে আমরা তাদের পাশে দাঁড়াচ্ছি", { multiline: true }),
      f("slide2Image", "স্লাইড ২ — ছবি", "/photos/blanket_elder.jpg", { image: true }),
      f("slide2Caption", "স্লাইড ২ — ক্যাপশন", "প্রবীণদের পাশে আমরা"),
      f("slide2Quote", "স্লাইড ২ — উক্তি", "বয়স্ক ও অসহায় প্রবীণদের মুখে হাসি ফোটানোই আমাদের সবচেয়ে বড় প্রাপ্তি", { multiline: true }),
      f("slide3Image", "স্লাইড ৩ — ছবি", "/photos/food.jpg", { image: true }),
      f("slide3Caption", "স্লাইড ৩ — ক্যাপশন", "খাদ্য সহায়তা কার্যক্রম"),
      f("slide3Quote", "স্লাইড ৩ — উক্তি", "দুর্গত ও অসহায় পরিবারের দোরগোড়ায় খাদ্যসামগ্রী পৌঁছে দেওয়া হচ্ছে", { multiline: true }),
      f("slide4Image", "স্লাইড ৪ — ছবি", "/photos/tree_group.jpg", { image: true }),
      f("slide4Caption", "স্লাইড ৪ — ক্যাপশন", "বৃক্ষরোপণ কর্মসূচি"),
      f("slide4Quote", "স্লাইড ৪ — উক্তি", "সবুজ তেলিচাড়া গড়তে আমরা রোপণ করছি হাজারো গাছ, আগামী প্রজন্মের জন্য", { multiline: true }),
      f("slide5Image", "স্লাইড ৫ — ছবি", "/photos/group.jpg", { image: true }),
      f("slide5Caption", "স্লাইড ৫ — ক্যাপশন", "আমাদের স্বেচ্ছাসেবী দল"),
      f("slide5Quote", "স্লাইড ৫ — উক্তি", "তরুণ স্বেচ্ছাসেবীদের অক্লান্ত পরিশ্রমেই এগিয়ে চলেছে মানবতার এই যাত্রা", { multiline: true }),
    ],
  },
  {
    id: "stats",
    title: "হিসাবের কার্ড (পরিসংখ্যান)",
    fields: [
      f("statsHeading", "বিভাগের শিরোনাম", "সম্মিলিত প্রচেষ্টায় বদলে যাওয়া জীবনের হিসাব"),
      f("stat1Value", "কার্ড ১ — সংখ্যা", "5420", { settingKey: "stat1_value" }),
      f("stat1Label", "কার্ড ১ — লেবেল", "উপকৃত মানুষ ও পরিবার", { settingKey: "stat1_label_bn" }),
      f("stat1Sub", "কার্ড ১ — ছোট লেখা", "২০২৬ থেকে শুরু", { settingKey: "stat1_sub_bn", allowEmpty: true }),
      f("stat2Value", "কার্ড ২ — সংখ্যা", "24", { settingKey: "stat2_value" }),
      f("stat2Label", "কার্ড ২ — লেবেল", "সফল মানবিক প্রকল্প", { settingKey: "stat2_label_bn" }),
      f("stat2Sub", "কার্ড ২ — ছোট লেখা", "", { settingKey: "stat2_sub_bn", allowEmpty: true }),
      f("stat3Value", "কার্ড ৩ — সংখ্যা", "145", { settingKey: "stat3_value" }),
      f("stat3Label", "কার্ড ৩ — লেবেল", "সক্রিয় স্বেচ্ছাসেবী ও প্রবাসী সদস্য", { settingKey: "stat3_label_bn" }),
      f("stat3Sub", "কার্ড ৩ — ছোট লেখা", "স্থানীয় তরুণ ও প্রবাসী উপদেষ্টা পরিষদ", { settingKey: "stat3_sub_bn", allowEmpty: true }),
      f("stat4Value", "কার্ড ৪ — সংখ্যা", "1280", { settingKey: "stat4_value" }),
      f("stat4Label", "কার্ড ৪ — লেবেল", "গাছ রোপণ", { settingKey: "stat4_label_bn" }),
      f("stat4Sub", "কার্ড ৪ — ছোট লেখা", "পরিবেশ রক্ষার্থে আমাদের ক্ষুদ্র প্রচেষ্টা", { settingKey: "stat4_sub_bn", allowEmpty: true }),
    ],
  },
  {
    id: "fund",
    title: "আয়-ব্যয়ের হিসাব কার্ড",
    fields: [
      f("fundKicker", "কার্ডের উপরের ছোট লেখা", "আর্থিক স্বচ্ছতা ও হিসাব বিবরণী"),
      f("fundFiscal", "অর্থবছর", "অর্থবছর ২০২৫-২০২৬", { settingKey: "fund_fiscal_bn" }),
      f("fundHeading", "কার্ডের শিরোনাম", "টোটাল আয়-ব্যয়ের হিসাব"),
      f("downloadCsv", "CSV ডাউনলোড বাটন", "হিসাব ডাউনলোড (CSV)"),
      f("totalIncome", "মোট আয়ের লেবেল", "মোট সংগৃহীত আয়"),
      f("incomeNote", "মোট আয়ের নিচের লেখা", "সাধারণ অনুদান, যাকাত ও প্রবাসী তহবিল"),
      f("totalExpense", "মোট ব্যয়ের লেবেল", "মোট প্রকল্প ব্যয়"),
      f("expenseNote", "শতাংশের পরের লেখা", "প্রত্যক্ষ মানবিক প্রকল্পে ব্যয়িত"),
      f("ongoingCollected", "চলমান প্রকল্পের লেবেল ({n} = প্রকল্পের সংখ্যা)", "চলমান {n}টি প্রকল্পে সংগৃহীত"),
      f("targetLabel", "লক্ষ্যমাত্রার লেবেল", "লক্ষ্যমাত্রা"),
      f("expenseBreakdown", "খাতওয়ারী ব্যয়ের শিরোনাম", "খাতওয়ারী ব্যয়ের বিবরণী"),
      f("percentAmount", "ডানদিকের ছোট লেখা", "শতাংশ ও টাকার পরিমাণ"),
      f("fundAuditor", "নিরীক্ষক (CSV ফাইলে)", "রহমান অ্যান্ড কোং (CA)", { settingKey: "fund_auditor_bn" }),
      f("fundReg", "সমাজসেবা নিবন্ধন নম্বর (CSV ফাইলে)", "ঢ-০৯৪৮২", { settingKey: "fund_reg_bn" }),
    ],
  },
  {
    id: "notice",
    title: "নোটিশ বোর্ড কার্ড",
    fields: [
      f("noticeKicker", "কার্ডের উপরের ছোট লেখা", "ফাউন্ডেশন ঘোষণা ও আপডেট"),
      f("noticeHeading", "কার্ডের শিরোনাম", "নোটিশ বোর্ড"),
      f("totalNotices", "মোট নোটিশের লেখা ({n} = সংখ্যা)", "মোট {n}টি নোটিশ"),
      f("expand", "বিস্তারিত খোলার লেখা", "বিস্তারিত দেখুন"),
      f("collapse", "সংক্ষেপ করার লেখা", "সংক্ষেপ করুন"),
      f("pinned", "গুরুত্বপূর্ণ নোটিশের ব্যাজ", "গুরুত্বপূর্ণ"),
    ],
  },
  {
    id: "projects",
    title: "প্রকল্প বিভাগ ও ক্যাটাগরি",
    fields: [
      f("projectsHeading", "বিভাগের শিরোনাম", "প্রকল্প ব্যবস্থাপনা"),
      f(
        "projectsSub",
        "বিভাগের বর্ণনা",
        "তেলিচাড়ায় শিক্ষা, স্বাস্থ্যসেবা, খাদ্য নিরাপত্তা ও স্বাবলম্বীকরণে আমাদের চলমান প্রকল্পসমূহের তহবিল অগ্রগতি, ইউনিট বাজেট ও প্রভাবের প্রমাণ।",
        { multiline: true }
      ),
      f("allProjects", "সব প্রকল্প ট্যাব", "সব প্রকল্প"),
      f("projectCatLabel", "কার্ডে ক্যাটাগরির লেবেল", "নির্বাচিত প্রকল্প ক্যাটাগরি"),
      f("beneficiariesLabel", "উপকারভোগী লেবেল", "উপকারভোগী"),
      f("ongoingLabel", "চলমান লেবেল", "চলমান"),
      f("viewProject", "বিস্তারিত দেখার লিংক", "প্রকল্পের বিস্তারিত দেখুন"),
      f("prevProject", "আগের প্রকল্প বাটনের নাম (স্ক্রিন রিডার)", "আগের প্রকল্প"),
      f("nextProject", "পরের প্রকল্প বাটনের নাম (স্ক্রিন রিডার)", "পরের প্রকল্প"),
      f("catEducationRelief", "প্রকল্প ক্যাটাগরি — শিক্ষা ও ত্রাণ", "শিক্ষা ও ত্রাণ"),
      f("catHealthCare", "প্রকল্প ক্যাটাগরি — চিকিৎসা ও স্বাস্থ্যসেবা", "চিকিৎসা ও স্বাস্থ্যসেবা"),
      f("catFoodHousing", "প্রকল্প ক্যাটাগরি — খাদ্য ও আবাসন", "খাদ্য ও আবাসন"),
      f("catSelfReliance", "প্রকল্প ক্যাটাগরি — স্বাবলম্বীকরণ", "স্বাবলম্বীকরণ"),
      f("catFood", "কার্যক্রম ক্যাটাগরি — খাদ্য সহায়তা", "খাদ্য সহায়তা"),
      f("catWinter", "কার্যক্রম ক্যাটাগরি — শীতবস্ত্র", "শীতবস্ত্র"),
      f("catEducation", "কার্যক্রম ক্যাটাগরি — শিক্ষা", "শিক্ষা"),
      f("catHealth", "কার্যক্রম ক্যাটাগরি — চিকিৎসা", "চিকিৎসা"),
      f("catTree", "কার্যক্রম ক্যাটাগরি — বৃক্ষরোপণ", "বৃক্ষরোপণ"),
      f("catVolunteer", "কার্যক্রম ক্যাটাগরি — স্বেচ্ছাসেবক", "স্বেচ্ছাসেবক"),
      f("catOther", "কার্যক্রম ক্যাটাগরি — অন্যান্য", "অন্যান্য"),
    ],
  },
  {
    id: "blog",
    title: "ব্লগ বিভাগ ও ক্যাটাগরি",
    fields: [
      f("blogKicker", "বিভাগের উপরের ছোট লেখা", "ফাউন্ডেশন ব্লগ ও মাঠপর্যায়ের প্রতিবেদন"),
      f("blogHeading", "বিভাগের শিরোনাম", "সাম্প্রতিক ব্লগ পোস্টসমূহ"),
      f("blogSub", "বিভাগের বর্ণনা", "তেলিচাড়ায় আমাদের মানবিক কার্যক্রম, সফল উদ্যোগ ও স্বচ্ছতামূলক নিয়মিত ব্লগ পোস্ট।", { multiline: true }),
      f("allBlogPosts", "সব পোস্ট বাটন", "সকল ব্লগ পোস্ট"),
      f("readFull", "পূর্ণরূপ পড়ার লিংক", "পূর্ণরূপ পড়ুন"),
      f("shareBlog", "শেয়ার বাটন", "ব্লগ শেয়ার"),
      f("shareCopied", "লিংক কপি হলে যা দেখাবে", "✓ লিংক কপি হয়েছে"),
      f("blogCatGeneral", "ব্লগ ক্যাটাগরি — সাধারণ", "সাধারণ"),
      f("blogCatAnnouncement", "ব্লগ ক্যাটাগরি — ঘোষণা", "ঘোষণা"),
      f("blogCatStory", "ব্লগ ক্যাটাগরি — আমাদের গল্প", "আমাদের গল্প"),
      f("blogCatReport", "ব্লগ ক্যাটাগরি — প্রতিবেদন", "প্রতিবেদন"),
      f("blogCatEducation", "ব্লগ ক্যাটাগরি — শিক্ষা ও বৃত্তি", "শিক্ষা ও বৃত্তি"),
      f("blogCatHealth", "ব্লগ ক্যাটাগরি — চিকিৎসা ও স্বাস্থ্যসেবা", "চিকিৎসা ও স্বাস্থ্যসেবা"),
      f("blogCatSelfReliance", "ব্লগ ক্যাটাগরি — স্বাবলম্বীকরণ ও প্রশিক্ষণ", "স্বাবলম্বীকরণ ও প্রশিক্ষণ"),
    ],
  },
  {
    id: "cta",
    title: "অনুদান প্যানেল",
    fields: [
      f("donateBannerTitle", "প্যানেলের শিরোনাম", "আপনার ছোট অনুদান, কারও বড় আশা"),
      f("donateBannerSub", "প্যানেলের বর্ণনা", "বিকাশে অনুদান পাঠান অথবা WhatsApp-এ যোগাযোগ করুন।"),
      f("bkashLabel", "বিকাশ লেবেল", "বিকাশ (অনুদান)"),
      f("whatsappLabel", "WhatsApp লেবেল", "যোগাযোগ ও WhatsApp"),
      f("donateAmountLabel", "পরিমাণ বেছে নেওয়ার লেবেল", "অনুদানের পরিমাণ বেছে নিন"),
      f("donateCopyLabel", "নম্বর কপি বাটন", "নম্বর কপি করুন"),
      f("donateCopiedLabel", "কপি হলে যা দেখাবে", "কপি হয়েছে ✓"),
      f("donateChatLabel", "WhatsApp চ্যাট বাটন", "মেসেজ করুন"),
      f("donateUrl", "অনুদান বাটনের লিঙ্ক (ক্লিক করলে এই ঠিকানায় যাবে)", "https://telichara-manob-kollan-fuondetion.netlify.app/"),
    ],
  },
  {
    id: "footer",
    title: "ফুটার, যোগাযোগ ও নিউজলেটার",
    fields: [
      f(
        "footerDesc",
        "ফুটারে প্রতিষ্ঠানের বর্ণনা",
        "একটি অরাজনৈতিক, অলাভজনক ও সম্পূর্ণ স্বেচ্ছাসেবী সামাজিক উন্নয়ন সংস্থা। শিক্ষা, স্বাস্থ্য, দারিদ্র্য বিমোচন ও মানবিক সহায়তার মাধ্যমে একটি আলোকিত সমাজ গড়তে প্রতিশ্রুতিবদ্ধ।",
        { multiline: true }
      ),
      f("footerReg", "নিবন্ধনের লাইন", "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার সমাজসেবা অধিদপ্তর নিবন্ধন নং: ঢ-০৯৪৮২"),
      f("footerTerm", "কমিটির মেয়াদের লাইন", "কার্যনির্বাহী কমিটির মেয়াদ: ২০২৬-২০২৯ · তেলিচাড়া, বাংলাদেশ"),
      f("footerPages", "পাতার তালিকার শিরোনাম", "সকল পাতা"),
      f("footerBank", "ব্যাংক ও যোগাযোগের শিরোনাম", "অফিসিয়াল ব্যাংক ও যোগাযোগ"),
      f("footerBankNote", "ব্যাংক অ্যাকাউন্টের নোট", "ব্যাংক অ্যাকাউন্ট খোলার সাথে সাথে আপডেট করা হবে"),
      f("emailLabel", "ইমেইল লেবেল", "ইমেইল"),
      f("newsletterHeading", "নিউজলেটারের শিরোনাম", "মাসিক কার্যক্রম ও হিসাব আপডেট"),
      f("newsletterText", "নিউজলেটারের বর্ণনা", "প্রতি মাসের ত্রাণ ও শিক্ষা কার্যক্রমের ছবিসহ আর্থিক প্রতিবেদন ইমেইলে পেতে সাবস্ক্রাইব করুন।", { multiline: true }),
      f("newsletterPlaceholder", "ইমেইল ঘরের লেখা", "আপনার ইমেইল ঠিকানা"),
      f("newsletterButton", "নিউজলেটার বাটন", "আপডেট পেতে যুক্ত হোন"),
      f("newsletterSuccess", "নিউজলেটার সফল বার্তা", "ধন্যবাদ! আপনি সফলভাবে যুক্ত হয়েছেন।"),
      f("newsletterError", "নিউজলেটার ভুল বার্তা", "সঠিক ইমেইল ঠিকানা দিন।"),
      f("copyrightLine", "কপিরাইট লাইন ({year} = বছর)", "© {year} তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন। সর্বস্বত্ব সংরক্ষিত।"),
      f("bkashNumber", "বিকাশ নম্বর", "01734-950655", { settingKey: "bkash" }),
      f("whatsappNumber", "WhatsApp নম্বর", "01734-302351", { settingKey: "whatsapp" }),
      f("emailAddress", "ইমেইল ঠিকানা", "info@telicharamkf.org", { settingKey: "email" }),
      f("address", "ঠিকানা", "তেলিচাড়া, বোয়ালিয়া, কটিয়াদী, কিশোরগঞ্জ", { settingKey: "address_bn" }),
    ],
  },
  {
    id: "pages",
    title: "ভেতরের পাতাসমূহ",
    fields: [
      f("pageAbout", "আমাদের সম্পর্কে পাতার শিরোনাম", "আমাদের সম্পর্কে"),
      f("pageActivities", "কার্যক্রম পাতার শিরোনাম", "কার্যক্রম"),
      f("pageGallery", "গ্যালারি পাতার শিরোনাম", "গ্যালারি"),
      f("pageBlog", "ব্লগ পাতার শিরোনাম", "ব্লগ"),
      f("pageDonate", "অনুদান পাতার শিরোনাম", "অনুদান"),
      f("pageVolunteer", "স্বেচ্ছাসেবক পাতার শিরোনাম", "স্বেচ্ছাসেবক হোন"),
      f("pageContact", "যোগাযোগ পাতার শিরোনাম", "যোগাযোগ"),
      f("aboutStoryHeading", "আমাদের গল্প — শিরোনাম", "আমাদের গল্প"),
      f(
        "aboutStory1",
        "আমাদের গল্প — প্রথম অনুচ্ছেদ",
        "আমাদের সবারই একটা পরিচয় আছে, একটা শেকড় আছে। তেলিচাড়া আমাদের সেই আপন ঠিকানা। এই ভাবনা থেকেই শুরু হয়েছিল তেলিচাড়া মানব কল্যাণ ফাউন্ডেশনের পথচলা — একটি অরাজনৈতিক, মানবিক ও স্বেচ্ছাসেবী উদ্যোগ।",
        { multiline: true }
      ),
      f(
        "aboutStory2",
        "আমাদের গল্প — দ্বিতীয় অনুচ্ছেদ",
        "আমাদের উদ্দেশ্য খুব সহজ — আশপাশে এমন কেউ যেন অসহায় অবস্থায় না থাকে, যার পাশে দাঁড়ানোর মতো কেউ নেই। সততা, আন্তরিকতা ও স্বচ্ছতার সঙ্গে আমরা মানুষের কল্যাণে কাজ করে যেতে চাই।",
        { multiline: true }
      ),
      f("aboutGoalsHeading", "আমাদের লক্ষ্য — শিরোনাম", "আমাদের লক্ষ্য"),
      f("goal1", "লক্ষ্য ১", "অসহায় ও নিম্ন-আয়ের পরিবারের জন্য নিয়মিত সহায়তা"),
      f("goal2", "লক্ষ্য ২", "দরিদ্র ও মেধাবী শিক্ষার্থীদের পাশে দাঁড়ানো"),
      f("goal3", "লক্ষ্য ৩", "বিনামূল্যে চিকিৎসাসেবা ও স্বাস্থ্য সচেতনতা"),
      f("goal4", "লক্ষ্য ৪", "বৃক্ষরোপণ ও পরিবেশ রক্ষা"),
      f("goal5", "লক্ষ্য ৫", "তরুণদের স্বেচ্ছাসেবামূলক কাজে যুক্ত করা"),
      f("goal6", "লক্ষ্য ৬", "অসহায় মানুষকে আত্মনির্ভরশীল করে তোলা"),
      f("donateHowHeading", "অনুদান পাতা — মাধ্যমের শিরোনাম", "অনুদান পাঠানোর মাধ্যম"),
      f("donateBkashNote", "অনুদান পাতা — বিকাশের নোট", "বিকাশে টাকা পাঠিয়ে নিচের ফর্মে তথ্য জমা দিন, আমরা যাচাই করে নিশ্চিত করব।", { multiline: true }),
      f(
        "donateAppeal",
        "অনুদান পাতা — আবেদনের লেখা",
        "আপনার একটি ছোট অনুদান হয়তো কোনো শিক্ষার্থীর পড়াশোনায় কাজে আসবে, কোনো অসহায় পরিবারের খাবারের ব্যবস্থা করবে, কিংবা অসুস্থ কোনো মানুষের চিকিৎসার পথ সহজ করবে।",
        { multiline: true }
      ),
      f("donateFormHeading", "অনুদান ফর্মের শিরোনাম", "অনুদানের তথ্য জমা দিন"),
      f("whatsappButton", "WhatsApp বাটনের লেখা", "WhatsApp"),
      f("volunteerSub", "স্বেচ্ছাসেবক পাতার উপশিরোনাম", "সময় দিয়ে পাশে থাকুন, মানবতার সেবায় যুক্ত হোন"),
      f(
        "volunteerText",
        "স্বেচ্ছাসেবক পাতার লেখা",
        "যারা সহযোগিতা করতে পারবেন, তারা সহযোগিতা করুন। যারা সময় দিতে পারবেন, তারা স্বেচ্ছাসেবক হিসেবে পাশে থাকুন। আর যারা সরাসরি যুক্ত হতে পারবেন না, তারা অন্তত আমাদের উদ্যোগের কথা অন্যদের কাছে পৌঁছে দিন।",
        { multiline: true }
      ),
      f("volunteerFormHeading", "স্বেচ্ছাসেবক ফর্মের শিরোনাম", "স্বেচ্ছাসেবক আবেদন ফর্ম"),
      f("contactAddressHeading", "যোগাযোগ পাতা — ঠিকানার শিরোনাম", "ঠিকানা ও ইমেইল"),
      f("contactFormHeading", "বার্তা ফর্মের শিরোনাম", "বার্তা পাঠান"),
      f("latestActivities", "সাম্প্রতিক কার্যক্রম শিরোনাম", "সাম্প্রতিক কার্যক্রম"),
      f("latestBlog", "সাম্প্রতিক ব্লগ শিরোনাম", "ব্লগ থেকে সর্বশেষ"),
      f("readMore", "বিস্তারিত পড়ার লিংক", "বিস্তারিত পড়ুন"),
    ],
  },
  {
    id: "forms",
    title: "ফর্ম ও সাধারণ লেখা",
    fields: [
      f("formName", "ফর্ম — আপনার নাম", "আপনার নাম"),
      f("formPhone", "ফর্ম — মোবাইল নম্বর", "মোবাইল নম্বর"),
      f("formEmail", "ফর্ম — ইমেইল", "ইমেইল (ঐচ্ছিক)"),
      f("formAmount", "ফর্ম — অনুদানের পরিমাণ", "অনুদানের পরিমাণ (টাকা)"),
      f("formMethod", "ফর্ম — মাধ্যম", "মাধ্যম"),
      f("methodBkash", "মাধ্যম — বিকাশ", "বিকাশ"),
      f("methodNagad", "মাধ্যম — নগদ", "নগদ"),
      f("methodRocket", "মাধ্যম — রকেট", "রকেট"),
      f("methodBank", "মাধ্যম — ব্যাংক", "ব্যাংক"),
      f("methodCash", "মাধ্যম — হাতে নগদ", "হাতে নগদ"),
      f("formTrxId", "ফর্ম — ট্রানজেকশন আইডি", "ট্রানজেকশন আইডি (ঐচ্ছিক)"),
      f("formNote", "ফর্ম — মন্তব্য", "মন্তব্য (ঐচ্ছিক)"),
      f("formMessage", "ফর্ম — আপনার বার্তা", "আপনার বার্তা"),
      f("formSubject", "ফর্ম — বিষয়", "বিষয়"),
      f("formArea", "ফর্ম — এলাকা", "এলাকা"),
      f("formInterest", "ফর্ম — কোন কাজে আগ্রহী", "কোন কাজে আগ্রহী"),
      f("formSubmit", "ফর্ম জমা বাটন", "জমা দিন"),
      f("formError", "ফর্ম ভুল হলে বার্তা", "আবশ্যক তথ্যগুলো সঠিকভাবে পূরণ করুন।"),
      f("successDonation", "অনুদান সফল বার্তা", "ধন্যবাদ! আপনার অনুদানের তথ্য জমা হয়েছে। আমরা যাচাই করে নিশ্চিত করব।", { multiline: true }),
      f("successVolunteer", "স্বেচ্ছাসেবক সফল বার্তা", "ধন্যবাদ! আপনার স্বেচ্ছাসেবক আবেদন জমা হয়েছে। আমরা যোগাযোগ করব।", { multiline: true }),
      f("successMessage", "বার্তা সফল বার্তা", "ধন্যবাদ! আপনার বার্তা পৌঁছেছে। শীঘ্রই উত্তর দেব।", { multiline: true }),
      f("searchPlaceholder", "খোঁজার ঘরের লেখা", "খুঁজুন…"),
      f("searchButton", "খোঁজার বাটন", "খুঁজুন"),
      f("allLabel", "সব (ফিল্টার)", "সব"),
      f("noResults", "ফলাফল না পেলে লেখা", "কোনো ফলাফল পাওয়া যায়নি।"),
    ],
  },
  {
    id: "meta",
    title: "ব্রাউজার টাইটেল ও ৪০৪ পাতা",
    fields: [
      f("metaTitle", "ওয়েবসাইটের টাইটেল (ব্রাউজার ট্যাব)", "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন"),
      f(
        "metaDescription",
        "ওয়েবসাইটের বিবরণ (গুগল/শেয়ারে)",
        "মানুষের কল্যাণে, মানবতার পাশে — খাদ্য সহায়তা, শীতবস্ত্র, শিক্ষা, চিকিৎসা ও বৃক্ষরোপণে তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন।",
        { multiline: true }
      ),
      f("ogTitle", "শেয়ার টাইটেল", "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন"),
      f("ogDescription", "শেয়ার বিবরণ", "মানুষের কল্যাণে, মানবতার পাশে"),
      f("notFoundHeading", "৪০৪ পাতার শিরোনাম", "পাতাটি পাওয়া যায়নি"),
      f("notFoundText", "৪০৪ পাতার লেখা", "আপনি যে পাতাটি খুঁজছেন, সেটি হয়তো সরিয়ে ফেলা হয়েছে অথবা ঠিকানাটি ভুল।"),
      f("notFoundButton", "৪০৪ পাতার বাটন", "মূলপাতায় ফিরে যান"),
    ],
  },
];

export const TEXT_FIELDS: TextField[] = TEXT_GROUPS.flatMap((g) => g.fields);

export function settingKeyOf(field: TextField): string {
  return field.settingKey ?? `text_${field.key}`;
}

export type Texts = Record<string, string> & {
  categories: Record<string, string>;
  projectCategories: Record<string, string>;
  blogCategories: Record<string, string>;
};

export function buildTexts(values: Record<string, string>): Texts {
  const out: Record<string, string> = {};
  for (const field of TEXT_FIELDS) {
    const saved = values[settingKeyOf(field)];
    out[field.key] =
      saved !== undefined && (saved !== "" || field.allowEmpty) ? saved : field.default;
  }
  const t = out as Texts;
  t.projectCategories = {
    education_relief: out.catEducationRelief,
    health_care: out.catHealthCare,
    food_housing: out.catFoodHousing,
    self_reliance: out.catSelfReliance,
  };
  t.categories = {
    food: out.catFood,
    winter: out.catWinter,
    education: out.catEducation,
    health: out.catHealth,
    tree: out.catTree,
    volunteer: out.catVolunteer,
    other: out.catOther,
    ...t.projectCategories,
  };
  t.blogCategories = {
    general: out.blogCatGeneral,
    announcement: out.blogCatAnnouncement,
    story: out.blogCatStory,
    report: out.blogCatReport,
    education: out.blogCatEducation,
    health: out.blogCatHealth,
    self_reliance: out.blogCatSelfReliance,
  };
  return t;
}

export const DEFAULT_TEXTS: Texts = buildTexts({});
