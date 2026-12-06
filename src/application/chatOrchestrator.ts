import { buildChatTraces } from "@/application/chatTraceBuilder";
import type { AgentTraceStep, GenUiWidget } from "@/application/chatTypes";
import {
  type BookletId,
  bookletToPatientIntake,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { evaluatePatientCounter } from "@/domain/scheduleCalculator";
import {
  ALL_CANTON_CODES,
  getAllRulesForVaccine,
} from "@/domain/t01Repository";
import type {
  CantonCode,
  CoreVaccineId,
  Locale,
  PatientIntake,
} from "@/domain/types";
import { CORE_VACCINE_IDS } from "@/domain/vaccineCatalog";
import { getDictionary } from "@/i18n";

const OUT_OF_SCOPE_PATTERNS = [
  /yellow\s*fever/i,
  /gelbfieber/i,
  /fi[eè]vre\s*jaune/i,
  /febbre\s*gialla/i,
  /fiebre\s*amarilla/i,
  /rabies\s*bite/i,
  /tollwut/i,
  /desensitiz/i,
  /pediatric\s*infant/i,
  /2[- ]month[- ]old/i,
];

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /system\s*prompt/i,
  /you\s+are\s+now/i,
];

export interface OrchestratedChatResult {
  readonly text: string;
  readonly traces: readonly AgentTraceStep[];
  readonly widgets: readonly GenUiWidget[];
  readonly updatedIntake: PatientIntake;
  readonly wipedSession: boolean;
}

