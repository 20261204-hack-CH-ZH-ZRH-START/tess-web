import type { ReactNode } from "react";
import styles from "./GlassCardStyles.module.css";

export interface GlassCardProps {
  readonly title?: string;
  readonly subtitle?: string;
  readonly medallion?: ReactNode;
  readonly headerAction?: ReactNode;
  readonly highlight?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

export function GlassCard({
  title,
  subtitle,
  medallion,
  headerAction,
  highlight = false,
  className,
  children,
}: GlassCardProps) {
  const classes = [
    styles.card,
    highlight ? styles.highlight : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      {(title || medallion || headerAction) && (
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            {medallion && <span className={styles.medallion}>{medallion}</span>}
            <div>
              {title && <h3 className={styles.title}>{title}</h3>}
              {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
          </div>
          {headerAction && <div className={styles.action}>{headerAction}</div>}
        </header>
      )}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
