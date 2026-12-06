const MAX_PREVIOUS_QUESTIONS = 6;

interface PreviousExplanation {
  readonly question: string;
  readonly reviewedPageVersions: readonly string[];
}

export function previousPatientQuestions(
  newestFirst: readonly PreviousExplanation[],
  currentPageVersions: readonly string[],
): string[] {
  const current = new Set(currentPageVersions);
  return newestFirst
    .filter((turn) => turn.reviewedPageVersions.every((page) => current.has(page)))
    .slice(0, MAX_PREVIOUS_QUESTIONS)
    .map((turn) => turn.question)
    .reverse();
}
