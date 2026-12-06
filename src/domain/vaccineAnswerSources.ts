export interface VaccineAnswerSource {
  readonly id: string;
  readonly title: string;
  readonly url: string;
  readonly excerpt: string;
  readonly facts: string;
  readonly canton?: string;
}

export const VACCINE_ANSWER_SOURCES: readonly VaccineAnswerSource[] = [
  {
    id: "ch-foph-vaccination-plan",
    title: "Swiss Federal Office of Public Health · Swiss vaccination plan 2026",
    url: "https://www.bag.admin.ch/fr/plan-de-vaccination-suisse",
    excerpt: "Plan de vaccination suisse 2026",
    facts: "Swiss national vaccination plan published 23 February 2026, corrected 16 April 2026. This index links to the current plan and recommendations for individual vaccines and groups. The index alone cannot establish an individual indication, dose or cantonal pharmacy permission.",
  },
  {
    id: "ch-foph-shingles",
    title: "Swiss Federal Office of Public Health · Shingles vaccination",
    url: "https://www.bag.admin.ch/en/chickenpox-shingles",
    excerpt: "Two doses are required, at least two months apart.",
    facts: "Switzerland recommends the recombinant shingles vaccine for healthy adults from age 65 inclusive, for people with immunodeficiency from 50 and for people with severe immunodeficiency from 18. Age-based guidance applies in every Swiss canton. Personal screening, confirmed dose history and the canton of administration determine the next step. The standard course is two doses at least two months apart; a clinician may consider an individual four-week interval for immunodeficiency. A documented complete two-dose Shingrix course fulfils the standard schedule.",
  },
  {
    id: "ch-foph-shingles-guidance",
    title: "Swiss Federal Office of Public Health and Federal Commission for Vaccination · Shingles guidance, §§ 5.5 and 7.1",
    url: "https://www.bag.admin.ch/dam/fr/sd-web/fk4ugKjuCUvM/art12absto_impfempfehlungherpeszoster.pdf",
    excerpt: "en présence d’un zona actif jusqu’à la guérison",
    facts: "The federal bulletin of 22 November 2021 describes a standard two-dose recombinant course, generally two to six months apart. The treating clinician sets timing in severe immunosuppression; selected patients may need a shorter interval. An old Zostavax dose or a previous illness is distinct from a Shingrix dose. Defer vaccination during active shingles until recovery. Hypersensitivity to a vaccine ingredient is a contraindication. After reported anaphylaxis to the first dose, avoid another dose pending medical assessment. An illegible entry cannot establish the product, dose number or date.",
  },
  {
    id: "ch-foph-tick-borne-encephalitis",
    title: "Swiss Federal Office of Public Health · Tick-borne encephalitis",
    url: "https://www.bag.admin.ch/en/tick-borne-encephalitis-tbe",
    excerpt: "A booster is recommended every 10 years if the risk of exposure to ticks persists.",
    facts: "FSME/TBE vaccination protects against tick-borne encephalitis, a viral infection that can affect the brain and nervous system. Tick bites can transmit other diseases, including Lyme disease, for which this vaccine does not provide protection. The standard primary course has three doses. To interpret a booklet, confirm the vaccine entry, previous doses and dates. A booster depends on an established course, elapsed time and ongoing tick exposure.",
  },
  {
    id: "ch-foph-diphtheria-tetanus-pertussis",
    title: "Swiss Federal Office of Public Health · Vaccination plan 2026, abbreviations, p. 5",
    url: "https://www.bag.admin.ch/dam/fr/sd-web/Oj0BSN-w-Ggs/Plan%20de%20vaccination%20suisse_2026_FR_Web_final.pdf#page=5",
    excerpt: "Vaccin inactivé contre la poliomyélite (Inactivated Poliomyelitis Vaccine)",
    facts: "A vaccine recorded as dT covers diphtheria and tetanus. dTpa/Tdap includes pertussis (whooping cough). IPV indicates inactivated polio. Which components were given depends on the exact confirmed formulation; a dT-IPV entry does not establish pertussis vaccination. Review the complete dates and dose history before estimating when the next booster is due. A recalled or undated entry cannot establish a dated booster.",
  },
  {
    id: "ch-foph-vaccine-coverage",
    title: "Swiss Federal Office of Public Health · Mandatory insurance and vaccination costs",
    url: "https://www.bag.admin.ch/fr/vaccinations-prophylactiques",
    excerpt: "L'acte de vaccination, lui, doit être payé par la personne assurée.",
    facts: "For visits from 1 January through 31 December 2026: Swiss compulsory insurance covers vaccinations meeting the listed indication and product criteria. For qualifying vaccinations at a doctor's office or hospital, the deductible exemption applies; the usual 10% co-payment still applies. At a pharmacy the patient pays the administration fee. A physician's prescription can allow coverage of the eligible vaccine itself; without one the patient pays both costs. Supplementary insurance varies. For a visit on or after 1 January 2027, consult the rules effective on the visit date before describing coverage; the 2026 pharmacy payment rule only supports 2026 visits.",
  },
  {
    id: "ch-pharmasuisse-zoster-pharmacies",
    title: "Swiss Pharmacists’ Association · Pharmacy vaccination by canton, 11 November 2026",
    url: "https://pharmasuisse.org/system/files/media/documents/2026-11/261111_Vaccinations%20autoris%C3%A9es%20en%20pharmacie%20par%20canton.pdf",
    excerpt: "ce sont toujours les dispositions cantonales qui s'appliquent.",
    facts: "The professional association's 11 November 2026 shingles column lists pharmacy administration for AG, AI, AR, BE, BL, BS, GE, GR, JU, LU, NE, NW, OW, SH, SO, SZ, TG, TI, UR, VS, ZG and ZH. VD is marked follow-up doses only. FR, GL and SG are marked not authorised. This comparison concerns pharmacy scope; local orders, medical screening and pharmacist qualifications apply. For NE consult the signed cantonal order's over-65 limit; for ZH consult the canton’s screening restrictions. A canton change does not change the national clinical recommendation.",
  },
  {
    id: "fr-pharmacy-vaccination",
    canton: "FR",
    title: "Canton of Fribourg · Pharmacy vaccination ordinance 821.45.112, art. 1",
    url: "https://bdlf.fr.ch/api/fr/versions/7958/pdf_file_with_annexes",
    excerpt: "Les pharmaciens et pharmaciennes peuvent administrer les vaccins suivants",
    facts: "Article 1 of the Fribourg ordinance, in the version effective 1 January 2024, lists the vaccinations covered by the cantonal pharmacist authorisation. Shingles is absent from the list. For a patient seeking a shingles dose in Fribourg, contact a physician; the national clinical recommendation still applies. The November 2026 professional association comparison corroborates this pharmacy restriction.",
  },
  {
    id: "zh-pharmacy-vaccination",
    canton: "ZH",
    title: "Canton of Zürich · Vaccination in pharmacies, § 3.1",
    url: "https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/gesundheit/gesundheitsberufe/fachspezifische-informationen/pharmazie/MKB-40708F_Impfen_in_Apotheken.pdf",
    excerpt: "Impfungen gemäss nationalem Impfplan",
    facts: "Zürich's guidance dated 31 January 2025 permits qualified pharmacists to administer national-plan vaccines without a prescription from age 16, with restrictions including live vaccines and off-label use. A healthy 65-year-old can be screened for the first or second recombinant shingles dose. The pharmacist must rule out contraindications, immunodeficiency, autoimmune disease and pregnancy (with a physician-prescription exception for pregnancy). When immune deficiency or an autoimmune disease is reported, refer to the treating clinician for assessment and timing.",
  },
  {
    id: "vd-pharmacy-vaccination",
    canton: "VD",
    title: "Canton of Vaud · Authorised pharmacy vaccinations, 1 October 2024",
    url: "https://www.vd.ch/fileadmin/user_upload/organisation/dsas/DGS/fichiers_pdf/pharmacienne_cantonale/News_Pharmacienne_cantonale/Annexe_communiqu%C3%A9_n_13_Liste_des_vaccinations_autoris%C3%A9es_%C3%A9tat_octobre_2024.pdf",
    excerpt: "Rappel contre le zona",
    facts: "Vaud's cantonal list includes only follow-up shingles vaccination, also reflected in the Swiss Pharmacists’ Association November 2026 table. For the first dose, contact a physician. If prior dose history is unclear, confirm the vaccine and date before deciding whether the pharmacy can give a follow-up. With a confirmed first recombinant dose, an authorised pharmacy may assess timing of the second. This restriction concerns the site of administration.",
  },
  {
    id: "ne-pharmacy-vaccination",
    canton: "NE",
    title: "Canton of Neuchâtel · Pharmacy vaccination order, 12 November 2025",
    url: "https://www.ne.ch/sites/default/files/migration/legislation-jurisprudence/pubfo/ArrRegCE/Documents/2025/FO46_03_20251112_ACE_liste_vaccins.pdf",
    excerpt: "Zona (plus de 65 ans)",
    facts: "The 12 November 2025 order replaced the 5 September 2023 order with immediate effect. Qualified pharmacists may vaccinate healthy people without particular risks. The shingles entry specifically says over 65. At exactly age 65 the national recommendation applies, but the pharmacy should confirm local eligibility or the patient can consult a physician. Age 67 satisfies the stated local age criterion. The signed canton-specific text takes precedence over the national association's generic age column and the frozen challenge matrix.",
  },
];

// An outbound directory link for people checking a town. It is kept outside
// the vaccination catalog so it can never substantiate a clinical claim.
export const MUNICIPALITY_DIRECTORY = {
  kind: "official",
  id: "ch-fso-municipalities",
  title: "Office fédéral de la statistique · Répertoire officiel des communes",
  url: "https://www.agvchapp.bfs.admin.ch/fr/communes/query",
  excerpt: "",
} as const;

export function isOfficialEvidenceUrl(id: string, url: string): boolean {
  if (id === MUNICIPALITY_DIRECTORY.id) return url === MUNICIPALITY_DIRECTORY.url;
  return VACCINE_ANSWER_SOURCES.some(
    (source) => source.id === id && source.url === url,
  );
}
