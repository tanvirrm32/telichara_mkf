import Link from "next/link";
import { getTexts } from "@/lib/get-texts";

export default async function NotFound() {
  const d = await getTexts();
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-7xl font-extrabold text-deep/15">৪০৪</p>
      <h1 className="mt-4 text-3xl font-extrabold text-deep">{d.notFoundHeading}</h1>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-600">{d.notFoundText}</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-gold px-8 py-3.5 font-extrabold text-deep-2 shadow-md shadow-gold/30 transition hover:bg-gold-2"
      >
        {d.notFoundButton}
      </Link>
    </section>
  );
}
