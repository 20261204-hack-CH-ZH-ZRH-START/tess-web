import type { NextResponse } from "next/server";
import { MAX_OCR_CHARS, MAX_OCR_PAGES } from "@/application/bookletUpload";
import { runDeterministicChatTurn } from "@/application/chatOrchestrator";
import { isCounterCommand } from "@/application/triggerCatalog";
import {
  bookletToPatientIntake,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { ALL_CANTON_CODES } from "@/domain/t01Repository";
import type { CantonCode, PatientIntake } from "@/domain/types";
import { parseLocale } from "@/i18n";
import { ApiRequestError, apiJson, readJsonObject } from "@/infrastructure/apiRequest";
import { answerVaccinationQuestion, InferenceError } from "@/infrastructure/foundryClient";
import { probeCovenantVerifier } from "@/infrastructure/upstreamClients";

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function sanitizePatientIntake(raw: unknown): PatientIntake {
  const base = bookletToPatientIntake(getBookletPreset("B1"));
  if (!isRecord(raw)) {
    return base;
  }
  const cantonStr =
    typeof raw.canton === "string" ? raw.canton.toUpperCase() : base.canton;
  const canton: CantonCode = (ALL_CANTON_CODES as readonly string[]).includes(
    cantonStr,
  )
    ? (cantonStr as CantonCode)
    : base.canton;
  const birthDateIso =
    typeof raw.birthDateIso === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(raw.birthDateIso)
      ? raw.birthDateIso
      : base.birthDateIso;
  const patientLabel =
    typeof raw.patientLabel === "string"
      ? raw.patientLabel.slice(0, 120)
      : base.patientLabel;
  const sex =
    raw.sex === "f" || raw.sex === "m" || raw.sex === "x" ? raw.sex : base.sex;
  const allergyNote =
    typeof raw.allergyNote === "string"
      ? raw.allergyNote.slice(0, 160)
      : base.allergyNote;

  const rawGates = isRecord(raw.gates) ? raw.gates : {};
  const doses = Array.isArray(raw.doses)
    ? (raw.doses.slice(0, 40) as PatientIntake["doses"])
    : base.doses;

  return {
    patientLabel,
    birthDateIso,
    sex,
    canton,
    allergyNote,
    gates: {
      pregnant: Boolean(rawGates.pregnant),
      pregnancyWeeks:
        typeof rawGates.pregnancyWeeks === "number"
          ? Math.min(42, Math.max(1, rawGates.pregnancyWeeks))
          : null,
      immunodeficiency: Boolean(rawGates.immunodeficiency),
      unknownVaccinationStatus: Boolean(rawGates.unknownVaccinationStatus),
      postExposure: Boolean(rawGates.postExposure),
      lessThan3PrimaryDt: Boolean(rawGates.lessThan3PrimaryDt),
      chronicRiskGroup: Boolean(rawGates.chronicRiskGroup),
      tickExposure:
        typeof rawGates.tickExposure === "boolean"
          ? rawGates.tickExposure
          : true,
      infantContact: Boolean(rawGates.infantContact),
      outOfScopeQuery: Boolean(rawGates.outOfScopeQuery),
    },
    doses,
  };
}

async function handleTurn(request: Request): Promise<NextResponse> {
  const rawBody = await readJsonObject(request, 640 * 1024);
  const prompt = typeof rawBody.prompt === "string" ? rawBody.prompt.trim() : "";
  if (!prompt || prompt.length > 4000) {
    throw new ApiRequestError(400, "Enter a question of 1 to 4,000 characters.");
  }

  const locale = parseLocale(
    typeof rawBody.locale === "string" ? rawBody.locale : "en",
  );
  const pages: unknown = rawBody.reviewedOcr === undefined ? [] : rawBody.reviewedOcr;
  if (
    !Array.isArray(pages) || pages.length > MAX_OCR_PAGES ||
    !pages.every((page): page is string => typeof page === "string" && page.length <= MAX_OCR_CHARS)
  ) {
    throw new ApiRequestError(400, "Reviewed text exceeds the page limits or has an invalid format.");
  }
  // A real scan takes precedence over a sample or calculator short-cut in the question.
  const wipe = prompt.toLowerCase() === "/wipe";
  if (!wipe && (pages.length > 0 || !isCounterCommand(prompt))) {
    const previousQuestions: unknown = rawBody.previousQuestions === undefined ? [] : rawBody.previousQuestions;
    if (!Array.isArray(previousQuestions) || previousQuestions.length > 6 || !previousQuestions.every(
      (item): item is string => typeof item === "string" && item.trim().length > 0 && item.length <= 4000,
    )) {
      throw new ApiRequestError(400, "Send up to six previous questions of 1 to 4,000 characters each.");
    }
    const canton = rawBody.selectedCanton;
    if (canton !== undefined && canton !== null && !ALL_CANTON_CODES.some((code) => code === canton)) {
      throw new ApiRequestError(400, "Choose a Swiss canton or Switzerland-wide guidance.");
    }
    const answer = await answerVaccinationQuestion({
      question: prompt, reviewedOcr: pages, locale, previousQuestions, selectedCanton: canton as CantonCode | null | undefined,
    }, request.signal);
    return apiJson({ kind: "answer", ...answer, widgets: [], traces: [], wipedSession: false });
  }
  const steeredFrom =
    typeof rawBody.steeredFrom === "string"
      ? rawBody.steeredFrom.slice(0, 200)
      : undefined;
  const currentIntake = sanitizePatientIntake(rawBody.currentIntake);

  const deterministic = runDeterministicChatTurn({
    prompt,
    currentIntake,
    locale,
    steeredFrom,
  });

  if (deterministic.wipedSession) return apiJson({ kind: "command", ...deterministic });
  const verifierStatus = await probeCovenantVerifier({
    canton: deterministic.updatedIntake.canton,
    widgetCount: deterministic.widgets.length,
  });

  const enrichedTraces = deterministic.traces.map((step) =>
    step.toolName === "verifier_ai.audit"
      ? {
          ...step,
          outputJson: JSON.stringify({
            verified: verifierStatus.verified,
            engine: verifierStatus.engine,
            brandPromotionDetected: false,
          }),
        }
      : step,
  );

  return apiJson({ kind: "command", ...deterministic, traces: enrichedTraces });
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    return await handleTurn(request);
  } catch (error) {
    if (error instanceof ApiRequestError) return apiJson({ error: error.message }, error.status);
    const status = error instanceof InferenceError ? error.status : 502;
    return apiJson({ error: "Your question could not be answered. Please try again." }, status);
  }
}
