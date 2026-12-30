import { education, experiences, highlights, navLinks, profile, projects, techGroups } from "@/data/portfolio";
import type { Locale } from "./locale";

const englishExperience: Record<string, { title: string; company?: string; period: string; description: string }> = {
  "Mayo 2026": {
    title: "Freelance Web Developer", period: "May 2026",
    description: "Migrated an existing landing page to a corporate website using Next.js, React, TypeScript and Tailwind CSS. Restructured the interface, navigation and components to expand the content and meet the company's needs.",
  },
  "Abril 2026": {
    title: "Data Transmission Technician (IT Support)", period: "April 2026",
    description: "Managed and prepared critical IT infrastructure. Executed security protocols for official data transmission and implemented the Technology Solution for Vote Counting Support (STAE).",
  },
  "Noviembre 2025 - Febrero 2026": {
    title: "Freelance Backend Developer", company: "DRM Platform – Client in Spain", period: "November 2025 – February 2026",
    description: "Developed backend functionality for a licensing and subscription management platform using NestJS, REST APIs and WebSockets. Integrated external services, user authentication and access validation for web applications.",
  },
  "Agosto 2025 - Diciembre 2025": {
    title: "Full Stack Developer", period: "August 2025 – December 2025",
    description: "Developed web interfaces and reusable components, as well as backend services using Java, Spring Boot and Spring WebFlux. Integrated frontend and backend through REST APIs to implement system features.",
  },
  "Febrero 2025 - Junio 2025": {
    title: "Software Developer", period: "February 2025 – June 2025",
    description: "Developed the frontend and designed the relational database for a web-based ticket management application. Performed functional testing to ensure key system processes worked correctly.",
  },
  "Julio 2024 - Diciembre 2024": {
    title: "Web Developer", period: "July 2024 – December 2024",
    description: "Developed and maintained a landing page using HTML, CSS, JavaScript and PHP. Implemented improvements and features according to business needs.",
  },
};

const englishProjects: Record<string, { name?: string; description: string; imageAlt: string }> = {
  YECTO: {
    description: "Informational landing page for YECTO, a business management platform in Peru covering sales, electronic invoicing, inventory, customers, routes, branches and offline operation with later synchronization.",
    imageAlt: "Screenshot of the YECTO project",
  },
  "YECTO App": {
    description: "Contributed to the YECTO web application, a business management and electronic invoicing platform. Worked with an existing React, TypeScript, Redux Toolkit, Redux Saga and Dexie codebase to improve the interface, state management and offline synchronization. Working on a larger project helped me grow through reading existing code, solving practical problems and collaborating with a team.",
    imageAlt: "Screenshot of the YECTO App login screen",
  },
  Docivo: {
    description: "Fast, private and distraction-free PDF tools focused on simplicity and performance.",
    imageAlt: "Screenshot of the Docivo project",
  },
  Serviserc: {
    description: "Migrated an existing landing page to a corporate website with Next.js 16, React 19, TypeScript and Tailwind CSS 4, restructuring the site's navigation, pages and components.",
    imageAlt: "Screenshot of the Serviserc project",
  },
  "Studios TKOH! Web": {
    description: "Corporate website for Studios TKOH!, featuring a modern design and sections for services, projects and contact.",
    imageAlt: "Screenshot of the Studios TKOH! website",
  },
  "Plataforma DRM": {
    name: "DRM Platform",
    description: "Freelance project for a client in Spain focused on digital licensing and subscription management. Contributed to backend development with NestJS, REST APIs and WebSockets, including authentication, access validation and external service integration.",
    imageAlt: "DRM Platform backend project",
  },
  "SPlay GO": {
    description: "Web platform for exploring movies and TV shows, with a catalog, search, filters and a dynamic player.",
    imageAlt: "Screenshot of the SPlay GO project",
  },
  "Ataraxia Timer": {
    description: "Productivity application built from scratch, featuring a Pomodoro timer, tasks and tags. Part of the Axia ecosystem by Studios TKOH.",
    imageAlt: "Screenshot of the Ataraxia Timer project",
  },
  "Telegram Media Downloader": {
    description: "Chrome extension using Manifest V3 that restores access to Telegram Web's native download button in its media viewer and Stories. Implements content scripts, DOM manipulation and service workers while using Telegram's native download system without storing or intercepting files.",
    imageAlt: "Screenshot of the Telegram Media Downloader project",
  },
  "PrestaApp Mobile": {
    description: "Contributed to a mobile loan management app, including UI/UX (Bento Grid, spring animations, Yape-style design), security (PBKDF2, attempt limits, screen protection), backend work (CI/CD, unit tests, pagination, background PDF generation) and code refactoring.",
    imageAlt: "Screenshot of the PrestaApp Mobile application",
  },
  "Reservation API": {
    description: "Enterprise REST API for managing reservations with JWT RS256 authentication, conflict detection using the Strategy Pattern, asynchronous queues with Messenger and real-time notifications with Mercure.",
    imageAlt: "Conceptual view of the Reservation API project",
  },
  Aputrak: {
    description: "Interface redesign and API integration for a schedule and activity management application, featuring reusable components and improved UX. Part of the Axia ecosystem by Studios TKOH.",
    imageAlt: "Screenshot of the Aputrak Schedule Manager project",
  },
};

const englishNav: Record<string, string> = {
  "#inicio": "Home", "#proyectos": "Projects", "#experiencia": "Experience",
  "#sobre-mi": "About me", "#contacto": "Contact",
};

function translateStack(stack: string) {
  return stack.replaceAll("APIs REST", "REST APIs").replaceAll("Productividad", "Productivity").replaceAll("Gestión de Horarios", "Schedule Management");
}

const spanish = { education, experiences, highlights, navLinks, profile, projects, techGroups };

const english: typeof spanish = {
  profile: {
    ...profile,
    location: "Lima, Peru",
    intro: "I build web applications with React, Next.js, TypeScript, Java and Spring Boot, integrating frontend, backend and REST APIs.",
    summary: "I am a software developer with experience in web development and full stack applications. I work with React, Next.js and TypeScript on the frontend, and Java, Spring Boot, Spring WebFlux, Node.js and NestJS on the backend. I have contributed to professional and freelance projects, building interfaces, backend services, API integrations and solutions deployed to production.",
  },
  navLinks: navLinks.map(link => ({ ...link, label: englishNav[link.href] })),
  highlights: [
    "Frontend with React, TypeScript and Next.js",
    "Backend with Java, Spring Boot and Spring WebFlux",
    "Node.js, NestJS and REST APIs",
    "Responsive and maintainable interfaces",
    "Technical problem-solving",
  ],
  techGroups: techGroups.map(group => ({
    ...group,
    title: group.title === "Datos y herramientas" ? "Data and tools" : group.title,
    items: group.items.map(translateStack),
  })),
  experiences: experiences.map(exp => ({ ...exp, ...englishExperience[exp.period] })),
  education: education.map(item => ({ ...item, title: item.title === "Desarrollo de Software" ? "Software Development" : item.title })),
  projects: projects.map(project => ({ ...project, ...englishProjects[project.name], stack: translateStack(project.stack) })),
};

export function getPortfolio(locale: Locale) {
  return locale === "en" ? english : spanish;
}
