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
} from "@/domain/dateMath";
import type { DoseRecord, FollowUpPrompt, PatientIntake } from "@/domain/types";

export function evalDtpaVaccine(
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "dtpa");
  const last = list.at(-1) ?? null;
  const lastAge = last
    ? computeCompletedYears(intake.birthDateIso, last.dateIso)
    : null;
  const followUps: FollowUpPrompt[] = [];
  if (intake.sex === "f" && age >= 16 && age <= 45 && !intake.gates.pregnant) {
    followUps.push({
      id: "dtpa-pregnancy",
      gateKey: "pregnant",
      impactRank: 1,
      reasonCode: "maternal_dtpa_every_pregnancy",
    });
  }
  if (!intake.gates.infantContact) {
    followUps.push({
      id: "dtpa-infant",
      gateKey: "infantContact",
      impactRank: 3,
      reasonCode: "pertussis_infant_cocooning",
    });
  }
  if (intake.gates.pregnant && (intake.gates.pregnancyWeeks ?? 20) >= 13) {
    return {
      dueStatus: "booster_due",
      summaryCode: "dtpa_pregnancy_due",
      hasPriorDose: list.length > 0,
      followUps,
      proof: buildClinicalProof({
        formula: "Pregnancy >= 13 SSW -> dTpa indicated in EVERY pregnancy",
        lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
        ageAtLastDose: lastAge,
        intervalLabel: "Every pregnancy >= 13 SSW",
        nextDueDate: EVALUATION_DATE_CH,
        daysDelta: 0,
        steps: [
          `Active pregnancy (${intake.gates.pregnancyWeeks ?? 24} SSW >= 13 SSW)`,
          "D01 recommends 1 dTpa dose per pregnancy regardless of interval since last tetanus dose",
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: 1 Dosis dTpa in jeder Schwangerschaft ab dem 2. Trimenon (ab 13. SSW), unabhängig vom Abstand zur letzten Impfung.",
      }),
    };
  }
  if (list.length < 3 || intake.gates.lessThan3PrimaryDt) {
    return {
      dueStatus: list.length === 0 ? "info_missing" : "catch_up",
      summaryCode: "dtpa_incomplete_primary",
      hasPriorDose: list.length > 0,
      followUps,
      proof: buildClinicalProof({
        formula: "< 3 verified dT doses -> primary catch-up schema (0, 2m, 8m)",
        lastDoseDate: last ? formatSwissDate(last.dateIso) : null,
        ageAtLastDose: lastAge,
        intervalLabel: "0, 2m, 8m catch-up",
        nextDueDate: EVALUATION_DATE_CH,
        daysDelta: 0,
        steps: [
          `Verified dT-containing doses: ${list.length} (< 3 primary threshold or unverified recall)`,
          "KLV Art. 4a Abs. 1bis requires medical order for catch-up of basic dT/IPV immunisation",
        ],
        docId: "D02",
        verbatimPassage:
          "D02/D03 KLV Art. 4a Abs. 1bis (ab 01.01.2027): Nachholimpfungen zur Grundimmunisierung gegen Diphtherie, Tetanus und/oder Polio erfordern eine ärztliche Verordnung.",
      }),
    };
  }
  const latest = last as DoseRecord;
  const ageAtDose = lastAge ?? 25;
  if (age < 25 && ageAtDose < 25) {
    const age25Iso = addYearsIso(intake.birthDateIso, 25);
    const delta = diffCalendarDays(age25Iso, EVALUATION_DATE_ISO);
    return {
      dueStatus: "up_to_date",
      summaryCode: "dtpa_wait_age25",
      hasPriorDose: true,
      followUps,
      proof: buildClinicalProof({
        formula: "Adolescent booster completed -> next routine dTpa at age 25y",
        lastDoseDate: formatSwissDate(latest.dateIso),
        ageAtLastDose: ageAtDose,
        intervalLabel: "At age 25 years",
        nextDueDate: formatSwissDate(age25Iso),
        daysDelta: delta,
        steps: [
          `Last adolescent booster ${formatSwissDate(latest.dateIso)} (age ${ageAtDose}y); routine booster due at age 25 (${formatSwissDate(age25Iso)})`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: 1 Dosis dTpa mit 25 Jahren, danach 25–64 Jahre alle 20 Jahre, ab 65 Jahren alle 10 Jahre.",
      }),
    };
  }
  const infantOverride =
    intake.gates.infantContact &&
    diffCalendarDays(addYearsIso(latest.dateIso, 10), EVALUATION_DATE_ISO) >= 0;
  const effectiveYears =
    age >= 65 || ageAtDose >= 65 || infantOverride ? 10 : 20;
  const dueIso = addYearsIso(latest.dateIso, effectiveYears);
  const delta = diffCalendarDays(dueIso, EVALUATION_DATE_ISO);
  return {
    dueStatus: delta >= 0 ? "booster_due" : "up_to_date",
    summaryCode: delta >= 0 ? "dtpa_booster_due" : "dtpa_booster_ok",
    hasPriorDose: true,
    followUps,
    proof: buildClinicalProof({
      formula:
        effectiveYears === 20
          ? "Age 25–64y at dose & current age < 65y -> +20 years"
          : "Age >= 65y (or infant <6m pertussis contact) -> +10 years",
      lastDoseDate: formatSwissDate(latest.dateIso),
      ageAtLastDose: ageAtDose,
      intervalLabel: `+${effectiveYears} years`,
      nextDueDate: formatSwissDate(dueIso),
      daysDelta: delta,
      steps: [
        `Last dT/dTpa dose: ${formatSwissDate(latest.dateIso)} (age at dose ${ageAtDose}y)`,
        `${formatSwissDate(latest.dateIso)} + ${effectiveYears}y = ${formatSwissDate(dueIso)} (${delta >= 0 ? `${delta}d overdue` : `in ${Math.abs(delta)}d`})`,
      ],
      docId: "D01",
      verbatimPassage:
        "D01 Schweizerischer Impfplan 2026: Auffrischimpfungen 25–64 Jahre alle 20 Jahre, ab 65 Jahren alle 10 Jahre; Pertussis-Intervall 10 Jahre bei Kontakt zu Säuglingen < 6 Monaten.",
    }),
  };
}

export function evalPneumoVaccine(
  intake: PatientIntake,
  age: number,
): ClinicalAxisResult {
  const list = getSortedCoreDoses(intake.doses, "pneumococcal");
  const conjugateDoses = list.filter((d) => !d.isPolysaccharidePpv23);
  const ppv23Dose = list.find((d) => d.isPolysaccharidePpv23) ?? null;
  if (age < 65 && !intake.gates.chronicRiskGroup) {
    return {
      dueStatus: "not_recommended",
      summaryCode: "pneumo_under_65",
      hasPriorDose: list.length > 0,
      followUps: [],
      proof: buildClinicalProof({
        formula: "1x conjugate PCV if age >= 65y or chronic risk",
        lastDoseDate: null,
        ageAtLastDose: null,
        intervalLabel: "Single PCV dose >= 65y",
        nextDueDate: null,
        daysDelta: null,
        steps: [`Patient age ${age}y < 65y without chronic pneumococcal risk`],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Einmalige Pneumokokken-Konjugatimpfung (PCV) für alle Personen ab 65 Jahren sowie Risikopersonen.",
      }),
    };
  }
  if (conjugateDoses.length >= 1) {
    const lastPcv = conjugateDoses.at(-1) as DoseRecord;
    return {
      dueStatus: "up_to_date",
      summaryCode: "pneumo_pcv_done",
      hasPriorDose: true,
      followUps: [],
      proof: buildClinicalProof({
        formula: "1x conjugate PCV documented -> complete",
        lastDoseDate: formatSwissDate(lastPcv.dateIso),
        ageAtLastDose: computeCompletedYears(
          intake.birthDateIso,
          lastPcv.dateIso,
        ),
        intervalLabel: "Single dose complete",
        nextDueDate: null,
        daysDelta: null,
        steps: [
          `Conjugate PCV documented on ${formatSwissDate(lastPcv.dateIso)}`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: 1 Dosis PCV genügt; keine routinemässigen Auffrischimpfungen empfohlen.",
      }),
    };
  }
  if (ppv23Dose) {
    const dueIso = addMonthsIso(ppv23Dose.dateIso, 12);
    const delta = diffCalendarDays(dueIso, EVALUATION_DATE_ISO);
    return {
      dueStatus: delta >= 0 ? "catch_up" : "up_to_date",
      summaryCode: "pneumo_ppv23_needs_pcv",
      hasPriorDose: true,
      followUps: [],
      proof: buildClinicalProof({
        formula:
          "PPV23 (Pneumovax 23) != PCV -> give 1x PCV >= 12 months after PPV23",
        lastDoseDate: formatSwissDate(ppv23Dose.dateIso),
        ageAtLastDose: computeCompletedYears(
          intake.birthDateIso,
          ppv23Dose.dateIso,
        ),
        intervalLabel: ">= 12 months post-PPV23",
        nextDueDate: formatSwissDate(dueIso),
        daysDelta: delta,
        steps: [
          `Only PPV23 documented (${formatSwissDate(ppv23Dose.dateIso)}) — not conjugate PCV`,
          `${formatSwissDate(ppv23Dose.dateIso)} + 12m = ${formatSwissDate(dueIso)} (${delta}d past minimum interval)`,
        ],
        docId: "D01",
        verbatimPassage:
          "D01 Schweizerischer Impfplan 2026: Personen >= 65 Jahre mit früherer PPV23-Impfung erhalten zusätzlich 1 Dosis Konjugatimpfstoff (PCV) im Mindestabstand von 12 Monaten.",
      }),
    };
  }
  return {
    dueStatus: "catch_up",
    summaryCode: "pneumo_pcv_due",
    hasPriorDose: false,
    followUps: [],
    proof: buildClinicalProof({
      formula: "Age >= 65y (or risk) & 0 PCV doses -> 1x PCV due now",
      lastDoseDate: null,
      ageAtLastDose: null,
      intervalLabel: "Single conjugate PCV dose",
      nextDueDate: EVALUATION_DATE_CH,
      daysDelta: 0,
      steps: [`Patient age ${age}y with 0 documented conjugate PCV doses`],
      docId: "D01",
      verbatimPassage:
        "D01 Schweizerischer Impfplan 2026: Empfohlene Impfung 1 Dosis PCV für alle Personen >= 65 Jahre.",
    }),
  };
}
