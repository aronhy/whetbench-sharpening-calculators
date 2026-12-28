/**
 * WhetBench (https://whetbench.com) — Universal 7-Standard Grit Converter & Stone Progression Gap Checker
 * Live interactive tool: https://whetbench.com/calculators/grit-conversion-calculator/
 *
 * Calibrated to ISO 8486 (FEPA-F), ISO 6344 (FEPA-P), JIS R6001 (Japanese waterstone curve),
 * ANSI B74.18 (CAMI), Venev Industrial Diamonds GOST micron bands, and ASTM E11 / US Mesh.
 */

import fs from 'node:fs';

const gritDataset = JSON.parse(
  fs.readFileSync(new URL('../data/grit-scales.json', import.meta.url), 'utf8')
);

export const GRIT_STANDARDS = gritDataset.standards;
export const CALIBRATION_CURVES = gritDataset.calibrationCurves;
export const VENEV_BANDS = gritDataset.venevBands;
export const GRIT_REFERENCE_TABLE = gritDataset.referenceTable;
export const GAP_RATIO_THRESHOLD = gritDataset.progressionGapThresholdRatio;

/**
 * Convert a grit rating from any of the 7 supported standards into physical mean particle size in microns (µm)
 * using piecewise log-log interpolation.
 *
 * @param {'micron'|'fepa_f'|'fepa_p'|'jis'|'ansi'|'venev'|'us_mesh'} standard
 * @param {number} value
 * @returns {number} Mean particle diameter in microns (µm), clamped to [0.1, 300]
 */
export function gritToMicrons(standard, value) {
  if (!Number.isFinite(value) || value <= 0) return 15;
  if (standard === 'micron') {
    return Math.min(300, Math.max(0.1, value));
  }
  const curve = CALIBRATION_CURVES[standard];
  if (!curve) {
    throw new Error(`Unsupported grit standard: "${standard}"`);
  }

  if (value <= curve[0][0]) {
    const [g0, m0] = curve[0];
    const [g1, m1] = curve[1];
    const slope = (Math.log(m1) - Math.log(m0)) / (Math.log(g1) - Math.log(g0));
    const est = Math.exp(Math.log(m0) + slope * (Math.log(value) - Math.log(g0)));
    return Math.min(300, Math.max(m0, est));
  }

  const last = curve.length - 1;
  if (value >= curve[last][0]) {
    const [g0, m0] = curve[last - 1];
    const [g1, m1] = curve[last];
    const slope = (Math.log(m1) - Math.log(m0)) / (Math.log(g1) - Math.log(g0));
    const est = Math.exp(Math.log(m1) + slope * (Math.log(value) - Math.log(g1)));
    return Math.max(0.1, Math.min(m1, est));
  }

  for (let i = 0; i < last; i++) {
    const [g0, m0] = curve[i];
    const [g1, m1] = curve[i + 1];
    if (value >= g0 && value <= g1) {
      const t = (Math.log(value) - Math.log(g0)) / (Math.log(g1) - Math.log(g0));
      return Math.exp(Math.log(m0) + t * (Math.log(m1) - Math.log(m0)));
    }
  }
  return curve[last][1];
}

/**
 * Convert physical particle size in microns (µm) back to a target grit standard.
 *
 * @param {'micron'|'fepa_f'|'fepa_p'|'jis'|'ansi'|'venev'|'us_mesh'} standard
 * @param {number} microns
 */
export function micronsToGrit(standard, microns) {
  const m = Math.min(300, Math.max(0.1, microns));
  if (standard === 'micron') {
    const formatted =
      m >= 10
        ? m.toFixed(1).replace(/\.0$/, '')
        : m >= 1
          ? m.toFixed(2).replace(/0$/, '').replace(/\.0$/, '')
          : m.toFixed(2).replace(/0$/, '');
    return {
      standard: 'micron',
      value: m,
      display: `${formatted} µm`,
      inSpec: true,
    };
  }

  const curve = CALIBRATION_CURVES[standard];
  if (!curve) {
    throw new Error(`Unsupported grit standard: "${standard}"`);
  }

  const maxM = curve[0][1];
  const minM = curve[curve.length - 1][1];

  if (m > maxM * 1.18) {
    return {
      standard,
      value: null,
      display: `< ${curve[0][0]} (Coarser than spec)`,
      inSpec: false,
      note: 'Coarser than standard published range',
    };
  }
  if (m < minM * 0.85) {
    return {
      standard,
      value: null,
      display: `> ${curve[curve.length - 1][0]} (Emulsion / Strop)`,
      inSpec: false,
      note: 'Finer than stone spec — use diamond emulsion/paste',
    };
  }

  let grit;
  if (m >= maxM) {
    grit = curve[0][0];
  } else if (m <= minM) {
    grit = curve[curve.length - 1][0];
  } else {
    grit = curve[curve.length - 1][0];
    for (let i = 0; i < curve.length - 1; i++) {
      const [g0, m0] = curve[i];
      const [g1, m1] = curve[i + 1];
      if (m <= m0 && m >= m1) {
        const t = (Math.log(m) - Math.log(m0)) / (Math.log(m1) - Math.log(m0));
        grit = Math.exp(Math.log(g0) + t * (Math.log(g1) - Math.log(g0)));
        break;
      }
    }
  }

  const rounded = grit >= 1000 ? Math.round(grit / 10) * 10 : Math.round(grit);

  if (standard === 'venev') {
    let nearest = VENEV_BANDS[0];
    let bestDist = Infinity;
    for (const band of VENEV_BANDS) {
      const d = Math.abs(Math.log(band.midMicron) - Math.log(m));
      if (d < bestDist) {
        bestDist = d;
        nearest = band;
      }
    }
    return {
      standard: 'venev',
      value: rounded,
      display: `F${rounded} (Nearest: F${nearest.fepa} · ${nearest.gost})`,
      inSpec: true,
      note: nearest.binder,
    };
  }

  const prefix =
    standard === 'fepa_f' ? 'F' : standard === 'fepa_p' ? 'P' : standard === 'jis' ? '#' : '';
  const suffix = standard === 'us_mesh' ? ' mesh' : '';

  return {
    standard,
    value: rounded,
    display: `${prefix}${rounded.toLocaleString('en-US')}${suffix}`,
    inSpec: true,
  };
}

