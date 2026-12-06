"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { matchActiveTrigger } from "@/application/triggerCatalog";
import { BookletImageReview } from "@/components/features/booklet/BookletImageReview";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowRightIcon,
  BoltSteerIcon,
  CoPilotChatIcon,
} from "@/components/ui/icons";
import { useTessSession } from "@/hooks/useTessSession";
import { consultationClarification } from "@/i18n/consultationClarification";
import {
  connectRealtimeGateway,
  type RealtimeWsHandle,
  type WsConnectionState,
} from "@/infrastructure/realtimeWsClient";
import { ChatMessageFeed, TriggerListboxPopover } from "./ChatMessageFeed";
import styles from "./GenUiChatStyles.module.css";
import { useQuestionTurns } from "./useQuestionTurns";
import { VoiceDiarizationBar } from "./VoiceDiarizationBar";

const QUICK_PROMPTS = [
  "@B2 $NE /canton $pneumococcal",
  "@B1 $ZH /calc $fsme",
  "@B3 $BE /calc $pneumococcal",
  "@B5 $VD /canton $meningococcal",
  "/patient",
] as const;

export function GenUiVoiceChatView() {
  const { dict, locale, hasUnreviewedScans } = useTessSession();
  const [wsState, setWsState] = useState<WsConnectionState>("local_duplex");
  const [input, setInput] = useState("");
  const [triggerIndex, setTriggerIndex] = useState(0);
  const wsRef = useRef<RealtimeWsHandle | null>(null);
  const { messages, pendingPrompt, failure, executePrompt } =
    useQuestionTurns(wsRef);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (hasUnreviewedScans || !input.trim()) return;
    void executePrompt(input);
    setInput("");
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
        blocked={hasUnreviewedScans}
        onVoiceTurnReady={(p, segs, speak) =>
          void executePrompt(p, segs, speak)
        }
      />

      <GlassCard
        title={dict.chat.title}
        subtitle={dict.chat.subtitle}
        medallion={<CoPilotChatIcon size="md" />}
        highlight
        headerAction={
          wsState === "live_ws" && (
            <StatusBadge tone="success">WS LIVE</StatusBadge>
          )
        }
      >
        <div className={styles.quickTriggers}>
          <span className={styles.triggerHint}>{dict.chat.triggerHint}</span>
          {[dict.chat.exampleQuestion, ...QUICK_PROMPTS].map((qp) => (
            <GlassButton
              key={qp}
              size="sm"
              variant="secondary"
              disabled={hasUnreviewedScans}
              onClick={() => void executePrompt(qp)}
            >
              {qp}
            </GlassButton>
          ))}
        </div>

        <BookletImageReview />
        <ChatMessageFeed messages={messages} />
        {pendingPrompt && <p role="status">{dict.chat.loadingAnswer}</p>}
        {failure && (
          <div role="alert" className={styles.requestError}>
            <span>{failure.reason === "evidence"
              ? consultationClarification(locale, "evidence_unverified")
              : dict.chat.requestFailed}</span>
            <GlassButton
              size="sm"
              disabled={hasUnreviewedScans}
              onClick={() => void executePrompt(failure.prompt)}
            >
              {dict.chat.retry}
            </GlassButton>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.composerWrap}>
          {hasUnreviewedScans && <p role="status">{dict.chat.reviewRequired}</p>}
          {triggerMatch && (
            <TriggerListboxPopover
              triggerMatch={triggerMatch}
              triggerIndex={triggerIndex}
              onSelectToken={applyTriggerToken}
            />
          )}

          <div className={styles.inputBar}>
            <input
              type="text"
              aria-label={dict.chat.inputPlaceholder}
              maxLength={4000}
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
              disabled={hasUnreviewedScans || !input.trim()}
            >
              {pendingPrompt ? (
                <>
                  <BoltSteerIcon size="sm" active />
                  <span>{dict.chat.steerButton}</span>
                </>
              ) : (
                <>
                  <span>{dict.chat.sendButton}</span>
                  <ArrowRightIcon size="sm" />
                </>
              )}
            </GlassButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
