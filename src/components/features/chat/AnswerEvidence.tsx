"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { SessionAnswerEvidence } from "@/application/sessionAnswerEvidence";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import type { Locale } from "@/domain/types";
import { isOfficialEvidenceUrl } from "@/domain/vaccineAnswerSources";
import type { BookletScan } from "@/hooks/useBookletScans";
import { useTessSession } from "@/hooks/useTessSession";
import { bookletScanCopy } from "@/i18n/bookletScanCopy";
import { evidenceCopy } from "@/i18n/evidenceCopy";
import styles from "./AnswerEvidence.module.css";

function ReviewedPageSource({
  source,
  citationNumber,
  scan,
  locale,
}: {
  readonly source: Extract<SessionAnswerEvidence, { kind: "booklet" }>;
  readonly citationNumber: number;
  readonly scan: BookletScan | undefined;
  readonly locale: Locale;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [showing, setShowing] = useState(false);
  const copy = evidenceCopy[locale];
  const booklet = bookletScanCopy[locale];
  const label = `${copy.reviewedPage} ${source.page}`;
  if (
    !scan ||
    scan.status !== "confirmed" ||
    scan.confirmedAt !== source.confirmedAt
  ) {
    return <li value={citationNumber}>{label} · {copy.unavailable}</li>;
  }

  const start = source.excerpt ? scan.text.indexOf(source.excerpt) : -1;
  return (
    <li value={citationNumber}>
      <a
        href={`#${id}`}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={(event) => {
          event.preventDefault();
          setShowing(true);
          dialog.current?.showModal();
        }}
      >
        {label}
      </a>
      {source.excerpt && (
        <blockquote className={styles.excerpt}>{source.excerpt}</blockquote>
      )}
      <dialog
        ref={dialog}
        id={id}
        aria-labelledby={`${id}-title`}
        className={styles.dialog}
        onClose={() => setShowing(false)}
      >
        <header>
          <h3 id={`${id}-title`}>{label} · {scan.file.name}</h3>
          <GlassButton size="sm" onClick={() => dialog.current?.close()}>
            {booklet.closePreview}
          </GlassButton>
        </header>
        {showing && (
          <div className={styles.page}>
            <Image
              src={scan.previewUrl}
              alt={scan.file.name}
              unoptimized
              width={2000}
              height={1500}
            />
            <div>
              <strong>{booklet.transcription} · {booklet.confirmed}</strong>
              <p className={styles.transcript}>
                {start < 0 ? scan.text : <>
                  {scan.text.slice(0, start)}
                  <mark>{source.excerpt}</mark>
                  {scan.text.slice(start + source.excerpt.length)}
                </>}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </li>
  );
}

export function AnswerEvidenceList({
  evidence,
}: {
  readonly evidence: readonly SessionAnswerEvidence[];
}) {
  const { bookletScans, locale } = useTessSession();
  const sources = evidence
    .map((source, index) => ({ source, citationNumber: source.citationNumber ?? index + 1 }))
    .filter(({ source }) =>
      source.kind === "booklet" || isOfficialEvidenceUrl(source.id, source.url),
    );
  if (sources.length === 0) return null;
  return (
    <section className={styles.sources} aria-label={evidenceCopy[locale].sources}>
      <strong>{evidenceCopy[locale].sources}</strong>
      <ol>
        {sources.map(({ source, citationNumber }) => source.kind === "booklet" ? (
          <ReviewedPageSource
            key={`${source.scanId}-${source.excerpt}`}
            source={source}
            citationNumber={citationNumber}
            scan={bookletScans.find((scan) => scan.id === source.scanId)}
            locale={locale}
          />
        ) : (
          <li key={source.id} value={citationNumber}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
            >
              {source.title}
            </a>
            {source.excerpt && <p className={styles.excerpt}>{source.excerpt}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
