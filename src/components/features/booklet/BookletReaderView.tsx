"use client";

import Image from "next/image";
import { useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { BookletRelaySwapIcon, BookletScanIcon } from "@/components/ui/icons";
import {
  ALL_BOOKLET_PRESETS,
  type BookletId,
  getBookletPreset,
} from "@/domain/bookletPresets";
import { useTessSession } from "@/hooks/useTessSession";
import { bookletScanCopy } from "@/i18n/bookletScanCopy";
import { BookletDoseTableCard } from "./BookletDoseTableCard";
import { BookletImageReview } from "./BookletImageReview";
import styles from "./BookletReaderStyles.module.css";

export interface BookletReaderViewProps {
  readonly onJumpToCounter?: () => void;
  readonly onJumpToChat?: () => void;
}

export function BookletReaderView({
  onJumpToCounter,
  onJumpToChat,
}: BookletReaderViewProps) {
  const {
    dict,
    locale,
    selectedSampleId,
    bookletScans,
    intake,
    relaySelections,
    loadBookletPreset,
    chooseRelayHypothesis,
  } = useTessSession();

  const currentPreset = getBookletPreset(selectedSampleId ?? "B1");
  const [selectedPageIdx, setSelectedPageIdx] = useState(1);
  const [focusedDoseId, setFocusedDoseId] = useState<string | null>(null);

  const safePageIdx = Math.min(selectedPageIdx, currentPreset.pages.length - 1);
  const activePageImage =
    currentPreset.pages[safePageIdx] ?? currentPreset.pages[0] ?? "";
  const pageDoses = intake.doses.filter(
    (d) => d.pageImage === activePageImage && d.bbox,
  );

  const handleSelectPreset = (id: BookletId) => {
    loadBookletPreset(id);
    setSelectedPageIdx(1);
    setFocusedDoseId(null);
  };

  const review = <BookletImageReview onJumpToChat={onJumpToChat} />;
  if (bookletScans.length > 0) return review;

  const picker = (
    <div className={styles.topToolbar}>
      <strong>{bookletScanCopy[locale].sampleBooklets}</strong>
      <div className={styles.presetPills}>
        {ALL_BOOKLET_PRESETS.map((b) => (
          <GlassButton
            key={b.id}
            size="sm"
            variant={selectedSampleId === b.id ? "primary" : "secondary"}
            onClick={() => handleSelectPreset(b.id)}
            tooltip={b.codeLabel}
          >
            {b.id} · {b.fullName} ({b.canton})
          </GlassButton>
        ))}
      </div>
    </div>
  );

  if (!selectedSampleId) {
    return (
      <div className={styles.layout}>
        {review}
        {picker}
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      {review}
      {picker}
      <div className={styles.splitGrid}>
        <GlassCard
          title={`${currentPreset.id} — ${currentPreset.fullName}`}
          subtitle={`${currentPreset.address} · DOB ${currentPreset.birthDateDisplay}`}
          medallion={<BookletScanIcon size="md" />}
        >
          <div className={styles.pageTabs}>
            {currentPreset.pages.map((pageUrl, idx) => (
              <GlassButton
                key={pageUrl}
                size="sm"
                variant={safePageIdx === idx ? "primary" : "secondary"}
                onClick={() => setSelectedPageIdx(idx)}
              >
                Page {idx * 2 + 1}–{idx * 2 + 2}
              </GlassButton>
            ))}
          </div>

          <div className={styles.scanStage}>
            <Image
              src={activePageImage}
              alt={`Vaccination booklet scan ${currentPreset.id} page ${safePageIdx + 1}`}
              width={960}
              height={680}
              unoptimized
              className={styles.scanImg}
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className={styles.svgOverlay}
              role="img"
              aria-label="Extracted vaccine row bounding boxes"
            >
              {pageDoses.map((dose) => {
                if (!dose.bbox) return null;
                const isFocused = focusedDoseId === dose.id;
                return (
                  <g key={dose.id}>
                    <rect
                      x={dose.bbox.x}
                      y={dose.bbox.y}
                      width={dose.bbox.width}
                      height={dose.bbox.height}
                      rx="1"
                      className={
                        isFocused ? styles.bboxRectActive : styles.bboxRect
                      }
                    />
                    <foreignObject
                      x={dose.bbox.x}
                      y={dose.bbox.y}
                      width={dose.bbox.width}
                      height={dose.bbox.height}
                    >
                      <button
                        type="button"
                        aria-label={dose.rawLabel}
                        onClick={() => setFocusedDoseId(dose.id)}
                        className={styles.bboxHitBtn}
                      />
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>
        </GlassCard>

        <div className={styles.rightStack}>
          <GlassCard
            title={dict.booklet.relayTitle}
            subtitle={dict.booklet.relaySubtitle}
            medallion={<BookletRelaySwapIcon size="md" />}
            highlight
          >
            <div className={styles.relayList}>
              {currentPreset.relayAmbiguities.map((amb) => {
                const selected =
                  relaySelections[amb.id] ?? amb.recommendedChoice;
                return (
                  <div key={amb.id} className={styles.relayCard}>
                    <div className={styles.relayHeader}>
                      <strong>{amb.field}</strong>
                      <StatusBadge
                        tone={amb.confidence < 0.75 ? "warning" : "info"}
                        mono
                        tooltip="OCR confidence score triggering Booklet Relay review"
                      >
                        conf {(amb.confidence * 100).toFixed(0)}%
                      </StatusBadge>
                    </div>
                    <div className={styles.hypothesisGrid}>
                      <GlassButton
                        size="sm"
                        variant={selected === "A" ? "primary" : "secondary"}
                        onClick={() =>
                          chooseRelayHypothesis(
                            amb.id,
                            "A",
                            amb.setsLessThan3DtOnB,
                          )
                        }
                      >
                        A · {amb.hypothesisA}
                      </GlassButton>
                      <GlassButton
                        size="sm"
                        variant={selected === "B" ? "primary" : "secondary"}
                        onClick={() =>
                          chooseRelayHypothesis(
                            amb.id,
                            "B",
                            amb.setsLessThan3DtOnB,
                          )
                        }
                      >
                        B · {amb.hypothesisB}
                      </GlassButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          <BookletDoseTableCard
            currentPreset={currentPreset}
            focusedDoseId={focusedDoseId}
            onFocusDose={(doseId, pageIdx) => {
              setFocusedDoseId(doseId);
              if (pageIdx !== null) setSelectedPageIdx(pageIdx);
            }}
            onJumpToCounter={onJumpToCounter}
          />
        </div>
      </div>
    </div>
  );
}
