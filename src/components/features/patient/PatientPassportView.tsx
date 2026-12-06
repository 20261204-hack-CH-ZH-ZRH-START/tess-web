"use client";

import { type ReactNode, useState } from "react";
import { AnswerEvidenceList } from "@/components/features/chat/AnswerEvidence";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import {
  BookletScanIcon,
  ChevronRightIcon,
  CoPilotChatIcon,
  DoctorStethoscopeIcon,
  DoseEditPenIcon,
  PrinterSheetIcon,
  ShieldGuardIcon,
  SyringeVaccineIcon,
} from "@/components/ui/icons";
import type { Locale } from "@/domain/types";
import {
  PASSPORT_HOLDER_LIMIT,
  type PassportEntry,
  type PassportEntryDraft,
} from "@/hooks/usePatientPassport";
import { useTessSession } from "@/hooks/useTessSession";
import { getPatientPassportCopy } from "@/i18n/patientPassportCopy";
import { PassportEntryForm } from "./PassportEntryForm";
import { PatientExplainerView } from "./PatientExplainerView";
import styles from "./PatientPassportStyles.module.css";

type PassportPanel = "cover" | "records";
type EntryEditor = { readonly kind: PassportEntryDraft["kind"]; readonly scanId?: string };

function dateLabel(value: string, locale: Locale) {
  const calendarDay = value.length === 10;
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeZone: calendarDay ? "UTC" : undefined,
  }).format(new Date(calendarDay ? `${value}T00:00:00Z` : value));
}

function RecordGroup({
  title,
  action,
  children,
}: {
  readonly title: string;
  readonly action: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <section className={styles.group}>
      <header className={styles.groupHeader}>
        <h2>{title}</h2>
        <div data-no-print="true">{action}</div>
      </header>
      {children}
    </section>
  );
}

function Stamp({
  mark,
  title,
  date,
  children,
}: {
  readonly mark: ReactNode;
  readonly title: string;
  readonly date?: string;
  readonly children: ReactNode;
}) {
  return (
    <details className={styles.stamp}>
      <summary>
        <span className={styles.stampMark}>{mark}</span>
        <span className={styles.stampTitle}>
          <strong>{title}</strong>
          {date && <small>{date}</small>}
        </span>
        <ChevronRightIcon size="sm" className={styles.chevron} />
      </summary>
      <div className={styles.stampBody}>{children}</div>
    </details>
  );
}

