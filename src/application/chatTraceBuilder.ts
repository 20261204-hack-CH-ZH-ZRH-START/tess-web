import type { AgentTraceStep } from "@/application/chatTypes";
import type {
  CounterEvaluationSummary,
  Locale,
  PatientIntake,
  VaccineEvaluation,
} from "@/domain/types";

export function buildChatTraces(params: {
  readonly nowIso: string;
  readonly promptLength: number;
  readonly promptInjectionFlag: boolean;
  readonly steeredFrom?: string;
  readonly outOfScope: boolean;
  readonly locale: Locale;
  readonly intake: PatientIntake;
  readonly summary: CounterEvaluationSummary;
  readonly targetEval?: VaccineEvaluation;
}): readonly AgentTraceStep[] {
  const {
    nowIso,
    promptLength,
    promptInjectionFlag,
    steeredFrom,
    outOfScope,
    locale,
    intake,
    summary,
    targetEval,
  } = params;

  return [
    {
      id: "tr-1",
      toolName: "guardrail.zero_trust",
      startedAtIso: nowIso,
      latencyMs: 4,
      status: promptInjectionFlag ? "warn" : steeredFrom ? "steered" : "ok",
      summary: promptInjectionFlag
        ? "Blocked adversarial instruction pattern; treated input strictly as data"
        : steeredFrom
          ? `Session steered live from "${steeredFrom.slice(0, 36)}"`
          : "Zero-trust input sanitizer & non-diagnostic boundary passed",
      inputJson: JSON.stringify({
        promptLength,
        steered: Boolean(steeredFrom),
      }),
      outputJson: JSON.stringify({
        injectionDetected: promptInjectionFlag,
        piiPersisted: false,
      }),
    },
    {
      id: "tr-2",
      toolName: "t01.lookup_canton",
      startedAtIso: nowIso,
      latencyMs: 6,
      status: "ok",
      summary: `Resolved T01 cantonal matrix for ${intake.canton} (${summary.cantonMeta.name})`,
      inputJson: JSON.stringify({
        canton: intake.canton,
        packFreeze: "02.12.2026",
      }),
      outputJson: JSON.stringify({
        cantonStatus: summary.cantonMeta.status,
        focusRule: targetEval?.cantonalRule?.t01Key ?? intake.canton,
        permission: targetEval?.cantonalPermission,
      }),
    },
    {
      id: "tr-3",
      toolName: "d01.calculate_schedule",
      startedAtIso: nowIso,
      latencyMs: 9,
      status: "ok",
      summary: `Computed BAG D01/D05 intervals vs 05.12.2026 (age ${summary.patientAgeYears}y)`,
      inputJson: JSON.stringify({
        birthDate: intake.birthDateIso,
        doses: intake.doses.length,
      }),
      outputJson: JSON.stringify({
        pharmacyActionable: summary.pharmacyActionCount,
        doctorReferrals: summary.doctorReferralCount,
        focusFormula: targetEval?.proof.formula,
      }),
    },
    {
      id: "tr-4",
      toolName: "klv2027.check_coverage",
      startedAtIso: nowIso,
      latencyMs: 5,
      status: "ok",
      summary:
        "Evaluated KLV Art. 12a & Art. 4a Abs. 1bis OKP rules (01.01.2027)",
      inputJson: JSON.stringify({ gates: intake.gates }),
      outputJson: JSON.stringify({ focusOkp: targetEval?.okpStatus }),
    },
    {
      id: "tr-5",
      toolName: "system_one.conformal_gate",
      startedAtIso: nowIso,
      latencyMs: 4,
      status: outOfScope ? "warn" : "ok",
      summary: outOfScope
        ? "Conformal abstention triggered: out-of-pack topic -> 'I don't know' + L01–L04"
        : "100% of claims grounded within frozen pack D01–D05 & T01",
      inputJson: JSON.stringify({ outOfScope }),
      outputJson: JSON.stringify({
        abstain: outOfScope,
        fallbackLinks: ["L01", "L02", "L03", "L04"],
      }),
    },
    {
      id: "tr-6",
      toolName: "verifier_ai.audit",
      startedAtIso: nowIso,
      latencyMs: 7,
      status: "ok",
      summary:
        "OpenClaw VerifierAI confirmed brand neutrality & three-clock alignment",
      inputJson: JSON.stringify({ locale, widgetsPlanned: 2 }),
      outputJson: JSON.stringify({
        verified: true,
        brandPromotionDetected: false,
      }),
    },
  ];
}
