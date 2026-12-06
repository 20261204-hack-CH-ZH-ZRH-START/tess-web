import type { Locale, VaccineId } from "@/domain/types";

export interface PatientVaccineCopy {
  readonly protectsAgainst: string;
  readonly commonReactions: string;
}

const EN_PATIENT: Readonly<Record<VaccineId, PatientVaccineCopy>> = {
  influenza: {
    protectsAgainst:
      "Seasonal influenza virus complications and severe respiratory illness.",
    commonReactions:
      "Mild arm soreness for 1–2 days, occasional fatigue or low-grade fever (D01).",
  },
  covid19: {
    protectsAgainst:
      "Severe SARS-CoV-2 disease and hospitalisation in older or at-risk adults.",
    commonReactions:
      "Injection-site pain, tiredness, headache, or muscle aches for 24–48 hours (D01).",
  },
  fsme: {
    protectsAgainst:
      "Tick-borne encephalitis (viral brain/meningeal inflammation after tick bites).",
    commonReactions:
      "Local redness/swelling, transient headache, or mild muscle ache on day 1–2 (D01).",
  },
  zoster: {
    protectsAgainst:
      "Shingles (herpes zoster) reactivation and long-lasting post-herpetic nerve pain.",
    commonReactions:
      "Pronounced arm soreness, fatigue, chills, or mild fever for 1–3 days (adjuvanted subunit, D01).",
  },
  dtpa: {
    protectsAgainst:
      "Tetanus wound toxin, diphtheria, and pertussis (whooping cough transmission).",
    commonReactions:
      "Redness, warmth, or mild swelling at the injection site for 1–3 days (D01).",
  },
  pneumococcal: {
    protectsAgainst:
      "Invasive pneumococcal pneumonia, bloodstream infection, and meningitis.",
    commonReactions:
      "Local tenderness, mild fatigue, or brief low-grade temperature (D01).",
  },
  meningococcal: {
    protectsAgainst:
      "Invasive meningococcal meningitis and sepsis (serogroups ACWY and/or B).",
    commonReactions:
      "Arm soreness, headache, or transient fever (especially after 4CMenB, D01).",
  },
  rsv: {
    protectsAgainst:
      "Severe lower respiratory tract RSV infection in older adults and newborns (via pregnancy).",
    commonReactions:
      "Mild pain at injection site, fatigue, or muscle/joint ache for 1–2 days (D05).",
  },
  mmr: {
    protectsAgainst:
      "Measles, mumps, and rubella infections and complications.",
    commonReactions:
      "Delayed mild fever or brief rash 7–12 days post-vaccination (live vaccine, D01).",
  },
  hepb: {
    protectsAgainst:
      "Hepatitis B virus liver infection and chronic liver disease.",
    commonReactions:
      "Mild local soreness or brief tiredness for 24 hours (D01).",
  },
  hepa: {
    protectsAgainst: "Food- and water-borne Hepatitis A liver inflammation.",
    commonReactions:
      "Mild soreness at the injection site or slight headache (D01).",
  },
  hpv: {
    protectsAgainst:
      "Persistent human papillomavirus infections and HPV-associated cancers.",
    commonReactions:
      "Arm pain/swelling and occasional brief dizziness right after injection (D01).",
  },
  varicella: {
    protectsAgainst:
      "Chickenpox (varicella) in non-immune adolescents and adults under 40.",
    commonReactions:
      "Local soreness or mild fever/few papules 1–3 weeks later (live vaccine, D01).",
  },
  mpox: {
    protectsAgainst: "Mpox orthopoxvirus disease in exposed risk groups.",
    commonReactions:
      "Local induration, redness, fatigue, or mild muscle pain (D02).",
  },
};

const LOCALIZED_LEAD: Readonly<
  Record<
    Locale,
    { readonly reactionSuffix: string; readonly protectsPrefix: string }
  >
> = {
  en: { protectsPrefix: "", reactionSuffix: "" },
  de: {
    protectsPrefix: "Schutzziel (BAG D01/D05): ",
    reactionSuffix:
      " · Vorübergehende Lokalreaktion (1–3 Tage) gemäss D01/L01.",
  },
  fr: {
    protectsPrefix: "Protection visée (OFSP D01/D05) : ",
    reactionSuffix: " · Réaction locale passagère (1–3 j) selon D01/L01.",
  },
  it: {
    protectsPrefix: "Protezione mirata (UFSP D01/D05): ",
    reactionSuffix: " · Reazione locale transitoria (1–3 gg) secondo D01/L01.",
  },
  es: {
    protectsPrefix: "Protección objetivo (BAG D01/D05): ",
    reactionSuffix: " · Reacción local leve (1–3 días) según D01/L01.",
  },
};

