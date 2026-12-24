import {Easing} from "remotion";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const curve = Easing.bezier(0.22, 1, 0.36, 1);

/** The one easing used by every move in the clip: a sharp start and a long tail. */
export const glide = (t: number) => curve(clamp01(t));

/** Progress of a window that opens at `start` and lasts `duration` frames. */
export const progress = (frame: number, start: number, duration: number) =>
  clamp01((frame - start) / duration);

export type Key = readonly [frame: number, value: number];

/** Piecewise-linear track, held outside its first and last key. */
export const linearTrack = (keys: readonly Key[], frame: number) => {
  if (frame <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f1, v1] = keys[i];
    if (frame <= f1) {
      const [f0, v0] = keys[i - 1];
      return lerp(v0, v1, (frame - f0) / (f1 - f0));
    }
  }
  return keys[keys.length - 1][1];
};

/**
 * Smooth track through the keys without overshoot (monotone cubic,
 * Fritsch-Carlson tangents), held outside its first and last key.
 */
export const smoothTrack = (keys: readonly Key[], frame: number) => {
  const n = keys.length;
  if (frame <= keys[0][0]) return keys[0][1];
  if (frame >= keys[n - 1][0]) return keys[n - 1][1];

  const slope = (i: number) => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  const tangent = (i: number) => {
    if (i === 0) return slope(0);
    if (i === n - 1) return slope(n - 2);
    const before = slope(i - 1);
    const after = slope(i);
    if (before * after <= 0) return 0;
    const h0 = keys[i][0] - keys[i - 1][0];
    const h1 = keys[i + 1][0] - keys[i][0];
    const w0 = 2 * h1 + h0;
    const w1 = h1 + 2 * h0;
    return (w0 + w1) / (w0 / before + w1 / after);
  };

  let i = 0;
  while (frame > keys[i + 1][0]) i++;
  const [f0, v0] = keys[i];
  const [f1, v1] = keys[i + 1];
  const h = f1 - f0;
  const t = (frame - f0) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * v0 +
    (t3 - 2 * t2 + t) * h * tangent(i) +
    (-2 * t3 + 3 * t2) * v1 +
    (t3 - t2) * h * tangent(i + 1)
  );
};
