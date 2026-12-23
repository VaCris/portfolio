import type { Metadata, Viewport } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "Bryan Vidal | Full Stack Developer · React · Next.js · Java",
  description:
    "Portfolio de Bryan Vidal, desarrollador full stack especializado en React, Next.js, TypeScript, Java y Spring Boot. Proyectos web, APIs REST y soluciones digitales.",
  keywords: [
    "Bryan Vidal",
    "Desarrollador Full Stack",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Java",
    "Spring Boot",
    "Desarrollador Web",
    "Portfolio",
  ],
  authors: [{ name: "Bryan Alexander Vidal Crispín" }],
  creator: "Bryan Alexander Vidal Crispín",
  openGraph: {
    title: "Bryan Vidal | Full Stack Developer · React · Next.js · Java",
    description:
      "Aplicaciones web full stack con React, Next.js, TypeScript, Java, Spring Boot e integración de APIs REST.",
    type: "website",
    locale: "es_PE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bryan Vidal | Full Stack Developer · React · Next.js · Java",
    description:
      "Aplicaciones web full stack con React, Next.js, TypeScript, Java, Spring Boot e integración de APIs REST.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={kanit.variable}>
      <body>{children}</body>
    </html>
  );
}
