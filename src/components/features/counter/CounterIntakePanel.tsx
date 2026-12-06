"use client";

import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  CheckVerifiedIcon,
  CounterCrossIcon,
  HelpQuestionIcon,
} from "@/components/ui/icons";
import { getAllCantons } from "@/domain/t01Repository";
import type { CantonCode, RedFlagGates } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import styles from "./CounterAssistantStyles.module.css";

const GATE_TOGGLE_KEYS: ReadonlyArray<
  Exclude<keyof RedFlagGates, "pregnancyWeeks">
> = [
  "pregnant",
  "immunodeficiency",
  "unknownVaccinationStatus",
  "postExposure",
  "lessThan3PrimaryDt",
  "chronicRiskGroup",
  "tickExposure",
  "infantContact",
  "outOfScopeQuery",
];

export function CounterIntakePanel() {
  const {
    dict,
    intake,
    evaluation,
    setCanton,
    updatePatientMeta,
    toggleGate,
    setPregnancyWeeks,
  } = useTessSession();

  const cantons = getAllCantons();

  return (
    <div className={styles.intakeStack}>
      <GlassCard
        title={dict.counter.intakeTitle}
        subtitle={`${evaluation.cantonMeta.code} · ${evaluation.cantonMeta.name} (${evaluation.cantonMeta.sourceDate})`}
        medallion={<CounterCrossIcon size="md" />}
      >
        <div className={styles.formGrid}>
          <label className={styles.field}>
            <span>Patient / Encounter Label (RAM-only)</span>
            <input
              type="text"
              value={intake.patientLabel}
              onChange={(e) =>
                updatePatientMeta({ patientLabel: e.target.value })
              }
              className={styles.input}
            />
          </label>

          <label className={styles.field}>
            <span>
              {dict.counter.dobLabel} ({evaluation.patientAgeYears}y)
            </span>
            <input
              type="date"
              value={intake.birthDateIso}
              onChange={(e) =>
                updatePatientMeta({ birthDateIso: e.target.value })
              }
              className={styles.input}
            />
          </label>

          <label className={styles.field}>
            <span>{dict.counter.sexLabel}</span>
            <select
              value={intake.sex}
              onChange={(e) =>
                updatePatientMeta({ sex: e.target.value as "f" | "m" | "x" })
              }
              className={styles.input}
            >
              <option value="f">F</option>
              <option value="m">M</option>
              <option value="x">X</option>
            </select>
          </label>

          <label className={styles.field}>
            <span>Canton (T01)</span>
            <select
              value={intake.canton}
              onChange={(e) => setCanton(e.target.value as CantonCode)}
              className={styles.input}
            >
              {cantons.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </label>

          <label className={`${styles.field} ${styles.spanFull}`}>
            <span>{dict.counter.allergyLabel}</span>
            <input
              type="text"
              value={intake.allergyNote}
              onChange={(e) =>
                updatePatientMeta({ allergyNote: e.target.value })
              }
              className={styles.input}
            />
          </label>
        </div>

        <p className={styles.cantonConditions}>
          <strong>{evaluation.cantonMeta.source}:</strong>{" "}
          {evaluation.cantonMeta.generalConditions}
        </p>

        <div className={styles.gatesWrap}>
          {GATE_TOGGLE_KEYS.map((gateKey) => {
            const active = Boolean(intake.gates[gateKey]);
            return (
              <GlassButton
                key={gateKey}
                size="sm"
                variant={active ? "primary" : "secondary"}
                onClick={() => toggleGate(gateKey)}
                tooltip={`Art. 4a Abs. 1bis KLV / Clinical Gate: ${dict.gates[gateKey]}`}
              >
                {active ? <CheckVerifiedIcon size="xs" active /> : null}
                <span>{dict.gates[gateKey]}</span>
              </GlassButton>
            );
          })}
        </div>

        {intake.gates.pregnant && (
          <div className={styles.pregnancyBox}>
            <div className={styles.pregnancyHeader}>
              <strong>
                {dict.counter.pregnancyWeeksLabel}:{" "}
                {intake.gates.pregnancyWeeks ?? 33} SSW
              </strong>
              <StatusBadge
                tone="warning"
                tooltip="dTpa recommended >=13 SSW; Maternal RSV (Abrysvo) recommended 32–36 SSW; prescription required in pharmacy under Art. 4a Abs. 1bis KLV"
              >
                dTpa &ge;13 SSW · RSV 32–36 SSW
              </StatusBadge>
            </div>
            <input
              type="range"
              min={8}
              max={40}
              value={intake.gates.pregnancyWeeks ?? 33}
              onChange={(e) => setPregnancyWeeks(Number(e.target.value))}
              className={styles.slider}
            />
          </div>
        )}
      </GlassCard>

      {evaluation.topFollowUps.length > 0 && (
        <GlassCard
          title={dict.counter.followUpTitle}
          subtitle="Ranked by clinical & cantonal outcome impact"
          medallion={<HelpQuestionIcon size="md" />}
        >
          <div className={styles.followUpList}>
            {evaluation.topFollowUps.slice(0, 4).map((item) => {
              const promptLabel =
                dict.followUpPrompts[item.reasonCode] ?? item.reasonCode;
              const isSet =
                item.gateKey === "pregnancyWeeks"
                  ? intake.gates.pregnant
                  : Boolean(intake.gates[item.gateKey]);
              return (
                <div key={item.id} className={styles.followUpRow}>
                  <span className={styles.followUpText}>{promptLabel}</span>
                  <GlassButton
                    size="sm"
                    variant={isSet ? "primary" : "secondary"}
                    onClick={() => toggleGate(item.gateKey)}
                  >
                    {isSet ? (
                      <>
                        <CheckVerifiedIcon size="xs" active />
                        <span>Active</span>
                      </>
                    ) : (
                      "Toggle"
                    )}
                  </GlassButton>
                </div>
              );
            })}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
