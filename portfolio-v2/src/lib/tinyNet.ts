/**
 * A tiny neural network (2 -> 8 -> 8 -> 1) trained with Adam, written from
 * scratch so the hero playground can train for real in the visitor's browser.
 */

export interface Point {
  x: number; // -1..1
  y: number; // -1..1
  label: 0 | 1;
}

export type Preset = "MOONS" | "RINGS" | "XOR" | "BLOBS";
export const PRESETS: Preset[] = ["MOONS", "RINGS", "XOR", "BLOBS"];

const SIZES = [2, 8, 8, 1];
const LEARNING_RATE = 0.03;

/** Small seeded generator, so every visitor starts from the same dataset. */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makePreset(preset: Preset, count = 72): Point[] {
  const rand = seeded(preset.length * 97 + preset.charCodeAt(0));
  const jitter = (amount: number) => (rand() + rand() - 1) * amount;
  const points: Point[] = [];

  for (let i = 0; i < count; i++) {
    const label = (i % 2) as 0 | 1;
    let x = 0;
    let y = 0;

    if (preset === "MOONS") {
      const a = rand() * Math.PI;
      x = label ? 0.28 + Math.cos(a) * 0.52 : -0.28 + Math.cos(a) * 0.52;
      y = label ? 0.16 - Math.sin(a) * 0.62 : -0.16 + Math.sin(a) * 0.62;
      x += jitter(0.1);
      y += jitter(0.1);
    } else if (preset === "RINGS") {
      const a = rand() * Math.PI * 2;
      const r = label ? 0.24 : 0.74;
      x = Math.cos(a) * r + jitter(0.12);
      y = Math.sin(a) * r + jitter(0.12);
    } else if (preset === "XOR") {
      const sx = rand() > 0.5 ? 1 : -1;
      const sy = label ? sx : -sx;
      x = sx * (0.16 + rand() * 0.68);
      y = sy * (0.16 + rand() * 0.68);
    } else {
      x = (label ? 0.42 : -0.42) + jitter(0.38);
      y = (label ? -0.34 : 0.34) + jitter(0.38);
    }
    points.push({ x, y, label });
  }
  return points;
}

export class TinyNet {
  private w: Float64Array[] = [];
  private b: Float64Array[] = [];
  private m: Float64Array[] = [];
  private v: Float64Array[] = [];
  private acts: Float64Array[] = SIZES.map((n) => new Float64Array(n));
  epoch = 0;

  constructor(seed = 7) {
    const rand = seeded(seed);
    for (let l = 1; l < SIZES.length; l++) {
      const inputs = SIZES[l - 1];
      const outputs = SIZES[l];
      const scale = Math.sqrt(6 / (inputs + outputs));
      this.w.push(Float64Array.from({ length: inputs * outputs }, () => (rand() * 2 - 1) * scale));
      this.b.push(new Float64Array(outputs));
    }
    for (const p of [...this.w, ...this.b]) {
      this.m.push(new Float64Array(p.length));
      this.v.push(new Float64Array(p.length));
    }
  }

  predict(x: number, y: number): number {
    this.acts[0][0] = x;
    this.acts[0][1] = y;
    for (let l = 0; l < this.w.length; l++) {
      const input = this.acts[l];
      const out = this.acts[l + 1];
      const last = l === this.w.length - 1;
      for (let j = 0; j < out.length; j++) {
        let sum = this.b[l][j];
        for (let i = 0; i < input.length; i++) sum += input[i] * this.w[l][j * input.length + i];
        out[j] = last ? 1 / (1 + Math.exp(-sum)) : Math.tanh(sum);
      }
    }
    return this.acts[this.acts.length - 1][0];
  }

  /** One full-batch gradient step. */
  step(points: Point[]) {
    if (points.length === 0) return;
    const gw = this.w.map((a) => new Float64Array(a.length));
    const gb = this.b.map((a) => new Float64Array(a.length));

    for (const p of points) {
      const out = this.predict(p.x, p.y);
      let delta = Float64Array.of(out - p.label);
      for (let l = this.w.length - 1; l >= 0; l--) {
        const input = this.acts[l];
        const next = new Float64Array(input.length);
        for (let j = 0; j < delta.length; j++) {
          gb[l][j] += delta[j];
          for (let i = 0; i < input.length; i++) {
            const k = j * input.length + i;
            gw[l][k] += delta[j] * input[i];
            next[i] += delta[j] * this.w[l][k];
          }
        }
        if (l > 0) for (let i = 0; i < next.length; i++) next[i] *= 1 - input[i] * input[i];
        delta = next;
      }
    }

    this.epoch++;
    const params = [...this.w, ...this.b];
    const grads = [...gw, ...gb];
    const c1 = 1 - Math.pow(0.9, this.epoch);
    const c2 = 1 - Math.pow(0.999, this.epoch);
    params.forEach((param, n) => {
      const g = grads[n];
      for (let i = 0; i < param.length; i++) {
        const grad = g[i] / points.length;
        this.m[n][i] = 0.9 * this.m[n][i] + 0.1 * grad;
        this.v[n][i] = 0.999 * this.v[n][i] + 0.001 * grad * grad;
        param[i] -= (LEARNING_RATE * (this.m[n][i] / c1)) / (Math.sqrt(this.v[n][i] / c2) + 1e-8);
      }
    });
  }

  evaluate(points: Point[]) {
    if (points.length === 0) return { loss: 0, accuracy: 0 };
    let loss = 0;
    let correct = 0;
    for (const p of points) {
      const out = Math.min(Math.max(this.predict(p.x, p.y), 1e-7), 1 - 1e-7);
      loss -= p.label ? Math.log(out) : Math.log(1 - out);
      if ((out > 0.5 ? 1 : 0) === p.label) correct++;
    }
    return { loss: loss / points.length, accuracy: correct / points.length };
  }
}
