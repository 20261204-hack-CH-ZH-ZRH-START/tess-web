"use client";

import { useState } from "react";
import type { AgentTraceStep } from "@/application/chatTypes";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { RadialGauge } from "@/components/ui/data-display/RadialGauge";
import { SplineChart } from "@/components/ui/data-display/SplineChart";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  CheckVerifiedIcon,
  OrbSparklesIcon,
  RuleHexGraphIcon,
  ShieldGuardIcon,
} from "@/components/ui/icons";
import { getCantonalConflictRules } from "@/domain/t01Repository";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./RuleCanvasStyles.module.css";

interface DagNodeSpec {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly title: string;
  readonly repo: string;
  readonly detail: string;
}

const DAG_NODES: readonly DagNodeSpec[] = [
  {
    id: "ocr",
    x: 40,
    y: 80,
    title: "1. Booklet OCR & Relay",
    repo: "Booklet text recognition",
    detail:
      "Reads vaccine labels and handwritten dates from the booklet. The user checks the extracted text against the image.",
  },
  {
    id: "t01",
    x: 215,
    y: 80,
    title: "2. T01 26-Canton Gate",
    repo: "tess-back · T01 Freeze",
    detail:
      "Evaluates all 208 canton × core vaccine permissions; enforces cantonal authority over pharmaSuisse (D04) conflicts.",
  },
  {
    id: "d01",
    x: 390,
    y: 80,
    title: "3. D01/D05 Date Math",
    repo: "tess-domain · Pure TS/Rust",
    detail:
      "Computes exact completed years, dTpa age-at-last-dose (+20y vs +10y), FSME +10y, Shingrix +2m, and PPV23 != PCV vs 05.12.2026.",
  },
  {
    id: "klv",
    x: 565,
    y: 80,
    title: "4. KLV Art. 12a 2027",
    repo: "tess-rules · AS 2026 336",
    detail:
      "Separates OKP franchise-exempt pharmacy coverage from Art. 4a Abs. 1bis prescription gates and RSV >=75y self-pay.",
  },
  {
    id: "verifier",
    x: 740,
    y: 80,
    title: "5. OpenClaw VerifierAI",
    repo: "tess-ai-covenant · NemoClaw",
    detail:
      "Checks citations and brand neutrality and identifies official sources for questions outside the rule pack.",
  },
];

const LATENCY_POINTS = [
  { label: "Guard", value: 4 },
  { label: "T01", value: 6 },
  { label: "D01", value: 9 },
  { label: "KLV", value: 5 },
  { label: "Conf", value: 4 },
  { label: "Verify", value: 7 },
];

