import {
  buildClinicalProof,
  type ClinicalAxisResult,
  getSortedCoreDoses,
} from "@/domain/clinicalProofBuilder";
import {
  addMonthsIso,
  computeCompletedYears,
  diffCalendarDays,
  EVALUATION_DATE_CH,
  EVALUATION_DATE_ISO,
  formatSwissDate,
} from "@/domain/dateMath";
import type { DoseRecord, FollowUpPrompt, PatientIntake } from "@/domain/types";

export function evalMeningoVaccine(
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "meningococcal");
  const menBDoses = list.filter((d) => d.isMenB);
  const acwyDoses = list.filter((d) => !d.isMenB && d.dateIso >= "2010-01-01");
  if (menBDoses.length === 1) {
    const firstB = menBDoses[0] as DoseRecord;
    const dueIso = addMonthsIso(firstB.dateIso, 1);
    const delta = diffCalendarDays(dueIso, EVALUATION_DATE_ISO);
    return {
      dueStatus: delta >= 0 ? "catch_up" : "up_to_date",
      summaryCode: delta >= 0 ? "menb_dose2_due" : "menb_dose2_wait",
      hasPriorDose: true,
      followUps: [],
      proof: buildClinicalProof({
        formula:
          "4CMenB (Bexsero) 2-dose series -> Dose 2 >= 1–2 months after Dose 1",
        lastDoseDate: formatSwissDate(firstB.dateIso),
        ageAtLastDose: computeCompletedYears(
          intake.birthDateIso,
          firstB.dateIso,
        ),
        intervalLabel: ">= 1 month",
        nextDueDate: formatSwissDate(dueIso),
        daysDelta: delta,
        steps: [
          `4CMenB Dose 1/2 on ${formatSwissDate(firstB.dateIso)} + 1m = ${formatSwissDate(dueIso)} (${delta}d past minimum)`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Meningokokken B (4CMenB) ergänzend 11–15 Jahre (Nachholimpfung bis zum 20. Geburtstag): 2 Dosen im Mindestabstand von 1–2 Monaten.",
      }),
    };
  }
  if (
    age >= 16 &&
    age < 20 &&
    (acwyDoses.length === 0 || menBDoses.length < 2)
  ) {
    return {
      dueStatus: "catch_up",
      summaryCode: "meningo_adolescent_catchup",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: buildClinicalProof({
        formula:
          "Age 16–19y (< 20th birthday) -> MenACWY (1x) + 4CMenB (2x) catch-up",
        lastDoseDate: list.at(-1)
          ? formatSwissDate((list.at(-1) as DoseRecord).dateIso)
          : null,
        ageAtLastDose: null,
        intervalLabel: "Until 20th birthday",
        nextDueDate: EVALUATION_DATE_CH,
        daysDelta: 0,
        steps: [
          `Patient age ${age}y (< 20y); MenACWY=${acwyDoses.length}, MenB=${menBDoses.length}`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Ergänzende Impfung gegen Meningokokken ACWY und B für 11–15-Jährige, Nachholimpfung bis zum 20. Geburtstag.",
      }),
    };
  }
  return {
    dueStatus: list.length >= 2 && age < 20 ? "up_to_date" : "not_recommended",
    summaryCode: "meningo_not_routine_adult",
    hasPriorDose: list.length > 0,
    followUps: [],
    proof: buildClinicalProof({
      formula:
        "Routine catch-up ends at 20th birthday unless exposure/asplenia risk",
      lastDoseDate: list.at(-1)
        ? formatSwissDate((list.at(-1) as DoseRecord).dateIso)
        : null,
      ageAtLastDose: null,
      intervalLabel: "Risk/travel >= 20y",
      nextDueDate: null,
      daysDelta: null,
      steps: [
        `Patient age ${age}y; no active meningococcal risk factor flagged`,
      ],
      docId: "D01",
      verbatimPassage:
        "D01 Schweizerischer Impfplan 2026: Ab 20 Jahren nur bei spezifischen medizinischen oder epidemiologischen Risiken.",
    }),
  };
}

export function evalRsvVaccine(
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "rsv");
  const maternalWindow =
    intake.gates.pregnant &&
    (intake.gates.pregnancyWeeks ?? 0) >= 32 &&
    (intake.gates.pregnancyWeeks ?? 0) <= 36;
  const olderAdultIndicated =
    age >= 75 || (age >= 60 && intake.gates.chronicRiskGroup);
  const followUps: FollowUpPrompt[] = [];
  if (age >= 60 && age < 75 && !intake.gates.chronicRiskGroup) {
    followUps.push({
      id: "rsv-60-74-risk",
      gateKey: "chronicRiskGroup",
      impactRank: 1,
      reasonCode: "rsv_60_74_chronic_risk",
    });
  }
  if (list.length >= 1 && !maternalWindow) {
    const last = list.at(-1) as DoseRecord;
    return {
      dueStatus: "up_to_date",
      summaryCode: "rsv_single_dose_done",
      hasPriorDose: true,
      followUps,
      proof: buildClinicalProof({
        formula: "Single RSV adult dose documented -> up to date",
        lastDoseDate: formatSwissDate(last.dateIso),
        ageAtLastDose: computeCompletedYears(intake.birthDateIso, last.dateIso),
        intervalLabel: "Single dose",
        nextDueDate: null,
        daysDelta: null,
        steps: [`RSV dose documented on ${formatSwissDate(last.dateIso)}`],
        docId: "D05",
        verbatimPassage:
          "D05 BAG Bulletin 2026 (29.09.2026): Einmalige RSV-Impfung vor Beginn der RSV-Saison für alle >= 75 Jahre sowie 60–74-Jährige mit erhöhtem Risiko.",
      }),
    };
  }
  if (maternalWindow || olderAdultIndicated) {
    return {
      dueStatus: "catch_up",
      summaryCode: maternalWindow
        ? "rsv_maternal_32_36w"
        : "rsv_older_adult_due",
      hasPriorDose: list.length > 0,
      followUps,
      proof: buildClinicalProof({
        formula: maternalWindow
          ? "Pregnancy 32–36 SSW -> 1x maternal non-adjuvanted RSV PreF"
          : "Age >= 75y (or 60–74y with chronic risk) -> 1x RSV vaccine (Oct–Nov)",
        lastDoseDate: null,
        ageAtLastDose: null,
        intervalLabel: maternalWindow ? "32–36 SSW" : "Single pre-season dose",
        nextDueDate: EVALUATION_DATE_CH,
        daysDelta: 0,
        steps: [
          maternalWindow
            ? `Pregnancy at ${intake.gates.pregnancyWeeks} SSW within 32–36 SSW window`
            : `Patient age ${age}y meets D05 RSV indication`,
          "D05 reimbursement rule: non-pregnant adult RSV is not yet reimbursed by OKP",
        ],
        docId: "D05",
        verbatimPassage:
          "D05 BAG Bulletin 2026, 1, 36–88 (29.09.2026): RSV-Impfung empfohlen für alle >= 75 Jahre, Risikopersonen 60–74 Jahre sowie Schwangere (32.–36. SSW). Für nicht-schwangere Personen derzeit keine OKP-Vergütung.",
      }),
    };
  }
  return {
    dueStatus: "not_recommended",
    summaryCode: "rsv_not_indicated",
    hasPriorDose: false,
    followUps,
    proof: buildClinicalProof({
      formula:
        "RSV recommended for >= 75y, 60–74y risk, or 32–36 SSW pregnancy",
      lastDoseDate: null,
      ageAtLastDose: null,
      intervalLabel: "Age/risk gated",
      nextDueDate: null,
      daysDelta: null,
      steps: [
        `Patient age ${age}y without 60–74y chronic risk or 32–36 SSW pregnancy`,
      ],
      docId: "D05",
      verbatimPassage:
        "D05 BAG Bulletin 2026 (29.09.2026): Keine allgemeine RSV-Impfempfehlung für gesunde nicht-schwangere Erwachsene < 75 Jahre.",
    }),
  };
}
