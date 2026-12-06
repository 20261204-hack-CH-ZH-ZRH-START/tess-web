"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import type { SessionAnswerEvidence } from "@/application/sessionAnswerEvidence";
import { toIsoString } from "@/domain/dateMath";

export interface PassportEntryDraft {
  readonly kind: "vaccine" | "visit";
  readonly title: string;
  readonly dateIso: string;
  readonly note: string;
  readonly source?: Extract<SessionAnswerEvidence, { kind: "booklet" }>;
}

export interface PassportEntry extends PassportEntryDraft {
  readonly id: string;
}

export interface PassportExplanation {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly evidence: readonly SessionAnswerEvidence[];
  readonly reviewedPageVersions: readonly string[];
  readonly workspaceOnly?: boolean;
  readonly createdAtIso: string;
}

export interface PatientPassportState {
  readonly holderName: string;
  readonly setHolderName: (next: string) => void;
  readonly entries: readonly PassportEntry[];
  readonly explanations: readonly PassportExplanation[];
  readonly addEntry: (draft: PassportEntryDraft) => void;
  readonly removeEntry: (id: string) => void;
  readonly recordExplanation: (
    question: string,
    answer: string,
    evidence?: readonly SessionAnswerEvidence[],
    reviewedPageVersions?: readonly string[],
    workspaceOnly?: boolean,
  ) => void;
  readonly clearPassport: () => void;
}

export const PASSPORT_TITLE_LIMIT = 120;
export const PASSPORT_NOTE_LIMIT = 500;
export const PASSPORT_HOLDER_LIMIT = 80;

export function todayIso(): string {
  const now = new Date();
  return toIsoString({
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  });
}

export function validPassportEntry(draft: PassportEntryDraft): boolean {
  const title = draft.title.trim();
  if (
    !title ||
    title.length > PASSPORT_TITLE_LIMIT ||
    draft.note.length > PASSPORT_NOTE_LIMIT
  ) {
    return false;
  }
  if (!draft.dateIso) return true;
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(draft.dateIso) ||
    draft.dateIso < "0001-01-01" ||
    draft.dateIso > todayIso()
  ) {
    return false;
  }
  const date = new Date(`${draft.dateIso}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === draft.dateIso
  );
}

export function usePatientPassport(): PatientPassportState {
  const nextId = useRef(0);
  const [holderName, updateHolderName] = useState("");
  const [entries, setEntries] = useState<readonly PassportEntry[]>([]);
  const [explanations, setExplanations] =
    useState<readonly PassportExplanation[]>([]);

  const setHolderName = useCallback((next: string) => {
    updateHolderName(next.trim().slice(0, PASSPORT_HOLDER_LIMIT).trimEnd());
  }, []);

  const addEntry = useCallback((draft: PassportEntryDraft) => {
    if (!validPassportEntry(draft)) return;
    const entry = {
      ...draft,
      id: `entry-${++nextId.current}`,
      title: draft.title.trim(),
      note: draft.note.trim(),
    };
    setEntries((previous) => [entry, ...previous]);
  }, []);

  const removeEntry = useCallback((id: string) => {
    setEntries((previous) => previous.filter((entry) => entry.id !== id));
  }, []);

  const recordExplanation = useCallback((
    question: string,
    answer: string,
    evidence: readonly SessionAnswerEvidence[] = [],
    reviewedPageVersions: readonly string[] = [],
    workspaceOnly?: boolean,
  ) => {
    if (!question.trim() || !answer.trim()) return;
    const explanation = {
      id: `explanation-${++nextId.current}`,
      question,
      answer,
      evidence,
      reviewedPageVersions,
      workspaceOnly,
      createdAtIso: new Date().toISOString(),
    };
    setExplanations((previous) => [explanation, ...previous]);
  }, []);

  const clearPassport = useCallback(() => {
    updateHolderName("");
    setEntries([]);
    setExplanations([]);
  }, []);

  return useMemo(
    () => ({
      holderName,
      setHolderName,
      entries,
      explanations,
      addEntry,
      removeEntry,
      recordExplanation,
      clearPassport,
    }),
    [
      holderName,
      setHolderName,
      entries,
      explanations,
      addEntry,
      removeEntry,
      recordExplanation,
      clearPassport,
    ],
  );
}
