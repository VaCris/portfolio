"use client";

import type { Locale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export function PortfolioError({
  locale,
  reset,
}: {
  locale: Locale;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">{messages[locale].error}</h1>
        <button
          onClick={() => reset()}
          className="rounded-lg bg-foreground text-black px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors hover:bg-white"
        >
          {messages[locale].retry}
        </button>
      </div>
    </div>
  );
}
