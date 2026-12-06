import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json(
    {
      status: "ok",
      service: "tess-web",
      zeroRetentionRamOnly: true,
      clocks: {
        packFreeze: "02.12.2026",
        evaluationReference: "05.12.2026",
        klvEffective: "01.01.2027",
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
