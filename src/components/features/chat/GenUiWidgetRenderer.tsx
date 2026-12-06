"use client";

import type { GenUiWidget } from "@/application/chatTypes";
import { QrCodeSvg } from "@/components/ui/data-display/QrCodeSvg";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { SigmaCalcIcon } from "@/components/ui/icons";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./GenUiWidgetsStyles.module.css";

export interface GenUiWidgetRendererProps {
  readonly widgets: readonly GenUiWidget[];
}

export function GenUiWidgetRenderer({ widgets }: GenUiWidgetRendererProps) {
  const { dict, setCanton } = useTessSession();

  return (
    <div className={styles.widgetStack}>
      {widgets.map((widget, idx) => {
        const key = `${widget.kind}-${idx}`;

        if (widget.kind === "verdict_matrix") {
          const { summary, highlightVaccine } = widget;
          return (
            <div key={key} className={styles.genCard}>
              <div className={styles.genCardHeader}>
                <strong>
                  GenUI · 3-Axis Counter Matrix ({summary.cantonMeta.code} ·{" "}
                  {summary.patientAgeYears}y)
                </strong>
                <StatusBadge tone="mint" mono>
                  {summary.pharmacyActionCount} Pharmacy ·{" "}
                  {summary.doctorReferralCount} Doctor
                </StatusBadge>
              </div>
              <div className={styles.miniMatrix}>
                {summary.coreEvaluations.map((ev) => (
                  <div
                    key={ev.vaccineId}
                    className={`${styles.miniRow} ${highlightVaccine === ev.vaccineId ? styles.miniRowHighlight : ""}`}
                  >
                    <span className={styles.miniName}>
                      {dict.vaccines[ev.vaccineId]}
                    </span>
                    <StatusBadge
                      tone={
                        ev.dueStatus === "up_to_date"
                          ? "success"
                          : ev.dueStatus === "not_recommended"
                            ? "neutral"
                            : "warning"
                      }
                    >
                      {dict.dueStatus[ev.dueStatus]}
                    </StatusBadge>
                    <StatusBadge
                      tone={
                        ev.actionVerdict === "pharmacy_allowed"
                          ? "mint"
                          : ev.actionVerdict === "doctor_needed"
                            ? "warning"
                            : "danger"
                      }
                    >
                      {dict.actionVerdict[ev.actionVerdict]}
                    </StatusBadge>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (widget.kind === "calculation_proof") {
          const { evaluation, canton } = widget;
          return (
            <div key={key} className={styles.genCard}>
              <div className={styles.genCardHeader}>
                <strong>
                  <SigmaCalcIcon size="sm" /> {dict.counter.showCalculation} ·{" "}
                  {dict.vaccines[evaluation.vaccineId]} ({canton})
                </strong>
                <StatusBadge tone="info" mono>
                  {evaluation.proof.docId} · {evaluation.proof.evaluationDate}
                </StatusBadge>
              </div>
              <code className={styles.genFormula}>
                {evaluation.proof.formula}
              </code>
              <ul className={styles.genSteps}>
                {evaluation.proof.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className={styles.genQuote}>
                “{evaluation.proof.verbatimPassage}”
              </p>
            </div>
          );
        }

        if (widget.kind === "canton_comparison") {
          return (
            <div key={key} className={styles.genCard}>
              <div className={styles.genCardHeader}>
                <strong>
                  T01 Cantonal Divergence · {dict.vaccines[widget.vaccineId]}
                </strong>
                <StatusBadge tone="warning" mono>
                  Click canton to switch live
                </StatusBadge>
              </div>
              <div className={styles.cantonPillsGrid}>
                {widget.rules.map((r) => (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setCanton(r.canton)}
                    className={styles.cantonCompareBtn}
                  >
                    <strong>{r.canton}</strong>
                    <span>{r.permission}</span>
                    {r.hasPharmaSuisseConflict && (
                      <span className={styles.conflictTag}>Overrides D04</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          );
        }

        if (widget.kind === "booklet_diff") {
          return (
            <div key={key} className={styles.genCard}>
              <div className={styles.genCardHeader}>
                <strong>
                  Part B Booklet Loaded · {widget.bookletId} (
                  {widget.patientName})
                </strong>
                <StatusBadge tone="mint" mono>
                  {widget.canton} · {widget.summary.patientAgeYears}y
                </StatusBadge>
              </div>
              <p className={styles.genQuote}>
                {widget.summary.pharmacyActionCount} vaccines actionable in{" "}
                {widget.canton} pharmacy; {widget.summary.doctorReferralCount}{" "}
                flagged for physician review.
              </p>
            </div>
          );
        }

        const dueIds = widget.summary.coreEvaluations
          .filter(
            (e) => e.dueStatus === "booster_due" || e.dueStatus === "catch_up",
          )
          .map((e) => e.vaccineId)
          .join(",");
        const qrStr = `TESS|${widget.summary.evaluationDate}|${widget.summary.cantonMeta.code}|Due:${dueIds || "none"}`;

        return (
          <div key={key} className={styles.genCard}>
            <div className={styles.genCardHeader}>
              <strong>Part A Patient QR Summary · {widget.patientLabel}</strong>
              <StatusBadge tone="success">Brand-Neutral</StatusBadge>
            </div>
            <div className={styles.qrInlineRow}>
              <QrCodeSvg payload={qrStr} label="Patient QR Summary" />
              <p className={styles.genQuote}>
                {dict.patient.nonDiagnosticNotice}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
