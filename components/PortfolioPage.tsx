import type { Locale } from "@/i18n/locale";
import { HeroSection } from "@/features/hero/components/HeroSection/HeroSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CTASection } from "@/components/sections/CTASection";

export function PortfolioPage({ locale }: { locale: Locale }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-zinc-800 selection:text-white">
      <HeroSection locale={locale} />
      <MarqueeSection locale={locale} />

      <div className="relative z-10 space-y-24 py-24">
        <AboutSection locale={locale} />
        <TechStackSection locale={locale} />
      </div>

      <ExperienceSection locale={locale} />

      <ProjectsSection locale={locale} />

      <CTASection locale={locale} />
    </main>
  );
}