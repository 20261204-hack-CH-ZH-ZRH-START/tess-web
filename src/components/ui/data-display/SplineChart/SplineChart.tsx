import { useId } from "react";
import styles from "./SplineChartStyles.module.css";

export interface SplinePoint {
  readonly label: string;
  readonly value: number;
}

export interface SplineChartProps {
  readonly points: readonly SplinePoint[];
  readonly ariaLabel: string;
}

function buildSmoothSvgPath(
  pts: ReadonlyArray<{ x: number; y: number }>,
): string {
  if (pts.length === 0) return "";
  const first = pts[0] as { x: number; y: number };
  let d = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i] as { x: number; y: number };
    const p1 = pts[i + 1] as { x: number; y: number };
    const midX = ((p0.x + p1.x) / 2).toFixed(1);
    d += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function SplineChart({ points, ariaLabel }: SplineChartProps) {
  const gradId = useId();
  const width = 360;
  const height = 112;
  const padX = 16;
  const padY = 14;
  const maxVal = Math.max(1, ...points.map((p) => p.value));

  const coords = points.map((pt, idx) => {
    const x =
      points.length > 1
        ? padX + (idx / (points.length - 1)) * (width - padX * 2)
        : width / 2;
    const y = height - padY - (pt.value / maxVal) * (height - padY * 2 - 8);
    return { x, y, label: pt.label, value: pt.value };
  });

  const strokePath = buildSmoothSvgPath(coords);
  const lastX = coords[coords.length - 1]?.x ?? width - padX;
  const firstX = coords[0]?.x ?? padX;
  const areaPath = strokePath
    ? `${strokePath} L ${lastX.toFixed(1)} ${height} L ${firstX.toFixed(1)} ${height} Z`
    : "";

  return (
    <div className={styles.wrap}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--accent-primary)"
              stopOpacity="0.34"
            />
            <stop
              offset="100%"
              stopColor="var(--accent-primary)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>
        {areaPath && <path d={areaPath} fill={`url(#${gradId})`} />}
        {strokePath && (
          <path
            d={strokePath}
            fill="none"
            className={styles.line}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        )}
        {coords.map((pt) => (
          <circle
            key={pt.label}
            cx={pt.x}
            cy={pt.y}
            r="3.5"
            className={styles.node}
          />
        ))}
      </svg>
      <div className={styles.axis}>
        {coords.map((pt) => (
          <span key={pt.label} className={styles.tick}>
            {pt.label}
          </span>
        ))}
      </div>
    </div>
  );
}
