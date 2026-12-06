import type { AnswerEvidence } from "./answerEvidence";

type SubmittedPage = {
  readonly id: string;
  readonly text: string;
  readonly status: string;
  readonly confirmedAt: string | null;
};

export type SessionAnswerEvidence = { readonly citationNumber?: number } & (
  | Extract<AnswerEvidence, { kind: "official" }>
  | (Extract<AnswerEvidence, { kind: "booklet" }> & {
      readonly scanId: string;
      readonly confirmedAt: string;
    })
);

export function bindAnswerEvidence(
  evidence: readonly AnswerEvidence[],
  scans: readonly SubmittedPage[],
): SessionAnswerEvidence[] {
  const submitted = scans.filter((scan) => scan.status === "confirmed");
  return evidence.flatMap<SessionAnswerEvidence>((source, index) => {
    const citationNumber = index + 1;
    if (source.kind === "official") return [{ ...source, citationNumber }];
    const scan = submitted[source.page - 1];
    if (!scan?.confirmedAt || !source.excerpt || !scan.text.includes(source.excerpt)) {
      return [];
    }
    return [{ ...source, citationNumber, scanId: scan.id, confirmedAt: scan.confirmedAt }];
  });
}
