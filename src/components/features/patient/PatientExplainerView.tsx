"use client";

import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { QrCodeSvg } from "@/components/ui/data-display/QrCodeSvg";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowUpRightIcon,
  CheckVerifiedIcon,
  PatientHandoutIcon,
  PrinterSheetIcon,
} from "@/components/ui/icons";
import { getApprovedExternalLinks } from "@/domain/t01Repository";
import { useTessSession } from "@/hooks/useTessSession";
import { getPatientVaccineCopy } from "@/i18n/patientHandoutCopy";
import styles from "./PatientExplainerStyles.module.css";

export function PatientExplainerView() {
  const { locale, dict, intake, evaluation } = useTessSession();
  const approvedLinks = getApprovedExternalLinks();

  const dueItems = evaluation.coreEvaluations.filter(
    (ev) =>
      ev.dueStatus === "booster_due" ||
      ev.dueStatus === "catch_up" ||
      ev.dueStatus === "info_missing",
  );

  const upToDateItems = evaluation.coreEvaluations.filter(
    (ev) => ev.dueStatus === "up_to_date",
  );

  const qrPayload = [
    `TESS-CH|${evaluation.evaluationDate}|${intake.canton}`,
    `Due:${dueItems.map((d) => d.vaccineId).join(",") || "none"}`,
    `OK:${upToDateItems.map((u) => u.vaccineId).join(",") || "none"}`,
    "Ref:infovac.ch",
  ]
    .join("|")
    .slice(0, 128);

  return (
    <div className={styles.sheetWrap}>
      <GlassCard
        title={dict.patient.title}
        subtitle={`${dict.patient.subtitle} · ${intake.patientLabel} (${evaluation.patientAgeYears}y · ${intake.canton})`}
        medallion={<PatientHandoutIcon size="md" />}
        highlight
        headerAction={
          <GlassButton
            variant="primary"
            size="sm"
            onClick={() => window.print()}
            data-no-print="true"
            tooltip="Print or save brand-neutral Part A patient handout as PDF"
          >
            <PrinterSheetIcon size="sm" />
            <span>{dict.patient.printButton}</span>
          </GlassButton>
        }
      >
        <div className={styles.topGrid}>
          <div className={styles.mainColumn}>
            <h4 className={styles.sectionHeading}>
              {dict.patient.dueNowSection}
            </h4>
            <div className={styles.itemList}>
              {dueItems.length === 0 && (
                <p className={styles.emptyMsg}>
                  All evaluated core routine schedules appear up to date as of{" "}
                  {evaluation.evaluationDate}.
                </p>
              )}
              {dueItems.map((ev) => {
                const copy = getPatientVaccineCopy(locale, ev.vaccineId);
                const inPharmacy = ev.actionVerdict === "pharmacy_allowed";
                return (
                  <article key={ev.vaccineId} className={styles.vaccineBox}>
                    <div className={styles.vaccineBoxHeader}>
                      <strong>{dict.vaccines[ev.vaccineId]}</strong>
                      <div className={styles.badgePair}>
                        <StatusBadge tone={inPharmacy ? "mint" : "warning"}>
                          {inPharmacy
                            ? dict.patient.nextStepPharmacy
                            : dict.patient.nextStepDoctor}
                        </StatusBadge>
                        <StatusBadge tone="info">
                          {dict.okpStatus[ev.okpStatus]}
                        </StatusBadge>
                      </div>
                    </div>
                    <p className={styles.copyLine}>{copy.protectsAgainst}</p>
                    <p className={styles.sideEffects}>
                      <strong>{dict.patient.sideEffectsLabel}:</strong>{" "}
                      {copy.commonReactions}
                    </p>
                  </article>
                );
              })}
            </div>

            <h4 className={styles.sectionHeading}>
              {dict.patient.upToDateSection}
            </h4>
            <div className={styles.upToDatePills}>
              {upToDateItems.map((ev) => (
                <StatusBadge
                  key={ev.vaccineId}
                  tone="success"
                  tooltip={ev.proof.intervalLabel}
                >
                  <CheckVerifiedIcon size="xs" />{" "}
                  <span>
                    {dict.vaccines[ev.vaccineId]} ({ev.proof.intervalLabel})
                  </span>
                </StatusBadge>
              ))}
            </div>
          </div>

          <aside className={styles.qrAside}>
            <QrCodeSvg payload={qrPayload} label={dict.patient.qrTitle} />
            <strong className={styles.qrTitle}>{dict.patient.qrTitle}</strong>
            <p className={styles.qrCaption}>{dict.patient.qrCaption}</p>
            <code className={styles.qrCodeText}>{qrPayload}</code>
          </aside>
        </div>

        <footer className={styles.footerNotice}>
          <p>{dict.patient.nonDiagnosticNotice}</p>
          <div className={styles.linksRow}>
            {approvedLinks.map((lnk) => (
              <a
                key={lnk.id}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.sourceChip}
              >
                <span>
                  [{lnk.id}] {lnk.title}
                </span>{" "}
                <ArrowUpRightIcon size="xs" />
              </a>
            ))}
          </div>
        </footer>
      </GlassCard>
    </div>
  );
}
