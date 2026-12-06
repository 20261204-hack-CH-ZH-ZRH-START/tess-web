import { MUNICIPALITY_DIRECTORY, type VaccineAnswerSource } from "@/domain/vaccineAnswerSources";
import type { CantonCode, Locale } from "@/domain/types";
import { cantonContextText } from "@/i18n/cantonContext";
import { CLARIFICATION_CODES, consultationClarification } from "@/i18n/consultationClarification";
import { CANTON_INTENTS, type CantonIntent } from "./cantonQuestions";

export type AnswerEvidence =
  | { kind: "official"; id: string; title: string; url: string; excerpt: string }
  | { kind: "booklet"; page: number; excerpt: string };

export interface VerifiedAnswer {
  text: string;
  evidence: AnswerEvidence[];
  answerStatus?: "unverified";
  workspaceOnly?: true;
}

export function cantonContextAnswer(intent: CantonIntent, canton: CantonCode | null | undefined, locale: Locale): VerifiedAnswer {
  const text = cantonContextText(intent, canton, locale);
  return intent === "municipality_lookup" || intent === "device_location"
    ? { text: `${text} [1]`, evidence: [MUNICIPALITY_DIRECTORY] }
    : { text, evidence: [], workspaceOnly: true };
}

const plainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Where line wrapping or spaces differ, return the original reviewed characters.
function originalExcerpt(page: string, quote: string): string | undefined {
  const trimmed = quote.trim();
  if (!trimmed || trimmed.length > 400) return undefined;
  if (page.includes(trimmed)) return trimmed;
  const words = trimmed.split(/\s+/).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return page.match(new RegExp(words.join("\\s+")))?.[0];
}

export function verifyAnswerEvidence(
  value: unknown,
  sources: readonly VaccineAnswerSource[],
  pages: readonly string[],
  redactPrivateName: (text: string) => string,
  locale: Locale,
  applicationHelp: boolean,
  cantonContext?: { selected: CantonCode | null | undefined; requireSelection: boolean },
): VerifiedAnswer | undefined {
  if (!plainObject(value) || !Array.isArray(value.claims) || !value.claims.length || value.claims.length > 12) return;
  const evidence: AnswerEvidence[] = [];
  const paragraphs: string[] = [];
  const references = new Map<string, number>();
  let renderedSelection = false;
  let answeredRemainder = false;
  let workspaceOnly = true;

  function numberFor(key: string, source: AnswerEvidence): number {
    const existing = references.get(key);
    if (existing !== undefined) return existing;
    const number = evidence.push(source);
    references.set(key, number);
    return number;
  }

  for (const claim of value.claims) {
    if (!plainObject(claim) || typeof claim.text !== "string" || !claim.text.trim() || claim.text.length > 1600) return;
    if (!Array.isArray(claim.sourceIds) || !Array.isArray(claim.booklet) || claim.sourceIds.length > 8 || claim.booklet.length > 10) return;
    if (claim.kind !== "clinical" && claim.kind !== "booklet" && claim.kind !== "context") return;
    if (claim.kind === "clinical" && !claim.sourceIds.some((id) => id !== "ch-foph-vaccination-plan")) return;
    if (claim.kind === "booklet" && !claim.booklet.length) return;
    // URLs and numbered citations are always assigned by this application.
    if (/https?:|www\.|\[\d+(?:\s*,\s*\d+)*\]|\]\(/i.test(claim.text)) return;

    let text = claim.text.trim();
    const intent = claim.kind === "context" && CANTON_INTENTS.find((code) => code === text);
    if (intent) {
      if (!cantonContext || claim.sourceIds.length || claim.booklet.length) return;
      if (intent === "selected_canton") {
        if (!renderedSelection) paragraphs.push(cantonContextText(intent, cantonContext.selected, locale));
        renderedSelection = true;
      } else {
        let paragraph = cantonContextText(intent, cantonContext.selected, locale);
        if (intent === "device_location" || intent === "municipality_lookup") {
          workspaceOnly = false;
          paragraph += ` [${numberFor(`official:${MUNICIPALITY_DIRECTORY.id}`, MUNICIPALITY_DIRECTORY)}]`;
        }
        paragraphs.push(paragraph);
        answeredRemainder = true;
      }
      continue;
    }
    workspaceOnly = false;
    if (claim.kind === "context" && !applicationHelp) {
      const code = CLARIFICATION_CODES.find((candidate) => candidate === text);
      if (!code || code === "evidence_unverified" || claim.booklet.length) return;
      if (claim.sourceIds.length && (code !== "missing_authority" || claim.sourceIds.some((id) => id !== "ch-foph-vaccination-plan"))) return;
      text = consultationClarification(locale, code);
    }
    const numbers = new Set<number>();
    for (const id of claim.sourceIds) {
      const official = sources.find((source) => source.id === id);
      if (!official) return;
      const { title, url, excerpt } = official;
      numbers.add(numberFor(`official:${id}`, { kind: "official", id: official.id, title, url, excerpt }));
    }
    for (const item of claim.booklet) {
      if (!plainObject(item) || typeof item.page !== "number" || !Number.isInteger(item.page) || typeof item.excerpt !== "string") return;
      const page = pages[item.page - 1];
      if (page === undefined) return;
      const excerpt = originalExcerpt(page, item.excerpt);
      if (!excerpt) return;
      numbers.add(numberFor(`booklet:${item.page}:${excerpt}`, { kind: "booklet", page: item.page, excerpt }));
    }
    const markers = numbers.size ? ` [${[...numbers].join(", ")}]` : "";
    paragraphs.push(redactPrivateName(text) + markers);
    answeredRemainder = true;
  }
  if (cantonContext?.requireSelection) {
    if (!answeredRemainder) return;
    if (!renderedSelection) paragraphs.unshift(cantonContextText("selected_canton", cantonContext.selected, locale));
  }
  return { text: paragraphs.join("\n\n"), evidence, ...(workspaceOnly ? { workspaceOnly: true } : {}) };
}
