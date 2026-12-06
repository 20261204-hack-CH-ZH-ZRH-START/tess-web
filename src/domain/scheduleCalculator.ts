import { evaluateBonusClinicalAxis } from "@/domain/clinicalRulesBonus";
import { evaluateCoreClinicalAxis } from "@/domain/clinicalRulesCore";
import {
  computeCompletedYears,
  EVALUATION_DATE_CH,
  KLV_EFFECTIVE_DATE_CH,
  PACK_FREEZE_DATE_CH,
} from "@/domain/dateMath";
import { getCantonalRule, getCantonMetadata } from "@/domain/t01Repository";
import type {
  ActionVerdict,
  BonusVaccineId,
  CantonalPermission,
  CantonalRule,
  CoreVaccineId,
  CounterEvaluationSummary,
  FollowUpPrompt,
  OkpCoverageStatus,
  PatientIntake,
  VaccineEvaluation,
} from "@/domain/types";
import {
  BONUS_VACCINE_IDS,
  CORE_VACCINE_IDS,
  VACCINE_CATALOG,
} from "@/domain/vaccineCatalog";

function collectRedFlags(
  intake: PatientIntake,
  age: number,
  isLiveVaccine: boolean,
  vaccineId: string,
): string[] {
  const flags: string[] = [];
  if (age < 16) {
    flags.push("age_under_16");
  }
  if (intake.gates.pregnant) {
    flags.push("pregnancy_prescription_gate");
  }
  if (intake.gates.immunodeficiency) {
    flags.push("immunodeficiency_gate");
  }
  if (intake.gates.unknownVaccinationStatus) {
    flags.push("unknown_status_no_record");
  }
  if (intake.gates.postExposure) {
    flags.push("post_exposure_gate");
  }
  if (vaccineId === "dtpa" && intake.gates.lessThan3PrimaryDt) {
    flags.push("dt_primary_catchup_gate");
  }
  if (isLiveVaccine) {
    flags.push("live_vaccine_gate");
  }
  if (vaccineId === "mpox") {
    flags.push("mpox_prescription_gate");
  }
  return flags;
}

function resolveBonusCantonalPermission(
  intake: PatientIntake,
  isLiveVaccine: boolean,
  vaccineId: BonusVaccineId,
): CantonalPermission {
  if (vaccineId === "mpox") {
    return "Not in cantonal list";
  }
  const meta = getCantonMetadata(intake.canton);
  const condLower = meta.generalConditions.toLowerCase();
  if (
    isLiveVaccine &&
    (condLower.includes("non-live") || condLower.includes("not allowed: live"))
  ) {
    return "Not in cantonal list";
  }
  if (intake.canton === "GR") {
    return "Follow-up doses only";
  }
  if (
    condLower.includes("swiss vaccination plan") ||
    condLower.includes("national plan") ||
    condLower.includes("swiss plan")
  ) {
    return "Allowed";
  }
  return isLiveVaccine ? "Not in cantonal list" : "Follow-up doses only";
}

function resolveOkpStatus(params: {
  vaccineId: string;
  dueStatus: VaccineEvaluation["dueStatus"];
  cantonalAllowedNow: boolean;
  redFlags: readonly string[];
  intake: PatientIntake;
  age: number;
}): OkpCoverageStatus {
  const { vaccineId, dueStatus, cantonalAllowedNow, redFlags, intake, age } =
    params;
  if (dueStatus === "not_recommended") {
    return "not_indicated";
  }
  if (vaccineId === "rsv" && !intake.gates.pregnant) {
    return "not_okp_self_pay";
  }
  if (vaccineId === "hepa") {
    return intake.gates.chronicRiskGroup
      ? "okp_franchise_exempt"
      : "not_okp_self_pay";
  }
  if (redFlags.length > 0 || !cantonalAllowedNow || age < 16) {
    return "okp_medical_order_required";
  }
  return "okp_franchise_exempt";
}

