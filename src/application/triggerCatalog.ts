import type { TriggerItem } from "@/application/chatTypes";
import { ALL_BOOKLET_PRESETS } from "@/domain/bookletPresets";
import { ALL_CANTON_CODES, getCantonMetadata } from "@/domain/t01Repository";
import { CORE_VACCINE_IDS } from "@/domain/vaccineCatalog";

const AT_ITEMS: readonly TriggerItem[] = [
  ...ALL_BOOKLET_PRESETS.map((b) => ({
    sigil: "@" as const,
    token: `@${b.id}`,
    title: b.codeLabel,
    detail: `Attach fictional booklet (${b.doses.length} entries, ${b.birthDateDisplay})`,
  })),
  {
    sigil: "@",
    token: "@D01",
    title: "BAG Impfplan 2026",
    detail: "Stand Februar 2026 clinical schedule",
  },
  {
    sigil: "@D02" as "@",
    token: "@D02",
    title: "KLV Art. 12a Ref 2027",
    detail: "OKP reimbursement from 01.01.2027",
  },
  {
    sigil: "@",
    token: "@D03",
    title: "BAG KLV Kommentar",
    detail: "AS 2026 336 commentary & exceptions",
  },
  {
    sigil: "@",
    token: "@D04",
    title: "pharmaSuisse 11.11.2026",
    detail: "Secondary cantonal overview",
  },
  {
    sigil: "@",
    token: "@D05",
    title: "BAG RSV Bulletin 2026",
    detail: "29.09.2026 RSV >=75y & maternal",
  },
  {
    sigil: "@",
    token: "@T01",
    title: "26x8 Cantonal Table",
    detail: "208 verified cantonal pharmacy rules",
  },
].map((item) => ({ ...item, sigil: "@" as const }));

const SLASH_ITEMS: readonly TriggerItem[] = [
  {
    sigil: "/",
    token: "/evaluate",
    title: "Evaluate Counter",
    detail: "Run 3-axis verdict on active intake",
  },
  {
    sigil: "/",
    token: "/booklet",
    title: "Load Booklet Diff",
    detail: "Analyze booklet (@B1..@B5) with Relay",
  },
  {
    sigil: "/",
    token: "/canton",
    title: "Compare Cantons",
    detail: "Compare ZH, NE, VD, FR, GR, BE, GE",
  },
  {
    sigil: "/",
    token: "/calc",
    title: "Show Calculation",
    detail: "Render exact date math vs 05.12.2026",
  },
  {
    sigil: "/",
    token: "/patient",
    title: "Part A Handout",
    detail: "Generate plain-language QR card",
  },
  {
    sigil: "/",
    token: "/status",
    title: "Three-Clock Status",
    detail: "Verify Pack, Eval, and KLV clocks",
  },
  {
    sigil: "/",
    token: "/verify",
    title: "VerifierAI Audit",
    detail: "Run OpenClaw citation & conformal check",
  },
  {
    sigil: "/",
    token: "/wipe",
    title: "Zero-Retention Wipe",
    detail: "Clear ephemeral patient RAM state",
  },
];

const DOLLAR_ITEMS: readonly TriggerItem[] = [
  ...CORE_VACCINE_IDS.map((vid) => ({
    sigil: "$" as const,
    token: `$${vid}`,
    title: `Vaccine · ${vid.toUpperCase()}`,
    detail: "Filter calculation & cantonal matrix to this antigen",
  })),
  ...ALL_CANTON_CODES.map((code) => ({
    sigil: "$" as const,
    token: `$${code}`,
    title: `${code} · ${getCantonMetadata(code).name}`,
    detail: "Switch or compare Swiss canton T01 rule",
  })),
];

export const ALL_TRIGGER_ITEMS: readonly TriggerItem[] = [
  ...AT_ITEMS,
  ...SLASH_ITEMS,
  ...DOLLAR_ITEMS,
];

const COUNTER_TOKENS = new Set(
  ALL_TRIGGER_ITEMS.map((item) => item.token.toLowerCase()),
);
const SAMPLE_BOOKLET_TOKENS = new Set(
  ALL_BOOKLET_PRESETS.map(({ id }) => `@${id.toLowerCase()}`),
);

export function isCounterCommand(prompt: string): boolean {
  const tokens = prompt.trim().toLowerCase().split(/\s+/);
  if (tokens.includes("/wipe")) return tokens.length === 1;
  const firstProse = tokens.findIndex((token) => !COUNTER_TOKENS.has(token));
  if (firstProse === -1) return true;
  const prefix = tokens.slice(0, firstProse);
  const command = prefix.find((token) => token.startsWith("/"));
  if (command === "/canton") {
    return prefix.some((token) => SAMPLE_BOOKLET_TOKENS.has(token));
  }
  return command !== undefined;
}

export function matchActiveTrigger(
  inputValue: string,
): { readonly query: string; readonly items: readonly TriggerItem[] } | null {
  const match = /(?:^|\s)([@/$][A-Za-z0-9_-]*)$/.exec(inputValue);
  if (!match || !match[1]) {
    return null;
  }
  const tokenQuery = match[1];
  const sigil = tokenQuery[0] as "@" | "/" | "$";
  const lower = tokenQuery.toLowerCase();
  const filtered = ALL_TRIGGER_ITEMS.filter(
    (item) =>
      item.sigil === sigil &&
      (item.token.toLowerCase().startsWith(lower) ||
        item.title.toLowerCase().includes(lower.slice(1))),
  ).slice(0, 8);
  return filtered.length > 0 ? { query: tokenQuery, items: filtered } : null;
}
