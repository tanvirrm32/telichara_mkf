import type { Metadata } from "next";
import { getSettings } from "@/lib/db";
import { getLang, t } from "@/lib/i18n";
import { PageHero } from "@/components/Cards";
import PublicForm from "@/components/PublicForm";
import { submitDonation } from "@/lib/actions";

export const metadata: Metadata = { title: "অনুদান | Donate" };

export default async function DonatePage() {
  const lang = await getLang();
  const d = t(lang);
  const settings = await getSettings();
  const bn = lang === "bn";
  return (
    <>
      <PageHero title={d.donate} sub={d.donateBannerTitle} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold text-deep">{bn ? "অনুদান পাঠানোর মাধ্যম" : "How to Donate"}</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-deep p-7 text-cream">
              <p className="font-semibold text-lime">{d.bkash}</p>
              <p className="mt-1 text-4xl font-extrabold tracking-wide">{settings.bkash}</p>
              <p className="mt-3 text-cream/75">
                {bn ? "বিকাশে টাকা পাঠিয়ে নিচের ফর্মে তথ্য জমা দিন, আমরা যাচাই করে নিশ্চিত করব।"
                    : "Send money via bKash, then submit the form — we will verify and confirm."}
              </p>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-md shadow-deep/5">
              <p className="font-semibold text-leaf">{d.whatsapp}</p>
              <p className="mt-1 text-3xl font-extrabold text-deep">{settings.whatsapp}</p>
              <a
                href={`https://wa.me/88${(settings.whatsapp ?? "").replace(/[^0-9]/g, "")}`}
                target="_blank" rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-leaf px-6 py-3 font-bold text-white hover:brightness-110 transition"
              >
                WhatsApp
              </a>
            </div>
            <p className="leading-relaxed text-slate-600">
              {bn
                ? "আপনার একটি ছোট অনুদান হয়তো কোনো শিক্ষার্থীর পড়াশোনায় কাজে আসবে, কোনো অসহায় পরিবারের খাবারের ব্যবস্থা করবে, কিংবা অসুস্থ কোনো মানুষের চিকিৎসার পথ সহজ করবে।"
                : "Your small donation may help a student's education, arrange food for a helpless family, or ease treatment for a sick person."}
            </p>
          </div>
        </div>
        <div className="rounded-[2rem] bg-white p-7 sm:p-9 shadow-xl shadow-deep/10">
          <h2 className="mb-6 text-2xl font-extrabold text-deep">{bn ? "অনুদানের তথ্য জমা দিন" : "Submit Donation Info"}</h2>
          <PublicForm
            action={submitDonation}
            submitLabel={d.submit}
            successText={d.successDonation}
            fields={[
              { name: "name", label: d.name, required: true },
              { name: "phone", label: d.phone, type: "tel", required: true },
              { name: "amount", label: d.amount, type: "number", required: true },
              { name: "method", label: d.method, options: ["bKash", "Nagad", "Rocket", "Bank", bn ? "নগদ" : "Cash"] },
              { name: "trxId", label: d.trxId },
              { name: "note", label: d.note, textarea: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
