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
            className="hidden shrink-0 font-bold text-white hover:text-gold-2 sm:block"
          >
            WhatsApp: {whatsapp}
          </a>
        </div>
      </div>
    </header>
  );
}
