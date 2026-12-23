export type Locale = "es" | "en";

/** First supported browser preference; Spanish is the default. */
export function resolveLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const base = language.trim().toLowerCase().split("-")[0];
    if (base === "en" || base === "es") return base;
  }
  return "es";
}

// Runs only on the default entry point, before the page is painted.
// Explicit /en links remain shareable regardless of browser preferences.
export const localeRedirectScript = `(() => {
  const resolveLocale = ${resolveLocale.toString()};
  const preferences = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || ""];
  if (location.pathname === "/" && resolveLocale(preferences) === "en") {
    location.replace("/en" + location.search + location.hash);
  }
})();`;
