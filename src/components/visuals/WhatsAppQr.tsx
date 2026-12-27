import * as React from "react";
import { cn } from "@/lib/utils";

export interface WhatsAppQrProps {
  url: string;
  size?: number;
  className?: string;
}

interface VersionSpec {
  version: number;
  size: number;
  eccPerBlock: number;
  blocks: readonly (readonly [count: number, dataCodewords: number])[];
  alignment: readonly number[];
  maxBytes: number;
}

// ISO/IEC 18004 ECC Level M specifications (Versions 1 to 10)
const VERSION_SPECS: readonly VersionSpec[] = [
  { version: 1, size: 21, eccPerBlock: 10, blocks: [[1, 16]], alignment: [], maxBytes: 14 },
  { version: 2, size: 25, eccPerBlock: 16, blocks: [[1, 28]], alignment: [6, 18], maxBytes: 26 },
  { version: 3, size: 29, eccPerBlock: 26, blocks: [[1, 44]], alignment: [6, 22], maxBytes: 42 },
  { version: 4, size: 33, eccPerBlock: 18, blocks: [[2, 32]], alignment: [6, 26], maxBytes: 62 },
  { version: 5, size: 37, eccPerBlock: 24, blocks: [[2, 43]], alignment: [6, 30], maxBytes: 84 },
  { version: 6, size: 41, eccPerBlock: 16, blocks: [[4, 27]], alignment: [6, 34], maxBytes: 106 },
  { version: 7, size: 45, eccPerBlock: 18, blocks: [[4, 31]], alignment: [6, 22, 38], maxBytes: 122 },
  {
    version: 8,
    size: 49,
    eccPerBlock: 22,
    blocks: [
      [2, 38],
      [2, 39],
    ],
    alignment: [6, 24, 42],
    maxBytes: 152,
  },
  {
    version: 9,
    size: 53,
    eccPerBlock: 22,
    blocks: [
      [3, 36],
      [2, 37],
    ],
    alignment: [6, 26, 46],
    maxBytes: 180,
  },
  {
    version: 10,
    size: 57,
    eccPerBlock: 26,
    blocks: [
      [4, 43],
      [1, 44],
    ],
    alignment: [6, 28, 50],
    maxBytes: 213,
  },
];

