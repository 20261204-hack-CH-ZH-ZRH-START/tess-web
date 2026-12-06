import type { BonusVaccineId, CoreVaccineId, VaccineId } from "@/domain/types";

export interface VaccineDescriptor {
  readonly id: VaccineId;
  readonly isCore: boolean;
  readonly isLiveAttenuated: boolean;
  readonly primaryDocId: "D01" | "D02" | "D05";
  readonly neutralAntigenCode: string;
  readonly knownHistoricalBrands: readonly string[];
}

export const CORE_VACCINE_IDS: readonly CoreVaccineId[] = [
  "influenza",
  "covid19",
  "fsme",
  "zoster",
  "dtpa",
  "pneumococcal",
  "meningococcal",
  "rsv",
];

export const BONUS_VACCINE_IDS: readonly BonusVaccineId[] = [
  "mmr",
  "hepb",
  "hepa",
  "hpv",
  "varicella",
  "mpox",
];

export const VACCINE_CATALOG: Readonly<Record<VaccineId, VaccineDescriptor>> = {
  influenza: {
    id: "influenza",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "IIV4 / HD-IIV",
    knownHistoricalBrands: [
      "Vaxigrip",
      "Vaxigrip Tetra",
      "Efluelda",
      "Fluarix",
    ],
  },
  covid19: {
    id: "covid19",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "mRNA / Protein SARS-CoV-2",
    knownHistoricalBrands: ["Comirnaty", "Spikevax", "Nuvaxovid"],
  },
  fsme: {
    id: "fsme",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "TBE / FSME Inactivated",
    knownHistoricalBrands: ["FSME-Immun", "Encepur"],
  },
  zoster: {
    id: "zoster",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "RZV Adjuvanted Subunit",
    knownHistoricalBrands: ["Shingrix"],
  },
  dtpa: {
    id: "dtpa",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "dT / dTpa (± IPV)",
    knownHistoricalBrands: [
      "Boostrix",
      "Boostrix Polio",
      "Revaxis",
      "Td-pur",
      "Infanrix",
    ],
  },
  pneumococcal: {
    id: "pneumococcal",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "PCV Conjugate",
    knownHistoricalBrands: [
      "Prevenar 13",
      "Prevenar 20",
      "Vaxneuvance",
      "Pneumovax 23",
    ],
  },
  meningococcal: {
    id: "meningococcal",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "MenACWY / 4CMenB",
    knownHistoricalBrands: ["Menveo", "MenQuadfi", "Bexsero", "Mencevax"],
  },
  rsv: {
    id: "rsv",
    isCore: true,
    isLiveAttenuated: false,
    primaryDocId: "D05",
    neutralAntigenCode: "RSV PreF Subunit",
    knownHistoricalBrands: ["Arexvy", "Abrysvo", "mRESVIA"],
  },
  mmr: {
    id: "mmr",
    isCore: false,
    isLiveAttenuated: true,
    primaryDocId: "D01",
    neutralAntigenCode: "MMR Live Attenuated",
    knownHistoricalBrands: ["Priorix", "M-M-RVAXPRO", "MMR-II"],
  },
  hepb: {
    id: "hepb",
    isCore: false,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "HBV Surface Antigen",
    knownHistoricalBrands: [
      "Engerix-B",
      "HBVAXPRO",
      "Twinrix",
      "Infanrix hexa",
    ],
  },
  hepa: {
    id: "hepa",
    isCore: false,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "HAV Inactivated",
    knownHistoricalBrands: ["Havrix", "Epaxal", "Twinrix"],
  },
  hpv: {
    id: "hpv",
    isCore: false,
    isLiveAttenuated: false,
    primaryDocId: "D01",
    neutralAntigenCode: "9vHPV Recombinant",
    knownHistoricalBrands: ["Gardasil 9", "Gardasil"],
  },
  varicella: {
    id: "varicella",
    isCore: false,
    isLiveAttenuated: true,
    primaryDocId: "D01",
    neutralAntigenCode: "VZV Live Attenuated",
    knownHistoricalBrands: ["Varilrix", "Varivax"],
  },
  mpox: {
    id: "mpox",
    isCore: false,
    isLiveAttenuated: true,
    primaryDocId: "D02",
    neutralAntigenCode: "MVA-BN Orthopoxvirus",
    knownHistoricalBrands: ["Jynneos", "Imvanex"],
  },
};
