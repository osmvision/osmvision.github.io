import type { Locale } from "../../i18n/types";

export const projectIds = [
  "corner-to-coast",
  "ceva",
  "cma-cgm",
  "station-embarquee",
  "station-meteo",
  "traitement-signal",
  "coffre-fort",
  "bdd-agence",
  "site-php-crud",
  "rag-reranking",
];

function simplifyModules(glob: Record<string, any>) {
  const result: Record<string, any> = {};
  for (const [path, mod] of Object.entries(glob)) {
    const match = path.match(/\/([a-z0-9_-]+)\.ts$/i);
    if (match) result[match[1] as string] = mod;
  }
  return result;
}

export const projectModules = {
  fr: simplifyModules(import.meta.glob("./fr/*.ts", { eager: true })),
  en: simplifyModules(import.meta.glob("./en/*.ts", { eager: true })),
} as const satisfies Record<Locale, Record<string, any>>;
