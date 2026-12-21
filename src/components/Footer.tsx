import Link from "next/link";
import { fmtNum, pick, type Dict, type Lang } from "@/lib/i18n";
import NewsletterForm from "./NewsletterForm";

export default function Footer({
  d,
  settings,
  lang,
}: {
  d: Dict;
  settings: Record<string, string>;
  lang: Lang;
}) {
  const year = fmtNum(lang, new Date().getFullYear());
  const links = [
    { href: "/", label: d.navHome },
    { href: "/about", label: d.navAbout },
    { href: "/activities", label: d.navProjects },
    { href: "/gallery", label: d.navGallery },
    { href: "/blog", label: d.navBlog },
    { href: "/contact", label: d.navTransparency },
  ];
  const bkash = settings.bkash || "01734-950655";
  const whatsapp = settings.whatsapp || "01734-302351";
  const email = settings.email || "info@telicharamkf.org";
  const address = pick(
    lang,
    settings.address_bn || "তেলিচাড়া, বোয়ালিয়া, কটিয়াদী, কিশোরগঞ্জ",
    settings.address_en || "Telichara, Boalia, Katiadi, Kishoreganj"
  );

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1.1fr]">
        {/* Foundation */}
        <div>
          <h3 className="serif-bn text-xl leading-snug">{d.orgName}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">{d.footerDesc}</p>
          <p className="mt-5 text-sm leading-relaxed text-white/55">
            {d.footerReg}
            <br />
            {d.footerTerm}
          </p>
        </div>

        {/* Pages */}
        <div>
          <h3 className="font-extrabold text-gold-2">{d.footerPages}</h3>
          <ul className="mt-4 space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-white/85 transition hover:text-gold-2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bank & contact */}
        <div>
          <h3 className="font-extrabold text-gold-2">{d.footerBank}</h3>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="font-bold">
              {d.bkash}: <span className="text-gold-2">{bkash}</span>
            </li>
            <li className="font-semibold leading-relaxed text-gold-2/90">{d.footerBankNote}</li>
            <li className="flex gap-2 text-white/80">
              <span aria-hidden="true">📍</span>
              <span>{address}</span>
            </li>
            <li className="flex gap-2 text-white/80">
              <span aria-hidden="true">📞</span>
              <a
                href={`https://wa.me/88${whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-2"
              >
                {d.whatsapp}: {whatsapp}
              </a>
            </li>
            <li className="flex gap-2 text-white/80">
              <span aria-hidden="true">✉️</span>
              <a href={`mailto:${email}`} className="hover:text-gold-2">
                Email: {email}
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-extrabold text-gold-2">{d.newsletterHeading}</h3>
          <p className="mb-4 mt-3 text-[15px] leading-relaxed text-white/70">{d.newsletterText}</p>
          <NewsletterForm d={d} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-sm text-white/55 sm:px-6">
          {d.copyrightLine.replace("{year}", year)}
        </div>
      </div>
    </footer>
  );
}
