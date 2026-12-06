import type { Locale } from "@/domain/types";
import { BASE_SLIDES_EN } from "@/i18n/deckSlidesEn";

export interface PitchSlideSpec {
  readonly number: number;
  readonly id: string;
  readonly kicker: string;
  readonly title: string;
  readonly subtitle: string;
  readonly metricValue: string;
  readonly metricLabel: string;
  readonly bullets: readonly string[];
  readonly visualKind:
    | "hero"
    | "reform"
    | "solution"
    | "deterministic"
    | "cantons"
    | "booklets"
    | "conformal"
    | "genui_voice"
    | "architecture"
    | "privacy"
    | "rollout"
    | "video";
}

const LOCALIZED_TITLES: Readonly<
  Record<
    Exclude<Locale, "en">,
    ReadonlyArray<{ readonly kicker: string; readonly title: string }>
  >
> = {
  de: [
    {
      kicker: "START Hack League Zürich 2026 · GSK-Fall",
      title:
        "Tess — Wie navigieren Apotheken Impfungen, Regeln & Patientenbedürfnisse mit Vertrauen?",
    },
    {
      kicker: "Wendepunkt 01.01.2027",
      title:
        "Die KLV Art. 12a-Reform verdoppelt die Komplexität in der Offizin",
    },
    {
      kicker: "Integrierter 3-Teile-Workflow",
      title:
        "Ein Workspace für Offizin-Entscheid, Booklet Relay & Patienten-Handout",
    },
    {
      kicker: "Null Halluzination bei klinischen Regeln",
      title:
        "KI liest & erklärt — ausschliesslich deterministischer Code entscheidet",
    },
    {
      kicker: "26-Kantone-Divergenzmatrix",
      title:
        "Kantonales Recht geht pharmaSuisse vor — beide Quellen transparent zitiert",
    },
    {
      kicker: "Teil B — Papier-Impfausweise verstehen",
      title:
        "Impfausweis-Leser & Booklet Relay für alle 5 fiktiven Fälle B1–B5",
    },
    {
      kicker: "Nachvollziehbare Mathematik",
      title:
        "«Berechnung anzeigen» & Conformal «Ich weiss es nicht» Sicherheits-Gate",
    },
    {
      kicker: "Multimodale Offizin-Interaktion",
      title:
        "Generative-UI Co-Pilot, Live-Steering & Nemotron-3 Sprecher-Diarisierung",
    },
    {
      kicker: "Cloud-Native Clean Architecture",
      title:
        "17-Repo Rust + Python AI + OpenClaw + Next.js 16 Plattform auf Azure",
    },
    {
      kicker: "Schweizer DSG Privacy-by-Design",
      title:
        "Zero-Retention RAM-Sitzung & Zero-Trust Schutz gegen Prompt-Injection",
    },
    {
      kicker: "Rollout ab Januar 2027",
      title:
        "Startklar für 1'800+ Schweizer Apotheken zum Inkrafttreten von KLV Art. 12a",
    },
    {
      kicker: "Produkt-Demonstration",
      title: "Tess End-to-End Video-Showcase & Live-Offizin-Demo",
    },
  ],
  fr: [
    {
      kicker: "START Hack League Zurich 2026 · Cas GSK",
      title:
        "Tess — Comment naviguer entre vaccins, règles et besoins des patients avec confiance ?",
    },
    {
      kicker: "Tournant du 01.01.2027",
      title:
        "La réforme OPAS/KLV art. 12a démultiplie la complexité au comptoir",
    },
    {
      kicker: "Flux Unifié en 3 Volets",
      title:
        "Un espace unique : Verdict Comptoir, Booklet Relay & Fiche Patient",
    },
    {
      kicker: "Zéro Hallucination Réglementaire",
      title: "L'IA extrait et explique — seul le moteur déterministe tranche",
    },
    {
      kicker: "Matrice des 26 Cantons",
      title:
        "Le droit cantonal prévaut sur pharmaSuisse — les deux sources citées",
    },
    {
      kicker: "Partie B — Carnets Papier",
      title: "Lecteur de Carnet & Booklet Relay sur les 5 cas fictifs B1–B5",
    },
    {
      kicker: "Preuve Calendaire & Sécurité",
      title: "Tiroir «Afficher le calcul» & Abstention sûre «Je ne sais pas»",
    },
    {
      kicker: "Expérience Multimodale",
      title:
        "Copilote GenUI, Pilotage Temps Réel & Diarisation Vocale Nemotron-3",
    },
    {
      kicker: "Architecture Propre Cloud-Native",
      title:
        "Plateforme 17 Dépôts Rust + Python IA + OpenClaw + Next.js 16 sur Azure",
    },
    {
      kicker: "nLPD Privacy-by-Design",
      title: "Mémoire RAM Zéro-Rétention & Défense Zero-Trust Prompt Injection",
    },
    {
      kicker: "Déploiement dès Janvier 2027",
      title:
        "Prêt pour 1 800+ pharmacies suisses dès l'entrée en vigueur de l'art. 12a",
    },
    {
      kicker: "Démonstration Vidéo",
      title: "Présentation Vidéo Complète de Tess & Démo Comptoir",
    },
  ],
  it: [
    {
      kicker: "START Hack League Zurigo 2026 · Caso GSK",
      title:
        "Tess — Come orientarsi tra vaccini, regole ed esigenze dei pazienti con fiducia?",
    },
    {
      kicker: "Svolta del 01.01.2027",
      title: "La riforma OPre/KLV art. 12a raddoppia la complessità al banco",
    },
    {
      kicker: "Flusso Integrato in 3 Parti",
      title:
        "Uno spazio unico: Verdetto al Banco, Booklet Relay & Scheda Paziente",
    },
    {
      kicker: "Zero Allucinazioni Cliniche",
      title: "L'IA estrae e spiega — solo il codice deterministico decide",
    },
    {
      kicker: "Matrice dei 26 Cantoni",
      title:
        "Il diritto cantonale prevale su pharmaSuisse — entrambe le fonti citate",
    },
    {
      kicker: "Parte B — Libretti Cartacei",
      title: "Lettore Libretto & Booklet Relay sui 5 casi fittizi B1–B5",
    },
    {
      kicker: "Calcolo Trasparente & Sicurezza",
      title: "«Mostra calcolo» & Gate di sicurezza «Non lo so» (L01–L04)",
    },
    {
      kicker: "Interazione Multimodale",
      title: "Copilota GenUI, Guida Live & Diarizzazione Vocale Nemotron-3",
    },
    {
      kicker: "Clean Architecture Cloud-Native",
      title:
        "Piattaforma a 17 Repo Rust + Python IA + OpenClaw + Next.js 16 su Azure",
    },
    {
      kicker: "nLPD Privacy-by-Design",
      title: "RAM Efimera Zero-Ritenzione & Difesa Zero-Trust Prompt Injection",
    },
    {
      kicker: "Lancio da Gennaio 2027",
      title: "Pronto per 1.800+ farmacie svizzere con l'art. 12a OPre/KLV",
    },
    {
      kicker: "Video Dimostrativo",
      title: "Video Showcase End-to-End di Tess & Demo Live",
    },
  ],
  es: [
    {
      kicker: "START Hack League Zúrich 2026 · Caso GSK",
      title:
        "Tess — ¿Cómo navegar vacunas, normativas y necesidades del paciente con confianza?",
    },
    {
      kicker: "Hito Regulatorio 01.01.2027",
      title:
        "La reforma suiza KLV Art. 12a multiplica la complejidad en mostrador",
    },
    {
      kicker: "Flujo Unificado en 3 Partes",
      title: "Un espacio para Veredicto, Booklet Relay y Hoja para el Paciente",
    },
    {
      kicker: "Cero Alucinaciones Clínicas",
      title: "La IA extrae y explica — solo el código determinista decide",
    },
    {
      kicker: "Matriz de 26 Cantones",
      title:
        "La ley cantonal prevalece sobre pharmaSuisse — ambas fuentes citadas",
    },
    {
      kicker: "Parte B — Carnés en Papel",
      title: "Lector de Carné y Booklet Relay en los 5 casos ficticios B1–B5",
    },
    {
      kicker: "Matemática Transparente",
      title: "«Mostrar cálculo» y Compuerta Conformal «No lo sé» (L01–L04)",
    },
    {
      kicker: "Experiencia Multimodal",
      title: "Copiloto GenUI, Redirección en Vivo y Diarización Nemotron-3",
    },
    {
      kicker: "Arquitectura Limpia Cloud-Native",
      title:
        "Plataforma de 17 Repos Rust + Python IA + OpenClaw + Next.js 16 en Azure",
    },
    {
      kicker: "Privacidad desde el Diseño",
      title: "RAM Efímera Cero Retención y Defensa Zero-Trust contra Inyección",
    },
    {
      kicker: "Despliegue Enero 2027",
      title:
        "Listo para 1.800+ farmacias suizas desde el día uno de KLV Art. 12a",
    },
    {
      kicker: "Demostración en Vídeo",
      title: "Vídeo Showcase Completo de Tess y Demo en Mostrador",
    },
  ],
};

export function getPitchSlides(locale: Locale): readonly PitchSlideSpec[] {
  if (locale === "en") {
    return BASE_SLIDES_EN;
  }
  const overrides = LOCALIZED_TITLES[locale];
  return BASE_SLIDES_EN.map((slide, idx) => {
    const loc = overrides[idx];
    return loc ? { ...slide, kicker: loc.kicker, title: loc.title } : slide;
  });
}
