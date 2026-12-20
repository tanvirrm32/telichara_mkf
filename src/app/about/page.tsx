import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLang, t } from "@/lib/i18n";
import { PageHero } from "@/components/Cards";

export const metadata: Metadata = { title: "আমাদের সম্পর্কে | About Us" };

export default async function AboutPage() {
  const lang = await getLang();
  const d = t(lang);
  const bn = lang === "bn";
  const goals = bn
    ? ["অসহায় ও নিম্ন-আয়ের পরিবারের জন্য নিয়মিত সহায়তা", "দরিদ্র ও মেধাবী শিক্ষার্থীদের পাশে দাঁড়ানো", "বিনামূল্যে চিকিৎসাসেবা ও স্বাস্থ্য সচেতনতা", "বৃক্ষরোপণ ও পরিবেশ রক্ষা", "তরুণদের স্বেচ্ছাসেবামূলক কাজে যুক্ত করা", "অসহায় মানুষকে আত্মনির্ভরশীল করে তোলা"]
    : ["Regular support for helpless and low-income families", "Standing beside poor and meritorious students", "Free medical care and health awareness", "Tree plantation and environmental protection", "Engaging youth in volunteer work", "Making helpless people self-reliant"];
  return (
    <>
      <PageHero title={d.about} sub={d.slogan} />
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl">
            <Image src="/photos/group.jpg" alt={d.orgName} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-deep">{bn ? "আমাদের গল্প" : "Our Story"}</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              {bn
                ? "আমাদের সবারই একটা পরিচয় আছে, একটা শেকড় আছে। তেলিচাড়া আমাদের সেই আপন ঠিকানা। এই ভাবনা থেকেই শুরু হয়েছিল তেলিচাড়া মানব কল্যাণ ফাউন্ডেশনের পথচলা — একটি অরাজনৈতিক, মানবিক ও স্বেচ্ছাসেবী উদ্যোগ।"
                : "We all have an identity, a root. Telichara is that own address of ours. From this thought began the journey of Telichara Manab Kalyan Foundation — a non-political, humanitarian and voluntary initiative."}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              {bn
                ? "আমাদের উদ্দেশ্য খুব সহজ — আশপাশে এমন কেউ যেন অসহায় অবস্থায় না থাকে, যার পাশে দাঁড়ানোর মতো কেউ নেই। সততা, আন্তরিকতা ও স্বচ্ছতার সঙ্গে আমরা মানুষের কল্যাণে কাজ করে যেতে চাই।"
                : "Our goal is simple — no one around us should remain helpless with nobody to stand beside them. With honesty, sincerity and transparency, we want to keep working for human welfare."}
            </p>
          </div>
        </div>

        <h2 className="mt-16 text-3xl font-extrabold text-deep">{bn ? "আমাদের লক্ষ্য" : "Our Goals"}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {goals.map((g, i) => (
            <div key={g} className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-md shadow-deep/5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime font-extrabold text-deep-2">
                {bn ? ["১","২","৩","৪","৫","৬"][i] : i + 1}
              </span>
              <p className="font-semibold text-deep leading-relaxed">{g}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-3xl">
            <Image src="/photos/meeting.jpg" alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div className="relative h-64 overflow-hidden rounded-3xl">
            <Image src="/photos/team.jpg" alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
        </div>

        <div className="mt-14 rounded-[2rem] bg-deep px-6 py-12 text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-cream">{d.donateBannerTitle}</h3>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/donate" className="rounded-full bg-gold px-8 py-3.5 font-extrabold text-deep-2 hover:brightness-110 transition">{d.donateNow}</Link>
            <Link href="/volunteer" className="rounded-full border-2 border-lime px-8 py-3.5 font-bold text-lime hover:bg-lime hover:text-deep-2 transition">{d.volunteer}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
