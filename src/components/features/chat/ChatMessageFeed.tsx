"use client";

import { useEffect, useRef, useState } from "react";
import type { ChatTurnMessage } from "@/application/chatTypes";
import type { matchActiveTrigger } from "@/application/triggerCatalog";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  BoltSteerIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from "@/components/ui/icons";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import { useTessSession } from "@/hooks/useTessSession";
import { AnswerEvidenceList } from "./AnswerEvidence";
import styles from "./GenUiChatStyles.module.css";
import { GenUiWidgetRenderer } from "./GenUiWidgetRenderer";

export interface ChatMessageFeedProps {
  readonly messages: readonly ChatTurnMessage[];
}

export function ChatMessageFeed({ messages }: ChatMessageFeedProps) {
  const { dict } = useTessSession();
  const [expandedTraces, setExpandedTraces] = useState<Record<string, boolean>>(
    {},
  );
  const feed = useRef<HTMLDivElement>(null);
  const lastMessageId = messages.at(-1)?.id;
  useEffect(() => {
    if (!lastMessageId || !feed.current) return;
    const last = feed.current.lastElementChild;
    if (last instanceof HTMLElement) {
      feed.current.scrollTop = last.offsetTop - feed.current.offsetTop;
    }
  }, [lastMessageId]);

  return (
    <div ref={feed} className={styles.streamFeed} role="log" aria-label={dict.chat.title}>
      {messages.map((msg) => (
        <article
          key={msg.id}
          className={
            msg.role === "user" ? styles.userBubble : styles.assistantBubble
          }
        >
          <div className={styles.msgHeader}>
            <strong>
              {msg.role === "user" ? dict.chat.you : "Tess Co-Pilot"}
            </strong>
            {msg.steeredFromPrompt && (
              <StatusBadge
                tone="warning"
                tooltip={`Steered live mid-stream from: ${msg.steeredFromPrompt}`}
              >
                <BoltSteerIcon size="xs" active />{" "}
                <span>{dict.chat.steeredBadge}</span>
              </StatusBadge>
            )}
          </div>

          {msg.diarizedSegments && (
            <div className={styles.diarizationList}>
              {msg.diarizedSegments.map((seg) => (
                <div
                  key={seg.id}
                  className={
                    seg.suppressed ? styles.segSuppressed : styles.segActive
                  }
                >
                  <StatusBadge
                    tone={
                      seg.role === "pharmacist"
                        ? "mint"
                        : seg.role === "patient"
                          ? "info"
                          : "warning"
                    }
                    mono
                    tooltip={`Speaker confidence ${(seg.confidence * 100).toFixed(0)}%`}
                  >
                    {seg.role === "pharmacist"
                      ? dict.chat.speakerPharmacist
                      : seg.role === "patient"
                        ? dict.chat.speakerPatient
                        : dict.chat.speakerInterference}
                  </StatusBadge>
                  <span>{seg.text}</span>
                </div>
              ))}
            </div>
          )}

          <p className={styles.msgText}>{msg.text}</p>
          {msg.evidence?.length ? <AnswerEvidenceList evidence={msg.evidence} /> : null}

          {msg.traces && msg.traces.length > 0 && (
            <div className={styles.traceBox}>
              <span className={styles.traceHeading}>
                {dict.chat.tracesHeader} ({msg.traces.length})
              </span>
              {msg.traces.map((tr) => {
                const traceKey = `${msg.id}-${tr.id}`;
                const open = Boolean(expandedTraces[traceKey]);
                return (
                  <div key={traceKey} className={styles.traceItem}>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTraces((p) => ({
                          ...p,
                          [traceKey]: !open,
                        }))
                      }
                      className={styles.traceSummaryBtn}
                    >
                      <span>
                        {open ? (
                          <ChevronDownIcon size="xs" />
                        ) : (
                          <ChevronRightIcon size="xs" />
                        )}{" "}
                        <code>{tr.toolName}</code> — {tr.summary}
                      </span>
                      <span className={styles.traceMs}>{tr.latencyMs}ms</span>
                    </button>
                    {open && (
                      <pre className={styles.traceJson}>
                        In: {tr.inputJson}
                        {"\n"}Out: {tr.outputJson}
                      </pre>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {msg.widgets && msg.widgets.length > 0 && (
            <GenUiWidgetRenderer widgets={msg.widgets} />
          )}
        </article>
      ))}
    </div>
  );
}

export function TriggerListboxPopover({
  triggerMatch,
  triggerIndex,
  onSelectToken,
}: {
  readonly triggerMatch: NonNullable<ReturnType<typeof matchActiveTrigger>>;
  readonly triggerIndex: number;
  readonly onSelectToken: (token: string) => void;
}) {
  return (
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
          onClick={() => onSelectToken(item.token)}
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
  );
}
