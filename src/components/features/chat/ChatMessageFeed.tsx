"use client";

import { useState } from "react";
import type { ChatTurnMessage } from "@/application/chatTypes";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { useTessSession } from "@/hooks/useTessSession";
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

  return (
    <div className={styles.streamFeed}>
      {messages.map((msg) => (
        <article
          key={msg.id}
          className={
            msg.role === "user" ? styles.userBubble : styles.assistantBubble
          }
        >
          <div className={styles.msgHeader}>
            <strong>
              {msg.role === "user" ? "Pharmacist" : "Tess Co-Pilot"}
            </strong>
            {msg.steeredFromPrompt && (
              <StatusBadge
                tone="warning"
                tooltip={`Steered live mid-stream from: ${msg.steeredFromPrompt}`}
              >
                ⚡ {dict.chat.steeredBadge}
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
                    tooltip={`Nemotron-3 confidence ${(seg.confidence * 100).toFixed(0)}%`}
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
                        {open ? "▾" : "▸"} <code>{tr.toolName}</code> —{" "}
                        {tr.summary}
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

          {msg.widgets && <GenUiWidgetRenderer widgets={msg.widgets} />}
        </article>
      ))}
    </div>
  );
}
