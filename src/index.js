/**
 * WhetBench (https://whetbench.com) — Barrel re-export for sharpening-math.mjs
 * Preserves backward-compatible named aliases alongside canonical exports.
 */

export * from './sharpening-math.mjs';

import {
  STEELS_18,
  GRIT_ANCHORS_22,
  computeBevelError,
  computeMaxSafeOffset,
  analyzeGritProgression,
  recommendSteelSharpening,
} from './sharpening-math.mjs';

export const STEELS = STEELS_18;
export const GRIT_REFERENCE_TABLE = GRIT_ANCHORS_22;
export const maxOffsetForAngleTolerance = computeMaxSafeOffset;
export const analyzeStoneProgression = analyzeGritProgression;
export const recommendSteelAngles = recommendSteelSharpening;

/**
 * Legacy parameter-order alias `(setAngleDeg, pivotToEdgeMm, offsetMm)` -> `computeBevelError(W, L, thetaSet)`.
 */
export function calculateBevelError(setAngleDeg, pivotToEdgeMm, offsetMm) {
  return computeBevelError(pivotToEdgeMm, offsetMm, setAngleDeg);
}
