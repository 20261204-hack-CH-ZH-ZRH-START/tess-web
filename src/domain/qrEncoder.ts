export interface QrMatrix {
  readonly size: number;
  readonly modules: ReadonlyArray<ReadonlyArray<boolean>>;
}

interface VersionSpec {
  readonly version: number;
  readonly totalDataCodewords: number;
  readonly ecCodewordsPerBlock: number;
  readonly alignmentCenters: readonly number[];
}

const VERSION_SPECS: readonly VersionSpec[] = [
  {
    version: 2,
    totalDataCodewords: 34,
    ecCodewordsPerBlock: 10,
    alignmentCenters: [6, 18],
  },
  {
    version: 3,
    totalDataCodewords: 55,
    ecCodewordsPerBlock: 15,
    alignmentCenters: [6, 22],
  },
  {
    version: 4,
    totalDataCodewords: 80,
    ecCodewordsPerBlock: 20,
    alignmentCenters: [6, 26],
  },
  {
    version: 5,
    totalDataCodewords: 108,
    ecCodewordsPerBlock: 26,
    alignmentCenters: [6, 30],
  },
  {
    version: 6,
    totalDataCodewords: 136,
    ecCodewordsPerBlock: 36,
    alignmentCenters: [6, 34],
  },
];

function gfMul(a: number, b: number): number {
  let res = 0;
  let x = a;
  let y = b;
  for (let i = 0; i < 8; i += 1) {
    if ((y & 1) !== 0) {
      res ^= x;
    }
    const hi = x & 0x80;
    x = (x << 1) & 0xff;
    if (hi !== 0) {
      x ^= 0x11d;
    }
    y >>= 1;
  }
  return res;
}

function buildReedSolomonDivisor(degree: number): number[] {
  const result = new Array<number>(degree).fill(0);
  result[degree - 1] = 1;
  let root = 1;
  for (let i = 0; i < degree; i += 1) {
    for (let j = 0; j < degree; j += 1) {
      result[j] = gfMul(result[j] ?? 0, root);
      if (j + 1 < degree) {
        result[j] = (result[j] ?? 0) ^ (result[j + 1] ?? 0);
      }
    }
    root = gfMul(root, 0x02);
  }
  return result;
}

function computeReedSolomonRemainder(
  data: readonly number[],
  degree: number,
): number[] {
  const divisor = buildReedSolomonDivisor(degree);
  const rem = new Array<number>(degree).fill(0);
  for (const byte of data) {
    const factor = byte ^ (rem[0] ?? 0);
    rem.shift();
    rem.push(0);
    for (let i = 0; i < degree; i += 1) {
      rem[i] = (rem[i] ?? 0) ^ gfMul(divisor[i] ?? 0, factor);
    }
  }
  return rem;
}

function encodeDataCodewords(bytes: Uint8Array, spec: VersionSpec): number[] {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >>> i) & 1);
    }
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) {
    pushBits(b, 8);
  }
  const capacityBits = spec.totalDataCodewords * 8;
  const term = Math.min(4, capacityBits - bits.length);
  pushBits(0, term);
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }
  const codewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j += 1) {
      byte = (byte << 1) | (bits[i + j] ?? 0);
    }
    codewords.push(byte);
  }
  let padToggle = 0;
  while (codewords.length < spec.totalDataCodewords) {
    codewords.push(padToggle === 0 ? 0xec : 0x11);
    padToggle ^= 1;
  }
  return codewords;
}

function placeFunctionPatterns(
  grid: boolean[][],
  isFunction: boolean[][],
  spec: VersionSpec,
): void {
  const size = grid.length;
  const setFn = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      (grid[r] as boolean[])[c] = dark;
      (isFunction[r] as boolean[])[c] = true;
    }
  };
  const drawFinder = (top: number, left: number) => {
    for (let dy = -1; dy <= 7; dy += 1) {
      for (let dx = -1; dx <= 7; dx += 1) {
        const dist = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        setFn(top + dy, left + dx, dist !== 2 && dist !== 4);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i += 1) {
    setFn(6, i, i % 2 === 0);
    setFn(i, 6, i % 2 === 0);
  }
  for (const cy of spec.alignmentCenters) {
    for (const cx of spec.alignmentCenters) {
      const overlapsFinder =
        (cx === 6 && cy === 6) ||
        (cx === 6 && cy === size - 7) ||
        (cy === 6 && cx === size - 7);
      if (!overlapsFinder) {
        for (let dy = -2; dy <= 2; dy += 1) {
          for (let dx = -2; dx <= 2; dx += 1) {
            setFn(cy + dy, cx + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }
  }
  // Format info reservation + dark module (EC Level L = 01, Mask 0 = 000 -> BCH bits = 0x77c4)
  const formatBits = 0x77c4;
  for (let i = 0; i <= 5; i += 1) setFn(i, 8, ((formatBits >>> i) & 1) === 1);
  setFn(7, 8, ((formatBits >>> 6) & 1) === 1);
  setFn(8, 8, ((formatBits >>> 7) & 1) === 1);
  setFn(8, 7, ((formatBits >>> 8) & 1) === 1);
  for (let i = 9; i < 15; i += 1)
    setFn(8, 14 - i, ((formatBits >>> i) & 1) === 1);
  for (let i = 0; i < 8; i += 1)
    setFn(8, size - 1 - i, ((formatBits >>> i) & 1) === 1);
  for (let i = 8; i < 15; i += 1)
    setFn(size - 15 + i, 8, ((formatBits >>> i) & 1) === 1);
  setFn(size - 8, 8, true);
}

export function encodeQrMatrix(payload: string): QrMatrix {
  const utf8 = new TextEncoder().encode(payload.slice(0, 130));
  const spec =
    VERSION_SPECS.find((s) => utf8.length + 2 <= s.totalDataCodewords) ??
    (VERSION_SPECS[VERSION_SPECS.length - 1] as VersionSpec);
  const size = spec.version * 4 + 17;
  const grid = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false),
  );
  const isFunction = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false),
  );
  placeFunctionPatterns(grid, isFunction, spec);

  const dataCw = encodeDataCodewords(utf8, spec);
  const allCodewords =
    spec.version === 6
      ? (() => {
          const b1 = dataCw.slice(0, 68);
          const b2 = dataCw.slice(68, 136);
          const ec1 = computeReedSolomonRemainder(b1, 18);
          const ec2 = computeReedSolomonRemainder(b2, 18);
          const interleaved: number[] = [];
          for (let i = 0; i < 68; i += 1) {
            interleaved.push(b1[i] ?? 0, b2[i] ?? 0);
          }
          for (let i = 0; i < 18; i += 1) {
            interleaved.push(ec1[i] ?? 0, ec2[i] ?? 0);
          }
          return interleaved;
        })()
      : [
          ...dataCw,
          ...computeReedSolomonRemainder(dataCw, spec.ecCodewordsPerBlock),
        ];

  let bitIdx = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert += 1) {
      for (let j = 0; j < 2; j += 1) {
        const x = right - j;
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vert : vert;
        if (!(isFunction[y]?.[x] ?? false)) {
          const cw = allCodewords[bitIdx >>> 3] ?? 0;
          const bit = ((cw >>> (7 - (bitIdx & 7))) & 1) === 1;
          const masked = (x + y) % 2 === 0 ? !bit : bit;
          (grid[y] as boolean[])[x] = masked;
          bitIdx += 1;
        }
      }
    }
  }
  return { size, modules: grid };
}