/**
 * Convert a single input standard + value simultaneously across all 7 standards.
 *
 * @param {'micron'|'fepa_f'|'fepa_p'|'jis'|'ansi'|'venev'|'us_mesh'} sourceStandard
 * @param {number} inputValue
 */
export function convertAllGritStandards(sourceStandard, inputValue) {
  const microns = gritToMicrons(sourceStandard, inputValue);
  const results = {};
  for (const meta of GRIT_STANDARDS) {
    results[meta.id] = micronsToGrit(meta.id, microns);
  }
  const stage =
    microns > 50
      ? 'Coarse Repair & Reprofiling (> 50 µm)'
      : microns > 15
        ? 'Edge Setting & Bevel Shaping (15–50 µm)'
        : microns > 4
          ? 'Refining & Working Keenness (4–15 µm)'
          : microns >= 1
            ? 'Fine Polishing & Push-Cut Finish (1–4 µm)'
            : 'Sub-Micron Diamond Emulsion / Strop (< 1 µm)';
  return { microns, stage, results };
}

/**
 * Analyze a multi-stone sharpening sequence across mixed standards and flag consecutive
 * steps where micron particle diameter jumps by more than 2.5x.
 *
 * @param {{ label: string, standard: string, gritValue: number }[]} stones
 */
export function analyzeStoneProgression(stones) {
  let gapCount = 0;
  let reverseCount = 0;
  let maxRatio = 1;

  const steps = stones.map((stone, idx) => {
    const microns = gritToMicrons(stone.standard, stone.gritValue);
    if (idx === 0) {
      return {
        index: idx,
        label: stone.label,
        standard: stone.standard,
        gritValue: stone.gritValue,
        microns,
        ratioFromPrev: null,
        status: 'start',
        bridgeMicron: null,
        bridgeSuggestion: null,
      };
    }

    const prevMicrons = gritToMicrons(stones[idx - 1].standard, stones[idx - 1].gritValue);
    const ratio = prevMicrons / microns;
    if (ratio > maxRatio) maxRatio = ratio;

    if (ratio < 1.0) {
      reverseCount++;
      return {
        index: idx,
        label: stone.label,
        standard: stone.standard,
        gritValue: stone.gritValue,
        microns,
        ratioFromPrev: Number(ratio.toFixed(2)),
        status: 'reverse_warning',
        bridgeMicron: null,
        bridgeSuggestion:
          'This stone is coarser than the previous stone—reorder from coarse (µm) to fine (µm).',
      };
    }

    if (ratio > GAP_RATIO_THRESHOLD) {
      gapCount++;
      const bridgeMicron = Number(Math.sqrt(prevMicrons * microns).toFixed(1));
      const fepaBridge = micronsToGrit('fepa_f', bridgeMicron).display;
      const jisBridge = micronsToGrit('jis', bridgeMicron).display;
      return {
        index: idx,
        label: stone.label,
        standard: stone.standard,
        gritValue: stone.gritValue,
        microns,
        ratioFromPrev: Number(ratio.toFixed(2)),
        status: 'gap_warning',
        bridgeMicron,
        bridgeSuggestion: `Jump exceeds 2.5× — add a ~${bridgeMicron} µm bridge stone (${fepaBridge} / JIS ${jisBridge}) or spend 2× longer erasing coarse scratches.`,
      };
    }

    const status = ratio <= 2.0 ? 'ideal' : 'acceptable';
    return {
      index: idx,
      label: stone.label,
      standard: stone.standard,
      gritValue: stone.gritValue,
      microns,
      ratioFromPrev: Number(ratio.toFixed(2)),
      status,
      bridgeMicron: null,
      bridgeSuggestion: null,
    };
  });

  let overallStatus = 'clean';
  let summaryText = `All ${steps.length} stones step down smoothly (max jump ${maxRatio.toFixed(2)}× ≤ 2.5×). Coarse scratches will clear reliably without over-grinding.`;

  if (reverseCount > 0) {
    overallStatus = 'gaps_detected';
    summaryText = `Out-of-order progression detected (${reverseCount} step goes coarser). Order stones from largest micron to smallest micron.`;
  } else if (gapCount > 0) {
    overallStatus = 'gaps_detected';
    summaryText = `${gapCount} step jump${gapCount > 1 ? 's' : ''} exceed 2.5× microns (peak ${maxRatio.toFixed(2)}×). Expect lingering deep scratches unless you insert a bridge stone or double your stroke count.`;
  } else if (maxRatio > 2.0) {
    overallStatus = 'caution';
    summaryText = `Solid progression with zero >2.5× jumps (peak ${maxRatio.toFixed(2)}×). Give the ${maxRatio.toFixed(2)}× step a few extra alternating passes to wipe prior grooves completely.`;
  }

  return {
    steps,
    gapCount,
    reverseCount,
    maxRatio: Number(maxRatio.toFixed(2)),
    overallStatus,
    summaryText,
  };
}
