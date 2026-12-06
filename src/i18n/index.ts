import type { Locale } from "@/domain/types";
import { DE_DICTIONARY } from "@/i18n/locales/de";
import { EN_DICTIONARY } from "@/i18n/locales/en";
import { ES_DICTIONARY } from "@/i18n/locales/es";
import { FR_DICTIONARY } from "@/i18n/locales/fr";
import { IT_DICTIONARY } from "@/i18n/locales/it";
import type { UiDictionary } from "@/i18n/types";

export const SUPPORTED_LOCALES: readonly Locale[] = [
  "en",
  "es",
  "de",
  "fr",
  "it",
];

const DICTIONARY_MAP: Readonly<Record<Locale, UiDictionary>> = {
  en: EN_DICTIONARY,
  es: ES_DICTIONARY,
  de: DE_DICTIONARY,
  fr: FR_DICTIONARY,
  it: IT_DICTIONARY,
};

export function getDictionary(locale: Locale): UiDictionary {
  return DICTIONARY_MAP[locale] ?? EN_DICTIONARY;
}

export function parseLocale(raw: string | null | undefined): Locale {
  if (raw && (SUPPORTED_LOCALES as readonly string[]).includes(raw)) {
    return raw as Locale;
  }
  return "en";
}
