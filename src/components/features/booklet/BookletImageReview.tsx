"use client";

import Image from "next/image";
import { type ChangeEvent, useId, useRef } from "react";
import { MAX_OCR_CHARS } from "@/application/bookletUpload";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { BookletScanIcon, CameraCaptureIcon } from "@/components/ui/icons";
import type { BookletScan } from "@/hooks/useBookletScans";
import { useTessSession } from "@/hooks/useTessSession";
import { bookletScanCopy } from "@/i18n/bookletScanCopy";
import styles from "./BookletReaderStyles.module.css";

function ScanPage({ page }: { readonly page: BookletScan }) {
  const {
    locale,
    editBookletText,
    confirmBookletText,
    retryBookletImage,
    removeBookletImage,
  } = useTessSession();
  const copy = bookletScanCopy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const canReview = page.status === "review" || page.status === "confirmed";

  return (
    <article className={styles.reviewPage} aria-label={page.file.name}>
      <div className={styles.reviewHeader}>
        <strong>{page.file.name}</strong>
        <GlassButton
          size="sm"
          variant="ghost"
          onClick={() => removeBookletImage(page.id)}
        >
          {copy.remove}
        </GlassButton>
      </div>
      {page.status === "scanning" && <p role="status">{copy.scanning}</p>}
      {page.status === "error" && (
        <div className={styles.reviewActions}>
          <p role="alert">{copy[page.error ?? "networkError"]}</p>
          <GlassButton size="sm" onClick={() => void retryBookletImage(page.id)}>
            {copy.retry}
          </GlassButton>
        </div>
      )}
      {canReview && (
        <div className={styles.reviewGrid}>
          <button
            type="button"
            className={styles.previewButton}
            aria-label={`${copy.preview} · ${page.file.name}`}
            onClick={() => dialog.current?.showModal()}
          >
            <Image
              src={page.previewUrl}
              alt={page.file.name}
              unoptimized
              width={600}
              height={450}
              className={styles.reviewImage}
            />
            <span>{copy.preview}</span>
          </button>
          <dialog
            ref={dialog}
            aria-label={page.file.name}
            className={styles.previewDialog}
          >
            <GlassButton size="sm" onClick={() => dialog.current?.close()}>
              {copy.closePreview}
            </GlassButton>
            <div className={styles.originalScroll}>
              <Image
                src={page.previewUrl}
                alt={page.file.name}
                unoptimized
                width={2000}
                height={1500}
                className={styles.originalImage}
              />
            </div>
          </dialog>
          <div className={styles.transcript}>
            <label htmlFor={id}>{copy.transcription}</label>
            {!page.text.trim() && <p role="status">{copy.noText}</p>}
            <textarea
              id={id}
              value={page.text}
              onChange={(e) => editBookletText(page.id, e.target.value)}
              rows={7}
              maxLength={MAX_OCR_CHARS}
              spellCheck={false}
            />
            <div className={styles.reviewActions} aria-live="polite">
              {page.status === "confirmed" ? (
                <StatusBadge tone="success">{copy.confirmed}</StatusBadge>
              ) : (
                <GlassButton
                  size="sm"
                  variant="primary"
                  disabled={!page.text.trim()}
                  onClick={() => confirmBookletText(page.id)}
                >
                  {copy.confirm}
                </GlassButton>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export function BookletImageReview({
  onJumpToChat,
}: {
  readonly onJumpToChat?: () => void;
}) {
  const {
    locale,
    bookletScans,
    hasUnreviewedScans,
    tooManyImages,
    addBookletImages,
  } = useTessSession();
  const copy = bookletScanCopy[locale];
  const uploadDescription = useId();
  const select = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = "";
    addBookletImages(files);
  };

  return (
    <div className={styles.reviewSection}>
      <div className={styles.uploadActions}>
        <label className={styles.uploadBtn}>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={select}
            className={styles.hiddenFile}
            aria-describedby={uploadDescription}
          />
          <BookletScanIcon size="sm" />
          {copy.addImages}
        </label>
        <label className={`${styles.uploadBtn} ${styles.captureBtn}`}>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={select}
            className={styles.hiddenFile}
            aria-describedby={uploadDescription}
          />
          <CameraCaptureIcon size="sm" />
          {copy.capture}
        </label>
      </div>
      <p className={styles.uploadHint} id={uploadDescription}>
        {copy.uploadNote}
      </p>
      {tooManyImages && <p role="alert">{copy.tooMany}</p>}
      {bookletScans.length > 0 && (
        <>
          <p className={styles.uploadHint}>{copy.reviewHint}</p>
          {bookletScans.map((page) => (
            <ScanPage key={page.id} page={page} />
          ))}
          {onJumpToChat && !hasUnreviewedScans && (
            <div>
              <GlassButton variant="primary" onClick={onJumpToChat}>
                {copy.ask}
              </GlassButton>
            </div>
          )}
        </>
      )}
    </div>
  );
}
