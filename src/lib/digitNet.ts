/**
 * Reads a handwritten digit in the browser. A small convolutional network
 * (15,002 weights, trained on MNIST, stored as int8) with a hand-written
 * forward pass, so it needs no ML library and no server.
 */
import model from "./digitModel.json";

export interface Pt {
  x: number;
  y: number;
}
export type Stroke = Pt[];

const SIZE = 28;

// in channels, out channels, kernel, padding; every layer uses stride 2
const CONVS = [
  { cin: 1, cout: 12, k: 5, pad: 2 },
  { cin: 12, cout: 24, k: 3, pad: 1 },
  { cin: 24, cout: 32, k: 3, pad: 1 },
];

let cached: Float32Array[] | null = null;

function weights(): Float32Array[] {
  if (cached) return cached;
  const raw = atob(model.weights);
  const shapes = CONVS.flatMap(({ cin, cout, k }) => [cin * cout * k * k, cout]).concat([512 * 10, 10]);
  let offset = 0;
  cached = shapes.map((length, i) => {
    const out = new Float32Array(length);
    for (let j = 0; j < length; j++) out[j] = ((raw.charCodeAt(offset + j) << 24) >> 24) * model.scales[i];
    offset += length;
    return out;
  });
  return cached;
}

/** Raw scores for a 28x28 image with ink = 1 and background = 0. */
export function logits(image: Float32Array): number[] {
  const w = weights();
  let input = image;
  let size = SIZE;

  CONVS.forEach(({ cin, cout, k, pad }, layer) => {
    const kernel = w[layer * 2];
    const bias = w[layer * 2 + 1];
    const next = Math.ceil(size / 2);
    const out = new Float32Array(cout * next * next);
    for (let o = 0; o < cout; o++) {
      for (let y = 0; y < next; y++) {
        for (let x = 0; x < next; x++) {
          let sum = bias[o];
          for (let c = 0; c < cin; c++) {
            for (let ky = 0; ky < k; ky++) {
              const iy = y * 2 + ky - pad;
              if (iy < 0 || iy >= size) continue;
              for (let kx = 0; kx < k; kx++) {
                const ix = x * 2 + kx - pad;
                if (ix < 0 || ix >= size) continue;
                sum += input[(c * size + iy) * size + ix] * kernel[((o * cin + c) * k + ky) * k + kx];
              }
            }
          }
          out[(o * next + y) * next + x] = Math.max(0, sum);
        }
      }
    }
    input = out;
    size = next;
  });

  return Array.from({ length: 10 }, (_, d) => {
    let sum = w[7][d];
    for (let i = 0; i < 512; i++) sum += input[i] * w[6][d * 512 + i];
    return sum;
  });
}

/** Distance from (px, py) to the segment a-b. */
function segmentDistance(px: number, py: number, a: Pt, b: Pt) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len)) : 0;
  return Math.hypot(px - a.x - t * dx, py - a.y - t * dy);
}

/** Scales and centres the strokes the way MNIST digits are, whatever size they were drawn. */
export function rasterise(strokes: Stroke[]): Float32Array {
  const points = strokes.flat();
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const scale = 18 / Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY, 1);

  const paint = (shiftX: number, shiftY: number) => {
    const image = new Float32Array(SIZE * SIZE);
    for (const stroke of strokes) {
      const pts = stroke.map((p) => ({ x: (p.x - minX) * scale + shiftX, y: (p.y - minY) * scale + shiftY }));
      for (let i = 0; i < pts.length; i++) {
        const a = pts[Math.max(0, i - 1)];
        const b = pts[i];
        for (let y = Math.max(0, Math.floor(Math.min(a.y, b.y) - 2)); y <= Math.min(27, Math.max(a.y, b.y) + 2); y++) {
          for (let x = Math.max(0, Math.floor(Math.min(a.x, b.x) - 2)); x <= Math.min(27, Math.max(a.x, b.x) + 2); x++) {
            const ink = Math.max(0, Math.min(1, 1.65 - segmentDistance(x, y, a, b)));
            const at = y * SIZE + x;
            if (ink > image[at]) image[at] = ink;
          }
        }
      }
    }
    return image;
  };

  // Paint once to find the centre of mass, then again with that centre in the middle.
  const first = paint(5, 5);
  let mass = 0;
  let mx = 0;
  let my = 0;
  first.forEach((v, i) => {
    mass += v;
    mx += v * (i % SIZE);
    my += v * Math.floor(i / SIZE);
  });
  return paint(5 + 13.5 - mx / mass, 5 + 13.5 - my / mass);
}

