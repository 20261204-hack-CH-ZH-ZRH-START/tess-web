import type { ClinicalAxisResult } from "@/domain/clinicalRulesCore";
import {
  addMonthsIso,
  computeCompletedYears,
  diffCalendarDays,
  EVALUATION_DATE_CH,
  EVALUATION_DATE_ISO,
  formatSwissDate,
  parseIsoDate,
} from "@/domain/dateMath";
import {
  getApprovedExternalLinks,
  getSourceById,
} from "@/domain/t01Repository";
import type {
  BonusVaccineId,
  DoseRecord,
  DueStatus,
  PatientIntake,
} from "@/domain/types";

function bonusProof(
  formula: string,
  lastIso: string | null,
  birthIso: string,
  intervalLabel: string,
  nextDueDate: string | null,
  steps: readonly string[],
  docId: "D01" | "D02",
  verbatimPassage: string,
) {
  const src = getSourceById(docId);
  return {
    formula,
    lastDoseDate: lastIso ? formatSwissDate(lastIso) : null,
    ageAtLastDose: lastIso ? computeCompletedYears(birthIso, lastIso) : null,
    intervalLabel,
    nextDueDate,
    evaluationDate: EVALUATION_DATE_CH,
    daysDelta: lastIso ? diffCalendarDays(lastIso, EVALUATION_DATE_ISO) : null,
    steps,
    docId,
    docTitle: src?.title ?? "Schweizerischer Impfplan 2026",
    docVersion: src?.versionDate ?? "Stand Februar 2026",
    verbatimPassage,
    links: getApprovedExternalLinks(),
  };
}

