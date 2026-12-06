"use client";

import { useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { RadialGauge } from "@/components/ui/data-display/RadialGauge";
import {
  type BadgeTone,
  StatusBadge,
} from "@/components/ui/feedback/StatusBadge";
import {
  AlertTriangleIcon,
  CheckVerifiedIcon,
  InfoCircleIcon,
  SigmaCalcIcon,
  SyringeVaccineIcon,
} from "@/components/ui/icons";
import { ALL_BOOKLET_PRESETS } from "@/domain/bookletPresets";
import type {
  ActionVerdict,
  DueStatus,
  VaccineEvaluation,
  VaccineId,
} from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import { CalculationProofDrawer } from "./CalculationProofDrawer";
import styles from "./CounterAssistantStyles.module.css";
import { CounterIntakePanel } from "./CounterIntakePanel";

function dueTone(status: DueStatus): BadgeTone {
  if (status === "up_to_date") return "success";
  if (status === "booster_due" || status === "catch_up") return "warning";
  if (status === "info_missing") return "danger";
  return "neutral";
}

function verdictTone(verdict: ActionVerdict): BadgeTone {
  if (verdict === "pharmacy_allowed") return "mint";
  if (verdict === "doctor_needed") return "warning";
  return "danger";
}

export function CounterAssistantView() {
  const { dict, activeBookletId, evaluation, loadBookletPreset } =
    useTessSession();
  const [selectedProofId, setSelectedProofId] = useState<VaccineId | null>(
    null,
  );
  const [showBonus, setShowBonus] = useState(true);

  const allEvaluations = [
    ...evaluation.coreEvaluations,
    ...evaluation.bonusEvaluations,
  ];
  const activeProofItem =
    allEvaluations.find((ev) => ev.vaccineId === selectedProofId) ?? null;

  const renderVerdictCard = (ev: VaccineEvaluation) => {
    const rule = ev.cantonalRule;
    return (
      <article key={ev.vaccineId} className={styles.verdictCard}>
        <div className={styles.verdictHeader}>
          <div>
            <h4 className={styles.vaccineName}>
              {dict.vaccines[ev.vaccineId]}
            </h4>
            <span className={styles.summaryCode}>{ev.summaryCode}</span>
          </div>
          <StatusBadge
            tone={verdictTone(ev.actionVerdict)}
            tooltip={`Final Counter Action Verdict (${ev.proof.docId} + T01)`}
          >
            {dict.actionVerdict[ev.actionVerdict]}
          </StatusBadge>
        </div>

        <div className={styles.axesGrid}>
          <div className={styles.axisBox}>
            <span className={styles.axisLabel}>{dict.counter.axisBag}</span>
            <StatusBadge
              tone={dueTone(ev.dueStatus)}
              tooltip={`${ev.proof.docTitle} (${ev.proof.docVersion})`}
            >
              {dict.dueStatus[ev.dueStatus]}
            </StatusBadge>
          </div>

          <div className={styles.axisBox}>
            <span className={styles.axisLabel}>{dict.counter.axisCanton}</span>
            <StatusBadge
              tone={
                ev.cantonalPermission === "Allowed"
                  ? "success"
                  : ev.cantonalPermission === "Follow-up doses only"
                    ? "warning"
                    : "danger"
              }
              tooltip={
                rule
                  ? `${rule.source} (${rule.sourceDate})`
                  : evaluation.cantonMeta.source
              }
            >
              {ev.cantonalPermission}
              {rule?.minAge ? ` (>=${rule.minAge}y)` : ""}
            </StatusBadge>
          </div>

          <div className={styles.axisBox}>
            <span className={styles.axisLabel}>{dict.counter.axisOkp}</span>
            <StatusBadge
              tone={
                ev.okpStatus === "okp_franchise_exempt"
                  ? "info"
                  : ev.okpStatus === "not_okp_self_pay"
                    ? "warning"
                    : "neutral"
              }
              tooltip="KLV Art. 12a & Art. 4a Abs. 1bis (effective 01.01.2027)"
            >
              {dict.okpStatus[ev.okpStatus]}
            </StatusBadge>
          </div>
        </div>

        {rule?.hasPharmaSuisseConflict && (
          <div className={styles.conflictAlert}>
            <AlertTriangleIcon size="sm" />{" "}
            <strong>{dict.counter.cantonalOverrideAlert}:</strong> {rule.source}{" "}
            ({rule.sourceDate}) = <em>{rule.permission}</em> vs. pharmaSuisse
            (D04, 11.11.2026) = <em>{rule.pharmaSuisse}</em>.
          </div>
        )}

        {rule?.noIpvPolioCombo && (
          <div className={styles.conflictAlert}>
            <AlertTriangleIcon size="sm" /> {dict.counter.noIpvAlert} (
            {rule.source})
          </div>
        )}

        {ev.cantonalPermission === "Follow-up doses only" && (
          <div className={styles.subtleNotice}>
            <InfoCircleIcon size="sm" /> {dict.counter.followUpDosesOnlyAlert}
          </div>
        )}

        <div className={styles.cardFooter}>
          <span className={styles.monoFormula}>{ev.proof.intervalLabel}</span>
          <GlassButton
            size="sm"
            variant="secondary"
            onClick={() => setSelectedProofId(ev.vaccineId)}
            tooltip="Open step-by-step calendar calculation & verbatim BAG/T01 citation"
          >
            <SigmaCalcIcon size="sm" />
            <span>{dict.counter.showCalculation}</span>
          </GlassButton>
        </div>
      </article>
    );
  };

  return (
    <div className={styles.layout}>
      <div className={styles.presetRibbon}>
        <span className={styles.presetLabel}>Fictional Booklets:</span>
        {ALL_BOOKLET_PRESETS.map((b) => (
          <GlassButton
            key={b.id}
            size="sm"
            variant={activeBookletId === b.id ? "primary" : "secondary"}
            onClick={() => loadBookletPreset(b.id)}
            tooltip={`${b.codeLabel} · ${b.doses.length} doses`}
          >
            {b.id} · {b.fullName.split(" ")[0]} ({b.canton})
          </GlassButton>
        ))}
      </div>

      <div className={styles.twoCol}>
        <CounterIntakePanel />

        <div className={styles.matrixStack}>
          <GlassCard
            title={dict.counter.coreMatrixTitle}
            subtitle={`Eval ${evaluation.evaluationDate} · Pack ${evaluation.packFreezeDate} · KLV ${evaluation.klvEffectiveDate}`}
            medallion={<CheckVerifiedIcon size="md" />}
            highlight
            headerAction={
              <RadialGauge
                valuePercent={Math.round(
                  ((8 - evaluation.doctorReferralCount) / 8) * 100,
                )}
                centerValue={`${evaluation.pharmacyActionCount} Due`}
                caption={`${evaluation.cantonMeta.code} Ready`}
              />
            }
          >
            <div className={styles.cardsGrid}>
              {evaluation.coreEvaluations.map(renderVerdictCard)}
            </div>
          </GlassCard>

          <GlassCard
            title={dict.counter.bonusMatrixTitle}
            subtitle="Catch-up & risk-group vaccines (MMR, HBV, HAV, HPV, Varicella, Mpox)"
            medallion={<SyringeVaccineIcon size="md" />}
            headerAction={
              <GlassButton
                size="sm"
                variant="ghost"
                onClick={() => setShowBonus((p) => !p)}
              >
                {showBonus ? "Hide" : "Expand"}
              </GlassButton>
            }
          >
            {showBonus && (
              <div className={styles.cardsGrid}>
                {evaluation.bonusEvaluations.map(renderVerdictCard)}
              </div>
            )}
          </GlassCard>
        </div>
      </div>

      {activeProofItem && (
        <CalculationProofDrawer
          evaluationItem={activeProofItem}
          onClose={() => setSelectedProofId(null)}
        />
      )}
    </div>
  );
}
