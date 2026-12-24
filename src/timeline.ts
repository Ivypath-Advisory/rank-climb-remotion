import {spring} from "remotion";
import {glide, lerp, linearTrack, progress, smoothTrack, type Key} from "./lib/ease";

export const FPS = 30;
export const DURATION = 240;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/** Slots are zero-based: slot 10 is last place, slot 1 is second place. */
export const HERO_START_SLOT = 10;
export const HERO_END_SLOT = 1;
const OVERTAKES = HERO_START_SLOT - HERO_END_SLOT;

/** Beats of the clip, in frames. */
export const CLIMB = {start: 37.9, duration: 120};
export const LANDING = {start: 158, lift: 88, rest: 1.5};
export const PULL_BACK = {start: 176, duration: 54};

export const climbProgress = (frame: number) => progress(frame, CLIMB.start, CLIMB.duration);

export const heroSlot = (frame: number) =>
  lerp(HERO_START_SLOT, HERO_END_SLOT, glide(climbProgress(frame)));

/**
 * Rows drop one slot on an even beat (nine overtakes across the climb) and half
 * a beat late, so a gap opens and travels up the table behind the highlight.
 */
export const rowSlot = (index: number, frame: number) => {
  if (index < HERO_END_SLOT) return index;
  const beat = CLIMB.duration / OVERTAKES;
  const order = HERO_START_SLOT - 1 - index;
  const start = CLIMB.start + beat * (order + 0.475);
  return index + glide(progress(frame, start, 16.9));
};

/**
 * Vertical drift of the highlighted card in the opening, in panel pixels. It
 * slides in from below its slot, overshoots and eases back before the climb.
 */
const SETTLE: Key[] = [
  [3, 124], [5, 115], [7, 102], [9, 83], [11, 61], [13, 34], [15, 15.5], [17, 1.5], [19, -7], [21, -13.5], [24, -16],
  [27, -14.5], [31, -10.5], [35, -6], [38, -4], [43, 0],
];

export const heroDrift = (frame: number) => smoothTrack(SETTLE, frame);

/**
 * Height of the highlighted card above the table. The landing is an under-damped
 * spring, so the card dips through the board for about three frames, hidden by
 * the focus pulse, and then settles. Pass `dip = false` to keep it above the table.
 */
export const heroLift = (frame: number, dip: boolean) => {
  const settled = spring({
    frame: frame - LANDING.start,
    fps: FPS,
    config: {mass: 1, damping: 10.1, stiffness: 257},
  });
  const lift = lerp(LANDING.lift, LANDING.rest, settled);
  return dip ? lift : Math.max(LANDING.rest, lift);
};

/** 0 while the camera is close, 1 once the whole board is in view. */
export const pullBack = (frame: number) =>
  glide(progress(frame, PULL_BACK.start, PULL_BACK.duration));

export const scoreBar = (frame: number) => lerp(0.125, 1, climbProgress(frame));

export const chromeOpacity = (frame: number) => lerp(0.115, 1, progress(frame, 185, 36));

/* ---------------------------------------------------------------- camera -- */

/** Distance from the eye to the picture plane. Push-ins are a flat zoom on top. */
export const EYE_DISTANCE = 1310;

const ROTATE_X: Key[] = [[0, 55.9], [43, 37.85], [156, 23.42], [230, 1.09]];
const ROTATE_Y: Key[] = [[0, -20.2], [43, -12.86], [156, -6.15], [230, -0.035]];
const ROTATE_Z: Key[] = [[0, -5.6], [43, -3.19], [156, -1.31], [230, 0.018]];

const PAN_X: Key[] = [
  [0, 166], [13, 164.3], [19, 163.2], [23, 160.3], [27, 157.6], [28, 157.2], [29, 159.7], [30, 162.2],
  [31, 163.5], [33, 164.4], [37, 162.9], [43, 158.7], [51, 156.5], [59, 154], [71, 149.3], [83, 144.1],
  [95, 138.5], [107, 132.5], [119, 126.4], [131, 120.4], [143, 114.1], [157, 107.1], [159, 106.3], [163, 107],
  [165, 104.4], [167, 101.7], [169, 98.8], [173, 92], [176, 88.8], [177, 88.4], [179, 91.4], [181, 94],
  [183, 95.6], [185, 96.5], [187, 96.6], [189, 95.8], [191, 94.1], [195, 88.9], [199, 81.5], [203, 72.9],
  [207, 63.3], [211, 53.3], [219, 32.7], [230, 3.9],
];

