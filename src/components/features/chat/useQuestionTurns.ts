"use client";

import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import type { AnswerEvidence, VerifiedAnswer } from "@/application/answerEvidence";
import type { ChatTurnMessage, DiarizedSegment } from "@/application/chatTypes";
import { previousPatientQuestions } from "@/application/consultationHistory";
import { bindAnswerEvidence } from "@/application/sessionAnswerEvidence";
import { isCounterCommand } from "@/application/triggerCatalog";
import type { PatientIntake } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import type { RealtimeWsHandle } from "@/infrastructure/realtimeWsClient";

interface TurnResponse {
  readonly kind: "answer" | "command";
  readonly text: string;
  readonly answerStatus?: VerifiedAnswer["answerStatus"];
  readonly workspaceOnly?: boolean;
  readonly evidence?: readonly AnswerEvidence[];
  readonly traces: ChatTurnMessage["traces"];
  readonly widgets: ChatTurnMessage["widgets"];
  readonly updatedIntake?: PatientIntake;
  readonly wipedSession: boolean;
}

export function useQuestionTurns(gateway: RefObject<RealtimeWsHandle | null>) {
  const {
    locale,
    intake,
    selectedCanton,
    bookletScans,
    reviewedOcr,
    hasUnreviewedScans,
    replaceIntake,
    wipeRamSession,
    explanations,
    recordExplanation,
  } = useTessSession();
  const [messages, setMessages] = useState<readonly ChatTurnMessage[]>(() =>
    [...explanations].reverse().flatMap<ChatTurnMessage>((explanation) => [
      {
        id: `question-${explanation.id}`,
        role: "user",
        createdAtIso: explanation.createdAtIso,
        text: explanation.question,
      },
      {
        id: `reply-${explanation.id}`,
        role: "assistant",
        createdAtIso: explanation.createdAtIso,
        text: explanation.answer,
        evidence: explanation.evidence,
      },
    ]),
  );
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [failure, setFailure] = useState<{
    prompt: string;
    reason: "request" | "evidence";
  } | null>(null);
  const active = useRef<{ controller: AbortController; prompt: string } | null>(null);
  const turnNumber = useRef(0);
  const previousContext = useRef({ reviewedOcr, selectedCanton });
  const mounted = useRef(true);

  useLayoutEffect(() => {
    const previous = previousContext.current;
    if (
      previous.reviewedOcr === reviewedOcr &&
      previous.selectedCanton === selectedCanton
    ) return;
    previousContext.current = { reviewedOcr, selectedCanton };
    if (active.current) {
      active.current.controller.abort();
      setFailure({ prompt: active.current.prompt, reason: "request" });
      setPendingPrompt(null);
      active.current = null;
    }
  }, [reviewedOcr, selectedCanton]);

  useLayoutEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      active.current?.controller.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  const executePrompt = async (
    rawPrompt: string,
    diarizedSegments?: readonly DiarizedSegment[],
    speakOut = false,
  ) => {
    const prompt = rawPrompt.trim();
    if (!mounted.current || !prompt) return;
    if (prompt.toLowerCase() === "/wipe") {
      active.current?.controller.abort();
      wipeRamSession();
      return;
    }
    if (hasUnreviewedScans) return;

    active.current?.controller.abort();
    const controller = new AbortController();
    active.current = { controller, prompt };
    const turnId = ++turnNumber.current;
    const steeredFrom = pendingPrompt ?? undefined;
    setPendingPrompt(prompt);
    setFailure(null);

    const command = isCounterCommand(prompt) && reviewedOcr.length === 0;
    const reviewedPageVersions = bookletScans
      .filter((page) => page.status === "confirmed")
      .map((page) => `${page.id}:${page.confirmedAt}`);
    const previousQuestions = command
      ? []
      : previousPatientQuestions(explanations, reviewedPageVersions);
    if (command) {
      gateway.current?.sendSteerOrPrompt({
        type: steeredFrom ? "session.steer" : "session.prompt",
        prompt,
        canton: intake.canton,
        locale,
      });
    }
    if (prompt !== failure?.prompt) {
      setMessages((previous) => [
        ...previous,
        {
          id: `user-${turnId}`,
          role: "user",
          createdAtIso: new Date().toISOString(),
          text: prompt,
          steeredFromPrompt: steeredFrom,
          diarizedSegments,
        },
      ]);
    }

    try {
      const response = await fetch("/api/chat/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        signal: controller.signal,
        body: JSON.stringify({
          prompt,
          locale,
          reviewedOcr,
          selectedCanton: command ? undefined : selectedCanton,
          previousQuestions: previousQuestions.length
            ? previousQuestions
            : undefined,
          currentIntake: command ? intake : undefined,
          steeredFrom: command ? steeredFrom : undefined,
        }),
      });
      if (!response.ok) throw new Error("Question request failed");
      const data: TurnResponse = await response.json();
      if (
        !data ||
        (data.kind !== "answer" && data.kind !== "command") ||
        typeof data.text !== "string" ||
        !data.text.trim()
      ) {
        throw new Error("Question response is incomplete");
      }
      if (controller.signal.aborted) return;
      if (data.answerStatus === "unverified") {
        setFailure({ prompt, reason: "evidence" });
        return;
      }
      if (data.wipedSession) {
        wipeRamSession();
        return;
      }
      if (data.kind === "command" && data.updatedIntake) {
        replaceIntake(data.updatedIntake);
      }
      const evidence = bindAnswerEvidence(data.evidence ?? [], bookletScans);
      if (data.kind === "answer") {
        recordExplanation(prompt, data.text, evidence, reviewedPageVersions, data.workspaceOnly === true);
      }
      setMessages((previous) => [
        ...previous,
        {
          id: `answer-${turnId}`,
          role: "assistant",
          createdAtIso: new Date().toISOString(),
          text: data.text,
          evidence,
          steeredFromPrompt: steeredFrom,
          traces: data.traces,
          widgets: data.widgets,
        },
      ]);
      if (speakOut && window.speechSynthesis) {
        const speech = new SpeechSynthesisUtterance(data.text);
        speech.lang = locale;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
      }
    } catch {
      if (!controller.signal.aborted) setFailure({ prompt, reason: "request" });
    } finally {
      if (active.current?.controller === controller) {
        active.current = null;
        if (!controller.signal.aborted) setPendingPrompt(null);
      }
    }
  };

  return { messages, pendingPrompt, failure, executePrompt };
}
