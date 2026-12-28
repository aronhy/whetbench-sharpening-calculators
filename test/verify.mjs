#!/usr/bin/env node
/**
 * Self-test & metallurgical/geometric verification suite for whetbench-sharpening-calculators.
 * Run: node test/verify.mjs
 */

import assert from 'node:assert/strict';
import {
  GRIT_STANDARDS,
  CALIBRATION_CURVES,
  GRIT_REFERENCE_TABLE,
  gritToMicrons,
  micronsToGrit,
  convertAllGritStandards,
  analyzeStoneProgression,
  calculateBevelError,
  maxOffsetForAngleTolerance,
  buildOffsetProfileTable,
  STEELS,
  recommendSteelAngles,
} from '../src/index.js';

let passed = 0;
function check(label, fn) {
  fn();
  passed++;
  console.log(`  [PASS] ${label}`);
}

console.log('=== WhetBench Open-Source Sharpening Calculators — Verification Suite ===\n');

// 1. Dataset Integrity: 18 Knife Steels
check('18-steel dataset loads 18 distinct alloys with valid DPS bounds & vanadium flags', () => {
  assert.equal(STEELS.length, 18);
  const ids = new Set(STEELS.map((s) => s.id));
  assert.equal(ids.size, 18);

  for (const s of STEELS) {
    assert.ok(s.name.length > 0);
    assert.equal(s.requiresDiamondOrCbn, s.vanadiumPct >= 4.0, `Vanadium flag mismatch on ${s.id}`);
    const [kMin, kMax] = s.baseAngles.kitchen_fine;
    const [eMin, eMax] = s.baseAngles.edc;
    const [oMin, oMax] = s.baseAngles.outdoor_hard;
    assert.ok(kMin >= 10 && kMax <= 22 && kMin < kMax);
    assert.ok(eMin >= 14 && eMax <= 24 && eMin < eMax);
    assert.ok(oMin >= 17 && oMax <= 26 && oMin < oMax);
  }

  const m390 = recommendSteelAngles('m390', 'edc');
  assert.equal(m390.requiresDiamondOrCbn, true);
  assert.equal(m390.dpsMin, 17);
  assert.equal(m390.dpsMax, 19);
  assert.equal(m390.inclusiveMin, 34);
  assert.equal(m390.stropMicron, 1);

  const white2 = recommendSteelAngles('shirogami_2', 'kitchen_fine');
  assert.equal(white2.requiresDiamondOrCbn, false);
  assert.equal(white2.stropMicron, 0.5);
});

// 2. Grit Standards Calibration Curves Monotonicity
check('All 7 grit standards & calibration curves are strictly monotonic', () => {
  assert.equal(GRIT_STANDARDS.length, 7);
  assert.equal(GRIT_REFERENCE_TABLE.length, 22);

  for (const [std, curve] of Object.entries(CALIBRATION_CURVES)) {
    assert.ok(curve.length >= 9, `Curve ${std} too short`);
    for (let i = 1; i < curve.length; i++) {
      assert.ok(
        curve[i][0] > curve[i - 1][0],
        `${std} grit must strictly increase at index ${i}`
      );
      assert.ok(
        curve[i][1] < curve[i - 1][1],
        `${std} micron must strictly decrease at index ${i}`
      );
    }
  }
});

// 3. FEPA F1000 vs JIS #1000 Benchmark & Bidirectional Round-Trip
check('FEPA F1000 (4.5µm) vs JIS #1000 (14.7µm) 3.27x benchmark & round-trip conversions', () => {
  const fepa1000 = gritToMicrons('fepa_f', 1000);
  const jis1000 = gritToMicrons('jis', 1000);
  assert.equal(fepa1000, 4.5);
  assert.equal(jis1000, 14.7);
  const ratio = jis1000 / fepa1000;
  assert.ok(ratio > 3.25 && ratio < 3.3, `Expected ~3.27x ratio, got ${ratio}`);

  const all = convertAllGritStandards('fepa_f', 1000);
  assert.equal(all.microns, 4.5);
  assert.equal(all.results.fepa_f.display, 'F1,000');
  assert.equal(all.results.jis.value, 3270); // ~JIS #3200-#3270 on piecewise log-log curve

  const backToFepa = micronsToGrit('fepa_f', 17.3);
  assert.equal(backToFepa.value, 400);
});