export function PatientPassportView({
  onOpenBooklet,
  onOpenChat,
}: {
  readonly onOpenBooklet: () => void;
  readonly onOpenChat: () => void;
}) {
  const {
    locale, selectedSampleId, bookletScans, entries, explanations,
    holderName, setHolderName, addEntry, removeEntry,
  } = useTessSession();
  const copy = getPatientPassportCopy(locale);
  const [panel, setPanel] = useState<PassportPanel>("cover");
  const [sampleOpen, setSampleOpen] = useState(false);
  const [nameOpen, setNameOpen] = useState(false);
  const [editor, setEditor] = useState<EntryEditor | null>(null);
  const reviewed = bookletScans.filter((scan) => scan.status === "confirmed");
  const vaccines = entries.filter((entry) => entry.kind === "vaccine");
  const visits = entries.filter((entry) => entry.kind === "visit");

  const save = (draft: PassportEntryDraft) => {
    const index = reviewed.findIndex((scan) => scan.id === editor?.scanId);
    const scan = reviewed[index];
    addEntry({
      ...draft,
      source: scan?.confirmedAt
        ? {
            kind: "booklet",
            page: index + 1,
            excerpt: "",
            scanId: scan.id,
            confirmedAt: scan.confirmedAt,
          }
        : undefined,
    });
    setEditor(null);
  };

  const entryForm = (kind: PassportEntryDraft["kind"]) => (
    <div data-no-print="true">
      <PassportEntryForm
        kind={kind}
        locale={locale}
        onSave={save}
        onCancel={() => setEditor(null)}
      />
    </div>
  );

  const renderEntry = (entry: PassportEntry) => {
    return (
      <Stamp
        key={entry.id}
        mark={entry.kind === "vaccine" ? <SyringeVaccineIcon /> : <DoctorStethoscopeIcon />}
        title={entry.title}
        date={entry.dateIso ? dateLabel(entry.dateIso, locale) : copy.unknownDate}
      >
        <small>{copy.selfReported}</small>
        {entry.note && <p>{entry.note}</p>}
        {entry.source && <AnswerEvidenceList evidence={[entry.source]} />}
        <div data-no-print="true">
          <GlassButton size="sm" variant="ghost" onClick={() => removeEntry(entry.id)}>
            {copy.remove}
          </GlassButton>
        </div>
      </Stamp>
    );
  };

  if (sampleOpen && selectedSampleId) {
    return (
      <>
        <div className={styles.back} data-no-print="true">
          <GlassButton onClick={() => setSampleOpen(false)}>{copy.back}</GlassButton>
        </div>
        <PatientExplainerView />
      </>
    );
  }

  return (
    <div className={styles.passport}>
      <div className={styles.switch} role="group" aria-label={copy.title} data-no-print="true">
        {(["cover", "records"] as const).map((next) => (
          <button key={next} type="button" aria-pressed={panel === next} onClick={() => setPanel(next)}>
            {copy[next]}
          </button>
        ))}
      </div>

      {panel === "cover" && (
        <div className={styles.coverPanel} data-no-print="true">
          <article className={styles.cover}>
            <div className={styles.coverFrame}>
              <span className={styles.imprint}>TESS</span>
              <h1>{copy.title}</h1>
              <div className={styles.seal} aria-hidden="true">
                <ShieldGuardIcon isAnimated={false} />
                <span>CH</span>
              </div>
              <div className={styles.coverFoot}>
                <span>{holderName || copy.privacy}</span>
                <button type="button" className={styles.openBook} onClick={() => setPanel("records")}>
                  {copy.openPassport} <ChevronRightIcon size="sm" />
                </button>
              </div>
            </div>
          </article>
          {nameOpen ? (
            <form className={styles.nameForm} onSubmit={(event) => {
              event.preventDefault();
              setHolderName(String(new FormData(event.currentTarget).get("holder") ?? ""));
              setNameOpen(false);
            }}>
              <label>{copy.holderName}
                <input name="holder" maxLength={PASSPORT_HOLDER_LIMIT} defaultValue={holderName} />
              </label>
              <GlassButton type="submit" size="sm">{copy.saveName}</GlassButton>
            </form>
          ) : (
            <GlassButton size="sm" variant="ghost" onClick={() => setNameOpen(true)}>
              <DoseEditPenIcon size="sm" />{copy.editName}
            </GlassButton>
          )}
        </div>
      )}

      <div className={styles.records} data-show={panel === "records"}>
        <header className={styles.recordsHeader}>
          <div>
            <h1>{copy.title}</h1>
            <p>{holderName || copy.privacy}</p>
          </div>
          <GlassButton size="sm" data-no-print="true" onClick={() => window.print()}>
            <PrinterSheetIcon size="sm" />{copy.print}
          </GlassButton>
        </header>
        {(["vaccine", "visit"] as const).map((kind) => {
          const isVaccine = kind === "vaccine";
          const items = isVaccine ? vaccines : visits;
          return (
            <RecordGroup
              key={kind}
              title={isVaccine ? copy.vaccines : copy.visits}
              action={<GlassButton size="sm" onClick={() => setEditor({ kind })}>
                {isVaccine ? copy.addVaccine : copy.addVisit}
              </GlassButton>}
            >
              {editor?.kind === kind && !editor.scanId && entryForm(kind)}
              {items.map(renderEntry)}
              {items.length === 0 && <p>{isVaccine ? copy.emptyVaccines : copy.emptyVisits}</p>}
            </RecordGroup>
          );
        })}
        <RecordGroup title={copy.explanations} action={
          <GlassButton size="sm" onClick={onOpenChat}>{copy.ask}</GlassButton>
        }>
          {explanations.map((item) => (
            <Stamp key={item.id} title={item.question} mark={<CoPilotChatIcon />} date={dateLabel(item.createdAtIso, locale)}>
              <p>{item.answer}</p>
              <AnswerEvidenceList evidence={item.evidence} />
            </Stamp>
          ))}
          {explanations.length === 0 && <p>{copy.emptyExplanations}</p>}
        </RecordGroup>
        <RecordGroup title={copy.pages} action={
          <GlassButton size="sm" onClick={onOpenBooklet}>{copy.openBooklet}</GlassButton>
        }>
          {reviewed.map((scan, index) => (
            <Stamp
              key={scan.id}
              title={scan.file.name || `${copy.page} ${index + 1}`}
              mark={<BookletScanIcon />}
              date={scan.confirmedAt ? dateLabel(scan.confirmedAt, locale) : undefined}
            >
              <p>{scan.text}</p>
              {editor?.scanId === scan.id ? entryForm(editor.kind) : (
                <div className={styles.actions} data-no-print="true">
                  <GlassButton size="sm" onClick={() => setEditor({ kind: "vaccine", scanId: scan.id })}>
                    {copy.recordFromPage}
                  </GlassButton>
                  <GlassButton size="sm" onClick={() => setEditor({ kind: "visit", scanId: scan.id })}>
                    {copy.addVisit}
                  </GlassButton>
                </div>
              )}
            </Stamp>
          ))}
          {reviewed.length === 0 && <p>{copy.emptyPages}</p>}
        </RecordGroup>
        {selectedSampleId && (
          <GlassButton size="sm" data-no-print="true" onClick={() => setSampleOpen(true)}>
            {copy.sampleHandout} · {selectedSampleId}
          </GlassButton>
        )}
      </div>
      <p className={styles.sessionNote} data-no-print="true">{copy.sessionNote}</p>
    </div>
  );
}
