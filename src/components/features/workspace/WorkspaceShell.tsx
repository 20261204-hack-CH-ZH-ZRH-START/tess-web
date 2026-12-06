"use client";

import { useState } from "react";
import { BookletReaderView } from "@/components/features/booklet/BookletReaderView";
import { RuleCanvasGovernanceView } from "@/components/features/canvas/RuleCanvasGovernanceView";
import { GenUiVoiceChatView } from "@/components/features/chat/GenUiVoiceChatView";
import { CounterAssistantView } from "@/components/features/counter/CounterAssistantView";
import { PatientExplainerView } from "@/components/features/patient/PatientExplainerView";
import {
  CapsuleDock,
  type WorkspaceTabId,
} from "@/components/ui/navigation/CapsuleDock";
import { TopUtilityBar } from "@/components/ui/navigation/TopUtilityBar";
import styles from "./WorkspaceShellStyles.module.css";

export function WorkspaceShell() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("counter");

  return (
    <div className={styles.shell}>
      <TopUtilityBar showWorkspaceControls />

      <main className={styles.mainContent}>
        {activeTab === "counter" && <CounterAssistantView />}
        {activeTab === "booklet" && (
          <BookletReaderView onJumpToCounter={() => setActiveTab("counter")} />
        )}
        {activeTab === "patient" && <PatientExplainerView />}
        {activeTab === "chat" && <GenUiVoiceChatView />}
        {activeTab === "canvas" && <RuleCanvasGovernanceView />}
      </main>

      <CapsuleDock activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
