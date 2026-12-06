import {
  buildClinicalProof,
  type ClinicalAxisResult,
  getSortedCoreDoses,
} from "@/domain/clinicalProofBuilder";
import {
  addMonthsIso,
  addYearsIso,
  computeCompletedYears,
  diffCalendarDays,
  EVALUATION_DATE_CH,
  EVALUATION_DATE_ISO,
  formatSwissDate,
  SEASON_2026_START_ISO,
} from "@/domain/dateMath";
import type {
  DoseRecord,
  DueStatus,
  FollowUpPrompt,
  PatientIntake,
} from "@/domain/types";

export function evalSeasonalVaccine(
  vaccineId: "influenza" | "covid19",
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, vaccineId);
  const last = list.at(-1) ?? null;
  const indicated =
    age >= 65 ||
    intake.gates.chronicRiskGroup ||
    intake.gates.pregnant ||
    (vaccineId === "influenza" && intake.gates.infantContact);
  const inCurrentSeason =
    last !== null && last.dateIso >= SEASON_2026_START_ISO;
  const followUps: FollowUpPrompt[] = [];
  if (age < 65 && !intake.gates.chronicRiskGroup) {
    followUps.push({
      id: `${vaccineId}-risk`,
      gateKey: "chronicRiskGroup",
      impactRank: 2,
      reasonCode: "seasonal_risk_indication",
    });
  }
  const dueStatus: DueStatus = !indicated
    ? "not_recommended"
    : inCurrentSeason
      ? "up_to_date"
      : "booster_due";
  const lastAge = last
    ? computeCompletedYears(intake.birthDateIso, last.dateIso)
    : null;
  return {
    dueStatus,
    summaryCode: inCurrentSeason
      ? "season_2026_done"
      : indicated
        ? "season_2026_due"
        : "season_optional_healthy",
    hasPriorDose: list.length > 0,
    followUps,
    proof: buildClinicalProof({
      formula:
        vaccineId === "influenza"
          ? "Seasonal 2026/27 (>= 01.09.2026) if age >= 65y, pregnant, or chronic risk"
          : "Autumn/Winter 2026/27 (>= 6m post last dose) if age >= 65y or chronic risk",
      lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
      ageAtLastDose: lastAge,
      intervalLabel:
        vaccineId === "influenza" ? "Annual Oct–Feb" : ">= 6 months",
      nextDueDate: indicated && !inCurrentSeason ? EVALUATION_DATE_CH : null,
      daysDelta: last
        ? diffCalendarDays(last.dateIso, EVALUATION_DATE_ISO)
        : null,
      steps: [
        `Patient age on ${EVALUATION_DATE_CH}: ${age}y`,
        last
          ? `Last documented dose: ${formatSwissDate(last.dateIso)} (${last.rawLabel})`
          : "No seasonal 2026/27 dose documented",
        indicated
          ? "Target group criterion met (age >= 65y / pregnancy / chronic risk)"
          : "No routine BAG target risk criterion active",
      ],
      docId: "D01",
      verbatimPassage:
        vaccineId === "influenza"
          ? "D01 Schweizerischer Impfplan 2026 (Feb 2026): Jährliche Grippeimpfung (Okt.–Feb.) empfohlen für Personen ab 65 Jahren, Schwangere und Personen mit erhöhtem Komplikationsrisiko."
          : "D01 Schweizerischer Impfplan 2026 (Feb 2026): COVID-19-Impfung im Herbst/Winter (Mindestabstand 6 Monate) empfohlen für Personen >= 65 Jahre und Risikopersonen ab 16 Jahren.",
    }),
  };
}

export function evalFsmeVaccine(intake: PatientIntake): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "fsme");
  const last = list.at(-1) ?? null;
  const lastAge = last
    ? computeCompletedYears(intake.birthDateIso, last.dateIso)
    : null;
  if (!intake.gates.tickExposure) {
    return {
      dueStatus: "not_recommended",
      summaryCode: "fsme_no_exposure",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: buildClinicalProof({
        formula: "FSME exposure = false -> no indication",
        lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
        ageAtLastDose: lastAge,
        intervalLabel: "Exposure-gated",
        nextDueDate: null,
        daysDelta: null,
        steps: ["Tick exposure toggled off for patient"],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: FSME-Impfung empfohlen für alle Personen (ab 3 Jahren) mit Zeckenexposition in Endemiegebieten.",
      }),
    };
  }
  if (list.length < 3) {
    const nextIso =
      list.length === 1 && last
        ? addMonthsIso(last.dateIso, 1)
        : list.length === 2 && last
          ? addMonthsIso(last.dateIso, 5)
          : EVALUATION_DATE_ISO;
    const delta = diffCalendarDays(nextIso, EVALUATION_DATE_ISO);
    return {
      dueStatus: delta >= 0 ? "catch_up" : "up_to_date",
      summaryCode: `fsme_primary_${list.length}_of_3`,
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: buildClinicalProof({
        formula:
          "Primary FSME 3-dose series (0, 1m, 5–12m); never restart series",
        lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
        ageAtLastDose: lastAge,
        intervalLabel: list.length === 1 ? "+1 month" : "+5–12 months",
        nextDueDate: formatSwissDate(nextIso),
        daysDelta: delta,
        steps: [
          `Documented FSME doses: ${list.length} of 3 primary doses`,
          last
            ? `Last dose ${formatSwissDate(last.dateIso)} -> earliest next dose ${formatSwissDate(nextIso)}`
            : "Start Dose 1 of 3 primary immunisation",
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Grundimmunisierung 3 Dosen (0, 1, 5–12 Monate); jede dokumentierte Dosis zählt – unvollständige Serien werden fortgesetzt.",
      }),
    };
  }
  const latest = last as DoseRecord;
  const dueIso = addYearsIso(latest.dateIso, 10);
  const delta = diffCalendarDays(dueIso, EVALUATION_DATE_ISO);
  return {
    dueStatus: delta >= 0 ? "booster_due" : "up_to_date",
    summaryCode: delta >= 0 ? "fsme_10y_due" : "fsme_10y_ok",
    hasPriorDose: true,
    followUps: [],
    proof: buildClinicalProof({
      formula:
        "Complete 3-dose FSME series -> Auffrischimpfung alle 10 Jahre (+10y)",
      lastDoseDate: formatSwissDate(latest.dateIso),
      ageAtLastDose: lastAge,
      intervalLabel: "+10 years",
      nextDueDate: formatSwissDate(dueIso),
      daysDelta: delta,
      steps: [
        `Primary 3+ doses documented (${list.length} total doses)`,
        `${formatSwissDate(latest.dateIso)} + 10 years = ${formatSwissDate(dueIso)} vs ${EVALUATION_DATE_CH} (${delta >= 0 ? `overdue by ${delta}d` : `in ${Math.abs(delta)}d`})`,
      ],
      docId: "D01",
      verbatimPassage:
        "D01 Schweizerischer Impfplan 2026 (Kap. FSME): Auffrischimpfungen alle 10 Jahre nach abgeschlossener Grundimmunisierung (3 Dosen).",
    }),
  };
}

