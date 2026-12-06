export type Locale = "en" | "es" | "de" | "fr" | "it";

export type CantonCode =
  | "AG"
  | "AI"
  | "AR"
  | "BE"
  | "BL"
  | "BS"
  | "FR"
  | "GE"
  | "GL"
  | "GR"
  | "JU"
  | "LU"
  | "NE"
  | "NW"
  | "OW"
  | "SG"
  | "SH"
  | "SO"
  | "SZ"
  | "TG"
  | "TI"
  | "UR"
  | "VD"
  | "VS"
  | "ZG"
  | "ZH";

export type CoreVaccineId =
  | "influenza"
  | "covid19"
  | "fsme"
  | "zoster"
  | "dtpa"
  | "pneumococcal"
  | "meningococcal"
  | "rsv";

export type BonusVaccineId =
  | "mmr"
  | "hepb"
  | "hepa"
  | "hpv"
  | "varicella"
  | "mpox";

export type VaccineId = CoreVaccineId | BonusVaccineId;

export type DueStatus =
  | "up_to_date"
  | "booster_due"
  | "catch_up"
  | "info_missing"
  | "not_recommended";

export type CantonalPermission =
  | "Allowed"
  | "Follow-up doses only"
  | "Not in cantonal list";

export type ActionVerdict =
  | "pharmacy_allowed"
  | "doctor_needed"
  | "unknown_refer_source";

export type OkpCoverageStatus =
  | "okp_franchise_exempt"
  | "okp_medical_order_required"
  | "not_okp_self_pay"
  | "not_indicated";

export interface RedFlagGates {
  readonly pregnant: boolean;
  readonly pregnancyWeeks: number | null;
  readonly immunodeficiency: boolean;
  readonly unknownVaccinationStatus: boolean;
  readonly postExposure: boolean;
  readonly lessThan3PrimaryDt: boolean;
  readonly chronicRiskGroup: boolean;
  readonly tickExposure: boolean;
  readonly infantContact: boolean;
  readonly outOfScopeQuery: boolean;
}

export interface BoundingBox {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface DoseRecord {
  readonly id: string;
  readonly vaccineId: VaccineId;
  readonly rawLabel: string;
  readonly tradeName?: string;
  readonly dateIso: string;
  readonly dateDisplay: string;
  readonly partialYearOnly?: boolean;
  readonly isPolysaccharidePpv23?: boolean;
  readonly isMenB?: boolean;
  readonly isAdolescent20mcgHepB?: boolean;
  readonly documentedByDoctor?: boolean;
  readonly lot?: string;
  readonly provider?: string;
  readonly confidence: number;
  readonly pageImage?: string;
  readonly bbox?: BoundingBox;
  readonly ambiguityId?: string;
}

export interface PatientIntake {
  readonly patientLabel: string;
  readonly birthDateIso: string;
  readonly sex: "f" | "m" | "x";
  readonly canton: CantonCode;
  readonly allergyNote: string;
  readonly gates: RedFlagGates;
  readonly doses: readonly DoseRecord[];
}

export interface CantonalRule {
  readonly key: string;
  readonly t01Key: string;
  readonly canton: CantonCode;
  readonly cantonName: string;
  readonly vaccineId: CoreVaccineId;
  readonly vaccineLabel: string;
  readonly permission: CantonalPermission;
  readonly minAge: number | null;
  readonly prescriptionNeeded: string;
  readonly note: string;
  readonly pharmaSuisse: string;
  readonly hasPharmaSuisseConflict: boolean;
  readonly noIpvPolioCombo: boolean;
  readonly status: string;
  readonly source: string;
  readonly sourceUrl: string;
  readonly sourceDate: string;
}

export interface CantonMetadata {
  readonly code: CantonCode;
  readonly name: string;
  readonly generalConditions: string;
  readonly source: string;
  readonly sourceUrl: string;
  readonly sourceDate: string;
  readonly secondCheck: string;
  readonly status: string;
}

export interface OfficialLinkRef {
  readonly id: string;
  readonly title: string;
  readonly url: string;
}

export interface CalculationProof {
  readonly formula: string;
  readonly lastDoseDate: string | null;
  readonly ageAtLastDose: number | null;
  readonly intervalLabel: string;
  readonly nextDueDate: string | null;
  readonly evaluationDate: "05.12.2026";
  readonly daysDelta: number | null;
  readonly steps: readonly string[];
  readonly docId: string;
  readonly docTitle: string;
  readonly docVersion: string;
  readonly verbatimPassage: string;
  readonly links: readonly OfficialLinkRef[];
}

export interface FollowUpPrompt {
  readonly id: string;
  readonly gateKey: keyof RedFlagGates;
  readonly impactRank: number;
  readonly reasonCode: string;
}

export interface VaccineEvaluation {
  readonly vaccineId: VaccineId;
  readonly isCore: boolean;
  readonly isLiveVaccine: boolean;
  readonly dueStatus: DueStatus;
  readonly cantonalPermission: CantonalPermission;
  readonly cantonalRule: CantonalRule | null;
  readonly okpStatus: OkpCoverageStatus;
  readonly actionVerdict: ActionVerdict;
  readonly redFlagReasons: readonly string[];
  readonly summaryCode: string;
  readonly proof: CalculationProof;
  readonly followUps: readonly FollowUpPrompt[];
}

export interface CounterEvaluationSummary {
  readonly evaluationDate: "05.12.2026";
  readonly packFreezeDate: "02.12.2026";
  readonly klvEffectiveDate: "01.01.2027";
  readonly patientAgeYears: number;
  readonly cantonMeta: CantonMetadata;
  readonly coreEvaluations: readonly VaccineEvaluation[];
  readonly bonusEvaluations: readonly VaccineEvaluation[];
  readonly topFollowUps: readonly FollowUpPrompt[];
  readonly pharmacyActionCount: number;
  readonly doctorReferralCount: number;
  readonly conformalAbstainCount: number;
}
