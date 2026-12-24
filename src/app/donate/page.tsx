import type { Metadata } from "next";
import { getTexts } from "@/lib/get-texts";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitDonation } from "@/lib/actions";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return { title: d.pageDonate };
}

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string }>;
}) {
  const d = await getTexts();
  const { amount } = await searchParams;
  const presetAmount =
    amount && /^\d{1,9}$/.test(amount) && Number(amount) > 0 ? amount : undefined;
  return (
    <>
      <PageHero title={d.pageDonate} sub={d.donateBannerTitle} />
      <section className="mx-auto grid max-w-6xl gap-7 px-4 py-9 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-deep">{d.donateHowHeading}</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-deep p-7 text-cream">
              <p className="font-semibold text-lime">{d.bkashLabel}</p>
              <p className="mt-1 text-4xl font-extrabold tracking-wide">{d.bkashNumber}</p>
              <p className="mt-3 text-cream/75">{d.donateBkashNote}</p>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
              <p className="font-semibold text-leaf">{d.whatsappLabel}</p>
              <p className="mt-1 text-3xl font-extrabold text-deep">{d.whatsappNumber}</p>
              <a
                href={`https://wa.me/88${d.whatsappNumber.replace(/[^0-9]/g, "")}`}
                target="_blank" rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-leaf px-6 py-3 font-bold text-white hover:brightness-110 transition"
              >
                {d.whatsappButton}
              </a>
            </div>
            <p className="leading-relaxed text-slate-600">{d.donateAppeal}</p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{d.donateFormHeading}</h2>
          <PublicForm
            action={submitDonation}
            submitLabel={d.formSubmit}
            successText={d.successDonation}
            errorText={d.formError}
            fields={[
              { name: "name", label: d.formName, required: true },
              { name: "phone", label: d.formPhone, type: "tel", required: true },
              { name: "amount", label: d.formAmount, type: "number", required: true, defaultValue: presetAmount },
              { name: "method", label: d.formMethod, options: [d.methodBkash, d.methodNagad, d.methodRocket, d.methodBank, d.methodCash] },
              { name: "trxId", label: d.formTrxId },
              { name: "note", label: d.formNote, textarea: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