/** Vertical framing relative to the highlighted row, which the camera follows. */
const PAN_Y: Key[] = [
  [0, -80], [1, -70], [2, -58], [3, -42], [5, -1], [7, 38], [9, 76], [11, 107], [13, 133], [15, 154.4],
  [17, 167.3], [19, 175.6], [21, 180.8], [23, 183.6], [27, 183.4], [31, 182.2], [35, 179.8], [37, 179.2],
  [39, 175.4], [41, 174.2], [43, 172.9], [45, 173.3], [47, 173.7], [49, 174], [51, 174.3], [55, 174.7],
  [59, 175.2], [63, 175.6], [67, 175.9], [71, 176.2], [75, 176.5], [83, 177], [91, 177.2], [99, 177.5],
  [111, 177.9], [127, 178.2], [143, 178.6], [157, 178.9], [161, 180.2], [165, 180.4], [171, 180.7], [176, 181.4],
  [177, 182.2], [178, 182.3], [179, 161.4], [180, 140.7], [181, 120.5], [182, 100.9], [183, 82.2], [184, 64.4],
  [185, 47.5], [186, 31.7], [187, 17.2], [188, 3.6], [189, -9.3], [191, -30.9], [193, -48.6], [195, -62.9],
  [199, -83.7], [203, -96.5], [207, -104.3], [211, -108.9], [215, -111.4], [223, -113], [230, -113],
];

/** Four stacked zoom moves, each easing out of the one before it. */
const zoomAt = (frame: number) =>
  2.0961 -
  0.1508 * glide(progress(frame, 28, 13.65)) -
  0.0797 * glide(climbProgress(frame)) -
  0.1639 * glide(progress(frame, LANDING.start, 18)) -
  0.6922 * pullBack(frame);

/** Rises and falls around the landing. Drives both the shake and the focus pulse. */
const impact = (frame: number) => Math.sin(Math.PI * progress(frame, 154.5, 15));

const impactShake = (frame: number) => {
  const energy = frame < LANDING.start ? 0 : impact(frame);
  return {
    x: 9 * energy * Math.sin(3.4 * frame + 0.27),
    y: 6 * energy * Math.sin(3.6246 * frame + 0.292),
  };
};

export const camera = (frame: number, rowHeight: number) => {
  const shake = impactShake(frame);
  const follow = (heroSlot(frame) - HERO_END_SLOT) * rowHeight;
  return {
    rotateX: linearTrack(ROTATE_X, frame),
    rotateY: linearTrack(ROTATE_Y, frame),
    rotateZ: linearTrack(ROTATE_Z, frame),
    x: smoothTrack(PAN_X, frame) + shake.x,
    y: smoothTrack(PAN_Y, frame) - follow + shake.y,
    zoom: zoomAt(frame),
  };
};

/* ----------------------------------------------------------------- focus -- */

const FOCUS_IN: Key[] = [
  [0, 17], [5, 14.5], [9, 11.5], [11, 9], [13, 6], [15, 3.8], [17, 2.2], [19, 1.1], [21, 0.5], [23, 0],
];

/** Whole-board blur in screen pixels: the opening rack focus and the landing pulse. */
export const boardBlur = (frame: number) =>
  smoothTrack(FOCUS_IN, frame) +
  5.4 * impact(frame);

/** Depth of field: rows soften and fade with their distance from the highlight. */
export const rowFocus = (slot: number, frame: number) => {
  const distance = Math.abs(slot - heroSlot(frame));
  const amount = 1 - pullBack(frame);
  return {
    blur: amount * Math.min(3.2, Math.max(0, 0.62 * (distance - 1.5))),
    opacity: 1 - amount * Math.min(0.82, Math.max(0, 0.118 * (distance - 1))),
  };
};
