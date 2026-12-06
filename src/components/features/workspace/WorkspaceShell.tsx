"use client";

import { useState } from "react";
import { BookletReaderView } from "@/components/features/booklet/BookletReaderView";
import { RuleCanvasGovernanceView } from "@/components/features/canvas/RuleCanvasGovernanceView";
import { GenUiVoiceChatView } from "@/components/features/chat/GenUiVoiceChatView";
import { CounterAssistantView } from "@/components/features/counter/CounterAssistantView";
import { PatientPassportView } from "@/components/features/patient/PatientPassportView";
import {
  CapsuleDock,
  type WorkspaceTabId,
} from "@/components/ui/navigation/CapsuleDock";
import { TopUtilityBar } from "@/components/ui/navigation/TopUtilityBar";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./WorkspaceShellStyles.module.css";

export function WorkspaceShell({
  initialTab,
}: {
  readonly initialTab: WorkspaceTabId;
}) {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>(initialTab);
  const { sessionRevision } = useTessSession();

  return (
    <div className={styles.shell}>
      <TopUtilityBar
        showWorkspaceControls
        patientView={activeTab !== "counter" && activeTab !== "canvas"}
      />

      <main className={styles.mainContent}>
        {activeTab === "counter" && <CounterAssistantView />}
        {activeTab === "booklet" && (
          <BookletReaderView
            onJumpToCounter={() => setActiveTab("counter")}
            onJumpToChat={() => setActiveTab("chat")}
          />
        )}
        {activeTab === "patient" && (
          <PatientPassportView
            key={sessionRevision}
            onOpenBooklet={() => setActiveTab("booklet")}
            onOpenChat={() => setActiveTab("chat")}
          />
        )}
        {activeTab === "chat" && <GenUiVoiceChatView key={sessionRevision} />}
        {activeTab === "canvas" && <RuleCanvasGovernanceView />}
      </main>

      <CapsuleDock activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
