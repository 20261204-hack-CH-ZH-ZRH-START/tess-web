"use client";

import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowUpRightIcon,
  CloseCrossIcon,
  SigmaCalcIcon,
} from "@/components/ui/icons";
import type { VaccineEvaluation } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./CalculationProofStyles.module.css";

export interface CalculationProofDrawerProps {
  readonly evaluationItem: VaccineEvaluation;
  readonly onClose: () => void;
}

export function CalculationProofDrawer({
  evaluationItem,
  onClose,
}: CalculationProofDrawerProps) {
  const { dict, intake } = useTessSession();
  const { proof, cantonalRule } = evaluationItem;
  const vaccineTitle = dict.vaccines[evaluationItem.vaccineId];

  return (
    <div
      className={styles.drawerBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={vaccineTitle}
    >
      <div className={styles.drawerPanel}>
        <GlassCard
          title={`${dict.counter.showCalculation} — ${vaccineTitle}`}
          subtitle={`Eval: ${proof.evaluationDate} · Canton: ${intake.canton}`}
          medallion={<SigmaCalcIcon size="md" />}
          highlight
          headerAction={
            <GlassButton size="sm" variant="secondary" onClick={onClose}>
              <CloseCrossIcon size="sm" />
              <span>{dict.counter.hideCalculation}</span>
            </GlassButton>
          }
        >
          <div className={styles.proofBlock}>
            <span className={styles.proofHeading}>
              {dict.counter.proofFormula}
            </span>
            <code className={styles.formulaCode}>{proof.formula}</code>
            <div className={styles.proofMetaRow}>
              <StatusBadge tone="mint" mono>
                Interval: {proof.intervalLabel}
              </StatusBadge>
              {proof.lastDoseDate && (
                <StatusBadge tone="neutral" mono>
                  Last: {proof.lastDoseDate}
                </StatusBadge>
              )}
              {proof.nextDueDate && (
                <StatusBadge
                  tone={
                    proof.daysDelta !== null && proof.daysDelta >= 0
                      ? "warning"
                      : "success"
                  }
                  mono
                >
                  Due: {proof.nextDueDate}
                  {proof.daysDelta !== null
                    ? ` (${proof.daysDelta >= 0 ? `+${proof.daysDelta}d overdue` : `${proof.daysDelta}d`})`
                    : ""}
                </StatusBadge>
              )}
            </div>
          </div>

          <div className={styles.proofBlock}>
            <span className={styles.proofHeading}>
              {dict.counter.proofSteps}
            </span>
            <ol className={styles.stepList}>
              {proof.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className={styles.proofBlock}>
            <span className={styles.proofHeading}>
              {dict.counter.proofVerbatim} ({proof.docId} · {proof.docTitle} ·{" "}
              {proof.docVersion})
            </span>
            <blockquote className={styles.verbatimQuote}>
              “{proof.verbatimPassage}”
            </blockquote>
            {cantonalRule && (
              <p className={styles.cantonCitation}>
                <strong>T01 [{cantonalRule.t01Key}]:</strong>{" "}
                {cantonalRule.permission} · {cantonalRule.source} (
                {cantonalRule.sourceDate}) — {cantonalRule.note}
              </p>
            )}
          </div>

          <div className={styles.proofBlock}>
            <span className={styles.proofHeading}>
              {dict.counter.proofOfficialLinks}
            </span>
            <div className={styles.linkRow}>
              {proof.links.map((lnk) => (
                <a
                  key={lnk.id}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.extLink}
                >
                  <span>
                    [{lnk.id}] {lnk.title}
                  </span>{" "}
                  <ArrowUpRightIcon size="xs" />
                </a>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
