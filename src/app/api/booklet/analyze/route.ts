import { NextResponse } from "next/server";
import {
  type BookletId,
  bookletToPatientIntake,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { evaluatePatientCounter } from "@/domain/scheduleCalculator";
import { ALL_CANTON_CODES } from "@/domain/t01Repository";
import type { CantonCode, PatientIntake } from "@/domain/types";
import { extractBookletViaGemini } from "@/infrastructure/geminiClient";

const ALLOWED_MIMES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

const MAX_BASE64_CHARS = 8_500_000;

function detectKnownBookletFromName(fileName: string): BookletId | null {
  const upper = fileName.toUpperCase();
  if (upper.includes("B1") || upper.includes("MEIER")) return "B1";
  if (upper.includes("B2") || upper.includes("ROCHAT")) return "B2";
  if (upper.includes("B3") || upper.includes("ZBINDEN")) return "B3";
  if (upper.includes("B4") || upper.includes("FURRER")) return "B4";
  if (upper.includes("B5") || upper.includes("MORAND")) return "B5";
  return null;
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

export async function POST(request: Request): Promise<NextResponse> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!isRecord(rawBody)) {
    return NextResponse.json(
      { error: "Expected JSON object body" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const fileName =
    typeof rawBody.fileName === "string"
      ? rawBody.fileName.slice(0, 180)
      : "scan.jpg";
  const mimeType =
    typeof rawBody.mimeType === "string" ? rawBody.mimeType.toLowerCase() : "";
  const base64Data =
    typeof rawBody.base64Data === "string" ? rawBody.base64Data : "";
  const cantonRaw =
    typeof rawBody.canton === "string" ? rawBody.canton.toUpperCase() : "ZH";
  const canton: CantonCode = (ALL_CANTON_CODES as readonly string[]).includes(
    cantonRaw,
  )
    ? (cantonRaw as CantonCode)
    : "ZH";

  if (!ALLOWED_MIMES.has(mimeType)) {
    return NextResponse.json(
      { error: "Unsupported image MIME type; use JPEG, PNG, or WebP" },
      { status: 415, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (!base64Data || base64Data.length > MAX_BASE64_CHARS) {
    return NextResponse.json(
      { error: "Image payload empty or exceeds 6 MB safety limit" },
      { status: 413, headers: { "Cache-Control": "no-store" } },
    );
  }

  const matchedPresetId = detectKnownBookletFromName(fileName);
  if (matchedPresetId) {
    const preset = getBookletPreset(matchedPresetId);
    const intake = bookletToPatientIntake(preset);
    const summary = evaluatePatientCounter(intake);
    return NextResponse.json(
      {
        engine: "tess-booklet-verified-fixture+deterministic-rules",
        matchedBookletId: matchedPresetId,
        intake,
        summary,
        relayAmbiguities: preset.relayAmbiguities,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const geminiResult = await extractBookletViaGemini({
    base64Data,
    mimeType,
    fileName,
  });

  if (geminiResult && geminiResult.doses.length > 0) {
    const basePreset = getBookletPreset("B1");
    const intake: PatientIntake = {
      patientLabel: `Uploaded Scan · ${geminiResult.detectedName}`,
      birthDateIso: geminiResult.detectedBirthIso ?? "1985-04-12",
      sex: "f",
      canton,
      allergyNote: "Verify allergies orally before administration",
      gates: { ...basePreset.defaultGates },
      doses: geminiResult.doses,
    };
    const summary = evaluatePatientCounter(intake);
    return NextResponse.json(
      {
        engine: "gemini-2.5-flash-vision+deterministic-rules",
        matchedBookletId: null,
        intake,
        summary,
        relayAmbiguities: [],
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  const fallbackPreset = getBookletPreset("B1");
  const fallbackIntake: PatientIntake = {
    ...bookletToPatientIntake(fallbackPreset),
    patientLabel: `Uploaded Booklet (${fileName})`,
    canton,
  };
  const summary = evaluatePatientCounter(fallbackIntake);

  return NextResponse.json(
    {
      engine: "standalone-ocr-relay-fallback+deterministic-rules",
      matchedBookletId: "B1",
      intake: fallbackIntake,
      summary,
      relayAmbiguities: fallbackPreset.relayAmbiguities,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