export function RuleCanvasGovernanceView() {
  const { dict, intake, evaluation } = useTessSession();
  const [selectedNodeId, setSelectedNodeId] = useState("t01");
  const [auditStamp, setAuditStamp] = useState("Audit has not run this session.");

  const selectedNode =
    DAG_NODES.find((n) => n.id === selectedNodeId) ??
    (DAG_NODES[0] as DagNodeSpec);
  const conflictCount = getCantonalConflictRules().length;

  const runLiveAudit = async () => {
    setAuditStamp("Auditing via /api/chat/run...");
    try {
      const res = await fetch("/api/chat/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "/verify",
          currentIntake: intake,
          locale: "en",
        }),
      });
      if (!res.ok) {
        setAuditStamp("Audit unavailable. Try again.");
        return;
      }
      const result: { traces?: readonly AgentTraceStep[] } = await res.json();
      const trace = result.traces?.find((step) => step.toolName === "verifier_ai.audit");
      if (trace && JSON.parse(trace.outputJson)?.verified === true) {
        setAuditStamp(
          `Audit completed · ${intake.canton} (${evaluation.pharmacyActionCount} Pharmacy / ${evaluation.doctorReferralCount} Doctor)`,
        );
      } else {
        setAuditStamp("Verification was not confirmed.");
      }
    } catch {
      setAuditStamp("Audit unavailable. Try again.");
    }
  };

  return (
    <div className={styles.stack}>
      <GlassCard
        title={dict.canvas.title}
        subtitle={dict.canvas.subtitle}
        medallion={<RuleHexGraphIcon size="md" />}
        highlight
        headerAction={
          <GlassButton
            size="sm"
            variant="primary"
            onClick={() => void runLiveAudit()}
            tooltip="Trigger live OpenClaw / VerifierAI deterministic audit"
          >
            <CheckVerifiedIcon size="sm" />
            <span>{dict.canvas.runVerifierAudit}</span>
          </GlassButton>
        }
      >
        <div className={styles.dotCanvas}>
          <svg
            viewBox="0 0 910 190"
            className={styles.dagSvg}
            role="img"
            aria-label="Tess deterministic 5-stage rule execution DAG"
          >
            {[0, 1, 2, 3].map((idx) => {
              const from = DAG_NODES[idx] as DagNodeSpec;
              const to = DAG_NODES[idx + 1] as DagNodeSpec;
              return (
                <path
                  key={`${from.id}-${to.id}`}
                  d={`M ${from.x + 145} ${from.y + 32} C ${from.x + 162} ${from.y + 32}, ${to.x - 16} ${to.y + 32}, ${to.x} ${to.y + 32}`}
                  fill="none"
                  className={styles.edgePath}
                  strokeWidth="2.5"
                />
              );
            })}

            {DAG_NODES.map((node) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <g key={node.id}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width="145"
                    height="64"
                    rx="14"
                    className={
                      isSelected ? styles.nodeRectActive : styles.nodeRect
                    }
                  />
                  <text
                    x={node.x + 12}
                    y={node.y + 27}
                    className={styles.nodeTitle}
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + 12}
                    y={node.y + 47}
                    className={styles.nodeSub}
                  >
                    {node.repo}
                  </text>
                  <foreignObject x={node.x} y={node.y} width="145" height="64">
                    <button
                      type="button"
                      aria-label={node.title}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={styles.dagHitBtn}
                    />
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>

        <div className={styles.inspectorBar}>
          <div>
            <strong>{selectedNode.title}</strong> ({selectedNode.repo})
            <p className={styles.inspectorText}>{selectedNode.detail}</p>
          </div>
          <StatusBadge tone="mint" mono>
            {auditStamp}
          </StatusBadge>
        </div>
      </GlassCard>

      <div className={styles.bottomGrid}>
        <GlassCard
          title={dict.canvas.companionTitle}
          subtitle="Bioluminescent Zeno-Tess Co-Pilot Core & Step Latency (ms)"
          medallion={<OrbSparklesIcon size="md" />}
        >
          <div className={styles.companionRow}>
            <div className={styles.orbCore} aria-hidden="true">
              <span className={styles.orbGlyph}>
                <OrbSparklesIcon size="lg" active />
              </span>
            </div>
            <RadialGauge
              valuePercent={100}
              centerValue="35ms"
              caption="Total DAG"
            />
          </div>
          <SplineChart
            points={LATENCY_POINTS}
            ariaLabel="Pipeline stage latency in milliseconds"
          />
        </GlassCard>

        <GlassCard
          title={dict.canvas.governanceTitle}
          subtitle="Zero-Trust Sandboxing, Non-Diagnostic Boundary & FADP Compliance"
          medallion={<ShieldGuardIcon size="md" />}
        >
          <div className={styles.govGrid}>
            <div className={styles.govItem}>
              <StatusBadge tone="success">Session data</StatusBadge>
              <p>
                Uploading sends the image to the scanning service. You review
                the text before sharing it with a question. The app keeps your
                passport in the browser session.
              </p>
            </div>
            <div className={styles.govItem}>
              <StatusBadge tone="warning">
                {conflictCount} Cantonal Nuance Rules Guarded
              </StatusBadge>
              <p>
                Explicit NE overrides, FR/VD no-IPV polio rules, and GR/VD
                follow-up-only checks verified against T01.
              </p>
            </div>
            <div className={styles.govItem}>
              <StatusBadge tone="info">OpenClaw / NemoClaw Sandbox</StatusBadge>
              <p>
                Booklet handwriting is parsed strictly as untrusted data; prompt
                injection strings cannot alter deterministic clinical verdicts.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
