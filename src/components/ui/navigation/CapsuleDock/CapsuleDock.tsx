"use client";

import { Tooltip } from "@/components/ui/overlays/Tooltip";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./CapsuleDockStyles.module.css";

export type WorkspaceTabId =
  | "counter"
  | "booklet"
  | "patient"
  | "chat"
  | "canvas";

export interface CapsuleDockProps {
  readonly activeTab: WorkspaceTabId;
  readonly onSelectTab: (tab: WorkspaceTabId) => void;
}

export function CapsuleDock({ activeTab, onSelectTab }: CapsuleDockProps) {
  const { dict } = useTessSession();

  const leftTabs: ReadonlyArray<{
    readonly id: WorkspaceTabId;
    readonly icon: string;
    readonly label: string;
    readonly tip: string;
  }> = [
    {
      id: "counter",
      icon: "⊕",
      label: dict.nav.counter,
      tip: "Core 3-Axis Swiss Counter Assistant (208 T01 rules + Show Calculation)",
    },
    {
      id: "booklet",
      icon: "⊞",
      label: dict.nav.booklet,
      tip: "Part B Vaccination Booklet Reader & Booklet Relay (B1–B5 scans)",
    },
    {
      id: "patient",
      icon: "◈",
      label: dict.nav.patient,
      tip: "Part A Brand-Neutral Patient Handout & Scannable QR Code",
    },
  ];

  const rightTabs: ReadonlyArray<{
    readonly id: WorkspaceTabId;
    readonly icon: string;
    readonly label: string;
    readonly tip: string;
  }> = [
    {
      id: "chat",
      icon: "◉",
      label: dict.nav.chat,
      tip: "Generative UI Co-Pilot + Live Traces + Nemotron-3 Voice Diarization",
    },
    {
      id: "canvas",
      icon: "⬡",
      label: dict.nav.canvas,
      tip: "Deterministic Rule Workflow DAG & OpenClaw Verifier Governance",
    },
  ];

  return (
    <nav
      className={styles.dockOuter}
      aria-label="Tess Workspace Modules"
      data-no-print="true"
    >
      <div className={styles.capsule}>
        {leftTabs.map((item) => (
          <Tooltip key={item.id} content={item.tip}>
            <button
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`${styles.tabBtn} ${activeTab === item.id ? styles.active : ""}`}
              aria-current={activeTab === item.id ? "page" : undefined}
            >
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          </Tooltip>
        ))}

        <Tooltip content="Jump to Live GenUI & Nemotron-3 Voice Co-Pilot">
          <button
            type="button"
            onClick={() => onSelectTab("chat")}
            className={styles.centerOrb}
            aria-label="Activate Tess AI Orb"
          >
            ✦
          </button>
        </Tooltip>

        {rightTabs.map((item) => (
          <Tooltip key={item.id} content={item.tip}>
            <button
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`${styles.tabBtn} ${activeTab === item.id ? styles.active : ""}`}
              aria-current={activeTab === item.id ? "page" : undefined}
            >
              <span className={styles.icon} aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          </Tooltip>
        ))}
      </div>
    </nav>
  );
}
