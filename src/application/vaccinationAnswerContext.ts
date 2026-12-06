import { getAllCantons } from "@/domain/t01Repository";
import type { CantonCode } from "@/domain/types";
import { VACCINE_CATALOG } from "@/domain/vaccineCatalog";
import { VACCINE_ANSWER_SOURCES, type VaccineAnswerSource } from "@/domain/vaccineAnswerSources";

function words(text: string): string {
  return text.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const cantonAliases: Partial<Record<CantonCode, string[]>> = {
  AG: ["Argovie", "Argovia"],
  AI: ["Appenzell Rhodes-Intérieures"],
  AR: ["Appenzell Rhodes-Extérieures"],
  BE: ["Berne", "Berna"],
  BL: ["Bâle-Campagne", "Basel Country", "Basel-Land"],
  BS: ["Bâle-Ville", "Basel City"],
  FR: ["Freiburg", "Friburgo"],
  GE: ["Geneva", "Genf", "Ginevra", "Ginebra"],
  GL: ["Glaris", "Glarona"],
  GR: ["Grisons", "Graubuenden", "Grigioni", "Grisones"],
  LU: ["Lucerne", "Lucerna"],
  NE: ["Neuenburg", "Neuchâtelois"],
  NW: ["Nidwald", "Nidvaldo"],
  OW: ["Obwald", "Obvaldo"],
  SG: ["Saint-Gall", "Sankt Gallen", "San Gallo"],
  SH: ["Schaffhouse", "Sciaffusa"],
  SO: ["Soleure", "Soletta"],
  SZ: ["Schwytz", "Svitto"],
  TG: ["Thurgovie", "Turgovia"],
  TI: ["Tessin", "Tesino"],
  VD: ["Waadt", "Waadtland", "Vaudese", "Vaudois"],
  VS: ["Wallis", "Vallese"],
  ZG: ["Zoug", "Zugo"],
  ZH: ["Zuerich", "Zurigo"],
};

const cantonNames = getAllCantons().map(({ code, name }) => ({
  code,
  names: [name, ...(cantonAliases[code] ?? [])].map((name) => ` ${words(name)} `),
}));

const ambiguousCodes = new Set(["AI", "AR", "BE", "FR", "NE", "SO", "TI", "VS"]);
const locationPrefix = /\b(?:in|from|near|within|about|moved to|move to|moving to|switch to|en|dans|vers|a|im|nach|aus|nel|nella|cantons?|kanton|cantone)(?: (?:of|de|du|di))?$/;
const comparison = /^(?:and|or|versus|vs|et|ou|und|oder|e|o|y)\b/;

function mentionedCantons(text: string): CantonCode[] {
  const normalized = ` ${words(text)} `;
  const codes = new Set<string>();
  for (const match of text.matchAll(/\b[A-Z]{2}\b/g)) {
    const code = match[0];
    const position = match.index ?? 0;
    const before = words(text.slice(0, position));
    const after = words(text.slice(position + code.length));
    if (!ambiguousCodes.has(code) || normalized.trim() === code.toLowerCase()
      || text[position - 1] === "$" || locationPrefix.test(before)
      || comparison.test(after) || comparison.test(before.split(" ").at(-1) ?? "")) {
      codes.add(code);
    }
  }
  return cantonNames.filter(({ code, names }) =>
    codes.has(code) || names.some((name) => normalized.includes(name)),
  ).map(({ code }) => code);
}

const otherBrands = Object.values(VACCINE_CATALOG)
  .filter(({ id }) => !["zoster", "fsme", "dtpa"].includes(id))
  .flatMap(({ id, knownHistoricalBrands }) => [id, ...knownHistoricalBrands])
  .map((term) => ` ${words(term)} `);

type VaccineTopic = "shingles" | "tbe" | "dtp" | "other";

function vaccineTopics(text: string): Set<VaccineTopic> {
  const input = words(text);
  const padded = ` ${input} `;
  const topics = new Set<VaccineTopic>();
  if (/\b(sc?hing(?:le|el)s?|shingrix|zoster|gue?rtelrose\w*|culebrillas?|fuoco di sant antonio)\b/.test(input)
    || input === "zona" || /\b(?:le|du|il|lo|contre|contra|vaccin(?:e|o)?|anti) zona\b|\bzona (?:vaccine|vaccination)\b/.test(input)) {
    topics.add("shingles");
  }
  if (/\b(?:tbe|fsme|tick borne encephalitis|zeckenenzephalitis|encephalite a tiques|encefalite da zecche|encefalitis transmitida por garrapatas)\b/.test(input)
    || VACCINE_CATALOG.fsme.knownHistoricalBrands.some((name) => padded.includes(` ${words(name)} `))) {
    topics.add("tbe");
  }
  if (/\b(?:dt|td|ipv|dtp\w*|dtap|tdap|dpt|tetan\w*|dipht\w*|dift\w*|pertuss\w*|whooping cough|keuchhusten|coqueluche|tos ferina)\b/.test(input)
    || VACCINE_CATALOG.dtpa.knownHistoricalBrands.some((name) => padded.includes(` ${words(name)} `))) {
    topics.add("dtp");
  }
  if (/\b(?:flu|grippe|gripe|covid\w*|sars cov 2|polio\w*|pneumo\w*|neumo\w*|meningo\w*|measles|masern|rougeole|sarampion|morbillo|mumps|rubell\w*|hepat\w*|hpv|vph|rsv|vrs|rabies|rage|tollwut|rabia|yellow fever|chickenpox|varic\w*|windpocken|cholera|typhoid|tuberculosis|bcg|rotavirus|dengue|ebola|malaria)\b/.test(input)
    || otherBrands.some((name) => padded.includes(name))) topics.add("other");
  return topics;
}

const coverage = /\b(?:cost\w*|price\w*|pay\w*|paid|coverage|covered|insur\w*|reimburs\w*|rembours\w*|assurance\w*|costo\w*|cobertur\w*|seguro\w*|rimbors\w*|assicur\w*|kosten\w*|krankenkass\w*|versicherung\w*|franchise|deductible)\b/;
const pharmacyAccess = /\b(?:pharmac\w*|farmac\w*|apothek\w*|canton\w*|kanton\w*)\b/;
const recordLookup = /\b(?:dates?|batch|lot|charges?|chargennummer|nummer|fecha|lote|serial|transcri\w*|written|readable|legible|lisible|lesbar|geschrieben|inscrit\w*|escrito|scritto)\b/;
const clinicalMeaning = /\b(?:why|warum|pourquoi|perche|por que|can i|may i|should i|am i|puis je|kann ich|posso|puedo|mean\w*|explain\w*|bedeut\w*|signifi\w*|protect\w*|proteg\w*|schutz\w*|due|next|booster|recommend\w*|rappel|auffrisch\w*|eligib\w*|timing|echeance)\b/;
const bookletReference = /\b(?:pages?|booklets?|passports?|images?|photos?|scans?|record(?:s|ed)?|carnets?|cartillas?|libretti|seiten?|impfausweis|impfbuch|bilder?|pagine|paginas?)\b/;

export function selectAnswerSources(
  question: string,
  previousQuestions: readonly string[],
  selectedCanton: CantonCode | null | undefined,
  reviewedOcr: readonly string[],
): readonly VaccineAnswerSource[] {
  const history = [...previousQuestions].reverse();
  const normalized = words(question);
  const currentCantons = mentionedCantons(question);
  let cantons = currentCantons;
  if (!cantons.length) {
    cantons = selectedCanton === undefined
      ? history.map(mentionedCantons).find((mentions) => mentions.length > 0) ?? []
      : selectedCanton ? [selectedCanton] : [];
  }
  const currentTopics = vaccineTopics(question);
  const recordedTopics = vaccineTopics(reviewedOcr.join(" "));
  const topics = currentTopics.size ? currentTopics
    : reviewedOcr.length && bookletReference.test(normalized) ? recordedTopics
    : history.map(vaccineTopics).find((entry) => entry.size > 0) ?? recordedTopics;
  const shingles = topics.has("shingles");
  const asksCoverage = coverage.test(normalized) || (!currentTopics.size && history.some((turn) => coverage.test(words(turn))));
  const asksAboutAccess = cantons.length > 0 || pharmacyAccess.test(normalized)
    || (!currentTopics.size && history.some((turn) => pharmacyAccess.test(words(turn))));
  const onlyReadingRecord = reviewedOcr.length > 0 && recordLookup.test(normalized)
    && !clinicalMeaning.test(normalized) && !pharmacyAccess.test(normalized) && !coverage.test(normalized);
  return VACCINE_ANSWER_SOURCES.filter((source) => {
    if (source.id === "ch-foph-vaccination-plan") return true;
    if (onlyReadingRecord) return false;
    if (source.canton) return shingles && cantons.some((code) => code === source.canton);
    if (source.id === "ch-foph-vaccine-coverage") return asksCoverage;
    if (source.id === "ch-foph-tick-borne-encephalitis") return topics.has("tbe");
    if (source.id === "ch-foph-diphtheria-tetanus-pertussis") return topics.has("dtp");
    if (source.id === "ch-pharmasuisse-zoster-pharmacies") return shingles && asksAboutAccess;
    return shingles && (source.id === "ch-foph-shingles" || source.id === "ch-foph-shingles-guidance");
  });
}
