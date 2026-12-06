import styles from "./RadialGaugeStyles.module.css";

export interface RadialGaugeProps {
  readonly valuePercent: number;
  readonly centerValue: string;
  readonly caption: string;
}

export function RadialGauge({
  valuePercent,
  centerValue,
  caption,
}: RadialGaugeProps) {
  const clamped = Math.min(100, Math.max(0, valuePercent));
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);

  return (
    <div className={styles.container}>
      <svg
        viewBox="0 0 108 108"
        className={styles.svg}
        role="img"
        aria-label={`${caption}: ${centerValue}`}
      >
        <circle
          cx="54"
          cy="54"
          r={radius}
          className={styles.track}
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx="54"
          cy="54"
          r={radius}
          className={styles.progress}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 54 54)"
        />
      </svg>
      <div className={styles.centerOverlay}>
        <span className={styles.value}>{centerValue}</span>
        <span className={styles.caption}>{caption}</span>
      </div>
    </div>
  );
}
