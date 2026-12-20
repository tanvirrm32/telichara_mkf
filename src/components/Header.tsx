"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { setLang, type Lang, type Dict } from "@/lib/i18n-client";

export default function Header({ lang, d }: { lang: Lang; d: Dict }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [, startTransition] = useTransition();

  const links = [
    { href: "/", label: d.home },
    { href: "/about", label: d.about },
    { href: "/activities", label: d.activities },
    { href: "/gallery", label: d.gallery },
    { href: "/blog", label: d.blog },
    { href: "/donate", label: d.donate },
    { href: "/contact", label: d.contact },
  ];

  const toggleLang = (next: Lang) => {
    startTransition(async () => {
      await setLang(next);
      router.refresh();
    });
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-deep-2/95 backdrop-blur shadow-lg shadow-black/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <Image src="/logo.png" alt={d.orgName} width={52} height={52} className="rounded-full bg-white/95 p-0.5" />
          <span className="hidden sm:block leading-tight">
            <span className="block text-cream font-bold text-base lg:text-lg">{d.orgName}</span>
            <span className="block text-lime text-xs lg:text-sm">{d.slogan}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition ${
                isActive(l.href) ? "bg-lime text-deep-2" : "text-cream/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-white/25 overflow-hidden text-sm font-bold">
            <button
              onClick={() => toggleLang("bn")}
              className={`px-3 py-1.5 ${lang === "bn" ? "bg-lime text-deep-2" : "text-cream hover:bg-white/10"}`}
            >
              বাংলা
            </button>
            <button
              onClick={() => toggleLang("en")}
              className={`px-3 py-1.5 ${lang === "en" ? "bg-lime text-deep-2" : "text-cream hover:bg-white/10"}`}
            >
              EN
            </button>
          </div>
          <Link
            href="/donate"
            className="hidden md:inline-block rounded-full bg-gold px-5 py-2.5 font-bold text-deep-2 shadow hover:brightness-110 transition"
          >
            {d.donateNow}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden rounded-lg border border-white/25 p-2 text-cream"
            aria-label="Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 px-4 pb-4 pt-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block rounded-xl px-4 py-3 font-semibold ${
                isActive(l.href) ? "bg-lime text-deep-2" : "text-cream hover:bg-white/10"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/donate"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-gold px-4 py-3 text-center font-bold text-deep-2"
          >
            {d.donateNow}
          </Link>
        </nav>
      )}
    </header>
  );
}