const DE_PATIENT_OVERRIDES: Partial<Record<VaccineId, PatientVaccineCopy>> = {
  influenza: {
    protectsAgainst:
      "Schwere Verläufe und Komplikationen der saisonalen Grippe.",
    commonReactions:
      "Leichte Schmerzen an der Einstichstelle (1–2 Tage), gelegentlich Müdigkeit (D01).",
  },
  fsme: {
    protectsAgainst:
      "Frühsommer-Meningoenzephalitis nach Zeckenstich in der ganzen Schweiz.",
    commonReactions:
      "Lokale Rötung/Druckschmerz, selten kurzes Kopf- oder Gliedergefühl am Tag 1–2 (D01).",
  },
  zoster: {
    protectsAgainst:
      "Gürtelrose (Herpes zoster) und langanhaltende Nervenschmerzen (Post-Zoster-Neuralgie).",
    commonReactions:
      "Deutliche Armschmerzen, Müdigkeit oder leichtes Fieber für 1–3 Tage (Subunit-Adjuvans, D01).",
  },
  dtpa: {
    protectsAgainst:
      "Starrkrampf (Tetanus), Diphtherie und Keuchhusten (Pertussis).",
    commonReactions:
      "Rötung, Überwärmung oder leichte Schwellung am Oberarm für 1–3 Tage (D01).",
  },
  pneumococcal: {
    protectsAgainst:
      "Schwere Pneumokokken-Lungenentzündung, Sepsis und Hirnhautentzündung.",
    commonReactions:
      "Druckempfindlichkeit am Arm, leichte Abgeschlagenheit (D01).",
  },
  meningococcal: {
    protectsAgainst:
      "Invasive Meningokokken-Meningitis und Blutvergiftung (ACWY / Gruppe B).",
    commonReactions:
      "Armschmerzen, Kopfschmerzen oder kurzzeitiges Fieber (v. a. bei 4CMenB, D01).",
  },
  rsv: {
    protectsAgainst:
      "Schwere tiefe RSV-Atemwegsinfektionen ab 75 Jahren, bei Risiko ab 60 J. oder Neugeborenen.",
    commonReactions:
      "Leichter Einstichschmerz, Müdigkeit oder Muskelschmerzen für 1–2 Tage (D05).",
  },
};

const FR_PATIENT_OVERRIDES: Partial<Record<VaccineId, PatientVaccineCopy>> = {
  influenza: {
    protectsAgainst: "Complications graves de la grippe saisonnière.",
    commonReactions:
      "Légère douleur au bras durant 1–2 jours, fatigue passagère (D01).",
  },
  fsme: {
    protectsAgainst:
      "Méningo-encéphalite verno-estivale transmise par les tiques.",
    commonReactions:
      "Rougeur locale, céphalées légères ou courbatures durant 24–48 h (D01).",
  },
  zoster: {
    protectsAgainst:
      "Zona (herpès zoster) et douleurs neuropathiques post-zostériennes.",
    commonReactions:
      "Douleur locale marquée, fatigue ou fébricule pendant 1–3 jours (vaccin sous-unitaire, D01).",
  },
  dtpa: {
    protectsAgainst:
      "Tétanos, diphtérie et coqueluche (protection des nourrissons).",
    commonReactions:
      "Rougeur ou gonflement modéré au point d'injection pendant 1–3 jours (D01).",
  },
  pneumococcal: {
    protectsAgainst:
      "Pneumonie invasive à pneumocoques, bactériémie et méningite.",
    commonReactions: "Sensibilité locale au bras, fatigue légère (D01).",
  },
  meningococcal: {
    protectsAgainst:
      "Méningite et septicémie invasives à méningocoques (ACWY / B).",
    commonReactions:
      "Douleur au point d'injection, maux de tête ou fièvre brève (D01).",
  },
  rsv: {
    protectsAgainst:
      "Infections respiratoires basses sévères à VRS (>=75 ans, risque >=60 ans, maternité).",
    commonReactions:
      "Douleur légère au site d'injection, fatigue ou myalgies 1–2 jours (D05).",
  },
};

export function getPatientVaccineCopy(
  locale: Locale,
  vaccineId: VaccineId,
): PatientVaccineCopy {
  if (locale === "de" && DE_PATIENT_OVERRIDES[vaccineId]) {
    return DE_PATIENT_OVERRIDES[vaccineId] as PatientVaccineCopy;
  }
  if (locale === "fr" && FR_PATIENT_OVERRIDES[vaccineId]) {
    return FR_PATIENT_OVERRIDES[vaccineId] as PatientVaccineCopy;
  }
  const base = EN_PATIENT[vaccineId];
  if (locale === "en") {
    return base;
  }
  const lead = LOCALIZED_LEAD[locale];
  return {
    protectsAgainst: `${lead.protectsPrefix}${base.protectsAgainst}`,
    commonReactions: `${base.commonReactions}${lead.reactionSuffix}`,
  };
}
