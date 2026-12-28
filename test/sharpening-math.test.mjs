import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  VANADIUM_DIAMOND_THRESHOLD_PCT,
  VICKERS_HARDNESS_LADDER,
  STEELS_18,
  GRIT_ANCHORS_22,
  GRIT_STANDARDS,
  CALIBRATION_CURVES,
  GAP_RATIO_THRESHOLD,
  getSteelById,
  recommendSteelSharpening,
  gritToMicrons,
  micronsToGrit,
  convertAllGritStandards,
  analyzeGritProgression,
  computeBevelError,
  computeMaxSafeOffset,
  buildOffsetProfileTable,
} from '../src/sharpening-math.mjs';

describe('1. 18-Steel Metallurgy & Vanadium Carbide Thresholds', () => {
  it('exports all 18 canonical knife steels with unique IDs and valid DPS bounds', () => {
    assert.equal(STEELS_18.length, 18);
    const uniqueIds = new Set(STEELS_18.map((s) => s.id));
    assert.equal(uniqueIds.size, 18);

    const diamondRequiredIds = STEELS_18.filter((s) => s.requiresDiamondOrCbn).map((s) => s.id);
    assert.deepEqual(diamondRequiredIds, [
      'magnacut',
      'm390',
      's30v',
      's90v',
      's110v',
      'maxamet',
    ]);

    for (const steel of STEELS_18) {
      assert.equal(
        steel.requiresDiamondOrCbn,
        steel.vanadiumPct >= VANADIUM_DIAMOND_THRESHOLD_PCT,
        `Vanadium >= 4.0% flag mismatch on ${steel.id}`
      );
      for (const useCase of ['kitchen_fine', 'edc', 'outdoor_hard', 'repair']) {
        const [minDps, maxDps] = steel.baseAngles[useCase];
        assert.ok(minDps >= 10 && maxDps <= 26 && minDps < maxDps, `Invalid DPS on ${steel.id}`);
      }
    }
  });

  it('orders the Vickers hardness ladder strictly increasing across the ~2,800 HV MC carbide threshold', () => {
    assert.equal(VICKERS_HARDNESS_LADDER.length, 6);
    for (let i = 1; i < VICKERS_HARDNESS_LADDER.length; i++) {
      assert.ok(VICKERS_HARDNESS_LADDER[i].hv > VICKERS_HARDNESS_LADDER[i - 1].hv);
    }
    const mcCarbide = VICKERS_HARDNESS_LADDER.find((p) => p.isCarbideThreshold);
    assert.equal(mcCarbide.hv, 2800);
  });

  it('generates <= 2.5x stone-to-stone progressions across all 18 steels, 4 use-cases, and 3 conditions', () => {
    for (const steel of STEELS_18) {
      for (const useCase of ['kitchen_fine', 'edc', 'outdoor_hard', 'repair']) {
        for (const condition of ['touch_up', 'dull', 'chipped']) {
          const rec = recommendSteelSharpening(steel.id, useCase, condition);
          assert.equal(rec.inclusiveMin, rec.dpsMin * 2);
          assert.equal(rec.inclusiveMax, rec.dpsMax * 2);

          const stoneMicrons = rec.progression
            .filter((step) => step.role !== 'Leather Strop Deburr')
            .map((step) => step.micron);
          const audit = analyzeGritProgression(stoneMicrons);
          assert.equal(
            audit.gapCount,
            0,
            `Unexpected >2.5x gap in ${steel.id} / ${useCase} / ${condition}`
          );
          assert.ok(audit.maxRatio <= GAP_RATIO_THRESHOLD);
        }
      }
    }
    assert.equal(getSteelById('unknown-steel').id, 'magnacut');
  });
});

