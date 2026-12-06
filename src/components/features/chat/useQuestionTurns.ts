"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import type { ChatTurnMessage, DiarizedSegment } from "@/application/chatTypes";
import { isCounterCommand } from "@/application/triggerCatalog";
import type { PatientIntake } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import type { RealtimeWsHandle } from "@/infrastructure/realtimeWsClient";

interface TurnResponse {
  readonly kind: "answer" | "command";
  readonly text: string;
  readonly traces: ChatTurnMessage["traces"];
  readonly widgets: ChatTurnMessage["widgets"];
  readonly updatedIntake?: PatientIntake;
  readonly wipedSession: boolean;
}

export function useQuestionTurns(gateway: RefObject<RealtimeWsHandle | null>) {
  const {
    locale,
    intake,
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
      },
    ]),
  );
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const active = useRef<{ controller: AbortController; prompt: string } | null>(null);
  const turnNumber = useRef(0);
  const previousOcr = useRef(reviewedOcr);
  const mounted = useRef(true);

  useEffect(() => {
    if (previousOcr.current === reviewedOcr) return;
    previousOcr.current = reviewedOcr;
    if (active.current) {
      active.current.controller.abort();
      setFailedPrompt(active.current.prompt);
      setPendingPrompt(null);
      active.current = null;
    }
  }, [reviewedOcr]);

  useEffect(() => {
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
    if (!mounted.current || !prompt || hasUnreviewedScans) return;

    active.current?.controller.abort();
    const controller = new AbortController();
    active.current = { controller, prompt };
    const turnId = ++turnNumber.current;
    const steeredFrom = pendingPrompt ?? undefined;
    setPendingPrompt(prompt);
    setFailedPrompt(null);

    const command = isCounterCommand(prompt) && reviewedOcr.length === 0;
    if (command) {
      gateway.current?.sendSteerOrPrompt({
        type: steeredFrom ? "session.steer" : "session.prompt",
        prompt,
        canton: intake.canton,
        locale,
      });
    }
    if (prompt !== failedPrompt) {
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
      if (data.wipedSession) {
        wipeRamSession();
        return;
      }
      if (data.kind === "command" && data.updatedIntake) {
        replaceIntake(data.updatedIntake);
      }
      if (data.kind === "answer") recordExplanation(prompt, data.text);
      setMessages((previous) => [
        ...previous,
        {
          id: `answer-${turnId}`,
          role: "assistant",
          createdAtIso: new Date().toISOString(),
          text: data.text,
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
      if (!controller.signal.aborted) setFailedPrompt(prompt);
    } finally {
      if (active.current?.controller === controller) {
        active.current = null;
        if (!controller.signal.aborted) setPendingPrompt(null);
      }
    }
  };

  return { messages, pendingPrompt, failedPrompt, executePrompt };
}