function buildSingleEvaluation(
  vaccineId: CoreVaccineId | BonusVaccineId,
  intake: PatientIntake,
  age: number,
): VaccineEvaluation {
  const descriptor = VACCINE_CATALOG[vaccineId];
  const clinical = descriptor.isCore
    ? evaluateCoreClinicalAxis(vaccineId as CoreVaccineId, intake, age)
    : evaluateBonusClinicalAxis(vaccineId as BonusVaccineId, intake, age);

  const cantonalRule: CantonalRule | null = descriptor.isCore
    ? getCantonalRule(intake.canton, vaccineId as CoreVaccineId)
    : null;

  const cantonalPermission: CantonalPermission = cantonalRule
    ? cantonalRule.permission
    : resolveBonusCantonalPermission(
        intake,
        descriptor.isLiveAttenuated,
        vaccineId as BonusVaccineId,
      );

  const minAge = cantonalRule?.minAge ?? 16;
  const ageMeetsCanton = minAge !== null && age >= minAge;
  const redFlags = collectRedFlags(
    intake,
    age,
    descriptor.isLiveAttenuated,
    vaccineId,
  );
  if (cantonalRule && minAge !== null && age < minAge && age >= 16) {
    redFlags.push(`cantonal_min_age_${minAge}`);
  }

  const followUpSatisfied =
    cantonalPermission !== "Follow-up doses only" || clinical.hasPriorDose;
  const cantonalAllowedNow =
    cantonalPermission !== "Not in cantonal list" &&
    followUpSatisfied &&
    ageMeetsCanton;

  let actionVerdict: ActionVerdict = "pharmacy_allowed";
  if (
    intake.gates.outOfScopeQuery ||
    (intake.gates.unknownVaccinationStatus && !clinical.hasPriorDose)
  ) {
    actionVerdict = "unknown_refer_source";
  } else if (!cantonalAllowedNow || redFlags.length > 0) {
    actionVerdict = "doctor_needed";
  }

  const okpStatus = resolveOkpStatus({
    vaccineId,
    dueStatus: clinical.dueStatus,
    cantonalAllowedNow,
    redFlags,
    intake,
    age,
  });

  return {
    vaccineId,
    isCore: descriptor.isCore,
    isLiveVaccine: descriptor.isLiveAttenuated,
    dueStatus: clinical.dueStatus,
    cantonalPermission,
    cantonalRule,
    okpStatus,
    actionVerdict,
    redFlagReasons: redFlags,
    summaryCode: clinical.summaryCode,
    proof: clinical.proof,
    followUps: clinical.followUps,
  };
}

export function evaluatePatientCounter(
  intake: PatientIntake,
): CounterEvaluationSummary {
  const age = computeCompletedYears(intake.birthDateIso);
  const cantonMeta = getCantonMetadata(intake.canton);

  const coreEvaluations = CORE_VACCINE_IDS.map((id) =>
    buildSingleEvaluation(id, intake, age),
  );
  const bonusEvaluations = BONUS_VACCINE_IDS.map((id) =>
    buildSingleEvaluation(id, intake, age),
  );

  const seenGates = new Set<string>();
  const topFollowUps: FollowUpPrompt[] = [
    ...coreEvaluations,
    ...bonusEvaluations,
  ]
    .flatMap((ev) => ev.followUps)
    .sort((a, b) => a.impactRank - b.impactRank)
    .filter((item) => {
      if (seenGates.has(item.gateKey)) {
        return false;
      }
      seenGates.add(item.gateKey);
      return true;
    });

  const actionableCore = coreEvaluations.filter(
    (ev) => ev.dueStatus === "booster_due" || ev.dueStatus === "catch_up",
  );

  return {
    evaluationDate: EVALUATION_DATE_CH,
    packFreezeDate: PACK_FREEZE_DATE_CH,
    klvEffectiveDate: KLV_EFFECTIVE_DATE_CH,
    patientAgeYears: age,
    cantonMeta,
    coreEvaluations,
    bonusEvaluations,
    topFollowUps,
    pharmacyActionCount: actionableCore.filter(
      (ev) => ev.actionVerdict === "pharmacy_allowed",
    ).length,
    doctorReferralCount: coreEvaluations.filter(
      (ev) =>
        (ev.dueStatus === "booster_due" ||
          ev.dueStatus === "catch_up" ||
          ev.dueStatus === "info_missing") &&
        ev.actionVerdict === "doctor_needed",
    ).length,
    conformalAbstainCount: coreEvaluations.filter(
      (ev) => ev.actionVerdict === "unknown_refer_source",
    ).length,
  };
}
