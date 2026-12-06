import type { BookletId } from "@/domain/bookletPresets";
import type {
  CantonalRule,
  CantonCode,
  CoreVaccineId,
  CounterEvaluationSummary,
  VaccineEvaluation,
} from "@/domain/types";
import type { SessionAnswerEvidence } from "./sessionAnswerEvidence";

export type AgentToolName =
  | "guardrail.zero_trust"
  | "t01.lookup_canton"
  | "d01.calculate_schedule"
  | "klv2027.check_coverage"
  | "system_one.conformal_gate"
  | "verifier_ai.audit"
  | "nemotron3.diarize";

export interface AgentTraceStep {
  readonly id: string;
  readonly toolName: AgentToolName;
  readonly startedAtIso: string;
  readonly latencyMs: number;
  readonly status: "ok" | "warn" | "steered";
  readonly summary: string;
  readonly inputJson: string;
  readonly outputJson: string;
}

export type GenUiWidget =
  | {
      readonly kind: "verdict_matrix";
      readonly summary: CounterEvaluationSummary;
      readonly highlightVaccine?: CoreVaccineId;
    }
  | {
      readonly kind: "calculation_proof";
      readonly evaluation: VaccineEvaluation;
      readonly canton: CantonCode;
    }
  | {
      readonly kind: "canton_comparison";
      readonly vaccineId: CoreVaccineId;
      readonly rules: readonly CantonalRule[];
    }
  | {
      readonly kind: "booklet_diff";
      readonly bookletId: BookletId;
      readonly patientName: string;
      readonly canton: CantonCode;
      readonly summary: CounterEvaluationSummary;
    }
  | {
      readonly kind: "patient_handout";
      readonly patientLabel: string;
      readonly summary: CounterEvaluationSummary;
    };

export interface DiarizedSegment {
  readonly id: string;
  readonly speakerId: "S0" | "S1" | "S2";
  readonly role: "pharmacist" | "patient" | "interference";
  readonly text: string;
  readonly confidence: number;
  readonly durationMs: number;
  readonly suppressed: boolean;
}

export interface ChatTurnMessage {
  readonly id: string;
  readonly role: "user" | "assistant";
  readonly createdAtIso: string;
  readonly text: string;
  readonly evidence?: readonly SessionAnswerEvidence[];
  readonly steeredFromPrompt?: string;
  readonly diarizedSegments?: readonly DiarizedSegment[];
  readonly traces?: readonly AgentTraceStep[];
  readonly widgets?: readonly GenUiWidget[];
}

export interface TriggerItem {
  readonly sigil: "@" | "/" | "$";
  readonly token: string;
  readonly title: string;
  readonly detail: string;
}
