"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { GlassCard } from "@/components/ui/cards/GlassCard";
import { RadialGauge } from "@/components/ui/data-display/RadialGauge";
import { SplineChart } from "@/components/ui/data-display/SplineChart";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  ArrowRightIcon,
  BookletScanIcon,
  DeckSlidesIcon,
  OrbSparklesIcon,
  PatientHandoutIcon,
} from "@/components/ui/icons";
import { TopUtilityBar } from "@/components/ui/navigation/TopUtilityBar";
import { ALL_BOOKLET_PRESETS, type BookletId } from "@/domain/bookletPresets";
import { useTessSession } from "@/hooks/useTessSession";
import { getPatientPassportCopy } from "@/i18n/patientPassportCopy";
import styles from "./LandingHeroStyles.module.css";

const TELEMETRY_POINTS = [
  { label: "ZH", value: 24 },
  { label: "BE", value: 26 },
  { label: "NE", value: 19 },
  { label: "VD", value: 21 },
  { label: "VS", value: 25 },
  { label: "GE", value: 23 },
];

export function LandingHeroView() {
  const router = useRouter();
  const { dict, locale, loginDemoPharmacist, loadBookletPreset } = useTessSession();
  const passport = getPatientPassportCopy(locale);

  const handleInstantDemo = (bookletId?: BookletId) => {
    loginDemoPharmacist();
    if (bookletId) {
      loadBookletPreset(bookletId);
    }
    router.push("/workspace");
  };

  return (
    <div className={styles.page}>
      <TopUtilityBar showWorkspaceControls={false} />

      <main className={styles.main}>
        <section className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.badgeRow}>
              <StatusBadge
                tone="mint"
                tooltip="GSK Swiss Pharmacy Case · START Hack League Zurich 2026"
              >
                KLV Art. 12a · 01.01.2027 Ready
              </StatusBadge>
              <StatusBadge
                tone="info"
                mono
                tooltip={dict.chat.speakerLabels}
              >
                {dict.chat.speakerLabels}
              </StatusBadge>
            </div>

            <h1 className={styles.heroTitle}>{dict.heroLeadQuestion}</h1>
            <p className={styles.heroSubtitle}>{dict.heroSubtitle}</p>

            <div className={styles.ctaCluster}>
              <GlassButton
                variant="primary"
                size="lg"
                onClick={() => handleInstantDemo()}
                tooltip={dict.demoPharmacistBadge}
              >
                <OrbSparklesIcon size="sm" />
                <span>{dict.oneClickDemoLogin}</span>
              </GlassButton>

              <Link href="/login" className={styles.secondaryLinkBtn}>
                <span>{dict.openWorkspaceCta}</span>
                <ArrowRightIcon size="sm" />
              </Link>

              <Link href="/workspace?tab=passport" className={styles.secondaryLinkBtn}>
                <PatientHandoutIcon size="sm" />
                <span>{passport.title}</span>
              </Link>

              <Link
                href="/deck/202612060700"
                className={styles.secondaryLinkBtn}
              >
                <DeckSlidesIcon size="sm" />
                <span>{dict.openPitchDeckCta}</span>
              </Link>
            </div>

            <p className={styles.sandboxCaption}>{dict.demoPharmacistBadge}</p>

            <div className={styles.kpiStrip}>
              <div className={styles.kpiTile}>
                <strong className={styles.kpiNumber}>&lt; 25s</strong>
                <span className={styles.kpiLabel}>{dict.kpiCounterSpeed}</span>
              </div>
              <div className={styles.kpiTile}>
                <strong className={styles.kpiNumber}>26 × 8</strong>
                <span className={styles.kpiLabel}>{dict.kpiCantons}</span>
              </div>
              <div className={styles.kpiTile}>
                <strong className={styles.kpiNumber}>8 + 6</strong>
                <span className={styles.kpiLabel}>{dict.kpiCoreVaccines}</span>
              </div>
              <div className={styles.kpiTile}>
                <strong className={styles.kpiNumber}>0 Bytes</strong>
                <span className={styles.kpiLabel}>{dict.kpiZeroPii}</span>
              </div>
            </div>
          </div>

          <div className={styles.telemetryColumn}>
            <GlassCard
              title="Swiss Counter Readiness Telemetry"
              subtitle="Pack 02.12.2026 · Eval 05.12.2026 · KLV 01.01.2027"
              medallion={<OrbSparklesIcon size="md" />}
              highlight
            >
              <div className={styles.gaugeRow}>
                <RadialGauge
                  valuePercent={100}
                  centerValue="208/208"
                  caption="T01 Rules"
                />
                <div className={styles.axisLegend}>
                  <StatusBadge
                    tone="success"
                    tooltip="BAG Schweizerischer Impfplan 2026 + RSV Bulletin 29.09.2026"
                  >
                    1 · BAG Clinical Schedule (D01/D05)
                  </StatusBadge>
                  <StatusBadge
                    tone="warning"
                    tooltip="Cantonal pharmacy vaccine lists prevail over secondary overviews (T01)"
                  >
                    2 · 26 Cantonal Laws (NE/VD/FR/GR)
                  </StatusBadge>
                  <StatusBadge
                    tone="info"
                    tooltip="Franchise-exempt OKP pharmacy coverage from 01.01.2027 (D02/D03)"
                  >
                    3 · KLV Art. 12a OKP Insurance
                  </StatusBadge>
                </div>
              </div>

              <div className={styles.chartWrap}>
                <SplineChart
                  points={TELEMETRY_POINTS}
                  ariaLabel="Median counter verification speed in seconds by Swiss canton"
                />
              </div>
            </GlassCard>

            <GlassCard
              title="1-Click Fictional Booklet Sandbox (B1–B5)"
              subtitle="Open a sample record in the counter workspace"
              medallion={<BookletScanIcon size="md" />}
            >
              <div className={styles.bookletGrid}>
                {ALL_BOOKLET_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleInstantDemo(preset.id)}
                    className={styles.bookletChip}
                  >
                    <span className={styles.bookletCode}>{preset.id}</span>
                    <span className={styles.bookletMeta}>
                      <strong>{preset.fullName}</strong>
                      <span>
                        {preset.canton} · {preset.birthDateDisplay}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>
      </main>
    </div>
  );
}
