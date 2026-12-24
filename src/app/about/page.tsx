import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTexts } from "@/lib/get-texts";
import { PageHero } from "@/components/Cards";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageAbout };
}

export default async function AboutPage() {
  const d = await getTexts();
  const goals = [d.goal1, d.goal2, d.goal3, d.goal4, d.goal5, d.goal6];
  return (
    <>
      <PageHero title={d.pageAbout} sub={d.slogan} />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid items-center gap-7 md:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-3xl shadow-xl">
            <Image src="/photos/group.jpg" alt={d.orgName} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-deep">{d.aboutStoryHeading}</h2>
            <p className="mt-4 leading-relaxed text-slate-700">{d.aboutStory1}</p>
            <p className="mt-4 leading-relaxed text-slate-700">{d.aboutStory2}</p>
          </div>
        </div>

        <h2 className="mt-10 text-3xl font-extrabold text-deep">{d.aboutGoalsHeading}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {goals.map((g, i) => (
            <div key={g} className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-md shadow-deep/5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime font-extrabold text-deep-2">
                {["১","২","৩","৪","৫","৬"][i]}
              </span>
              <p className="font-semibold text-deep leading-relaxed">{g}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-3xl">
            <Image src="/photos/meeting.jpg" alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
          <div className="relative h-64 overflow-hidden rounded-3xl">
            <Image src="/photos/team.jpg" alt="" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
          </div>
        </div>

        <div className="mt-9 rounded-[2rem] bg-deep px-6 py-8 text-center">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-cream">{d.donateBannerTitle}</h3>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href={d.donateUrl} className="rounded-full bg-gold px-8 py-3.5 font-extrabold text-deep-2 hover:brightness-110 transition">{d.donateNow}</Link>
            <Link href="/volunteer" className="rounded-full border-2 border-lime px-8 py-3.5 font-bold text-lime hover:bg-lime hover:text-deep-2 transition">{d.pageVolunteer}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
