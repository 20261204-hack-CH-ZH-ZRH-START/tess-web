"use client";

import Link from "next/link";
import { GlassButton } from "@/components/ui/buttons/GlassButton";
import { StatusBadge } from "@/components/ui/feedback/StatusBadge";
import { Tooltip } from "@/components/ui/overlays/Tooltip";
import { getAllCantons } from "@/domain/t01Repository";
import type { CantonCode } from "@/domain/types";
import { useTessSession } from "@/hooks/useTessSession";
import { SUPPORTED_LOCALES } from "@/i18n";
import styles from "./TopUtilityBarStyles.module.css";

export interface TopUtilityBarProps {
  readonly showWorkspaceControls?: boolean;
}

export function TopUtilityBar({
  showWorkspaceControls = false,
}: TopUtilityBarProps) {
  const {
    locale,
    dict,
    theme,
    intake,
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
              ✦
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
                  aria-label="Swiss Canton"
                  value={intake.canton}
                  onChange={(e) => setCanton(e.target.value as CantonCode)}
                  className={styles.cantonSelect}
                >
                  {cantons.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </Tooltip>
          )}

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
            {theme === "dark" ? "☀ " : "☾ "}
            {theme === "dark" ? dict.topBar.themeLight : dict.topBar.themeDark}
          </GlassButton>

          <Link href="/deck/202612060700" className={styles.deckLink}>
            ▣ {dict.nav.deck}
          </Link>

          {showWorkspaceControls && (
            <GlassButton
              variant="danger"
              size="sm"
              onClick={wipeRamSession}
              tooltip={dict.topBar.wipeRamTooltip}
            >
              ⌫ {dict.topBar.wipeRam}
            </GlassButton>
          )}
        </div>
      </div>

      {wipedBannerVisible && (
        <output className={styles.wipedBanner}>
          ✓ {dict.topBar.wipedBanner}
        </output>
      )}
    </header>
  );
}
