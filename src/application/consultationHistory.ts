import { standaloneCantonIntent } from "./cantonQuestions";

const MAX_PREVIOUS_QUESTIONS = 6;

interface PreviousExplanation {
  readonly question: string;
  readonly reviewedPageVersions: readonly string[];
  readonly workspaceOnly?: boolean;
}

export function previousPatientQuestions(
  newestFirst: readonly PreviousExplanation[],
  currentPageVersions: readonly string[],
): string[] {
  const current = new Set(currentPageVersions);
  return newestFirst
    .filter((turn) => turn.reviewedPageVersions.every((page) => current.has(page)))
    .filter(({ question, workspaceOnly }) => {
      if (workspaceOnly) return false;
      const intent = standaloneCantonIntent(question);
      return intent !== "selected_canton" && intent !== "change_canton";
    })
    .slice(0, MAX_PREVIOUS_QUESTIONS)
    .map((turn) => turn.question)
    .reverse();
}
