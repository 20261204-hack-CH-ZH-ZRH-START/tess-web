import type { ClinicalAxisResult } from "@/domain/clinicalProofBuilder";
import {
  evalDtpaVaccine,
  evalPneumoVaccine,
} from "@/domain/clinicalRulesDtpaPneumo";
import {
  evalMeningoVaccine,
  evalRsvVaccine,
} from "@/domain/clinicalRulesMeningoRsv";
import {
  evalFsmeVaccine,
  evalSeasonalVaccine,
  evalZosterVaccine,
} from "@/domain/clinicalRulesSeasonalFsmeZoster";
import type { CoreVaccineId, PatientIntake } from "@/domain/types";

export type { ClinicalAxisResult };

export function evaluateCoreClinicalAxis(
  vaccineId: CoreVaccineId,
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  switch (vaccineId) {
    case "influenza":
    case "covid19":
      return evalSeasonalVaccine(vaccineId, intake, age);
    case "fsme":
      return evalFsmeVaccine(intake);
    case "zoster":
      return evalZosterVaccine(intake, age);
    case "dtpa":
      return evalDtpaVaccine(intake, age);
    case "pneumococcal":
      return evalPneumoVaccine(intake, age);
    case "meningococcal":
      return evalMeningoVaccine(intake, age);
    case "rsv":
      return evalRsvVaccine(intake, age);
  }
}
