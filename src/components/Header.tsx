"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { setLang, type Lang, type Dict } from "@/lib/i18n-client";

export default function Header({
  lang,
  d,
  settings,
}: {
  lang: Lang;
  d: Dict;
  settings: Record<string, string>;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [, startTransition] = useTransition();

  const links = [
    { href: "/", label: d.navHome },
    { href: "/about", label: d.navAbout },
    { href: "/activities", label: d.navProjects },
    { href: "/gallery", label: d.navGallery },
    { href: "/blog", label: d.navBlog },
    { href: "/contact", label: d.navTransparency },
  ];

  const toggleLang = (next: Lang) => {
    startTransition(async () => {
      await setLang(next);
      router.refresh();
    });
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const ticker =
    lang === "en"
      ? settings.ticker_en || settings.ticker_bn || ""
      : settings.ticker_bn || "";
  const whatsapp = settings.whatsapp || "01734-302351";

  return (
    <header className="sticky top-0 z-50 shadow-md shadow-deep/5">
      {/* Main header bar */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image src="/logo.png" alt={d.orgName} width={54} height={54} className="shrink-0 rounded-full" />
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold text-deep sm:text-lg">{d.orgName}</span>
              <span className="block text-xs font-semibold text-leaf sm:text-sm">{d.slogan}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-3 py-2 text-[15px] font-bold transition ${
                  isActive(l.href) ? "text-deep" : "text-deep/70 hover:text-deep"
                }`}
              >
                {l.label}
                {isActive(l.href) && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-gold" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex overflow-hidden rounded-full border border-deep/20 text-sm font-bold">
              <button
                onClick={() => toggleLang("bn")}
                className={`px-2.5 py-1.5 ${lang === "bn" ? "bg-deep text-white" : "text-deep hover:bg-deep/5"}`}
              >
                বাংলা
              </button>
              <button
                onClick={() => toggleLang("en")}
                className={`px-2.5 py-1.5 ${lang === "en" ? "bg-deep text-white" : "text-deep hover:bg-deep/5"}`}
              >
                EN
              </button>
            </div>
            <Link
              href="/donate"
              className="hidden rounded-full bg-gold px-6 py-2.5 font-extrabold text-deep-2 shadow-md shadow-gold/30 transition hover:bg-gold-2 md:inline-block"
            >
              {d.donateNow}
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="rounded-lg border border-deep/20 p-2 text-deep xl:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-deep/10 px-4 pb-4 pt-2 xl:hidden" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-bold ${
                  isActive(l.href) ? "bg-deep/5 text-deep underline decoration-gold decoration-[3px] underline-offset-4" : "text-deep/75 hover:bg-deep/5"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/donate"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-gold px-4 py-3 text-center font-extrabold text-deep-2"
            >
              {d.donateNow}
            </Link>
          </nav>
        )}
      </div>

      {/* News ticker */}
      <div className="bg-deep text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
          <span className="shrink-0 rounded-md bg-gold px-3 py-1 text-sm font-extrabold text-deep-2">
            {d.tickerLabel}
          </span>
          <div className="ticker-wrap min-w-0 flex-1 overflow-hidden" aria-label={ticker}>
            <div className="ticker-track text-[15px] font-semibold text-white/95">
              <span className="pr-16">{ticker}</span>
              <span className="pr-16" aria-hidden="true">{ticker}</span>
            </div>
          </div>
          <a
            href={`https://wa.me/88${whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-white hover:text-gold-2 sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="#25D366"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
            </svg>
            WhatsApp: {whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
}
