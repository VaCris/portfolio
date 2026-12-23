# Bryan Vidal - Portfolio

Portfolio personal de Bryan Vidal, desarrollador full stack enfocado en React, Next.js, TypeScript, Java y Spring Boot.

Construido con Next.js, React, TypeScript y Tailwind CSS.

Sitio: https://vacris.pages.dev/

GitHub: https://github.com/VaCris

## Idiomas

El portafolio se exporta estáticamente en español (`/`) e inglés (`/en`).
Al entrar por la raíz, se utiliza la primera preferencia de idioma compatible
de `navigator.languages` (variantes regionales incluidas). Español es el
fallback si no hay coincidencia o JavaScript está deshabilitado. La URL
`/en` es explícita y se puede compartir con clientes internacionales,
independientemente de las preferencias del navegador. No hay selector,
cookies ni servicios de traducción externos. Los enlaces internos mantienen
los mismos identificadores y se conservan los parámetros y fragmentos al
redirigir.

Para mantener las traducciones, revisar `i18n/messages.ts` e
`i18n/portfolio.ts`. Los datos comunes permanecen en `data/portfolio.ts`.

Validación de la exportación y la selección automática: `pnpm build` y luego
`pnpm test:i18n`.
