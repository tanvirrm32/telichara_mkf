"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Props = {
  title: string;
  sub: string;
  bkashLabel: string;
  bkashNumber: string;
  whatsappLabel: string;
  whatsappNumber: string;
  donateNow: string;
  copyLabel: string;
  copiedLabel: string;
  chatLabel: string;
  amountLabel: string;
  donateUrl: string;
};

const AMOUNTS = [100, 500, 1000, 5000];
const bnNum = (n: number) =>
  n.toLocaleString("en-IN").replace(/\d/g, (c) => "০১২৩৪৫৬৭৮৯"[Number(c)]);

function CopyButton({ value, label, copiedLabel }: { value: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const text = value.replace(/[^0-9+]/g, "");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* clipboard unavailable */
      }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-extrabold transition ${
        copied
          ? "bg-lime text-deep-2"
          : "bg-white/10 text-white ring-1 ring-white/30 hover:bg-gold hover:text-deep-2 hover:ring-gold"
      }`}
    >
      {copied ? (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
      ) : (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
      )}
      {copied ? copiedLabel : label}
    </button>
  );
}

export default function DonationCta(p: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reveal = (delay: number) => ({
    className: `reveal ${shown ? "reveal-in" : ""}`,
    style: { transitionDelay: `${delay}ms` },
  });

  const waLink = `https://wa.me/88${p.whatsappNumber.replace(/[^0-9]/g, "")}`;

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-deep-2 via-deep to-[#0a4a2c] px-5 py-10 text-center shadow-2xl shadow-deep/30 ring-1 ring-gold/25 sm:px-12 sm:py-12"
    >
      {/* --- graphical background --- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* eight-point star lattice, matching the hero */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="cta-star-lattice" width="112" height="112" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="#ffffff" strokeOpacity="0.055" strokeWidth="1.2">
                <path d="M56 14 L66 46 L98 56 L66 66 L56 98 L46 66 L14 56 L46 46 Z" />
                <circle cx="56" cy="56" r="10" />
                <path d="M0 0 L18 18 M112 0 L94 18 M0 112 L18 94 M112 112 L94 94" />
              </g>
              <g fill="none" stroke="#f5a800" strokeOpacity="0.13" strokeWidth="1">
                <path d="M56 34 L63 49 L78 56 L63 63 L56 78 L49 63 L34 56 L49 49 Z" />
                <circle cx="0" cy="0" r="7" />
                <circle cx="112" cy="0" r="7" />
                <circle cx="0" cy="112" r="7" />
                <circle cx="112" cy="112" r="7" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-star-lattice)" />
        </svg>
        {/* soft glows */}
        <div className="absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-72 w-72 rounded-full bg-leaf/40 blur-3xl" />
        <div className="absolute -bottom-32 -right-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        {/* large faint arch behind the heading */}
        <svg
          className="absolute left-1/2 top-6 h-[30rem] w-[26rem] -translate-x-1/2 text-gold/[0.13]"
          viewBox="0 0 200 240"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M20 240 V110 C20 55 55 38 100 8 C145 38 180 55 180 110 V240" />
          <path d="M36 240 V114 C36 66 64 50 100 26 C136 50 164 66 164 114 V240" strokeOpacity="0.6" />
        </svg>
        {/* leaf motifs in the corners */}
        <svg className="absolute -left-10 -top-10 h-44 w-44 -rotate-[130deg] text-lime/[0.08]" viewBox="0 0 200 200" fill="currentColor">
          <path d="M170 20C90 25 35 75 28 160c-1 12 2 20 2 20s8 3 20 2c85-7 135-62 140-142 1-12-2-20-2-20s-8-3-18 0Z" />
        </svg>
        <svg className="absolute -bottom-12 -right-10 h-48 w-48 rotate-45 text-gold/[0.08]" viewBox="0 0 200 200" fill="currentColor">
          <path d="M170 20C90 25 35 75 28 160c-1 12 2 20 2 20s8 3 20 2c85-7 135-62 140-142 1-12-2-20-2-20s-8-3-18 0Z" />
        </svg>
        {/* thin gold rings */}
        <div className="absolute -right-16 top-8 h-44 w-44 rounded-full border border-gold/20" />
        <div className="absolute -left-14 bottom-10 h-36 w-36 rounded-full border border-white/10" />
      </div>

      <div className="relative">
        {/* heart badge */}
        <div {...reveal(0)} className={`${reveal(0).className} mx-auto w-fit`}>
          <span className="cta-heart-ring relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-2 to-gold shadow-lg shadow-gold/40 ring-4 ring-gold/20">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#042416">
              <path d="M12 20.5C7 16.9 3.6 13.6 3.6 10.1 3.6 7.6 5.5 5.8 7.8 5.8c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.3 0 4.2 1.8 4.2 4.3 0 3.5-3.4 6.8-8.4 10.4Z" />
            </svg>
          </span>
        </div>

        <h2 {...reveal(90)} className={`${reveal(90).className} serif-bn mx-auto mt-6 max-w-3xl text-3xl leading-snug text-white sm:text-[2.7rem]`}>
          {p.title}
        </h2>

        {/* gold divider with diamond */}
        <div {...reveal(160)} className={`${reveal(160).className} mx-auto mt-5 flex w-fit items-center gap-3`} aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold/80 sm:w-24" />
          <span className="block h-2.5 w-2.5 rotate-45 bg-gold shadow shadow-gold/60" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold/80 sm:w-24" />
        </div>

        <p {...reveal(220)} className={`${reveal(220).className} mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/85`}>
          {p.sub}
        </p>

        {/* suggested amounts */}
        <div {...reveal(300)} className={`${reveal(300).className} mt-8`}>
          <p className="text-sm font-extrabold uppercase tracking-wider text-gold-2/90">{p.amountLabel}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2.5">
            {AMOUNTS.map((a) => (
              <Link
                key={a}
                href={p.donateUrl}
                className="rounded-full bg-white/[0.07] px-6 py-2.5 text-lg font-extrabold text-cream ring-1 ring-white/25 backdrop-blur transition hover:-translate-y-0.5 hover:bg-gold hover:text-deep-2 hover:ring-gold"
              >
                ৳{bnNum(a)}
              </Link>
            ))}
          </div>
        </div>

        {/* bKash + WhatsApp glass cards */}
        <div {...reveal(390)} className={`${reveal(390).className} mx-auto mt-8 grid max-w-3xl gap-4 text-left sm:grid-cols-2`}>
          {/* bKash */}
          <div className="rounded-3xl bg-white/[0.08] p-5 ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/[0.12] sm:p-6">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e2136e] shadow-lg shadow-[#e2136e]/40">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="18" height="13" rx="3" />
                  <path d="M3 10h18" />
                  <circle cx="16.8" cy="14.8" r="1.3" fill="#fff" stroke="none" />
                </svg>
              </span>
              <p className="font-bold leading-snug text-white/85">{p.bkashLabel}</p>
            </div>
            <p className="mt-4 whitespace-nowrap text-[1.7rem] font-extrabold tracking-wide text-gold-2 sm:text-3xl">
              {p.bkashNumber}
            </p>
            <div className="mt-4">
              <CopyButton value={p.bkashNumber} label={p.copyLabel} copiedLabel={p.copiedLabel} />
            </div>
          </div>

          {/* WhatsApp */}
          <div className="rounded-3xl bg-white/[0.08] p-5 ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/[0.12] sm:p-6">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25d366] shadow-lg shadow-[#25d366]/40">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
                </svg>
              </span>
              <p className="font-bold leading-snug text-white/85">{p.whatsappLabel}</p>
            </div>
            <p className="mt-4 whitespace-nowrap text-[1.7rem] font-extrabold tracking-wide text-lime sm:text-3xl">
              {p.whatsappNumber}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <CopyButton value={p.whatsappNumber} label={p.copyLabel} copiedLabel={p.copiedLabel} />
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-4 py-2 text-sm font-extrabold text-deep-2 shadow-md shadow-[#25d366]/30 transition hover:brightness-110"
              >
                {p.chatLabel}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* main donate button */}
        <div {...reveal(480)} className={`${reveal(480).className} mt-9`}>
          <Link
            href={p.donateUrl}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-gold-2 to-gold px-14 py-[1.05rem] text-xl font-extrabold text-deep-2 shadow-xl shadow-gold/40 ring-1 ring-gold-2/60 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-gold/50"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="transition group-hover:scale-110">
              <path d="M12 20.5C7 16.9 3.6 13.6 3.6 10.1 3.6 7.6 5.5 5.8 7.8 5.8c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.3 0 4.2 1.8 4.2 4.3 0 3.5-3.4 6.8-8.4 10.4Z" />
            </svg>
            {p.donateNow}
            <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
