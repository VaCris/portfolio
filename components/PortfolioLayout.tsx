import type { Viewport } from "next";
import { Kanit } from "next/font/google";
import "@/app/globals.css";
import type { Locale } from "@/i18n/locale";
import { localeRedirectScript } from "@/i18n/locale";

const kanit = Kanit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export function PortfolioLayout({ children, locale }: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  return (
    <html lang={locale} className={kanit.variable}>
      <body>
        {locale === "es" && (
          <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />
        )}
        {children}
      </body>
    </html>
  );
}
