/**
 * WhetBench (https://whetbench.com) — Clamped Fixed-Angle 3D True-Bevel Error Trigonometry Engine
 * Live interactive tool: https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/
 *
 * Exact 3D guide-rod equations for single-pivot clamped sharpening rigs:
 *   H = W * tan(theta_set)
 *   D(L) = sqrt(W^2 + L^2)
 *   theta_actual(L) = atan(H / D(L))
 *   F_widen(L) = sin(theta_set) / sin(theta_actual(L))
 *   L_max(Delta) = W * sqrt((tan(theta_set) / tan(theta_set - Delta))^2 - 1)
 */

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export const RIG_PRESETS = [
  {
    id: 'worksharp_pa',
    name: 'Work Sharp Precision Adjust',
    shortName: 'Work Sharp PA',
    pivotToEdgeMm: 100,
    defaultOffsetMm: 100,
    defaultAngleDeg: 15,
    clampType: 'Single Center V-Block Clamp',
  },
  {
    id: 'whetbench_ks02_tsprof',
    name: 'WhetBench KS-02 / Xarilk Gen 3 / TSPROF',
    shortName: 'KS-02 / Xarilk / TSPROF',
    pivotToEdgeMm: 145,
    defaultOffsetMm: 100,
    defaultAngleDeg: 15,
    clampType: 'CNC Dual-Clamp Rail + 1"×6" Rod',
  },
  {
    id: 'kme',
    name: 'KME Precision',
    shortName: 'KME Precision',
    pivotToEdgeMm: 115,
    defaultOffsetMm: 75,
    defaultAngleDeg: 17,
    clampType: 'Single Center Jaws + Spherical Pivot',
  },
];

export const BLADE_LENGTH_PRESETS = [
  { label: '3.5" EDC Folder', bladeInches: '3.5"', offsetMm: 45 },
  { label: '6" Utility / Petty', bladeInches: '6"', offsetMm: 75 },
  { label: '8" Chef / Gyuto', bladeInches: '8"', offsetMm: 100 },
  { label: '10" Slicer', bladeInches: '10"', offsetMm: 125 },
];

/**
 * Compute maximum horizontal offset L_max (mm) from clamp center before bevel angle drops
 * by more than `toleranceDeg` degrees.
 *
 * @param {number} pivotToEdgeMm Perpendicular distance W (mm) from pivot axis to cutting edge
 * @param {number} setAngleDeg Set bevel angle (DPS) at clamp center
 * @param {number} toleranceDeg Maximum allowable angle drop in degrees (e.g., 1.0 or 1.5)
 * @returns {number} Maximum horizontal offset L_max in millimeters
 */
export function maxOffsetForAngleTolerance(pivotToEdgeMm, setAngleDeg, toleranceDeg) {
  const minAngleDeg = setAngleDeg - toleranceDeg;
  if (pivotToEdgeMm <= 0 || setAngleDeg <= 0 || minAngleDeg <= 0.5) return 0;
  const ratio = Math.tan(setAngleDeg * DEG_TO_RAD) / Math.tan(minAngleDeg * DEG_TO_RAD);
  if (ratio <= 1) return 0;
  return pivotToEdgeMm * Math.sqrt(ratio * ratio - 1);
}

/**
 * Calculate exact 3D bevel angle falloff, bevel widening multiplier, and safe clamp repositioning
 * zones at horizontal offset L (mm) from clamp center.
 *
 * @param {number} setAngleDeg Target bevel angle at clamp center (DPS)
 * @param {number} pivotToEdgeMm Perpendicular distance W from guide-rod pivot axis to edge (mm)
 * @param {number} offsetMm Horizontal offset L along straight cutting edge from clamp center (mm)
 */
export function calculateBevelError(setAngleDeg, pivotToEdgeMm, offsetMm) {
  const safeAngle = Math.min(40, Math.max(5, Number.isFinite(setAngleDeg) ? setAngleDeg : 15));
  const W = Math.max(20, Number.isFinite(pivotToEdgeMm) ? pivotToEdgeMm : 100);
  const L = Math.max(0, Number.isFinite(offsetMm) ? offsetMm : 0);

  const thetaSetRad = safeAngle * DEG_TO_RAD;
  const pivotHeightMm = W * Math.tan(thetaSetRad);
  const slantDistanceMm = Math.sqrt(W * W + L * L);
  const thetaActualRad = L === 0 ? thetaSetRad : Math.atan(pivotHeightMm / slantDistanceMm);
  const actualAngleDeg = L === 0 ? safeAngle : thetaActualRad * RAD_TO_DEG;
  const rawDelta = actualAngleDeg - safeAngle;
  const angleDeltaDeg = Math.abs(rawDelta) < 1e-12 ? 0 : rawDelta;

  const bevelWideningFactor = L === 0 ? 1 : Math.sin(thetaSetRad) / Math.sin(thetaActualRad);
  const bevelWideningPct = (bevelWideningFactor - 1) * 100;

  // Example visual bevel face width assuming 0.40 mm behind-the-edge thickness (half-thickness = 0.20 mm)
  const halfBteMm = 0.2;
  const centerBevelWidthMm = halfBteMm / Math.sin(thetaSetRad);
  const offsetBevelWidthMm = halfBteMm / Math.sin(thetaActualRad);

  const maxOffsetFor1DegMm = maxOffsetForAngleTolerance(W, safeAngle, 1.0);
  const maxOffsetFor1_5DegMm = maxOffsetForAngleTolerance(W, safeAngle, 1.5);

  const totalBladeSpanMm = L * 2;
  const singleClampSpanMm = Math.max(10, maxOffsetFor1DegMm * 2);
  const recommendedReclampsForBlade =
    L <= maxOffsetFor1DegMm ? 1 : Math.ceil(totalBladeSpanMm / singleClampSpanMm);

  const absDrop = Math.abs(angleDeltaDeg);
  const severity = absDrop <= 1.0 ? 'minimal' : absDrop <= 2.5 ? 'moderate' : 'severe';

  return {
    setAngleDeg: safeAngle,
    pivotToEdgeMm: W,
    offsetMm: L,
    pivotHeightMm,
    slantDistanceMm,
    actualAngleDeg,
    angleDeltaDeg,
    bevelWideningFactor,
    bevelWideningPct,
    centerBevelWidthMm,
    offsetBevelWidthMm,
    maxOffsetFor1DegMm,
    maxOffsetFor1_5DegMm,
    recommendedReclampsForBlade,
    severity,
  };
}

/**
 * Generate an offset falloff profile table across multiple horizontal offsets L (mm).
 *
 * @param {number} setAngleDeg
 * @param {number} pivotToEdgeMm
 * @param {number[]} [offsetsMm=[0, 25, 50, 75, 100, 125, 150]]
 */
export function buildOffsetProfileTable(
  setAngleDeg,
  pivotToEdgeMm,
  offsetsMm = [0, 25, 50, 75, 100, 125, 150]
) {
  return offsetsMm.map((L) => {
    const r = calculateBevelError(setAngleDeg, pivotToEdgeMm, L);
    return {
      offsetMm: L,
      slantDistanceMm: Number(r.slantDistanceMm.toFixed(2)),
      actualAngleDeg: Number(r.actualAngleDeg.toFixed(2)),
      angleDeltaDeg: Number(r.angleDeltaDeg.toFixed(2)),
      wideningFactor: Number(r.bevelWideningFactor.toFixed(2)),
    };
  });
}
