import { NextResponse } from "next/server";
import { parseLocale } from "@/i18n";
import { callNemotronDiarization } from "@/infrastructure/upstreamClients";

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

  const transcriptHint =
    typeof rawBody.transcriptHint === "string"
      ? rawBody.transcriptHint.slice(0, 600)
      : "";
  const audioEnergyRms =
    typeof rawBody.audioEnergyRms === "number" &&
    Number.isFinite(rawBody.audioEnergyRms)
      ? Math.min(1, Math.max(0, rawBody.audioEnergyRms))
      : 0.25;
  const locale = parseLocale(
    typeof rawBody.locale === "string" ? rawBody.locale : "en",
  );

  const diarization = await callNemotronDiarization({
    transcriptHint,
    audioEnergyRms,
    locale,
  });

  return NextResponse.json(
    {
      usedUpstreamService: diarization.usedUpstreamService,
      segments: diarization.segments,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