// 4. Stone Progression Gap Checker (>2.5x rule & geometric mean bridge)
check('Stone Progression Gap Checker flags >2.5x jumps and passes balanced progressions', () => {
  const balanced = analyzeStoneProgression([
    { label: 'F150', standard: 'fepa_f', gritValue: 150 },
    { label: 'F280', standard: 'fepa_f', gritValue: 280 },
    { label: 'F400', standard: 'fepa_f', gritValue: 400 },
    { label: 'F600', standard: 'fepa_f', gritValue: 600 },
    { label: 'F1000', standard: 'fepa_f', gritValue: 1000 },
  ]);
  assert.equal(balanced.gapCount, 0);
  assert.equal(balanced.reverseCount, 0);
  assert.ok(balanced.maxRatio <= 2.5);

  const gapped = analyzeStoneProgression([
    { label: 'Coarse F150 (82µm)', standard: 'fepa_f', gritValue: 150 },
    { label: 'Fine F1000 (4.5µm)', standard: 'fepa_f', gritValue: 1000 },
  ]);
  assert.equal(gapped.gapCount, 1);
  assert.equal(gapped.overallStatus, 'gaps_detected');
  assert.equal(gapped.steps[1].status, 'gap_warning');
  // sqrt(82 * 4.5) = sqrt(369) = 19.209 -> 19.2 µm
  assert.equal(gapped.steps[1].bridgeMicron, 19.2);
});

// 5. 3D Fixed-Angle Clamp Trigonometry Benchmarks
check('3D Bevel Error Calculator reproduces W=100, L=100, 15.0° -> 10.73° (-4.27°, 1.39x)', () => {
  const center = calculateBevelError(15, 100, 0);
  assert.equal(center.actualAngleDeg, 15);
  assert.equal(center.angleDeltaDeg, 0);
  assert.equal(center.bevelWideningFactor, 1);

  const compactRig = calculateBevelError(15, 100, 100);
  assert.equal(Number(compactRig.pivotHeightMm.toFixed(2)), 26.79);
  assert.equal(Number(compactRig.slantDistanceMm.toFixed(2)), 141.42);
  assert.equal(Number(compactRig.actualAngleDeg.toFixed(2)), 10.73);
  assert.equal(Number(compactRig.angleDeltaDeg.toFixed(2)), -4.27);
  assert.equal(Number(compactRig.bevelWideningFactor.toFixed(2)), 1.39);
  assert.equal(compactRig.severity, 'severe');

  const cncRail = calculateBevelError(15, 145, 100);
  assert.equal(Number(cncRail.actualAngleDeg.toFixed(2)), 12.44);
  assert.equal(Number(cncRail.angleDeltaDeg.toFixed(2)), -2.56);
  assert.ok(Math.abs(cncRail.angleDeltaDeg) < Math.abs(compactRig.angleDeltaDeg));

  const tol1 = maxOffsetForAngleTolerance(100, 15, 1.0);
  const checkAtLimit = calculateBevelError(15, 100, tol1);
  assert.ok(Math.abs(checkAtLimit.actualAngleDeg - 14.0) < 1e-9);

  const profile = buildOffsetProfileTable(15, 100);
  assert.equal(profile.length, 7);
  assert.equal(profile[4].offsetMm, 100);
  assert.equal(profile[4].actualAngleDeg, 10.73);
});

console.log(`\nAll ${passed}/5 verification suites PASSED (exit code 0).`);
