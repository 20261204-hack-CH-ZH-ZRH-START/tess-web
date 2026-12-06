import type { BookletId } from "@/domain/bookletPresets";
import type {
  CantonCode,
  CounterEvaluationSummary,
  DoseRecord,
  Locale,
  PatientIntake,
  RedFlagGates,
} from "@/domain/types";
import type { BookletScanSession } from "@/hooks/useBookletScans";
import type { PatientPassportState } from "@/hooks/usePatientPassport";
import type { UiDictionary } from "@/i18n/types";

export type ThemeMode = "dark" | "light";

export interface PharmacistSession {
  readonly loggedIn: boolean;
  readonly fullName: string;
  readonly pharmacyName: string;
  readonly fphCertificate: string;
  readonly isDemoSandbox: boolean;
}

export interface TessSessionContextValue
  extends BookletScanSession,
    PatientPassportState {
  readonly locale: Locale;
  readonly dict: UiDictionary;
  readonly theme: ThemeMode;
  readonly pharmacist: PharmacistSession;
  readonly activeBookletId: BookletId | null;
  readonly selectedSampleId: BookletId | null;
  readonly selectedCanton: CantonCode | null | undefined;
  readonly sessionRevision: number;
  readonly intake: PatientIntake;
  readonly evaluation: CounterEvaluationSummary;
  readonly relaySelections: Readonly<Record<string, "A" | "B">>;
  readonly wipedBannerVisible: boolean;
  readonly setLocale: (next: Locale) => void;
  readonly toggleTheme: () => void;
  readonly loginDemoPharmacist: () => void;
  readonly loginCustomPharmacist: (email: string, fphId: string) => void;
  readonly setCanton: (canton: CantonCode | null) => void;
  readonly updatePatientMeta: (
    patch: Partial<
      Pick<
        PatientIntake,
        "patientLabel" | "birthDateIso" | "sex" | "allergyNote"
      >
    >,
  ) => void;
  readonly toggleGate: (gateKey: keyof RedFlagGates) => void;
  readonly setPregnancyWeeks: (weeks: number | null) => void;
  readonly loadBookletPreset: (id: BookletId) => void;
  readonly updateDoseRow: (doseId: string, patch: Partial<DoseRecord>) => void;
  readonly addDoseRow: (row: DoseRecord) => void;
  readonly removeDoseRow: (doseId: string) => void;
  readonly chooseRelayHypothesis: (
    ambiguityId: string,
    choice: "A" | "B",
    setsLessThan3Dt: boolean,
  ) => void;
  readonly replaceIntake: (
    next: PatientIntake,
    bookletId?: BookletId | null,
  ) => void;
  readonly wipeRamSession: () => void;
}

export const DEMO_PHARMACIST: PharmacistSession = {
  loggedIn: true,
  fullName: "Dr. sc. ETH Elena Vogt",
  pharmacyName: "Apotheke am Paradeplatz · Zürich",
  fphCertificate: "FPH Vaccination & Blood Sampling · Fictional Sandbox",
  isDemoSandbox: true,
};

export const EMPTY_GATES: RedFlagGates = {
  pregnant: false,
  pregnancyWeeks: null,
  immunodeficiency: false,
  unknownVaccinationStatus: false,
  postExposure: false,
  lessThan3PrimaryDt: false,
  chronicRiskGroup: false,
  tickExposure: true,
  infantContact: false,
  outOfScopeQuery: false,
};
