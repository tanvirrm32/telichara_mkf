import Link from "next/link";
import Image from "next/image";
import type { Dict } from "@/lib/i18n";

export default function Footer({ d, settings }: { d: Dict; settings: Record<string, string> }) {
  const year = new Date().getFullYear();
  const links = [
    { href: "/", label: d.home },
    { href: "/about", label: d.about },
    { href: "/activities", label: d.activities },
    { href: "/gallery", label: d.gallery },
    { href: "/blog", label: d.blog },
    { href: "/donate", label: d.donate },
    { href: "/volunteer", label: d.volunteer },
    { href: "/contact", label: d.contact },
  ];
  return (
    <footer className="bg-deep-2 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt={d.orgName} width={56} height={56} className="rounded-full bg-white/95 p-0.5" />
            <div>
              <p className="font-bold text-lg leading-tight">{d.orgName}</p>
              <p className="text-lime text-sm">{d.slogan}</p>
            </div>
          </div>
          <p className="mt-4 text-cream/70 text-[15px] leading-relaxed">{d.heroSub}</p>
        </div>
        <div>
          <h3 className="font-bold text-lg text-lime">{d.quickMenu}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream/85 hover:text-lime transition">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg text-lime">{d.contactUs}</h3>
          <ul className="mt-4 space-y-2 text-cream/85">
            <li>{d.whatsapp}: <span className="font-bold text-white">{settings.whatsapp}</span></li>
            <li>{d.bkash}: <span className="font-bold text-white">{settings.bkash}</span></li>
            <li>{settings.email}</li>
          </ul>
          <Link href="/donate" className="mt-5 inline-block rounded-full bg-gold px-6 py-2.5 font-bold text-deep-2 hover:brightness-110 transition">
            {d.donateNow}
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-cream/60">
        © {year} {d.orgName} — {d.rights}
      </div>
    </footer>
  );
}
