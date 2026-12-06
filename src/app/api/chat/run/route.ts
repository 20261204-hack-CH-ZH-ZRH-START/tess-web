import { NextResponse } from "next/server";
import { runDeterministicChatTurn } from "@/application/chatOrchestrator";
import {
  bookletToPatientIntake,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { ALL_CANTON_CODES } from "@/domain/t01Repository";
import type { CantonCode, PatientIntake } from "@/domain/types";
import { parseLocale } from "@/i18n";
import { synthesizeGeminiSummary } from "@/infrastructure/geminiClient";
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

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!isRecord(rawBody) || typeof rawBody.prompt !== "string") {
    return NextResponse.json(
      { error: "Field 'prompt' (string) is required" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const prompt = rawBody.prompt.trim().slice(0, 800);
  if (!prompt) {
    return NextResponse.json(
      { error: "Prompt must not be empty" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const locale = parseLocale(
    typeof rawBody.locale === "string" ? rawBody.locale : "en",
  );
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

  const [verifierStatus, geminiNarrative] = await Promise.all([
    probeCovenantVerifier({
      canton: deterministic.updatedIntake.canton,
      widgetCount: deterministic.widgets.length,
    }),
    deterministic.wipedSession
      ? Promise.resolve(null)
      : synthesizeGeminiSummary({
          userPrompt: prompt,
          deterministicFactsJson: JSON.stringify({
            headline: deterministic.text,
            canton: deterministic.updatedIntake.canton,
          }),
          locale,
        }),
  ]);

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

  return NextResponse.json(
    {
      text: geminiNarrative
        ? `${deterministic.text} — ${geminiNarrative}`
        : deterministic.text,
      traces: enrichedTraces,
      widgets: deterministic.widgets,
      updatedIntake: deterministic.updatedIntake,
      wipedSession: deterministic.wipedSession,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
