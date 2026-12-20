import type { Metadata } from "next";
import Image from "next/image";
import { getLang, t } from "@/lib/i18n";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitVolunteer } from "@/lib/actions";

export const metadata: Metadata = { title: "স্বেচ্ছাসেবক | Volunteer" };

export default async function VolunteerPage() {
  const lang = await getLang();
  const d = t(lang);
  const bn = lang === "bn";
  return (
    <>
      <PageHero title={d.volunteer} sub={bn ? "সময় দিয়ে পাশে থাকুন, মানবতার সেবায় যুক্ত হোন" : "Give your time, join in serving humanity"} />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="relative h-80 overflow-hidden rounded-[2rem] shadow-xl">
            <Image src="/photos/team.jpg" alt={d.volunteer} fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            {bn
              ? "যারা সহযোগিতা করতে পারবেন, তারা সহযোগিতা করুন। যারা সময় দিতে পারবেন, তারা স্বেচ্ছাসেবক হিসেবে পাশে থাকুন। আর যারা সরাসরি যুক্ত হতে পারবেন না, তারা অন্তত আমাদের উদ্যোগের কথা অন্যদের কাছে পৌঁছে দিন।"
              : "Those who can support, please support. Those who can give time, stand beside us as volunteers. And those who cannot join directly, please spread the word about our initiative."}
          </p>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{bn ? "স্বেচ্ছাসেবক আবেদন ফর্ম" : "Volunteer Application Form"}</h2>
          <PublicForm
            action={submitVolunteer}
            submitLabel={d.submit}
            successText={d.successVolunteer}
            fields={[
              { name: "name", label: d.name, required: true },
              { name: "phone", label: d.phone, type: "tel", required: true },
              { name: "email", label: d.email, type: "email" },
              { name: "area", label: d.area },
              { name: "interest", label: d.interest, options: Object.values(d.categories) },
              { name: "message", label: d.message, textarea: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
