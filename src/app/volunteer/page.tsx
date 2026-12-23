import type { Metadata } from "next";
import Image from "next/image";
import { getTexts } from "@/lib/get-texts";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitVolunteer } from "@/lib/actions";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageVolunteer };
}

export default async function VolunteerPage() {
  const d = await getTexts();
  return (
    <>
      <PageHero title={d.pageVolunteer} sub={d.volunteerSub} />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="relative h-80 overflow-hidden rounded-[2rem] shadow-xl">
            <Image src="/photos/team.jpg" alt={d.pageVolunteer} fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
          <p className="mt-6 text-lg leading-relaxed text-slate-700">{d.volunteerText}</p>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{d.volunteerFormHeading}</h2>
          <PublicForm
            action={submitVolunteer}
            submitLabel={d.formSubmit}
            successText={d.successVolunteer}
            errorText={d.formError}
            fields={[
              { name: "name", label: d.formName, required: true },
              { name: "phone", label: d.formPhone, type: "tel", required: true },
              { name: "email", label: d.formEmail, type: "email" },
              { name: "area", label: d.formArea },
              { name: "interest", label: d.formInterest, options: Object.values(d.categories) },
              { name: "message", label: d.formMessage, textarea: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
