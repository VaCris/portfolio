import type { Metadata } from "next";
import type { Locale } from "./locale";

const spanishMetadata: Metadata = {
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


export function portfolioMetadata(locale: Locale): Metadata {
  const isEnglish = locale === "en";
  const description = "Bryan Vidal's portfolio, a full stack developer specializing in React, Next.js, TypeScript, Java and Spring Boot. Web projects, REST APIs and digital solutions.";
  const socialDescription = "Full stack web applications with React, Next.js, TypeScript, Java, Spring Boot and REST API integration.";
  return {
    ...spanishMetadata,
    metadataBase: new URL("https://vacris.pages.dev"),
    ...(isEnglish ? {
      description,
      keywords: ["Bryan Vidal", "Full Stack Developer", "Web Developer", "React", "Next.js", "TypeScript", "Java", "Spring Boot", "Portfolio"],
    } : {}),
    alternates: {
      canonical: isEnglish ? "/en" : "/",
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      ...spanishMetadata.openGraph,
      ...(isEnglish ? { description: socialDescription } : {}),
      locale: isEnglish ? "en_US" : "es_PE",
      alternateLocale: [isEnglish ? "es_PE" : "en_US"],
      url: isEnglish ? "/en" : "/",
    },
    twitter: isEnglish ? { ...spanishMetadata.twitter, description: socialDescription } : spanishMetadata.twitter,
  };
}