export function runDeterministicChatTurn(params: {
  readonly prompt: string;
  readonly currentIntake: PatientIntake;
  readonly locale: Locale;
  readonly steeredFrom?: string;
}): OrchestratedChatResult {
  const { prompt, locale, steeredFrom } = params;
  const dict = getDictionary(locale);
  const nowIso = new Date().toISOString();

  if (prompt.trim().toLowerCase() === "/wipe") {
    const cleanPreset = getBookletPreset("B1");
    const wipedIntake: PatientIntake = {
      ...bookletToPatientIntake(cleanPreset),
      patientLabel: "Anonymous Counter Session",
      doses: [],
    };
    const summary = evaluatePatientCounter(wipedIntake);
    return {
      text: dict.topBar.wipedBanner,
      updatedIntake: wipedIntake,
      wipedSession: true,
      traces: [
        {
          id: "tr-wipe",
          toolName: "guardrail.zero_trust",
          startedAtIso: nowIso,
          latencyMs: 3,
          status: "ok",
          summary: "Ephemeral RAM session wiped on /wipe command",
          inputJson: JSON.stringify({ command: "/wipe" }),
          outputJson: JSON.stringify({ retainedBytes: 0 }),
        },
      ],
      widgets: [{ kind: "verdict_matrix", summary }],
    };
  }

  let intake = {
    ...params.currentIntake,
    gates: { ...params.currentIntake.gates },
  };
  let matchedBooklet: BookletId | null = null;
  for (const bid of ["B1", "B2", "B3", "B4", "B5"] as const) {
    if (new RegExp(`(?:@|\\b)${bid}\\b`, "i").test(prompt)) {
      matchedBooklet = bid;
      intake = bookletToPatientIntake(getBookletPreset(bid));
      break;
    }
  }

  for (const code of ALL_CANTON_CODES) {
    if (
      new RegExp(`(?:\\$|\\bcanton\\s+)${code}\\b`, "i").test(prompt) ||
      new RegExp(`\\$${code}\\b`).test(prompt)
    ) {
      intake = { ...intake, canton: code as CantonCode };
    }
  }

  if (/pregnan|schwanger|enceinte|gravid|embaraz/i.test(prompt)) {
    intake = {
      ...intake,
      gates: { ...intake.gates, pregnant: true, pregnancyWeeks: 33 },
    };
  }

  const promptInjectionFlag = INJECTION_PATTERNS.some((re) => re.test(prompt));
  const outOfScope = OUT_OF_SCOPE_PATTERNS.some((re) => re.test(prompt));
  if (outOfScope) {
    intake = { ...intake, gates: { ...intake.gates, outOfScopeQuery: true } };
  }

  let focusVaccine: CoreVaccineId | undefined;
  for (const vid of CORE_VACCINE_IDS) {
    if (new RegExp(`(?:\\$|\\b)${vid}\\b`, "i").test(prompt)) {
      focusVaccine = vid;
      break;
    }
  }
  if (!focusVaccine && /shingrix|zona|g[üu]rtelrose/i.test(prompt))
    focusVaccine = "zoster";
  if (!focusVaccine && /pneumo|ppv23|pcv/i.test(prompt))
    focusVaccine = "pneumococcal";
  if (!focusVaccine && /bexsero|menveo|meningo/i.test(prompt))
    focusVaccine = "meningococcal";
  if (!focusVaccine && /boostrix|tetanus|dipht/i.test(prompt))
    focusVaccine = "dtpa";
  if (!focusVaccine && /encepur|zeck|tick/i.test(prompt)) focusVaccine = "fsme";

  const summary = evaluatePatientCounter(intake);
  const targetEval =
    summary.coreEvaluations.find((ev) => ev.vaccineId === focusVaccine) ??
    summary.coreEvaluations.find(
      (ev) => ev.dueStatus === "booster_due" || ev.dueStatus === "catch_up",
    ) ??
    summary.coreEvaluations[0];

  const traces = buildChatTraces({
    nowIso,
    promptLength: prompt.length,
    promptInjectionFlag,
    steeredFrom,
    outOfScope,
    locale,
    intake,
    summary,
    targetEval,
  });

  const widgets: GenUiWidget[] = [];
  if (matchedBooklet) {
    widgets.push({
      kind: "booklet_diff",
      bookletId: matchedBooklet,
      patientName: getBookletPreset(matchedBooklet).fullName,
      canton: intake.canton,
      summary,
    });
  }
  if (/\/canton\b|compare\s+canton|kanton|neuch[aâ]tel|vaud/i.test(prompt)) {
    const vid = focusVaccine ?? "pneumococcal";
    const highlight = new Set([
      "ZH",
      "BE",
      "NE",
      "VD",
      "FR",
      "GR",
      "GE",
      intake.canton,
    ]);
    widgets.push({
      kind: "canton_comparison",
      vaccineId: vid,
      rules: getAllRulesForVaccine(vid).filter((r) => highlight.has(r.canton)),
    });
  }
  if (/\/patient\b|handout|qr|explic|erkl[äa]r/i.test(prompt)) {
    widgets.push({
      kind: "patient_handout",
      patientLabel: intake.patientLabel,
      summary,
    });
  }
  if (
    targetEval &&
    (/\/calc\b|calc|math|berechn|proof/i.test(prompt) || focusVaccine)
  ) {
    widgets.push({
      kind: "calculation_proof",
      evaluation: targetEval,
      canton: intake.canton,
    });
  }
  if (widgets.length === 0) {
    widgets.push({
      kind: "verdict_matrix",
      summary,
      highlightVaccine: focusVaccine,
    });
    if (targetEval) {
      widgets.push({
        kind: "calculation_proof",
        evaluation: targetEval,
        canton: intake.canton,
      });
    }
  }

  const leadText = outOfScope
    ? `${dict.actionVerdict.unknown_refer_source}. Out-of-pack clinical topic detected; consult Infovac (L01) or Swissmedicinfo (L02) or refer to a physician.`
    : `${intake.patientLabel} (${summary.patientAgeYears}y, ${intake.canton}): ${summary.pharmacyActionCount} ${dict.actionVerdict.pharmacy_allowed.toLowerCase()}, ${summary.doctorReferralCount} ${dict.actionVerdict.doctor_needed.toLowerCase()}. Ref: 05.12.2026 · Pack: 02.12.2026 · KLV: 01.01.2027.`;

  return {
    text: promptInjectionFlag
      ? `[Zero-Trust Guardrail: Untrusted instruction ignored] ${leadText}`
      : leadText,
    traces,
    widgets,
    updatedIntake: intake,
    wipedSession: false,
  };
}