describe('2. 7-Standard Grit-to-Micron Conversion & <= 2.5x Progression Gap Math', () => {
  it('exports 7 abrasive standards, monotonic calibration curves, and 22 strictly descending micron rows', () => {
    assert.equal(GRIT_STANDARDS.length, 7);
    assert.equal(GRIT_ANCHORS_22.length, 22);
    assert.equal(GRIT_ANCHORS_22[0].microns, 260);
    assert.equal(GRIT_ANCHORS_22[21].microns, 0.1);

    for (let i = 1; i < GRIT_ANCHORS_22.length; i++) {
      assert.ok(GRIT_ANCHORS_22[i].microns < GRIT_ANCHORS_22[i - 1].microns);
    }

    for (const [std, curve] of Object.entries(CALIBRATION_CURVES)) {
      assert.ok(curve.length >= 9, `Calibration curve ${std} has fewer than 9 points`);
      for (let i = 1; i < curve.length; i++) {
        assert.ok(curve[i][0] > curve[i - 1][0], `${std} grit not strictly increasing`);
        assert.ok(curve[i][1] < curve[i - 1][1], `${std} micron not strictly decreasing`);
      }
    }
  });

  it('reproduces the 3.27x (~3.3x) FEPA F1000 (4.5 µm) vs JIS #1000 (14.7 µm) cross-standard gap', () => {
    const fepa1000 = gritToMicrons('fepa_f', 1000);
    const jis1000 = gritToMicrons('jis', 1000);
    assert.equal(fepa1000, 4.5);
    assert.equal(jis1000, 14.7);

    const ratio = jis1000 / fepa1000;
    assert.ok(Math.abs(ratio - 14.7 / 4.5) < 1e-12);
    assert.equal(Number(ratio.toFixed(2)), 3.27);

    const converted = convertAllGritStandards('fepa_f', 1000);
    assert.equal(converted.microns, 4.5);
    assert.equal(converted.results.fepa_f.display, 'F1,000');
    assert.equal(converted.results.jis.value, 3270);
    assert.equal(micronsToGrit('fepa_f', 17.3).value, 400);
  });

  it('analyzes micron arrays with exact geometric-mean bridge stone M_bridge = sqrt(M_prev * M_next)', () => {
    const clean = analyzeGritProgression([82, 36.5, 17.3, 9.3, 4.5]);
    assert.equal(clean.isClean, true);
    assert.equal(clean.gapCount, 0);
    assert.equal(clean.reverseCount, 0);
    assert.equal(clean.maxRatio, 2.25);

    const gapped = analyzeGritProgression([82, 4.5]);
    assert.equal(gapped.isClean, false);
    assert.equal(gapped.gapCount, 1);
    assert.equal(gapped.steps[1].status, 'gap_warning');
    assert.equal(gapped.steps[1].exceedsThreshold, true);
    assert.equal(gapped.steps[1].ratioFromPrev, 18.22);
    // sqrt(82 * 4.5) = sqrt(369) = 19.20937... -> 19.21 µm
    assert.equal(gapped.steps[1].bridgeMicron, 19.21);

    const reversed = analyzeGritProgression([9.3, 17.3]);
    assert.equal(reversed.isClean, false);
    assert.equal(reversed.reverseCount, 1);
    assert.equal(reversed.steps[1].status, 'reverse_warning');
  });
});

describe('3. 3D Single-Clamp Fixed-Angle Bevel Error Trigonometry', () => {
  it('returns zero bevel error and 1.0x widening at clamp center L = 0', () => {
    const center = computeBevelError(100, 0, 15);
    assert.equal(center.actualAngleDeg, 15);
    assert.equal(center.angleDeltaDeg, 0);
    assert.equal(center.bevelWideningFactor, 1);
    assert.equal(center.bevelWideningPct, 0);
  });

  it('verifies 8-inch chef knife tip benchmarks (L = 100 mm, theta_set = 15°): W = 100 mm (-4.27°) vs W = 145 mm (-2.56°)', () => {
    // Compact single clamp: W = 100 mm, L = 100 mm, theta_set = 15°
    const w100 = computeBevelError(100, 100, 15);
    assert.equal(Number(w100.pivotHeightMm.toFixed(2)), 26.79);
    assert.equal(Number(w100.slantDistanceMm.toFixed(2)), 141.42);
    assert.equal(Number(w100.actualAngleDeg.toFixed(2)), 10.73);
    assert.equal(Number(w100.angleDeltaDeg.toFixed(2)), -4.27);
    assert.equal(Number(w100.bevelWideningFactor.toFixed(2)), 1.39);
    assert.equal(Number(w100.maxOffsetFor1DegMm.toFixed(1)), 39.4);
    assert.equal(w100.severity, 'severe');

    // Long-span CNC dual-clamp rail: W = 145 mm, L = 100 mm, theta_set = 15°
    const w145 = computeBevelError(145, 100, 15);
    assert.equal(Number(w145.pivotHeightMm.toFixed(2)), 38.85);
    assert.equal(Number(w145.slantDistanceMm.toFixed(2)), 176.14);
    assert.equal(Number(w145.actualAngleDeg.toFixed(2)), 12.44);
    assert.equal(Number(w145.angleDeltaDeg.toFixed(2)), -2.56);
    assert.equal(Number(w145.bevelWideningFactor.toFixed(2)), 1.2);
    assert.equal(Number(w145.maxOffsetFor1DegMm.toFixed(1)), 57.1);

    // Symmetry check: negative L (-100 mm heel offset) equals positive L (+100 mm tip offset)
    const heelSym = computeBevelError(100, -100, 15);
    assert.equal(heelSym.actualAngleDeg, w100.actualAngleDeg);
  });

  it('satisfies exact trigonometric inverse identity for computeMaxSafeOffset(W, thetaSet, maxDropDeg)', () => {
    const cases = [
      [100, 15, 1.0],
      [115, 17, 1.0],
      [145, 15, 1.5],
      [145, 20, 2.0],
    ];
    for (const [W, thetaSet, maxDropDeg] of cases) {
      const lMax = computeMaxSafeOffset(W, thetaSet, maxDropDeg);
      assert.ok(lMax > 0);
      const check = computeBevelError(W, lMax, thetaSet);
      assert.ok(
        Math.abs(check.actualAngleDeg - (thetaSet - maxDropDeg)) < 1e-10,
        `Inverse mismatch at W=${W}, thetaSet=${thetaSet}, drop=${maxDropDeg}`
      );
    }

    const profile = buildOffsetProfileTable(100, 15);
    assert.equal(profile.length, 7);
    assert.equal(profile[4].offsetMm, 100);
    assert.equal(profile[4].actualAngleDeg, 10.73);
    assert.equal(profile[4].angleDeltaDeg, -4.27);
  });
});
