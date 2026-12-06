import rawPack from "@/domain/data/t01Pack.json";
import type {
  CantonalRule,
  CantonCode,
  CantonMetadata,
  CoreVaccineId,
  OfficialLinkRef,
} from "@/domain/types";

export interface SourceMetadataItem {
  readonly id: string;
  readonly fileName: string;
  readonly title: string;
  readonly publisher: string;
  readonly versionDate: string;
  readonly purpose: string;
  readonly url: string;
}

const CANTON_LIST = rawPack.cantons as unknown as readonly CantonMetadata[];
const RULE_LIST = rawPack.rules as unknown as readonly CantonalRule[];
const SOURCE_LIST = rawPack.sources as unknown as readonly SourceMetadataItem[];

const CANTON_MAP = new Map<CantonCode, CantonMetadata>(
  CANTON_LIST.map((item) => [item.code, item]),
);

const RULE_MAP = new Map<string, CantonalRule>(
  RULE_LIST.map((rule) => [rule.key, rule]),
);

const SOURCE_MAP = new Map<string, SourceMetadataItem>(
  SOURCE_LIST.map((src) => [src.id, src]),
);

export const ALL_CANTON_CODES: readonly CantonCode[] = CANTON_LIST.map(
  (c) => c.code,
);

export function getAllCantons(): readonly CantonMetadata[] {
  return CANTON_LIST;
}

export function getCantonMetadata(canton: CantonCode): CantonMetadata {
  const found = CANTON_MAP.get(canton);
  if (!found) {
    throw new Error(`Unknown Swiss canton code: ${canton}`);
  }
  return found;
}

export function getCantonalRule(
  canton: CantonCode,
  vaccineId: CoreVaccineId,
): CantonalRule {
  const key = `${canton}|${vaccineId}`;
  const found = RULE_MAP.get(key);
  if (!found) {
    throw new Error(`Missing T01 rule for key: ${key}`);
  }
  return found;
}

export function getAllRulesForVaccine(
  vaccineId: CoreVaccineId,
): readonly CantonalRule[] {
  return RULE_LIST.filter((rule) => rule.vaccineId === vaccineId);
}

export function getAllRulesForCanton(
  canton: CantonCode,
): readonly CantonalRule[] {
  return RULE_LIST.filter((rule) => rule.canton === canton);
}

export function getCantonalConflictRules(): readonly CantonalRule[] {
  return RULE_LIST.filter(
    (rule) =>
      rule.hasPharmaSuisseConflict ||
      rule.noIpvPolioCombo ||
      rule.permission === "Follow-up doses only",
  );
}

export function getSourceById(id: string): SourceMetadataItem | undefined {
  return SOURCE_MAP.get(id);
}

export function getApprovedExternalLinks(): readonly OfficialLinkRef[] {
  return ["L01", "L02", "L03", "L04"].flatMap((id) => {
    const src = SOURCE_MAP.get(id);
    return src ? [{ id: src.id, title: src.title, url: src.url }] : [];
  });
}
