import type { Metadata } from "next";
import { getSettings } from "@/lib/db";
import { getLang, t, pick } from "@/lib/i18n";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitMessage } from "@/lib/actions";

export const metadata: Metadata = { title: "যোগাযোগ | Contact" };

export default async function ContactPage() {
  const lang = await getLang();
  const d = t(lang);
  const settings = await getSettings();
  const bn = lang === "bn";
  return (
    <>
      <PageHero title={d.contact} sub={d.slogan} />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-3xl bg-deep p-7 text-cream">
            <p className="font-semibold text-lime">{d.whatsapp}</p>
            <p className="mt-1 text-3xl font-extrabold">{settings.whatsapp}</p>
            <a href={`https://wa.me/88${(settings.whatsapp ?? "").replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer"
              className="mt-4 inline-block rounded-full bg-leaf px-6 py-3 font-bold text-white hover:brightness-110 transition">WhatsApp</a>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
            <p className="font-semibold text-leaf">{d.bkash}</p>
            <p className="mt-1 text-3xl font-extrabold text-deep">{settings.bkash}</p>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
            <p className="font-semibold text-leaf">{bn ? "ঠিকানা ও ইমেইল" : "Address & Email"}</p>
            <p className="mt-2 text-lg font-bold text-deep">{pick(lang, settings.address_bn ?? "", settings.address_en ?? "")}</p>
            <p className="text-slate-600">{settings.email}</p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{bn ? "বার্তা পাঠান" : "Send a Message"}</h2>
          <PublicForm
            action={submitMessage}
            submitLabel={d.submit}
            successText={d.successMessage}
            fields={[
              { name: "name", label: d.name, required: true },
              { name: "phone", label: d.phone, type: "tel" },
              { name: "email", label: d.email, type: "email" },
              { name: "subject", label: d.subject },
              { name: "body", label: d.message, textarea: true, required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
