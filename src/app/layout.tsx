import type { Metadata } from "next";
import { Noto_Sans_Bengali, Noto_Serif_Bengali, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/db";
import { getTexts } from "@/lib/get-texts";

// Content lives in Postgres (Neon) and is edited from the admin panel:
// render per-request so admin edits show immediately and `next build`
// never needs a reachable database to prerender pages.
export const dynamic = "force-dynamic";

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-sans-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSerifBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali", "latin"],
  weight: ["600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const d = await getTexts();
  return {
    title: {
      default: d.metaTitle,
      template: `%s | ${d.metaTitle}`,
    },
    description: d.metaDescription,
    openGraph: {
      title: d.ogTitle,
      description: d.ogDescription,
      images: ["/photos/blanket_gather.jpg"],
      type: "website",
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const d = await getTexts();
  const settings = await getSettings();
  return (
    <html lang="bn" className={`${notoSansBengali.variable} ${notoSerifBengali.variable} ${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header d={d} settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer d={d} settings={settings} />
      </body>
    </html>
  );
}
