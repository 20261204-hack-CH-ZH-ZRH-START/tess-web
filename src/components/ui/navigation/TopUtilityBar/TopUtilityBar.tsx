"use client";

import Link from "next/link";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import {
  CheckVerifiedIcon,
  DeckSlidesIcon,
  MoonDarkIcon,
  OrbSparklesIcon,
  SunLightIcon,
  WipeRamIcon,
} from "@/components/ui/icons";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import { getAllCantons } from "@/domain/t01Repository";
import { useTessSession } from "@/hooks/useTessSession";
import { SUPPORTED_LOCALES } from "@/i18n";
import styles from "./TopUtilityBarStyles.module.css";

export interface TopUtilityBarProps {
  readonly showWorkspaceControls?: boolean;
  readonly patientView?: boolean;
}

export function TopUtilityBar({
  showWorkspaceControls = false,
  patientView = false,
}: TopUtilityBarProps) {
  const {
    locale,
    dict,
    theme,
    intake,
    selectedCanton,
    pharmacist,
    wipedBannerVisible,
    setLocale,
    toggleTheme,
    setCanton,
    wipeRamSession,
  } = useTessSession();

  const cantons = getAllCantons();

  return (
    <header className={styles.bar} data-no-print="true">
      <div className={styles.inner}>
        <div className={styles.brandCluster}>
          <Link href="/" className={styles.brandLink}>
            <span className={styles.orbLogo} aria-hidden="true">
              <OrbSparklesIcon size="sm" />
            </span>
            <span className={styles.brandText}>
              <strong className={styles.brandName}>{dict.brandTitle}</strong>
              <span className={styles.brandSub}>{dict.brandTagline}</span>
            </span>
          </Link>
          {pharmacist.loggedIn && (
            <StatusBadge
              tone="mint"
              tooltip={`${pharmacist.fullName} · ${pharmacist.pharmacyName} (${pharmacist.fphCertificate})`}
            >
              {pharmacist.fullName}
            </StatusBadge>
          )}
        </div>

        <div className={styles.controlsCluster}>
          {showWorkspaceControls && (
            <Tooltip content={dict.topBar.cantonTooltip} position="bottom">
              <label className={styles.cantonLabel}>
                <span className={styles.cantonPrefix}>CH ·</span>
                <select
                  aria-label={dict.topBar.cantonLabel}
                  value={patientView ? (selectedCanton ?? "") : intake.canton}
                  onChange={(e) =>
                    setCanton(cantons.find((c) => c.code === e.target.value)?.code ?? null)
                  }
                  className={styles.cantonSelect}
                >
                  {patientView && (
                    <option value="">{dict.topBar.unspecifiedCanton}</option>
                  )}
                  {cantons.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </Tooltip>
          )}

          {!patientView && (
            <Tooltip content={dict.topBar.clocksTooltip} position="bottom">
              <button type="button" className={styles.clocksPill}>
                <span>{dict.topBar.packClock}</span>
                <span className={styles.sep}>·</span>
                <strong className={styles.evalClock}>
                  {dict.topBar.evalClock}
                </strong>
                <span className={styles.sep}>·</span>
                <span>{dict.topBar.klvClock}</span>
              </button>
            </Tooltip>
          )}

          <fieldset
            className={styles.localeGroup}
            aria-label="Language Switcher"
          >
            {SUPPORTED_LOCALES.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={`${styles.localeBtn} ${locale === loc ? styles.localeActive : ""}`}
                aria-pressed={locale === loc}
                title={`Switch interface language to ${loc.toUpperCase()}`}
              >
                {loc.toUpperCase()}
              </button>
            ))}
          </fieldset>

          <GlassButton
            variant="secondary"
            size="sm"
            onClick={toggleTheme}
            tooltip={
              theme === "dark" ? dict.topBar.themeLight : dict.topBar.themeDark
            }
          >
            {theme === "dark" ? (
              <SunLightIcon size="sm" />
            ) : (
              <MoonDarkIcon size="sm" />
            )}
            <span>
              {theme === "dark"
                ? dict.topBar.themeLight
                : dict.topBar.themeDark}
            </span>
          </GlassButton>

          <Link href="/deck/202612060700" className={styles.deckLink}>
            <DeckSlidesIcon size="sm" />
            <span>{dict.nav.deck}</span>
          </Link>

          {showWorkspaceControls && (
            <GlassButton
              variant="danger"
              size="sm"
              onClick={wipeRamSession}
              tooltip={dict.topBar.wipeRamTooltip}
            >
              <WipeRamIcon size="sm" />
              <span>{dict.topBar.wipeRam}</span>
            </GlassButton>
          )}
        </div>
      </div>

      {wipedBannerVisible && (
        <output className={styles.wipedBanner}>
          <CheckVerifiedIcon size="sm" />
          <span>{dict.topBar.wipedBanner}</span>
        </output>
      )}
    </header>
  );
}