export function evaluateBonusClinicalAxis(
  vaccineId: BonusVaccineId,
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = intake.doses
    .filter((d) => d.vaccineId === vaccineId)
    .slice()
    .sort((a, b) => a.dateIso.localeCompare(b.dateIso));
  const last: DoseRecord | null = list.at(-1) ?? null;
  const birthYear = parseIsoDate(intake.birthDateIso)?.year ?? 1990;

  if (vaccineId === "mmr") {
    if (birthYear <= 1963) {
      return {
        dueStatus: "up_to_date",
        summaryCode: "mmr_born_pre1964",
        hasPriorDose: list.length > 0,
        followUps: [],
        proof: bonusProof(
          "Born <= 1963 -> presumed naturally immune per BAG D01",
          last?.dateIso ?? null,
          intake.birthDateIso,
          "Exempt (born <= 1963)",
          null,
          [`Birth year ${birthYear} <= 1963 -> MMR catch-up not required`],
          "D01",
          "D01 Schweizerischer Impfplan 2026: Personen mit Jahrgang <= 1963 gelten als immun gegen Masern, Mumps und Röteln.",
        ),
      };
    }
    const dueStatus: DueStatus =
      list.length >= 2
        ? "up_to_date"
        : list.length === 0
          ? "info_missing"
          : "catch_up";
    const nextIso =
      list.length === 1 && last
        ? formatSwissDate(addMonthsIso(last.dateIso, 1))
        : list.length >= 2
          ? null
          : EVALUATION_DATE_CH;
    return {
      dueStatus,
      summaryCode: list.length >= 2 ? "mmr_2doses_ok" : "mmr_needs_2doses",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: bonusProof(
        "Born >= 1964 -> 2 documented MMR doses (>= 1 month apart); LIVE vaccine",
        last?.dateIso ?? null,
        intake.birthDateIso,
        "2 doses (>= 1m)",
        nextIso,
        [
          `Birth year ${birthYear} >= 1964; documented MMR doses: ${list.length} of 2`,
          "MMR is a live attenuated vaccine (contraindicated in pregnancy/immunodeficiency; KLV Art. 4a Abs. 1bis medical order rule applies)",
        ],
        "D01",
        "D01 Schweizerischer Impfplan 2026: Nachholimpfung bis zu 2 Dosen MMR (Mindestabstand 1 Monat) für alle nach 1963 geborenen ungeimpften Personen.",
      ),
    };
  }

  if (vaccineId === "hepb") {
    const completeAdolescent =
      list.length >= 2 && list.every((d) => d.isAdolescent20mcgHepB);
    const complete = list.length >= 3 || completeAdolescent;
    return {
      dueStatus: complete ? "up_to_date" : "catch_up",
      summaryCode: complete ? "hepb_complete" : "hepb_catchup_open",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: bonusProof(
        "HBV basic immunisation: 3 doses (0, 1, 6m) or 2x adult 20mcg at age 11–15y (0, 6m)",
        last?.dateIso ?? null,
        intake.birthDateIso,
        completeAdolescent ? "2-dose 11–15y complete" : "3-dose series",
        complete ? null : EVALUATION_DATE_CH,
        [
          `Documented Hepatitis B doses: ${list.length}${completeAdolescent ? " (2x adult 20mcg adolescent regimen)" : ""}`,
        ],
        "D01",
        "D01 Schweizerischer Impfplan 2026: Hepatitis-B-Basisimpfung für alle Erwachsenen ohne Altersgrenze empfohlen (3 Dosen 0, 1, 6 Monate; 11–15 Jahre: 2 Erwachsenendosen 0, 6 Monate).",
      ),
    };
  }

  if (vaccineId === "hpv") {
    const complete = list.length >= 2;
    const eligible = age <= 26;
    return {
      dueStatus: complete
        ? "up_to_date"
        : eligible
          ? "catch_up"
          : "not_recommended",
      summaryCode: complete
        ? "hpv_complete"
        : eligible
          ? "hpv_catchup_eligible"
          : "hpv_over_26",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: bonusProof(
        "HPV catch-up recommended 15–26y (3 doses; 2 doses if Dose 1 < 15th birthday)",
        last?.dateIso ?? null,
        intake.birthDateIso,
        "Age <= 26y",
        !complete && eligible ? EVALUATION_DATE_CH : null,
        [`Patient age ${age}y; documented HPV doses: ${list.length}`],
        "D01",
        "D01 Schweizerischer Impfplan 2026: HPV-Basis-/ergänzende Impfung für 11–26-Jährige (ab 15. Geburtstag 3 Dosen 0, 2, 6 Monate).",
      ),
    };
  }

  if (vaccineId === "hepa") {
    const complete = list.length >= 2;
    return {
      dueStatus: complete ? "up_to_date" : "not_recommended",
      summaryCode: complete ? "hepa_complete" : "hepa_risk_travel_only",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: bonusProof(
        "Hepatitis A: 2 doses (0, 6–12m) or 3x Twinrix for travel/risk indications",
        last?.dateIso ?? null,
        intake.birthDateIso,
        "2 doses (0, 6–12m)",
        null,
        [`Documented Hepatitis A / Twinrix doses: ${list.length}`],
        "D01",
        "D01 Schweizerischer Impfplan 2026: Hepatitis A für Risikogruppen und Reisende in Endemiegebiete (2 Dosen).",
      ),
    };
  }

  if (vaccineId === "varicella") {
    const complete = list.length >= 2;
    return {
      dueStatus: complete
        ? "up_to_date"
        : age < 40
          ? "info_missing"
          : "not_recommended",
      summaryCode: complete ? "vzv_complete" : "vzv_serology_or_history",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: bonusProof(
        "Varicella catch-up (< 40y non-immune): 2 doses >= 4w apart (LIVE vaccine)",
        last?.dateIso ?? null,
        intake.birthDateIso,
        "2 doses (< 40y)",
        null,
        [
          `Age ${age}y; live attenuated vaccine requires anamnesis/doctor prescription if non-immune`,
        ],
        "D01",
        "D01 Schweizerischer Impfplan 2026: Varizellen-Nachholimpfung (2 Dosen) für nicht-immune Personen < 40 Jahre.",
      ),
    };
  }

  return {
    dueStatus: list.length >= 2 ? "up_to_date" : "not_recommended",
    summaryCode: "mpox_medical_order_only",
    hasPriorDose: list.length > 0,
    followUps: [],
    proof: bonusProof(
      "Mpox (MVA-BN): 2 doses >= 28d apart for risk groups; medical order mandatory under KLV",
      last?.dateIso ?? null,
      intake.birthDateIso,
      "Doctor order required",
      null,
      [
        "KLV Art. 4a Abs. 1bis explicitly requires a medical order for mpox cost coverage",
      ],
      "D02",
      "D02/D03 KLV Art. 4a Abs. 1bis (ab 01.01.2027): Ärztliche Verordnung erforderlich bei Mpox-Impfung.",
    ),
  };
}
