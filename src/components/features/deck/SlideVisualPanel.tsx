"use client";

import Image from "next/image";
import { useState } from "react";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { QrCodeSvg } from "@/components/ui/data-display/QrCodeSvg";
import { RadialGauge } from "@/components/ui/data-display/RadialGauge";
import { SplineChart } from "@/components/ui/data-display/SplineChart";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowUpRightIcon,
  OrbSparklesIcon,
  PlayReelIcon,
} from "@/components/ui/icons";
import { getPublicEnv } from "@/config/env";
import type { PitchSlideSpec } from "@/i18n/deckSlides";
import styles from "./SlideVisualStyles.module.css";

const BOOKLET_THUMBS = [
  { id: "B1", label: "Laura Meier · ZH", img: "/booklets/B1_Meier_p3-4.jpg" },
  { id: "B2", label: "P.-A. Rochat · NE", img: "/booklets/B2_Rochat_p3-4.jpg" },
  { id: "B3", label: "M. Zbinden · BE", img: "/booklets/B3_Zbinden_p3-4.jpg" },
  { id: "B4", label: "D. Furrer · VS", img: "/booklets/B4_Furrer_p3-4.jpg" },
  { id: "B5", label: "Léa Morand · VD", img: "/booklets/B5_Morand_p3-4.jpg" },
] as const;

const ROLLOUT_SPLINE = [
  { label: "Jan 27", value: 180 },
  { label: "Feb 27", value: 420 },
  { label: "Q2 27", value: 890 },
  { label: "Q3 27", value: 1340 },
  { label: "Q4 27", value: 1820 },
];

export interface SlideVisualPanelProps {
  readonly slide: PitchSlideSpec;
  readonly openExternalLabel: string;
}

