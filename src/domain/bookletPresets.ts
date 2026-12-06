import { BOOKLET_B1 } from "@/domain/bookletB1";
import { BOOKLET_B2 } from "@/domain/bookletB2";
import { BOOKLET_B3 } from "@/domain/bookletB3";
import { BOOKLET_B4 } from "@/domain/bookletB4";
import { BOOKLET_B5 } from "@/domain/bookletB5";
import type {
  CantonCode,
  DoseRecord,
  PatientIntake,
  RedFlagGates,
} from "@/domain/types";

export type BookletId = "B1" | "B2" | "B3" | "B4" | "B5";

export interface BookletRelayAmbiguity {
  readonly id: string;
  readonly doseId: string;
  readonly field: string;
  readonly confidence: number;
  readonly hypothesisA: string;
  readonly hypothesisB: string;
  readonly recommendedChoice: "A" | "B";
  readonly setsLessThan3DtOnB: boolean;
}

export interface BookletPreset {
  readonly id: BookletId;
  readonly codeLabel: string;
  readonly fullName: string;
  readonly birthDateIso: string;
  readonly birthDateDisplay: string;
  readonly sex: "f" | "m" | "x";
  readonly canton: CantonCode;
  readonly address: string;
  readonly allergyNote: string;
  readonly languageTag: "DE" | "FR";
  readonly pages: readonly string[];
  readonly defaultGates: RedFlagGates;
  readonly relayAmbiguities: readonly BookletRelayAmbiguity[];
  readonly doses: readonly DoseRecord[];
}

export const ALL_BOOKLET_PRESETS: readonly BookletPreset[] = [
  BOOKLET_B1,
  BOOKLET_B2,
  BOOKLET_B3,
  BOOKLET_B4,
  BOOKLET_B5,
];

export function getBookletPreset(id: BookletId): BookletPreset {
  const found = ALL_BOOKLET_PRESETS.find((b) => b.id === id);
  if (!found) {
    throw new Error(`Unknown fictional booklet preset: ${id}`);
  }
  return found;
}

export function bookletToPatientIntake(preset: BookletPreset): PatientIntake {
  return {
    patientLabel: `${preset.id} · ${preset.fullName}`,
    birthDateIso: preset.birthDateIso,
    sex: preset.sex,
    canton: preset.canton,
    allergyNote: preset.allergyNote,
    gates: { ...preset.defaultGates },
    doses: preset.doses.map((d) => ({ ...d })),
  };
}
