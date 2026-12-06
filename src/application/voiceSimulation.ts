import type { DiarizedSegment } from "@/application/chatTypes";
import type { Locale } from "@/domain/types";

export interface SimulatedVoiceEncounter {
  readonly synthesizedPrompt: string;
  readonly segments: readonly DiarizedSegment[];
}

const NOISY_SCENARIOS: Readonly<Record<Locale, SimulatedVoiceEncounter>> = {
  en: {
    synthesizedPrompt:
      "@B2 $NE /calc Evaluate Pierre-Alain Rochat (67y, NE) for Pneumococcal and Shingrix Dose 2",
    segments: [
      {
        id: "seg-1",
        speakerId: "S0",
        role: "pharmacist",
        text: "Welcome to the Neuchâtel pharmacy counter, Monsieur Rochat. Let us check Booklet B2 for shingles and pneumococcal.",
        confidence: 0.98,
        durationMs: 3800,
        suppressed: false,
      },
      {
        id: "seg-2",
        speakerId: "S2",
        role: "interference",
        text: "[Aisle background loudspeaker & espresso grinder chatter — suppressed by Nemotron-3-Diarization]",
        confidence: 0.94,
        durationMs: 1900,
        suppressed: true,
      },
      {
        id: "seg-3",
        speakerId: "S1",
        role: "patient",
        text: "I turned 67 in August and had my first Shingrix dose on 15 October 2026. Can you give me Dose 2 and Pneumococcal today?",
        confidence: 0.97,
        durationMs: 4400,
        suppressed: false,
      },
    ],
  },
  de: {
    synthesizedPrompt:
      "@B3 $BE /calc Prüfe Margrit Zbinden (78J, BE) für Pneumovax 23 vs PCV, FSME und RSV",
    segments: [
      {
        id: "seg-1",
        speakerId: "S0",
        role: "pharmacist",
        text: "Grüezi Frau Zbinden in Bern. Wir prüfen Ihren Impfausweis B3 für Pneumokokken, FSME und RSV.",
        confidence: 0.98,
        durationMs: 3600,
        suppressed: false,
      },
      {
        id: "seg-2",
        speakerId: "S2",
        role: "interference",
        text: "[Hintergrundgespräch an Nachbarkasse — durch Nemotron-3-Diarization ausgeblendet]",
        confidence: 0.95,
        durationMs: 1700,
        suppressed: true,
      },
      {
        id: "seg-3",
        speakerId: "S1",
        role: "patient",
        text: "Ich bin 78 Jahre alt, hatte 2013 Pneumovax 23 und 2008 die letzte FSME-Impfung. Was geht heute direkt in der Apotheke?",
        confidence: 0.97,
        durationMs: 4500,
        suppressed: false,
      },
    ],
  },
  fr: {
    synthesizedPrompt:
      "@B2 $NE /canton $pneumococcal Évaluer Pierre-Alain Rochat (67 ans, NE) pneumocoque et zona",
    segments: [
      {
        id: "seg-1",
        speakerId: "S0",
        role: "pharmacist",
        text: "Bonjour Monsieur Rochat à Neuchâtel. Vérifions votre carnet B2 pour le zona et le pneumocoque.",
        confidence: 0.98,
        durationMs: 3500,
        suppressed: false,
      },
      {
        id: "seg-2",
        speakerId: "S2",
        role: "interference",
        text: "[Bruit de comptoir voisin et téléphone — filtré par Nemotron-3-Diarization]",
        confidence: 0.95,
        durationMs: 1600,
        suppressed: true,
      },
      {
        id: "seg-3",
        speakerId: "S1",
        role: "patient",
        text: "J'ai 67 ans et j'ai reçu ma 1re dose de Shingrix le 15.10.2026. Puis-je faire la 2e dose et le pneumocoque ici ?",
        confidence: 0.97,
        durationMs: 4300,
        suppressed: false,
      },
    ],
  },
  it: {
    synthesizedPrompt:
      "@B1 $TI /calc Valuta Laura Meier (34 anni) richiamo FSME e dTpa",
    segments: [
      {
        id: "seg-1",
        speakerId: "S0",
        role: "pharmacist",
        text: "Buongiorno in farmacia. Controlliamo il libretto B1 per il richiamo FSME dei 10 anni e dTpa.",
        confidence: 0.98,
        durationMs: 3400,
        suppressed: false,
      },
      {
        id: "seg-2",
        speakerId: "S2",
        role: "interference",
        text: "[Conversazione di sottofondo in corsia — soppressa da Nemotron-3-Diarization]",
        confidence: 0.94,
        durationMs: 1500,
        suppressed: true,
      },
      {
        id: "seg-3",
        speakerId: "S1",
        role: "patient",
        text: "Ho fatto la terza dose FSME il 19 novembre 2016 e Boostrix nel 2017. Quale vaccino è dovuto oggi?",
        confidence: 0.97,
        durationMs: 4100,
        suppressed: false,
      },
    ],
  },
  es: {
    synthesizedPrompt:
      "@B5 $VD /canton $meningococcal Evaluar Léa Morand (19a, VD) Bexsero dosis 2",
    segments: [
      {
        id: "seg-1",
        speakerId: "S0",
        role: "pharmacist",
        text: "Bienvenida al mostrador en Lausana (VD). Revisemos su carné B5 para la segunda dosis de Bexsero.",
        confidence: 0.98,
        durationMs: 3500,
        suppressed: false,
      },
      {
        id: "seg-2",
        speakerId: "S2",
        role: "interference",
        text: "[Ruido de fondo en mostrador contiguo — suprimido por Nemotron-3-Diarization]",
        confidence: 0.95,
        durationMs: 1600,
        suppressed: true,
      },
      {
        id: "seg-3",
        speakerId: "S1",
        role: "patient",
        text: "Tengo 19 años y recibí la primera dosis de Bexsero el 12.09.2026 con mi médico. ¿Puedo recibir la segunda aquí?",
        confidence: 0.97,
        durationMs: 4200,
        suppressed: false,
      },
    ],
  },
};

export function getSimulatedVoiceEncounter(
  locale: Locale,
): SimulatedVoiceEncounter {
  return NOISY_SCENARIOS[locale] ?? NOISY_SCENARIOS.en;
}
