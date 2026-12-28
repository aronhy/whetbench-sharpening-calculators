/**
 * WhetBench (https://whetbench.com) — Open-Source Sharpening Calculators & Metallurgy Datasets
 *
 * Barrel export combining:
 *   1. Universal 7-Standard Grit Converter & 2.5x Stone Progression Gap Checker
 *   2. Clamped Fixed-Angle 3D True-Bevel Error Trigonometry Engine
 *   3. 18-Steel Metallurgy & DPS Angle Recommender
 */

import fs from 'node:fs';

export * from './grit-converter.js';
export * from './bevel-geometry.js';

const steelDataset = JSON.parse(
  fs.readFileSync(new URL('../data/steels-18.json', import.meta.url), 'utf8')
);

export const STEELS = steelDataset.steels;
export const VANADIUM_DIAMOND_THRESHOLD_PCT = steelDataset.vanadiumDiamondThresholdPct;
export const VICKERS_HARDNESS_REFERENCE_HV = steelDataset.vickersHardnessReferenceHV;

/**
 * Look up one of the 18 knife steels by id (defaults to CPM-MagnaCut if not found).
 *
 * @param {string} id
 */
export function getSteelById(id) {
  return STEELS.find((s) => s.id === id) ?? STEELS[0];
}

/**
 * Recommend DPS bevel angles, abrasive hardness requirement, and stropping micron
 * for a given blade steel and cutting use-case.
 *
 * @param {string} steelId e.g. 'magnacut', 'm390', 's90v', 'vg10', 'aogami_super'
 * @param {'kitchen_fine'|'edc'|'outdoor_hard'|'repair'} [useCase='edc']
 */
export function recommendSteelAngles(steelId, useCase = 'edc') {
  const steel = getSteelById(steelId);
  const [dpsMin, dpsMax] = steel.baseAngles[useCase] || steel.baseAngles.edc;
  const dpsTarget = Number(((dpsMin + dpsMax) / 2).toFixed(1));
  const stropMicron = steel.preferredStropMicron[useCase] ?? 1;
  const finishCeilingMicron = steel.idealFinishMicron[useCase] ?? 6.5;

  return {
    steelId: steel.id,
    steelName: steel.name,
    group: steel.group,
    hrcRange: steel.hrcRange,
    vanadiumPct: steel.vanadiumPct,
    useCase,
    dpsMin,
    dpsMax,
    dpsTarget,
    inclusiveMin: dpsMin * 2,
    inclusiveMax: dpsMax * 2,
    requiresDiamondOrCbn: steel.vanadiumPct >= VANADIUM_DIAMOND_THRESHOLD_PCT,
    abrasiveReq: steel.abrasiveReq,
    finishCeilingMicron,
    stropMicron,
    metallurgyNote: steel.metallurgyNote,
  };
}
