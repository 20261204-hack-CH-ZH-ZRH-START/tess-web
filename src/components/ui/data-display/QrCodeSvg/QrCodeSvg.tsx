import { useMemo } from "react";
import { encodeQrMatrix } from "@/domain/qrEncoder";
import styles from "./QrCodeSvgStyles.module.css";

export interface QrCodeSvgProps {
  readonly payload: string;
  readonly label: string;
}

export function QrCodeSvg({ payload, label }: QrCodeSvgProps) {
  const matrix = useMemo(() => encodeQrMatrix(payload), [payload]);
  const quietZone = 4;
  const viewSize = matrix.size + quietZone * 2;

  const darkRects: Array<{
    readonly key: string;
    readonly x: number;
    readonly y: number;
  }> = [];
  for (let r = 0; r < matrix.size; r += 1) {
    const row = matrix.modules[r] ?? [];
    for (let c = 0; c < matrix.size; c += 1) {
      if (row[c]) {
        darkRects.push({
          key: `${r}-${c}`,
          x: c + quietZone,
          y: r + quietZone,
        });
      }
    }
  }

  return (
    <div className={styles.frame}>
      <svg
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className={styles.svg}
        shapeRendering="crispEdges"
        role="img"
        aria-label={label}
      >
        <rect x="0" y="0" width={viewSize} height={viewSize} fill="#FFFFFF" />
        {darkRects.map((cell) => (
          <rect
            key={cell.key}
            x={cell.x}
            y={cell.y}
            width="1"
            height="1"
            fill="#071210"
          />
        ))}
      </svg>
    </div>
  );
}