export function evalZosterVaccine(
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "zoster");
  const last = list.at(-1) ?? null;
  const lastAge = last
    ? computeCompletedYears(intake.birthDateIso, last.dateIso)
    : null;
  const indicated = age >= 65 || (age >= 18 && intake.gates.immunodeficiency);
  if (!indicated) {
    return {
      dueStatus: "not_recommended",
      summaryCode: "zoster_under_65",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: buildClinicalProof({
        formula:
          "RZV 2 doses (0, 2m) if age >= 65y (or >= 18y immunodeficient)",
        lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
        ageAtLastDose: lastAge,
        intervalLabel: "2 doses, +2 months",
        nextDueDate: null,
        daysDelta: null,
        steps: [`Patient age ${age}y < 65y without immunodeficiency`],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Herpes zoster (adjuvantierter Subunit-Impfstoff, 2 Dosen im Abstand von 2 Monaten) für alle Personen ab 65 Jahren.",
      }),
    };
  }
  if (list.length >= 2 && last) {
    return {
      dueStatus: "up_to_date",
      summaryCode: "zoster_2doses_complete",
      hasPriorDose: true,
      followUps: [],
      proof: buildClinicalProof({
        formula: "2 documented RZV doses (>= 4–8w apart) -> complete",
        lastDoseDate: formatSwissDate(last.dateIso),
        ageAtLastDose: lastAge,
        intervalLabel: "2-dose series complete",
        nextDueDate: null,
        daysDelta: null,
        steps: [
          `2 subunit zoster doses documented; last on ${formatSwissDate(last.dateIso)}`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: 2 Dosen im Abstand von 2 Monaten; derzeit keine weitere Auffrischung empfohlen.",
      }),
    };
  }
  if (list.length === 1 && last) {
    const dueIso = addMonthsIso(last.dateIso, 2);
    const delta = diffCalendarDays(dueIso, EVALUATION_DATE_ISO);
    return {
      dueStatus: delta >= 0 ? "catch_up" : "up_to_date",
      summaryCode: delta >= 0 ? "zoster_dose2_due" : "zoster_dose2_wait",
      hasPriorDose: true,
      followUps: [],
      proof: buildClinicalProof({
        formula: "Dose 1 date + 2 calendar months = Dose 2 target date",
        lastDoseDate: formatSwissDate(last.dateIso),
        ageAtLastDose: lastAge,
        intervalLabel: "+2 months",
        nextDueDate: formatSwissDate(dueIso),
        daysDelta: delta,
        steps: [
          `Dose 1 on ${formatSwissDate(last.dateIso)} + 2 months = ${formatSwissDate(dueIso)}`,
          delta >= 0
            ? `Dose 2 due now (${delta}d past +2m)`
            : `Standard +2m reached on ${formatSwissDate(dueIso)} (in ${Math.abs(delta)} days)`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: 2 Dosen adjuvanter Subunit-Impfstoff im Abstand von 2 Monaten.",
      }),
    };
  }
  return {
    dueStatus: "catch_up",
    summaryCode: "zoster_dose1_due",
    hasPriorDose: false,
    followUps: [],
    proof: buildClinicalProof({
      formula: "Age >= 65y & 0 RZV doses -> Dose 1 of 2 due now",
      lastDoseDate: null,
      ageAtLastDose: null,
      intervalLabel: "0, +2 months",
      nextDueDate: EVALUATION_DATE_CH,
      daysDelta: 0,
      steps: [`Patient age ${age}y >= 65y with 0 subunit zoster doses`],
      docId: "D01",
      verbatimPassage:
        "D01 Schweizerischer Impfplan 2026: Empfohlene Impfung mit 2 Dosen für alle Personen ab 65 Jahren.",
    }),
  };
}
