"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { runDeterministicChatTurn } from "@/application/chatOrchestrator";
import type {
  AgentTraceStep,
  ChatTurnMessage,
  DiarizedSegment,
  GenUiWidget,
} from "@/application/chatTypes";
import { matchActiveTrigger } from "@/application/triggerCatalog";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import type { PatientIntake } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import {
  connectRealtimeGateway,
  type RealtimeWsHandle,
  type WsConnectionState,
} from "@/infrastructure/realtimeWsClient";
import { ChatMessageFeed } from "./ChatMessageFeed";
import styles from "./GenUiChatStyles.module.css";
import { VoiceDiarizationBar } from "./VoiceDiarizationBar";

const QUICK_PROMPTS = [
  "@B2 $NE /canton $pneumococcal",
  "@B1 $ZH /calc $fsme",
  "@B3 $BE /calc $pneumococcal",
  "@B5 $VD /canton $meningococcal",
  "/patient",
] as const;

export function GenUiVoiceChatView() {
  const { locale, dict, intake, replaceIntake, wipeRamSession } =
    useTessSession();
  const [wsState, setWsState] = useState<WsConnectionState>("local_duplex");
  const [input, setInput] = useState("");
  const [triggerIndex, setTriggerIndex] = useState(0);
  const [streamingPrompt, setStreamingPrompt] = useState<string | null>(null);
  const wsRef = useRef<RealtimeWsHandle | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const initialSeed = useMemo<readonly ChatTurnMessage[]>(() => {
    const seed = runDeterministicChatTurn({
      prompt: "@B1 $ZH /calc Evaluate counter status",
      currentIntake: intake,
      locale,
    });
    return [
      {
        id: "seed-assistant",
        role: "assistant",
        createdAtIso: "2026-12-05T09:00:00.000Z",
        text: seed.text,
        traces: seed.traces,
        widgets: seed.widgets,
      },
    ];
  }, [intake, locale]);

  const [messages, setMessages] =
    useState<readonly ChatTurnMessage[]>(initialSeed);

  useEffect(() => {
    const handle = connectRealtimeGateway({
      onStatusChange: (next) => setWsState(next),
    });
    wsRef.current = handle;
    return () => handle.close();
  }, []);

  const triggerMatch = useMemo(() => matchActiveTrigger(input), [input]);

  const applyTriggerToken = (token: string) => {
    const next = input.replace(/(?:^|\s)([@/$][A-Za-z0-9_-]*)$/, (m) =>
      m.startsWith(" ") ? ` ${token} ` : `${token} `,
    );
    setInput(next);
    setTriggerIndex(0);
  };

  const executePrompt = async (
    rawPrompt: string,
    diarizedSegments?: readonly DiarizedSegment[],
    speakOut = false,
  ) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed) return;

    const steeredFrom = streamingPrompt ?? undefined;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStreamingPrompt(trimmed);

    wsRef.current?.sendSteerOrPrompt({
      type: steeredFrom ? "session.steer" : "session.prompt",
      prompt: trimmed,
      canton: intake.canton,
      locale,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `usr-${Date.now()}`,
        role: "user",
        createdAtIso: new Date().toISOString(),
        text: trimmed,
        steeredFromPrompt: steeredFrom,
        diarizedSegments,
      },
    ]);
    setInput("");

    try {
      const [res] = await Promise.all([
        fetch("/api/chat/run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            prompt: trimmed,
            currentIntake: intake,
            locale,
            steeredFrom,
          }),
        }),
        new Promise((resolve) => window.setTimeout(resolve, 420)),
      ]);
      if (!res.ok) return;
      const data = (await res.json()) as {
        text: string;
        traces: readonly AgentTraceStep[];
        widgets: readonly GenUiWidget[];
        updatedIntake: PatientIntake;
        wipedSession: boolean;
      };
      if (data.wipedSession) wipeRamSession();
      else replaceIntake(data.updatedIntake);

      setMessages((prev) => [
        ...prev,
        {
          id: `ast-${Date.now()}`,
          role: "assistant",
          createdAtIso: new Date().toISOString(),
          text: data.text,
          steeredFromPrompt: steeredFrom,
          traces: data.traces,
          widgets: data.widgets,
        },
      ]);

      if (speakOut && "speechSynthesis" in window) {
        const utter = new SpeechSynthesisUtterance(data.text);
        utter.lang = locale;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      }
    } catch {
      // Aborted by mid-stream steering
    } finally {
      if (abortRef.current === controller) setStreamingPrompt(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void executePrompt(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!triggerMatch) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setTriggerIndex((i) => (i + 1) % triggerMatch.items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setTriggerIndex(
        (i) => (i - 1 + triggerMatch.items.length) % triggerMatch.items.length,
      );
    } else if (
      e.key === "Tab" ||
      (e.key === "Enter" && triggerMatch.items[triggerIndex])
    ) {
      e.preventDefault();
      const chosen = triggerMatch.items[triggerIndex];
      if (chosen) applyTriggerToken(chosen.token);
    }
  };

  return (
    <div className={styles.chatLayout}>
      <VoiceDiarizationBar
        onVoiceTurnReady={(p, segs, speak) =>
          void executePrompt(p, segs, speak)
        }
      />

      <GlassCard
        title={dict.chat.title}
        subtitle={dict.chat.subtitle}
        medallion="◉"
        highlight
        headerAction={
          <StatusBadge
            tone={wsState === "live_ws" ? "success" : "mint"}
            mono
            tooltip="Bidirectional WebSocket /v1/ws/realtime + /api/chat/run status"
          >
            {wsState === "live_ws" ? "WS LIVE" : "DUPLEX READY"}
          </StatusBadge>
        }
      >
        <div className={styles.quickTriggers}>
          <span className={styles.triggerHint}>{dict.chat.triggerHint}</span>
          {QUICK_PROMPTS.map((qp) => (
            <GlassButton
              key={qp}
              size="sm"
              variant="secondary"
              onClick={() => void executePrompt(qp)}
            >
              {qp}
            </GlassButton>
          ))}
        </div>

        <ChatMessageFeed messages={messages} />

        <form onSubmit={handleSubmit} className={styles.composerWrap}>
          {triggerMatch && (
            <div
              className={styles.popover}
              role="listbox"
              aria-label="Command Triggers"
            >
              {triggerMatch.items.map((item, idx) => (
                <button
                  key={item.token}
                  type="button"
                  role="option"
                  aria-selected={idx === triggerIndex}
                  onClick={() => applyTriggerToken(item.token)}
                  className={`${styles.popoverItem} ${idx === triggerIndex ? styles.popoverActive : ""}`}
                >
                  <Tooltip content={`Trigger symbol ${item.sigil}`}>
                    <code className={styles.popoverToken}>{item.token}</code>
                  </Tooltip>
                  <span className={styles.popoverTitle}>{item.title}</span>
                  <span className={styles.popoverDetail}>{item.detail}</span>
                </button>
              ))}
            </div>
          )}

          <div className={styles.inputBar}>
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setTriggerIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder={dict.chat.inputPlaceholder}
              className={styles.chatInput}
            />
            <GlassButton
              type="submit"
              variant="primary"
              size="md"
              tooltip={
                streamingPrompt
                  ? "Steer the active streaming session immediately in context"
                  : "Execute deterministic tools + GenUI response"
              }
            >
              {streamingPrompt
                ? `⚡ ${dict.chat.steerButton}`
                : `${dict.chat.sendButton} →`}
            </GlassButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
