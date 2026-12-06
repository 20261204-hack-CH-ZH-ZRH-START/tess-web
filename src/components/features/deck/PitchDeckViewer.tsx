"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FullscreenExpandIcon,
  MoonDarkIcon,
  SunLightIcon,
} from "@/components/ui/icons";
import { useTessSession } from "@/hooks/useTessSession";
import { SUPPORTED_LOCALES } from "@/i18n";
import { getPitchSlides, type PitchSlideSpec } from "@/i18n/deckSlides";
import styles from "./PitchDeckStyles.module.css";
import { SlideVisualPanel } from "./SlideVisualPanel";

export interface PitchDeckViewerProps {
  readonly slug: string;
}

export function PitchDeckViewer({ slug }: PitchDeckViewerProps) {
  const { locale, dict, theme, setLocale, toggleTheme } = useTessSession();
  const slides = getPitchSlides(locale);
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const currentSlide = slides[index] ?? (slides[0] as PitchSlideSpec);

  const goPrev = useCallback(() => {
    setIndex((i) => (i > 0 ? i - 1 : slides.length - 1));
  }, [slides.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await stageRef.current?.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "ArrowLeft") goPrev();
      if (ev.key === "ArrowRight") goNext();
      if (ev.key === "f" || ev.key === "F") void toggleFullscreen();
    };
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
    };
  }, [goNext, goPrev, toggleFullscreen]);

  return (
    <div ref={stageRef} className={styles.deckStage}>
      <header className={styles.deckBar}>
        <div className={styles.barLeft}>
          <Link href="/workspace" className={styles.backLink}>
            <ArrowLeftIcon size="sm" />
            <span>{dict.deckUi.backToWorkspace}</span>
          </Link>
          <StatusBadge
            tone="mint"
            mono
            tooltip="Active Pitch Deck edition slug"
          >
            /deck/{slug} · Slide {currentSlide.number} / {slides.length}
          </StatusBadge>
        </div>

        <div className={styles.barRight}>
          <div className={styles.localePills}>
            {SUPPORTED_LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={`${styles.locBtn} ${locale === loc ? styles.locActive : ""}`}
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </div>

          <GlassButton
            size="sm"
            variant="secondary"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <SunLightIcon size="sm" />
            ) : (
              <MoonDarkIcon size="sm" />
            )}
          </GlassButton>

          <GlassButton
            size="sm"
            variant="primary"
            onClick={() => void toggleFullscreen()}
            tooltip="Shortcut: press F"
          >
            <FullscreenExpandIcon size="sm" />
            <span>
              {isFullscreen
                ? dict.deckUi.fullscreenExit
                : dict.deckUi.fullscreenEnter}
            </span>
          </GlassButton>
        </div>
      </header>

      <main className={styles.slideViewport}>
        <GlassCard
          medallion={String(currentSlide.number).padStart(2, "0")}
          title={currentSlide.kicker}
          subtitle="Tess — The Trusted Vaccine Navigator · Pack 02.12.2026 · Eval 05.12.2026 · KLV 01.01.2027"
          highlight
        >
          <div className={styles.slideSplit}>
            <div className={styles.slideCopy}>
              <h1 className={styles.slideHeadline}>{currentSlide.title}</h1>
              <p className={styles.slideLead}>{currentSlide.subtitle}</p>

              <ul className={styles.bulletList}>
                {currentSlide.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>

              <div className={styles.navButtons}>
                <GlassButton
                  variant="secondary"
                  size="md"
                  onClick={goPrev}
                  tooltip="Keyboard: ←"
                >
                  <ArrowLeftIcon size="sm" />
                  <span>{dict.deckUi.prevSlide}</span>
                </GlassButton>
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={goNext}
                  tooltip="Keyboard: →"
                >
                  <span>{dict.deckUi.nextSlide}</span>
                  <ArrowRightIcon size="sm" />
                </GlassButton>
              </div>
            </div>

            <SlideVisualPanel
              slide={currentSlide}
              openExternalLabel={dict.deckUi.openVimeoExternal}
            />
          </div>
        </GlassCard>
      </main>

      <nav className={styles.thumbRail} aria-label="Slide Thumbnails">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(idx)}
            className={`${styles.thumbPill} ${idx === index ? styles.thumbActive : ""}`}
          >
            <span className={styles.thumbNum}>
              {String(s.number).padStart(2, "0")}
            </span>
            <span className={styles.thumbTitle}>{s.id}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
