import type { Metadata, Viewport } from "next";
import { Manrope, Tenor_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import ContactPopup from "@/components/ContactPopup";
import OrgSchema from "@/components/OrgSchema";
import { site } from "@/lib/site";

// next/font скачивает шрифты при сборке и раздаёт их с нашего домена:
// браузер посетителя не обращается к серверам Google.
// Референс (inkbureau.ru) использует Gilroy — шрифт платный. Manrope — близкий бесплатный аналог с кириллицей.
// Если студия купит лицензию Gilroy: положить woff2 в src/fonts и заменить на next/font/local с той же переменной --font-main.
// Заголовки — Tenor Sans (кириллица), текст — Manrope. См. DESIGN.md.
const serif = Tenor_Sans({ subsets: ["latin", "cyrillic"], weight: "400", variable: "--font-serif", display: "swap" });
const main = Manrope({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600"], variable: "--font-main", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Дизайн-проект квартиры в Москве от 5 500 ₽ за м² | Дизайн и Ремонт студия",
    template: "%s | Дизайн и Ремонт студия",
  },
  description:
    "Дизайн интерьера квартир в Москве: дизайн-проект с планировкой, 3D-визуализацией и рабочими чертежами от 5 500 ₽ за м², комплектация и авторский надзор. Рейтинг 5,0 на Яндекс Картах.",
  // каждая страница ссылается на свой адрес на основном домене
  alternates: { canonical: "./" },
  // копия на *.vercel.app не должна попадать в поиск
  robots: process.env.VERCEL ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Дизайн и Ремонт студия",
    images: ["/hero.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#1A1714" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${main.variable} ${serif.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ContactPopup />
        <CookieBanner metrikaId={site.metrikaId} />
        <OrgSchema />
      </body>
    </html>
  );
}