export function SlideVisualPanel({
  slide,
  openExternalLabel,
}: SlideVisualPanelProps) {
  const [reelMode, setReelMode] = useState<"vimeo" | "reel">("vimeo");
  const pubEnv = getPublicEnv();

  if (slide.visualKind === "video") {
    return (
      <div className={styles.videoCard}>
        <div className={styles.videoToolbar}>
          <div className={styles.modeSwitch}>
            <GlassButton
              size="sm"
              variant={reelMode === "vimeo" ? "primary" : "secondary"}
              onClick={() => setReelMode("vimeo")}
            >
              <PlayReelIcon size="sm" />
              <span>Vimeo Embed</span>
            </GlassButton>
            <GlassButton
              size="sm"
              variant={reelMode === "reel" ? "primary" : "secondary"}
              onClick={() => setReelMode("reel")}
            >
              <OrbSparklesIcon size="sm" />
              <span>Interactive Demo Reel</span>
            </GlassButton>
          </div>
          <a
            href={pubEnv.vimeoWatchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.vimeoExtLink}
          >
            <span>{openExternalLabel}</span> <ArrowUpRightIcon size="xs" />
          </a>
        </div>

        {reelMode === "vimeo" ? (
          <div className={styles.iframeFrame}>
            <iframe
              src={pubEnv.vimeoEmbedUrl}
              title="Tess Product Video Showcase"
              className={styles.vimeoIframe}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className={styles.reelFallback}>
            <StatusBadge tone="mint" mono>
              Offline-Resilient Interactive Walkthrough Reel
            </StatusBadge>
            <div className={styles.reelSteps}>
              <div>
                <strong>00:05 · Booklet Scan B2 (NE)</strong> — Shingrix Dose 1
                (15.10.2026) + 2m = 15.12.2026; Pneumococcal blocked by NE
                Arrêté 05.09.2023 overriding pharmaSuisse.
              </div>
              <div>
                <strong>00:22 · Show Calculation Proof</strong> — Exact formula,
                age-at-previous-dose math vs 05.12.2026, and verbatim BAG D01
                citations.
              </div>
              <div>
                <strong>00:40 · Voice consultation + Part A QR</strong> — Filters
                aisle chatter (S2) and prints scannable Swiss patient QR sheet.
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (slide.visualKind === "booklets") {
    return (
      <div className={styles.thumbShowcase}>
        {BOOKLET_THUMBS.map((b) => (
          <figure key={b.id} className={styles.bookletFig}>
            <Image
              src={b.img}
              alt={b.label}
              width={280}
              height={180}
              unoptimized
              className={styles.bookletSnap}
            />
            <figcaption>
              <strong>{b.id}</strong> · {b.label}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  if (slide.visualKind === "cantons") {
    return (
      <div className={styles.visualBox}>
        <div className={styles.matrixRow}>
          <strong>NE · Pneumococcal & Meningococcal</strong>
          <StatusBadge tone="danger">
            Not in cantonal list (Overrides D04)
          </StatusBadge>
        </div>
        <div className={styles.matrixRow}>
          <strong>NE · Herpes zoster (Shingrix)</strong>
          <StatusBadge tone="warning">
            Allowed &ge; 65y (Cantonal min age)
          </StatusBadge>
        </div>
        <div className={styles.matrixRow}>
          <strong>FR & VD · dTpa Polio Combinations</strong>
          <StatusBadge tone="warning">
            Polio (IPV) excluded — dTpa mono only
          </StatusBadge>
        </div>
        <div className={styles.matrixRow}>
          <strong>GR & VD · Follow-Up Restriction</strong>
          <StatusBadge tone="info">
            Follow-up doses only after MD Dose 1
          </StatusBadge>
        </div>
      </div>
    );
  }

  if (slide.visualKind === "architecture") {
    return (
      <div className={styles.visualBox}>
        <svg
          viewBox="0 0 420 210"
          className={styles.archSvg}
          role="img"
          aria-label="Tess 17-repository Clean Architecture diagram"
        >
          <rect
            x="16"
            y="20"
            width="120"
            height="52"
            rx="12"
            className={styles.svgBoxMint}
          />
          <text x="28" y="45" className={styles.svgTitle}>
            tess-web (PWA)
          </text>
          <text x="28" y="61" className={styles.svgSub}>
            Next.js 16 · TS Rules
          </text>

          <rect
            x="155"
            y="20"
            width="120"
            height="52"
            rx="12"
            className={styles.svgBox}
          />
          <text x="167" y="45" className={styles.svgTitle}>
            tess-back (Rust)
          </text>
          <text x="167" y="61" className={styles.svgSub}>
            Axum · WS Duplex
          </text>

          <rect
            x="294"
            y="20"
            width="112"
            height="52"
            rx="12"
            className={styles.svgBox}
          />
          <text x="304" y="45" className={styles.svgTitle}>
            Cloud service
          </text>
          <text x="304" y="61" className={styles.svgSub}>
            Booklet OCR
          </text>

          <rect
            x="65"
            y="122"
            width="140"
            height="56"
            rx="12"
            className={styles.svgBox}
          />
          <text x="77" y="147" className={styles.svgTitle}>
            Voice service
          </text>
          <text x="77" y="165" className={styles.svgSub}>
            3-Stream Diarization
          </text>

          <rect
            x="225"
            y="122"
            width="150"
            height="56"
            rx="12"
            className={styles.svgBoxMint}
          />
          <text x="237" y="147" className={styles.svgTitle}>
            OpenClaw Covenant
          </text>
          <text x="237" y="165" className={styles.svgSub}>
            VerifierAI · Sandbox
          </text>
        </svg>
      </div>
    );
  }

  if (slide.visualKind === "solution") {
    return (
      <div className={styles.visualBoxCenter}>
        <QrCodeSvg
          payload="TESS-CH|05.12.2026|ZH|Due:fsme,influenza|Ref:infovac.ch"
          label="Sample Swiss Patient QR Handout"
        />
        <StatusBadge tone="mint">Scannable ISO/IEC 18004 Part A QR</StatusBadge>
      </div>
    );
  }

  return (
    <div className={styles.visualBox}>
      <div className={styles.kpiHeroRow}>
        <RadialGauge
          valuePercent={100}
          centerValue={slide.metricValue}
          caption="Verified"
        />
        <div>
          <strong className={styles.bigMetric}>{slide.metricValue}</strong>
          <p className={styles.metricSub}>{slide.metricLabel}</p>
        </div>
      </div>
      <SplineChart
        points={ROLLOUT_SPLINE}
        ariaLabel="Swiss pharmacy rollout trajectory from January 2027"
      />
    </div>
  );
}
