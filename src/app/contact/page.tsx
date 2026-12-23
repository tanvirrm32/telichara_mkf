import type { Metadata } from "next";
import { getTexts } from "@/lib/get-texts";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitMessage } from "@/lib/actions";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageContact };
}

export default async function ContactPage() {
  const d = await getTexts();
  return (
    <>
      <PageHero title={d.pageContact} sub={d.slogan} />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-3xl bg-deep p-7 text-cream">
            <p className="font-semibold text-lime">{d.whatsappLabel}</p>
            <p className="mt-1 text-3xl font-extrabold">{d.whatsappNumber}</p>
            <a href={`https://wa.me/88${d.whatsappNumber.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer"
              className="mt-4 inline-block rounded-full bg-leaf px-6 py-3 font-bold text-white hover:brightness-110 transition">{d.whatsappButton}</a>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
            <p className="font-semibold text-leaf">{d.bkashLabel}</p>
            <p className="mt-1 text-3xl font-extrabold text-deep">{d.bkashNumber}</p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
            <p className="font-semibold text-leaf">{d.contactAddressHeading}</p>
            <p className="mt-2 text-lg font-bold text-deep">{d.address}</p>
            <p className="text-slate-600">{d.emailAddress}</p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{d.contactFormHeading}</h2>
          <PublicForm
            action={submitMessage}
            submitLabel={d.formSubmit}
            successText={d.successMessage}
            errorText={d.formError}
            fields={[
              { name: "name", label: d.formName, required: true },
              { name: "phone", label: d.formPhone, type: "tel" },
              { name: "email", label: d.formEmail, type: "email" },
              { name: "subject", label: d.formSubject },
              { name: "body", label: d.formMessage, textarea: true, required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
