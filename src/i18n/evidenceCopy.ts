import type { Locale } from "@/domain/types";

export const evidenceCopy = {
  en: {
    sources: "Sources",
    reviewedPage: "Reviewed page",
    unavailable: "This page has changed or was removed from this session.",
  },
  de: {
    sources: "Quellen",
    reviewedPage: "Geprüfte Seite",
    unavailable: "Diese Seite wurde geändert oder aus dieser Sitzung entfernt.",
  },
  es: {
    sources: "Fuentes",
    reviewedPage: "Página revisada",
    unavailable: "Esta página ha cambiado o se ha eliminado de esta sesión.",
  },
  fr: {
    sources: "Sources",
    reviewedPage: "Page vérifiée",
    unavailable: "Cette page a été modifiée ou retirée de cette session.",
  },
  it: {
    sources: "Fonti",
    reviewedPage: "Pagina verificata",
    unavailable: "Questa pagina è stata modificata o rimossa dalla sessione.",
  },
} satisfies Record<
  Locale,
  { sources: string; reviewedPage: string; unavailable: string }
>;
