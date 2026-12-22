import type { Metadata } from "next";
import { Noto_Sans_Bengali, Noto_Serif_Bengali, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLang, t } from "@/lib/i18n";
import { getSettings } from "@/lib/db";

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

export const metadata: Metadata = {
  title: {
    default: "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন | Telichara Manab Kalyan Foundation",
    template: "%s | তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন",
  },
  description:
    "মানুষের কল্যাণে, মানবতার পাশে — খাদ্য সহায়তা, শীতবস্ত্র, শিক্ষা, চিকিৎসা ও বৃক্ষরোপণে তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন।",
  openGraph: {
    title: "তেলিচাড়া মানব কল্যাণ ফাউন্ডেশন",
    description: "মানুষের কল্যাণে, মানবতার পাশে",
    images: ["/photos/blanket_gather.jpg"],
    type: "website",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const d = t(lang);
  const settings = await getSettings();
  return (
    <html lang={lang} className={`${notoSansBengali.variable} ${notoSerifBengali.variable} ${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header lang={lang} d={d} settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer d={d} settings={settings} lang={lang} />
      </body>
    </html>
  );
}
