"use client";

import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowRightIcon,
  CloseCrossIcon,
  DoseEditPenIcon,
} from "@/components/ui/icons";
import type { BookletPreset } from "@/domain/bookletPresets";
import type { VaccineId } from "@/domain/types";
import { BONUS_VACCINE_IDS, CORE_VACCINE_IDS } from "@/domain/vaccineCatalog";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./BookletReaderStyles.module.css";

const ALL_VACCINE_IDS: readonly VaccineId[] = [
  ...CORE_VACCINE_IDS,
  ...BONUS_VACCINE_IDS,
];

export interface BookletDoseTableCardProps {
  readonly currentPreset: BookletPreset;
  readonly focusedDoseId: string | null;
  readonly onFocusDose: (doseId: string, pageIdx: number | null) => void;
  readonly onJumpToCounter?: () => void;
}

export function BookletDoseTableCard({
  currentPreset,
  focusedDoseId,
  onFocusDose,
  onJumpToCounter,
}: BookletDoseTableCardProps) {
  const { dict, intake, evaluation, updateDoseRow, addDoseRow, removeDoseRow } =
    useTessSession();

  return (
    <GlassCard
      title={dict.booklet.extractedTableTitle}
      subtitle={`${evaluation.pharmacyActionCount} pharmacy actionable · ${evaluation.doctorReferralCount} doctor referrals (<5ms sync)`}
      medallion={<DoseEditPenIcon size="md" />}
      headerAction={
        <div className={styles.headerBtns}>
          <GlassButton
            size="sm"
            variant="secondary"
            onClick={() =>
              addDoseRow({
                id: `manual-${Date.now()}`,
                vaccineId: "fsme",
                rawLabel: "Manual Counter Entry",
                dateIso: "2016-11-19",
                dateDisplay: "19.11.2016",
                documentedByDoctor: true,
                confidence: 0.99,
              })
            }
          >
            {dict.booklet.addDoseRow}
          </GlassButton>
          {onJumpToCounter && (
            <GlassButton size="sm" variant="primary" onClick={onJumpToCounter}>
              <span>{dict.booklet.syncToCounter}</span>
              <ArrowRightIcon size="sm" />
            </GlassButton>
          )}
        </div>
      }
    >
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{dict.booklet.colDate}</th>
              <th>{dict.booklet.colVaccine}</th>
              <th>{dict.booklet.colRawEvidence}</th>
              <th>{dict.booklet.colConfidence}</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {intake.doses.map((dose) => (
              <tr
                key={dose.id}
                onClick={() => {
                  const pIdx = dose.pageImage
                    ? currentPreset.pages.indexOf(dose.pageImage)
                    : -1;
                  onFocusDose(dose.id, pIdx >= 0 ? pIdx : null);
                }}
                className={focusedDoseId === dose.id ? styles.rowSelected : ""}
              >
                <td>
                  <input
                    type="date"
                    value={dose.dateIso}
                    onChange={(e) =>
                      updateDoseRow(dose.id, {
                        dateIso: e.target.value,
                        dateDisplay: e.target.value,
                      })
                    }
                    className={styles.cellInput}
                  />
                </td>
                <td>
                  <select
                    value={dose.vaccineId}
                    onChange={(e) =>
                      updateDoseRow(dose.id, {
                        vaccineId: e.target.value as VaccineId,
                      })
                    }
                    className={styles.cellInput}
                  >
                    {ALL_VACCINE_IDS.map((vid) => (
                      <option key={vid} value={vid}>
                        {dict.vaccines[vid]}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    value={dose.rawLabel}
                    onChange={(e) =>
                      updateDoseRow(dose.id, { rawLabel: e.target.value })
                    }
                    className={styles.cellInput}
                  />
                </td>
                <td>
                  <StatusBadge
                    tone={dose.confidence < 0.8 ? "warning" : "success"}
                    mono
                  >
                    {Math.round(dose.confidence * 100)}%
                  </StatusBadge>
                </td>
                <td>
                  <GlassButton
                    size="sm"
                    variant="ghost"
                    onClick={() => removeDoseRow(dose.id)}
                    tooltip="Remove dose row"
                  >
                    <CloseCrossIcon size="xs" />
                  </GlassButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