/** Probability of each digit, 0 to 9. */
export function readDigit(strokes: Stroke[]): number[] {
  const scores = logits(rasterise(strokes));
  const top = Math.max(...scores);
  const exp = scores.map((s) => Math.exp(s - top));
  const total = exp.reduce((a, b) => a + b, 0);
  return exp.map((e) => e / total);
}

/* ---- How the robot writes each digit itself, in a 1x1 box ---- */

type Part = [kind: "line" | "curve", ...points: [number, number][]];

const HANDWRITING: Part[][][] = [
  [[["curve", [0.52, 0.04], [0.28, 0.16], [0.18, 0.5], [0.28, 0.84], [0.5, 0.96], [0.72, 0.84], [0.82, 0.5], [0.72, 0.16], [0.52, 0.04]]]],
  [[["line", [0.32, 0.24], [0.54, 0.04], [0.54, 0.96]]]],
  [[["curve", [0.2, 0.28], [0.3, 0.1], [0.52, 0.04], [0.74, 0.14], [0.75, 0.34], [0.56, 0.6], [0.18, 0.94]], ["line", [0.18, 0.94], [0.84, 0.94]]]],
  [[["curve", [0.24, 0.16], [0.44, 0.04], [0.68, 0.1], [0.74, 0.27], [0.62, 0.42], [0.42, 0.47]], ["curve", [0.42, 0.47], [0.68, 0.52], [0.8, 0.7], [0.68, 0.9], [0.42, 0.96], [0.2, 0.84]]]],
  [[["line", [0.56, 0.04], [0.16, 0.66], [0.86, 0.66]]], [["line", [0.64, 0.38], [0.64, 0.97]]]],
  [[["line", [0.76, 0.06], [0.32, 0.06], [0.27, 0.45]], ["curve", [0.27, 0.45], [0.5, 0.37], [0.74, 0.47], [0.8, 0.68], [0.66, 0.89], [0.42, 0.95], [0.2, 0.85]]]],
  [[["curve", [0.68, 0.05], [0.42, 0.24], [0.25, 0.52], [0.24, 0.76], [0.38, 0.93], [0.6, 0.94], [0.76, 0.78], [0.7, 0.6], [0.52, 0.52], [0.34, 0.6], [0.25, 0.74]]]],
  [[["line", [0.2, 0.07], [0.8, 0.07], [0.42, 0.96]]]],
  [[["curve", [0.7, 0.18], [0.5, 0.04], [0.3, 0.17], [0.36, 0.36], [0.6, 0.5], [0.76, 0.7], [0.66, 0.9], [0.46, 0.96], [0.26, 0.84], [0.28, 0.64], [0.5, 0.46], [0.68, 0.32], [0.7, 0.18]]]],
  [[["curve", [0.73, 0.26], [0.6, 0.08], [0.4, 0.05], [0.25, 0.22], [0.3, 0.42], [0.5, 0.48], [0.67, 0.4], [0.73, 0.26]], ["line", [0.73, 0.26], [0.7, 0.55], [0.6, 0.96]]]],
];

function trace([kind, ...raw]: Part): Pt[] {
  const p = raw.map(([x, y]) => ({ x, y }));
  const out: Pt[] = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)];
    const b = p[i];
    const c = p[i + 1];
    const d = p[Math.min(p.length - 1, i + 2)];
    for (let s = 1; s <= 10; s++) {
      const t = s / 10;
      // Catmull-Rom for curves, straight interpolation for lines
      const mix = (k: "x" | "y") =>
        kind === "line"
          ? b[k] + (c[k] - b[k]) * t
          : 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push({ x: mix("x"), y: mix("y") });
    }
  }
  return out;
}

/** The strokes for one digit, placed in a box at (x, y) of the given size. */
export function writeDigit(digit: number, x: number, y: number, size: number): Stroke[] {
  return HANDWRITING[digit].map((parts) => parts.flatMap(trace).map((p) => ({ x: x + p.x * size, y: y + p.y * size })));
}
