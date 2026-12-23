"use client";

import type { Locale } from "@/i18n/locale";
import { getPortfolio } from "@/i18n/portfolio";
import { messages } from "@/i18n/messages";
import { FadeIn } from "@/components/animations/FadeIn";

export function AboutSection({ locale = "es" }: { locale?: Locale }) {
  const { profile } = getPortfolio(locale);
  const t = messages[locale];
  return (
    <section id="sobre-mi" className="w-full pt-28 pb-12 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn y={20}>
          <p className="text-xs font-mono tracking-widest text-zinc-600 uppercase mb-8">
            {t.about}
          </p>
          <h2 className="text-2xl md:text-4xl font-light text-foreground leading-relaxed tracking-tight">
            {profile.summary}
          </h2>
        </FadeIn>
      </div>
    </section>
  );
}