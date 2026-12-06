import { EVALUATION_DATE_CH } from "@/domain/dateMath";
import {
  getApprovedExternalLinks,
  getSourceById,
} from "@/domain/t01Repository";
import type {
  CalculationProof,
  CoreVaccineId,
  DoseRecord,
  DueStatus,
  FollowUpPrompt,
} from "@/domain/types";

export interface ClinicalAxisResult {
  readonly dueStatus: DueStatus;
  readonly summaryCode: string;
  readonly hasPriorDose: boolean;
  readonly proof: CalculationProof;
  readonly followUps: readonly FollowUpPrompt[];
}

export function buildClinicalProof(params: {
  formula: string;
  lastDoseDate: string | null;
  ageAtLastDose: number | null;
  intervalLabel: string;
  nextDueDate: string | null;
  daysDelta: number | null;
  steps: readonly string[];
  docId: "D01" | "D02" | "D05";
  verbatimPassage: string;
}): CalculationProof {
  const src = getSourceById(params.docId);
  return {
    formula: params.formula,
    lastDoseDate: params.lastDoseDate,
    ageAtLastDose: params.ageAtLastDose,
    intervalLabel: params.intervalLabel,
    nextDueDate: params.nextDueDate,
    evaluationDate: EVALUATION_DATE_CH,
    daysDelta: params.daysDelta,
    steps: params.steps,
    docId: params.docId,
    docTitle: src?.title ?? "Schweizerischer Impfplan 2026",
    docVersion: src?.versionDate ?? "Stand Februar 2026",
    verbatimPassage: params.verbatimPassage,
    links: getApprovedExternalLinks(),
  };
}

export function getSortedCoreDoses(
  doses: readonly DoseRecord[],
  vaccineId: CoreVaccineId,
): DoseRecord[] {
  return doses
    .filter((d) => d.vaccineId === vaccineId)
    .slice()
    .sort((a, b) => a.dateIso.localeCompare(b.dateIso));
}