// GF(256) lookup tables for Reed-Solomon (primitive polynomial 0x11D)
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsComputeEcc(data: number[], eccLen: number): number[] {
  const gen = rsGeneratorPoly(eccLen);
  const res = new Array<number>(eccLen).fill(0);
  for (const byte of data) {
    const factor = byte ^ res[0];
    res.shift();
    res.push(0);
    for (let j = 0; j < eccLen; j++) {
      res[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return res;
}

function encodeUtf8Bytes(input: string): number[] {
  if (typeof TextEncoder !== "undefined") {
    return Array.from(new TextEncoder().encode(input));
  }
  const bytes: number[] = [];
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code < 0x80) bytes.push(code);
    else if (code < 0x800) {
      bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    } else {
      bytes.push(
        0xe0 | (code >> 12),
        0x80 | ((code >> 6) & 0x3f),
        0x80 | (code & 0x3f)
      );
    }
  }
  return bytes;
}

function getFormatBits(maskId: number): number {
  // ECC Level M = 0b00
  const data = (0b00 << 3) | maskId;
  let rem = data << 10;
  for (let i = 4; i >= 0; i--) {
    if ((rem >> (i + 10)) & 1) {
      rem ^= 0x537 << i;
    }
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function getVersionBits(version: number): number {
  let rem = version << 12;
  for (let i = 5; i >= 0; i--) {
    if ((rem >> (i + 12)) & 1) {
      rem ^= 0x1f25 << i;
    }
  }
  return (version << 12) | rem;
}

function maskCondition(maskId: number, r: number, c: number): boolean {
  switch (maskId) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function evaluatePenalty(grid: number[][], size: number): number {
  let penalty = 0;

  // Rule 1: 5+ consecutive same-color modules in row or column
  for (let r = 0; r < size; r++) {
    let runColor = grid[r][0];
    let runLen = 1;
    for (let c = 1; c < size; c++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  for (let c = 0; c < size; c++) {
    let runColor = grid[0][c];
    let runLen = 1;
    for (let r = 1; r < size; r++) {
      if (grid[r][c] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = grid[r][c];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);
  }

  // Rule 2: 2x2 blocks of same color
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = grid[r][c];
      if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  return penalty;
}

function generateQrMatrix(text: string): number[][] {
  let bytes = encodeUtf8Bytes(text);
  const spec =
    VERSION_SPECS.find((v) => v.maxBytes >= bytes.length) ??
    VERSION_SPECS[VERSION_SPECS.length - 1];

  if (bytes.length > spec.maxBytes) {
    bytes = bytes.slice(0, spec.maxBytes);
  }

  const totalDataCodewords = spec.blocks.reduce(
    (sum, [count, cw]) => sum + count * cw,
    0
  );

  // Build data bit stream (Byte mode: 0100)
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, spec.version >= 10 ? 16 : 8);
  for (const b of bytes) {
    pushBits(b, 8);
  }

  const maxDataBits = totalDataCodewords * 8;
  const terminatorLen = Math.min(4, maxDataBits - bits.length);
  pushBits(0, terminatorLen);

  while (bits.length % 8 !== 0) bits.push(0);

  const dataCodewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
    dataCodewords.push(val);
  }

  let padIdx = 0;
  while (dataCodewords.length < totalDataCodewords) {
    dataCodewords.push(padIdx % 2 === 0 ? 0xec : 0x11);
    padIdx++;
  }

  // Split into RS blocks & compute ECC
  const dataBlocks: number[][] = [];
  const eccBlocks: number[][] = [];
  let offset = 0;
  for (const [count, cw] of spec.blocks) {
    for (let i = 0; i < count; i++) {
      const block = dataCodewords.slice(offset, offset + cw);
      offset += cw;
      dataBlocks.push(block);
      eccBlocks.push(rsComputeEcc(block, spec.eccPerBlock));
    }
  }

  // Interleave data codewords, then ECC codewords
  const finalCodewords: number[] = [];
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) finalCodewords.push(block[i]);
    }
  }
  for (let i = 0; i < spec.eccPerBlock; i++) {
    for (const block of eccBlocks) {
      finalCodewords.push(block[i]);
    }
  }

  const allBits: number[] = [];
  for (const cw of finalCodewords) {
    for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
  }

  // Build base module grid + function mask
  const n = spec.size;
  const base: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  const isFunc: boolean[][] = Array.from({ length: n }, () =>
    new Array(n).fill(false)
  );

  const setFunc = (r: number, c: number, val: number) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      base[r][c] = val;
      isFunc[r][c] = true;
    }
  };

  // Finder patterns + separators
  const placeFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr;
        const c = left + dc;
        if (r < 0 || r >= n || c < 0 || c >= n) continue;
        const isDark =
          dr >= 0 &&
          dr <= 6 &&
          dc >= 0 &&
          dc <= 6 &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(r, c, isDark ? 1 : 0);
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0 ? 1 : 0);
    setFunc(i, 6, i % 2 === 0 ? 1 : 0);
  }

  // Alignment patterns
  const align = spec.alignment;
  for (const r of align) {
    for (const c of align) {
      const overlapsFinder =
        (r <= 8 && c <= 8) ||
        (r <= 8 && c >= n - 9) ||
        (r >= n - 9 && c <= 8);
      if (overlapsFinder) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark =
            Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
          setFunc(r + dr, c + dc, dark ? 1 : 0);
        }
      }
    }
  }

  // Dark module
  setFunc(n - 8, 8, 1);

  // Reserve format info slots
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      isFunc[8][i] = true;
      isFunc[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][n - 1 - i] = true;
    if (i < 7) isFunc[n - 1 - i][8] = true;
  }

  // Version info (versions >= 7)
  if (spec.version >= 7) {
    const vBits = getVersionBits(spec.version);
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >> i) & 1;
      const a = Math.floor(i / 3);
      const b = n - 11 + (i % 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  // Place data bits in zig-zag strips
  let bitIdx = 0;
  let dir = -1;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    let row = dir === -1 ? n - 1 : 0;
    while (row >= 0 && row < n) {
      for (let dx = 0; dx < 2; dx++) {
        const c = col - dx;
        if (!isFunc[row][c]) {
          base[row][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
        }
      }
      row += dir;
    }
    dir = -dir;
  }

  // Pick optimal mask (0..7)
  let bestMask = 0;
  let lowestPenalty = Infinity;
  let bestGrid = base;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = base.map((row, r) =>
      row.map((val, c) =>
        isFunc[r][c] ? val : maskCondition(mask, r, c) ? val ^ 1 : val
      )
    );

    const fmt = getFormatBits(mask);
    // Top-left horizontal: bits 14..9 at (8,0)..(8,5), bit 8 at (8,7), bit 7 at (8,8)
    for (let i = 0; i <= 5; i++) candidate[8][i] = (fmt >> (14 - i)) & 1;
    candidate[8][7] = (fmt >> 8) & 1;
    candidate[8][8] = (fmt >> 7) & 1;
    // Top-left vertical: bit 6 at (7,8), bits 5..0 at (5,8)..(0,8)
    candidate[7][8] = (fmt >> 6) & 1;
    for (let r = 0; r <= 5; r++) candidate[r][8] = (fmt >> r) & 1;

    // Top-right horizontal: bits 7..0 at (8, n-8)..(8, n-1)
    for (let j = 0; j < 8; j++) candidate[8][n - 8 + j] = (fmt >> (7 - j)) & 1;
    // Bottom-left vertical: bits 14..8 at (n-1, 8)..(n-7, 8)
    for (let j = 0; j < 7; j++) candidate[n - 1 - j][8] = (fmt >> (14 - j)) & 1;
    candidate[n - 8][8] = 1;

    const penalty = evaluatePenalty(candidate, n);
    if (penalty < lowestPenalty) {
      lowestPenalty = penalty;
      bestMask = mask;
      bestGrid = candidate;
    }
  }

  void bestMask;
  return bestGrid;
}

export function WhatsAppQr({ url, size = 112, className }: WhatsAppQrProps) {
  const matrix = React.useMemo(() => generateQrMatrix(url), [url]);
  const n = matrix.length;
  const quiet = 2;
  const viewSize = n + quiet * 2;

  const pathData = React.useMemo(() => {
    const parts: string[] = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c] === 1) {
          parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }
    return parts.join("");
  }, [matrix, n]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${viewSize} ${viewSize}`}
      role="img"
      aria-label={`QR code for ${url}`}
      shapeRendering="crispEdges"
      className={cn("shrink-0 rounded-xl bg-white", className)}
    >
      <rect width={viewSize} height={viewSize} fill="#FFFFFF" />
      <path d={pathData} fill="#111522" />
    </svg>
  );
}
