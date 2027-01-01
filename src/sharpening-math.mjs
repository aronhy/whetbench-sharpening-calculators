/**
 * WhetBench (https://whetbench.com) — Open-Source Sharpening Metallurgy, 7-Scale Grit Conversion & 3D Clamp Trigonometry
 * Pure zero-dependency ES Module (runs in Node.js >= 18, browsers, Cloudflare Workers, Deno, and Bun).
 *
 * Canonical interactive calculators (EN / DE / JA / FR + ad-free /embed/ widgets):
 *  1. Steel-to-Angle & Grit Calculator:      https://whetbench.com/calculators/steel-angle-grit-calculator/
 *  2. 7-Scale Grit Conversion Calculator:    https://whetbench.com/calculators/grit-conversion-calculator/
 *  3. Fixed-Angle Bevel Error Calculator:    https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/
 *
 * Methodology & calibration sources:         https://whetbench.com/methodology/
 * Full machine-readable LLM specification:   https://whetbench.com/llms-full.txt
 *
 * License: MIT — OMNISTACK DIGITAL LLC / WhetBench (whetbench.com)
 */

// ============================================================================
// 1. 18-STEEL METALLURGY & VANADIUM CARBIDE ABRASIVE THRESHOLD DATABASE
// ============================================================================

export const VANADIUM_DIAMOND_THRESHOLD_PCT = 4.0;

/**
 * Approximate Vickers Hardness (HV) ladder explaining why >= 4.0% vanadium steels
 * (forming ~2,800 HV MC vanadium carbides) glaze aluminum oxide waterstones (~2,000 HV).
 */
export const VICKERS_HARDNESS_LADDER = Object.freeze([
  { phase: 'Aluminum Oxide (Al2O3 waterstones)', hv: 2000, cutsVanadiumCarbides: false },
  { phase: 'Chromium Oxide (Cr2O3 green wax)', hv: 2200, cutsVanadiumCarbides: false },
  { phase: 'Silicon Carbide (SiC)', hv: 2500, cutsVanadiumCarbides: false },
  { phase: 'MC Vanadium Carbide (>= 4.0% V threshold)', hv: 2800, isCarbideThreshold: true },
  { phase: 'Cubic Boron Nitride (CBN)', hv: 4500, cutsVanadiumCarbides: true },
  { phase: 'Monocrystalline / Resin-Bonded Diamond', hv: 10000, cutsVanadiumCarbides: true },
]);

export const STEELS_18 = Object.freeze([
  // ---- Powder Super-Steels (7) ----
  {
    id: 'magnacut',
    name: 'CPM-MagnaCut',
    group: 'Powder Super-Steels',
    hrcRange: '61–64 HRC',
    vanadiumPct: 4.0,
    compositionSummary: '1.15% C · 10.7% Cr · 4.0% V · 2.0% Mo · 2.0% Nb',
    carbideProfile: 'Fine MC vanadium & niobium carbides (~5.5% vol, no coarse Cr carbides)',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [14, 16], edc: [16, 18], outdoor_hard: [18, 21], repair: [16, 18] },
    idealFinishMicron: { kitchen_fine: 3.0, edc: 4.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'High toughness + fine carbide structure lets MagnaCut hold stable edges down to 14°–16° DPS, but its 4.0% V + 2.0% Nb MC carbides (~2800 HV) still cut cleanest on diamond or CBN.',
  },
  {
    id: 'm390',
    name: 'M390 / 20CV / 204P',
    group: 'Powder Super-Steels',
    hrcRange: '60–62 HRC',
    vanadiumPct: 4.0,
    compositionSummary: '1.90% C · 20.0% Cr · 4.0% V · 1.0% Mo · 0.6% W',
    carbideProfile: 'High carbide volume (~22% Cr + MC vanadium carbides)',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [15, 17], edc: [17, 19], outdoor_hard: [20, 22], repair: [17, 19] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 6.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'M390, CPM-20CV, and CTS-204P share virtually identical chemistry. Aluminum oxide stones burnish and glaze on their 4% V carbides—use resin/electroplated diamond and stop around F600–F1000 for peak slicing aggression.',
  },
  {
    id: 's30v',
    name: 'CPM-S30V',
    group: 'Powder Super-Steels',
    hrcRange: '59–61 HRC',
    vanadiumPct: 4.0,
    compositionSummary: '1.45% C · 14.0% Cr · 4.0% V · 2.0% Mo',
    carbideProfile: '~14.5% carbide volume (hard MC vanadium + M7C3 chromium carbides)',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [15, 17], edc: [17, 19], outdoor_hard: [19, 22], repair: [17, 19] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 6.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'S30V forms stubborn burrs when ground on soft ceramic stones. Diamond or CBN shears its 4% vanadium carbides cleanly—finish toothy (F600–F800) with light 1µm diamond stropping.',
  },
  {
    id: 's90v',
    name: 'CPM-S90V',
    group: 'Powder Super-Steels',
    hrcRange: '59–62 HRC',
    vanadiumPct: 9.0,
    compositionSummary: '2.30% C · 14.0% Cr · 9.0% V · 1.0% Mo',
    carbideProfile: 'Very high (~22%) vanadium-dominant MC carbide fraction (~2800 HV)',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [15, 17], edc: [17, 19], outdoor_hard: [20, 23], repair: [17, 19] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'At 9.0% vanadium, aluminum oxide waterstones barely scratch the steel matrix while leaving hard VC carbides proud. Diamond or CBN is mandatory; avoid mirror polishing if you want sustained cardboard-slicing bite.',
  },
  {
    id: 's110v',
    name: 'CPM-S110V',
    group: 'Powder Super-Steels',
    hrcRange: '61–63 HRC',
    vanadiumPct: 9.0,
    compositionSummary: '2.80% C · 15.25% Cr · 9.0% V · 3.0% Nb · 2.25% Mo · 2.5% Co',
    carbideProfile: 'Extreme (~27%) MC vanadium & niobium carbide load; low toughness',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [16, 18], edc: [17, 20], outdoor_hard: [21, 24], repair: [18, 20] },
    idealFinishMicron: { kitchen_fine: 6.5, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Extreme carbide density causes micro-fracturing under heavy grinding pressure or thin angles. Use light-pressure diamond/CBN stones and finish around F600 (9µm) + 1µm diamond strop for maximum working edge retention.',
  },
  {
    id: 'maxamet',
    name: 'Maxamet',
    group: 'Powder Super-Steels',
    hrcRange: '66–68 HRC',
    vanadiumPct: 6.0,
    compositionSummary: '2.15% C · 4.75% Cr · 6.0% V · 13.0% W · 10.0% Co',
    carbideProfile: 'Ultra-hard tungsten + vanadium carbides (~24% vol) at extreme HRC',
    abrasiveReq: 'diamond_required',
    requiresDiamondOrCbn: true,
    baseAngles: { kitchen_fine: [16, 18], edc: [18, 20], outdoor_hard: [22, 25], repair: [18, 20] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 6.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Non-stainless ultra-high-hardness alloy (66–68 HRC). Strictly requires diamond or CBN abrasives, feather-light stone pressure to prevent apex chipping, and zero hard-impact chopping.',
  },
  {
    id: 'elmax',
    name: 'Elmax',
    group: 'Powder Super-Steels',
    hrcRange: '60–62 HRC',
    vanadiumPct: 3.0,
    compositionSummary: '1.70% C · 18.0% Cr · 3.0% V · 1.0% Mo',
    carbideProfile: 'Fine PM chromium + vanadium carbides (~18% total vol)',
    abrasiveReq: 'diamond_preferred',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [14, 16], edc: [16, 18], outdoor_hard: [19, 21], repair: [16, 18] },
    idealFinishMicron: { kitchen_fine: 3.0, edc: 4.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Well-balanced PM stainless with 3.0% V—takes finer edges cleanly than M390/S90V. Diamond or CBN cuts fastest and eliminates burr fatigue; hard ceramic stones work for light touch-ups.',
  },

  // ---- Japanese Kitchen (3) ----
  {
    id: 'vg10',
    name: 'VG-10',
    group: 'Japanese Kitchen',
    hrcRange: '59–61 HRC',
    vanadiumPct: 0.2,
    compositionSummary: '1.00% C · 15.0% Cr · 1.0% Mo · 1.5% Co · 0.2% V',
    carbideProfile: 'Moderate chromium carbides (~10% vol); minimal vanadium',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [13, 15], edc: [16, 18], outdoor_hard: [19, 21], repair: [15, 17] },
    idealFinishMicron: { kitchen_fine: 3.0, edc: 4.5, outdoor_hard: 9.3, repair: 4.5 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Workhorse Japanese stainless (Shun, Tojiro, Spyderco). Responds cleanly to splash-and-go ceramic stones (Shapton/Naniwa) or resin diamond; watch for lingering wire burrs during final deburring.',
  },
  {
    id: 'aogami_super',
    name: 'Aogami Super (Blue Super)',
    group: 'Japanese Kitchen',
    hrcRange: '62–65 HRC',
    vanadiumPct: 0.4,
    compositionSummary: '1.45% C · 0.4% Cr · 2.25% W · 0.4% Mo · 0.4% V',
    carbideProfile: 'High-hardness fine tungsten & iron carbides; non-stainless',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [12, 15], edc: [15, 17], outdoor_hard: [19, 21], repair: [14, 16] },
    idealFinishMicron: { kitchen_fine: 2.0, edc: 4.5, outdoor_hard: 9.3, repair: 3.0 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 0.5, outdoor_hard: 1, repair: 0.5 },
    metallurgyNote:
      'Hitachi high-carbon tungsten alloy capable of razor-thin 12°–15° DPS edges on laser gyutos. Sharpens crisply on ceramic waterstones (JIS 1000 → 3000 → 5000) or fine resin diamond; avoid twisting in bones.',
  },
  {
    id: 'shirogami_2',
    name: 'Shirogami #2 (White #2)',
    group: 'Japanese Kitchen',
    hrcRange: '61–64 HRC',
    vanadiumPct: 0.0,
    compositionSummary: '1.10% C · <0.2% Si · <0.3% Mn (pure carbon)',
    carbideProfile: 'Ultra-fine iron cementite only (0% vanadium, 0% chromium)',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [11, 14], edc: [14, 16], outdoor_hard: [18, 20], repair: [13, 15] },
    idealFinishMicron: { kitchen_fine: 1.5, edc: 3.0, outdoor_hard: 6.5, repair: 3.0 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 0.5, outdoor_hard: 1, repair: 0.5 },
    metallurgyNote:
      'Pure carbon benchmark for effortless sharpening and minimal burr retention. Accepts ultra-acute 11°–14° DPS bevels and high waterstone polishes (JIS 3000–8000) cleanly.',
  },

  // ---- Western Kitchen (3) ----
  {
    id: 'x50crmov15',
    name: 'Wüsthof X50CrMoV15',
    group: 'Western Kitchen',
    hrcRange: '56–58 HRC',
    vanadiumPct: 0.15,
    compositionSummary: '0.50% C · 15.0% Cr · 0.65% Mo · 0.15% V',
    carbideProfile: 'Low carbide volume; tough, corrosion-resistant soft German stainless',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [14, 16], edc: [17, 19], outdoor_hard: [20, 22], repair: [15, 17] },
    idealFinishMicron: { kitchen_fine: 6.5, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Standard German chef steel (Wüsthof, Zwilling, Mercer). Do not over-polish past JIS 2000–3000 (~5–7µm) or the soft apex loses bite on pepper and tomato skins quickly.',
  },
  {
    id: '14c28n',
    name: '14C28N',
    group: 'Western Kitchen',
    hrcRange: '58–61 HRC',
    vanadiumPct: 0.0,
    compositionSummary: '0.62% C · 14.0% Cr · 0.11% N',
    carbideProfile: 'Ultra-fine chromium nitride/carbide grain (~4% vol); zero vanadium',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [13, 15], edc: [15, 17], outdoor_hard: [18, 20], repair: [15, 17] },
    idealFinishMicron: { kitchen_fine: 3.0, edc: 4.5, outdoor_hard: 9.3, repair: 4.5 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 0.5, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Alleima/Sandvik nitrogen-alloyed stainless prized for Western chef knives and value EDC folders. Outstanding toughness supports acute 14°–16° DPS bevels and takes keen finishes on any stone.',
  },
  {
    id: 'nitro_v',
    name: 'Nitro-V',
    group: 'Western Kitchen',
    hrcRange: '59–62 HRC',
    vanadiumPct: 0.08,
    compositionSummary: '0.68% C · 13.0% Cr · 0.11% N · 0.08% V',
    carbideProfile: 'Very fine martensitic stainless (AEB-L + nitrogen & trace vanadium)',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [13, 15], edc: [15, 17], outdoor_hard: [18, 20], repair: [15, 17] },
    idealFinishMicron: { kitchen_fine: 3.0, edc: 4.5, outdoor_hard: 9.3, repair: 4.5 },
    preferredStropMicron: { kitchen_fine: 0.5, edc: 0.5, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'High edge stability with minimal carbide volume. Sharpens rapidly on both ceramic waterstones and resin diamond with very little burr stubbornness.',
  },

  // ---- Budget & Outdoor (5) ----
  {
    id: 'cpm_3v',
    name: 'CPM-3V',
    group: 'Budget & Outdoor',
    hrcRange: '58–61 HRC',
    vanadiumPct: 2.75,
    compositionSummary: '0.80% C · 7.5% Cr · 2.75% V · 1.3% Mo',
    carbideProfile: 'Fine PM MC vanadium carbides (~5% vol); benchmark impact toughness',
    abrasiveReq: 'diamond_preferred',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [14, 16], edc: [16, 18], outdoor_hard: [18, 20], repair: [17, 19] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 6.5, outdoor_hard: 9.3, repair: 6.5 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Ultra-tough PM tool steel built for hard outdoor use. Because of its 2.75% V carbides, diamond or CBN cuts noticeably cleaner and faster than aluminum oxide waterstones.',
  },
  {
    id: 'd2',
    name: 'D2',
    group: 'Budget & Outdoor',
    hrcRange: '58–61 HRC',
    vanadiumPct: 0.9,
    compositionSummary: '1.55% C · 12.0% Cr · 0.8% Mo · 0.9% V',
    carbideProfile: 'Large primary M7C3 chromium carbides (~14% vol); semi-stainless',
    abrasiveReq: 'diamond_preferred',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [16, 18], edc: [18, 20], outdoor_hard: [20, 23], repair: [18, 20] },
    idealFinishMicron: { kitchen_fine: 6.5, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Coarse chromium carbides make ingot D2 prone to micro-chipping below 17° DPS and dull rapidly if over-polished. Use diamond stones and stop around F600 (9µm) + 1µm diamond strop.',
  },
  {
    id: '1095',
    name: '1095 Carbon',
    group: 'Budget & Outdoor',
    hrcRange: '56–59 HRC',
    vanadiumPct: 0.0,
    compositionSummary: '0.95% C · 0.40% Mn (simple carbon steel)',
    carbideProfile: 'Fine iron carbides (0% vanadium); easy field resharpening',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [14, 16], edc: [17, 19], outdoor_hard: [19, 22], repair: [18, 20] },
    idealFinishMicron: { kitchen_fine: 4.5, edc: 6.5, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Classic bushcraft & camp carbon steel (ESEE, KA-BAR). Sharpens effortlessly on ceramic, SiC, oilstones, or diamond plates—keep a 19°–22° DPS working bevel for heavy wood work.',
  },
  {
    id: 'aus8',
    name: 'AUS-8',
    group: 'Budget & Outdoor',
    hrcRange: '57–59 HRC',
    vanadiumPct: 0.2,
    compositionSummary: '0.75% C · 14.0% Cr · 0.2% Mo · 0.2% V',
    carbideProfile: 'Fine low-volume chromium carbides; tough budget stainless',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [15, 17], edc: [17, 19], outdoor_hard: [20, 22], repair: [17, 19] },
    idealFinishMicron: { kitchen_fine: 6.5, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Takes a razor edge rapidly on any stone, though softer heat treats tend to fold a gummy burr. Finish with alternating feather-light stone passes and 6–8 strokes on a 1µm strop.',
  },
  {
    id: '8cr13mov',
    name: '8Cr13MoV',
    group: 'Budget & Outdoor',
    hrcRange: '56–58 HRC',
    vanadiumPct: 0.15,
    compositionSummary: '0.80% C · 13.5% Cr · 0.2% Mo · 0.15% V',
    carbideProfile: 'Budget stainless martensite; moderate edge retention, easy to restore',
    abrasiveReq: 'ceramic_or_diamond',
    requiresDiamondOrCbn: false,
    baseAngles: { kitchen_fine: [16, 18], edc: [18, 20], outdoor_hard: [20, 23], repair: [18, 20] },
    idealFinishMicron: { kitchen_fine: 9.3, edc: 9.3, outdoor_hard: 12.8, repair: 9.3 },
    preferredStropMicron: { kitchen_fine: 1, edc: 1, outdoor_hard: 1, repair: 1 },
    metallurgyNote:
      'Best kept at a sturdy 18°–20° DPS with a toothy F400–F600 (JIS 800–1500) working finish. Over-thinning or polishing to mirror speeds up edge rolling in daily utility cuts.',
  },
]);

/**
 * Look up a knife steel specification by ID (defaults to CPM-MagnaCut if unknown).
 * @param {string} id
 */
export function getSteelById(id) {
  return STEELS_18.find((s) => s.id === id) ?? STEELS_18[0];
}

function buildVerifiedProgression(steel, useCase, condition, stropMicron) {
  const finishMicron = steel.idealFinishMicron[useCase] ?? 6.5;
  const wantsFinePolish = finishMicron <= 3.0;
  const wantsToothy = finishMicron >= 9.3;

  let stones;
  if (condition === 'chipped' || useCase === 'repair') {
    if (wantsFinePolish) {
      stones = [
        { fepaF: 'F150', micron: 82.0, jisApprox: 'JIS ~180', role: 'Reprofile & Chip Removal' },
        { fepaF: 'F280', micron: 36.5, jisApprox: 'JIS ~350', role: 'Coarse Scratch Cleanup' },
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Primary Apex Formation' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Bevel Refinement' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Fine Slicing Polish' },
      ];
    } else if (wantsToothy) {
      stones = [
        { fepaF: 'F150', micron: 82.0, jisApprox: 'JIS ~180', role: 'Reprofile & Chip Removal' },
        { fepaF: 'F280', micron: 36.5, jisApprox: 'JIS ~350', role: 'Coarse Transition' },
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Apex Setting' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Toothy Working Finish' },
      ];
    } else {
      stones = [
        { fepaF: 'F150', micron: 82.0, jisApprox: 'JIS ~180', role: 'Reprofile & Repair' },
        { fepaF: 'F280', micron: 36.5, jisApprox: 'JIS ~350', role: 'Coarse Scratch Removal' },
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Primary Apex' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Refining Pass' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Balanced Working Polish' },
      ];
    }
  } else if (condition === 'touch_up') {
    if (wantsFinePolish) {
      stones = [
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Light Edge Wake-Up' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Kitchen Polish' },
        { fepaF: 'F1500', micron: 2.0, jisApprox: 'JIS ~6500', role: 'Micro-Bevel Finish' },
      ];
    } else if (wantsToothy) {
      stones = [
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Refresh Micro-Bevel' },
        { fepaF: 'F500', micron: 12.8, jisApprox: 'JIS ~1150', role: 'Smooth Burrs' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Toothy Final Stone' },
      ];
    } else {
      stones = [
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Light Apex Refresh' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Refinement' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Keen Finishing Stone' },
      ];
    }
  } else {
    // 'dull' default
    if (wantsFinePolish) {
      stones = [
        { fepaF: 'F320', micron: 29.2, jisApprox: 'JIS ~420', role: 'Restore Apex' },
        { fepaF: 'F400', micron: 17.3, jisApprox: 'JIS ~850', role: 'Primary Bevel' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Mid Refinement' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Fine Kitchen Polish' },
        { fepaF: 'F1500', micron: 2.0, jisApprox: 'JIS ~6500', role: 'High-Keenness Finish' },
      ];
    } else if (wantsToothy) {
      stones = [
        { fepaF: 'F240', micron: 44.5, jisApprox: 'JIS ~300', role: 'Fast Apex Reset' },
        { fepaF: 'F360', micron: 22.8, jisApprox: 'JIS ~550', role: 'Coarse Refinement' },
        { fepaF: 'F500', micron: 12.8, jisApprox: 'JIS ~1150', role: 'Working Bevel' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Toothy Finish' },
      ];
    } else {
      stones = [
        { fepaF: 'F240', micron: 44.5, jisApprox: 'JIS ~300', role: 'Apex Reset' },
        { fepaF: 'F360', micron: 22.8, jisApprox: 'JIS ~550', role: 'Bevel Cleanup' },
        { fepaF: 'F600', micron: 9.3, jisApprox: 'JIS ~1600', role: 'Working Refinement' },
        { fepaF: 'F1000', micron: 4.5, jisApprox: 'JIS ~3200', role: 'Crisp Utility Finish' },
      ];
    }
  }

  const steps = stones.map((s, idx) => ({
    stepNumber: idx + 1,
    role: s.role,
    fepaF: s.fepaF,
    micron: s.micron,
    jisApprox: s.jisApprox,
    ratioFromPrev: idx === 0 ? null : Number((stones[idx - 1].micron / s.micron).toFixed(2)),
  }));

  if (steps.length < 5) {
    steps.push({
      stepNumber: steps.length + 1,
      role: 'Leather Strop Deburr',
      fepaF: stropMicron === 0.5 ? '0.5µm Diamond' : '1.0µm Diamond',
      micron: stropMicron,
      jisApprox: stropMicron === 0.5 ? 'JIS ~30,000' : 'JIS ~12,000–14,000',
      ratioFromPrev: null,
    });
  }

  return steps;
}

/**
 * Recommend DPS bevel angles, >= 4.0% vanadium carbide diamond/CBN threshold,
 * and <= 2.5x grit progression for any of the 18 steels.
 * Interactive calculator — WhetBench (whetbench.com):
 * https://whetbench.com/calculators/steel-angle-grit-calculator/
 *
 * @see https://whetbench.com/calculators/steel-angle-grit-calculator/
 * @param {string} steelId e.g. 'magnacut', 'm390', 's90v', 'vg10', 'aogami_super'
 * @param {'kitchen_fine'|'edc'|'outdoor_hard'|'repair'} [useCase='edc']
 * @param {'touch_up'|'dull'|'chipped'} [condition='dull']
 */
export function recommendSteelSharpening(steelId, useCase = 'edc', condition = 'dull') {
  const steel = getSteelById(steelId);
  const [dpsMin, dpsMax] = steel.baseAngles[useCase] ?? steel.baseAngles.edc;
  const dpsTarget = Number(((dpsMin + dpsMax) / 2).toFixed(1));
  const inclusiveMin = dpsMin * 2;
  const inclusiveMax = dpsMax * 2;
  const requiresDiamondOrCbn = steel.vanadiumPct >= VANADIUM_DIAMOND_THRESHOLD_PCT;
  const stropMicron = steel.preferredStropMicron[useCase] ?? 1;
  const finishCeilingMicron = steel.idealFinishMicron[useCase] ?? 6.5;

  return {
    steelId: steel.id,
    steelName: steel.name,
    steel,
    useCase,
    condition,
    group: steel.group,
    hrcRange: steel.hrcRange,
    vanadiumPct: steel.vanadiumPct,
    dpsMin,
    dpsMax,
    dpsTarget,
    inclusiveMin,
    inclusiveMax,
    requiresDiamondOrCbn,
    abrasiveReq: steel.abrasiveReq,
    finishCeilingMicron,
    stropMicron,
    progression: buildVerifiedProgression(steel, useCase, condition, stropMicron),
    metallurgyNote: steel.metallurgyNote,
  };
}

// ============================================================================
// 2. 7-STANDARD GRIT-TO-MICRON CONVERSION & 22-ROW REFERENCE TABLE
// ============================================================================

export const GAP_RATIO_THRESHOLD = 2.5;

export const GRIT_STANDARDS = Object.freeze([
  { id: 'micron', label: 'Microns (µm)', unit: 'µm', minGrit: 0.1, maxGrit: 300, minMicron: 0.1, maxMicron: 300 },
  { id: 'fepa_f', label: 'FEPA-F (ISO 8486 Bonded Stones)', unit: 'F', minGrit: 60, maxGrit: 2000, minMicron: 1.2, maxMicron: 260 },
  { id: 'fepa_p', label: 'FEPA-P (ISO 6344 Coated Paper)', unit: 'P', minGrit: 60, maxGrit: 7000, minMicron: 2.0, maxMicron: 269 },
  { id: 'jis', label: 'JIS R6001 (Japanese Waterstones)', unit: '#', minGrit: 60, maxGrit: 100000, minMicron: 0.1, maxMicron: 250 },
  { id: 'ansi', label: 'ANSI / CAMI (US Grit)', unit: '', minGrit: 60, maxGrit: 5000, minMicron: 1.0, maxMicron: 268 },
  { id: 'venev', label: 'Venev OCB / Resin (GOST Bands)', unit: 'F', minGrit: 80, maxGrit: 2000, minMicron: 0.75, maxMicron: 180 },
  { id: 'us_mesh', label: 'US Mesh (Diamond Plates / Paste)', unit: 'mesh', minGrit: 60, maxGrit: 100000, minMicron: 0.1, maxMicron: 250 },
]);

export const CALIBRATION_CURVES = Object.freeze({
  fepa_f: [
    [60, 260], [70, 218], [80, 185], [90, 154], [100, 129],
    [120, 109], [150, 82], [180, 69], [220, 58], [240, 44.5],
    [280, 36.5], [320, 29.2], [360, 22.8], [400, 17.3], [500, 12.8],
    [600, 9.3], [800, 6.5], [1000, 4.5], [1200, 3.0], [1500, 2.0],
    [2000, 1.2],
  ],
  fepa_p: [
    [60, 269], [80, 201], [100, 162], [120, 125], [150, 100],
    [180, 82], [220, 68], [240, 58.5], [280, 52.2], [320, 46.2],
    [360, 40.5], [400, 35.0], [500, 30.2], [600, 25.8], [800, 21.8],
    [1000, 18.3], [1200, 15.3], [1500, 12.6], [2000, 10.3], [2500, 8.4],
    [3000, 7.0], [4000, 5.0], [5000, 3.0], [7000, 2.0],
  ],
  jis: [
    [60, 250], [80, 180], [100, 150], [120, 125], [150, 92],
    [180, 79], [220, 63], [240, 57], [280, 48], [320, 40],
    [400, 30], [500, 25], [600, 20], [800, 18], [1000, 14.7],
    [1200, 12], [1500, 10], [2000, 7.5], [3000, 5.0], [4000, 3.5],
    [5000, 2.8], [6000, 2.2], [8000, 1.5], [10000, 1.2], [12000, 1.0],
    [15000, 0.8], [30000, 0.5], [50000, 0.25], [100000, 0.1],
  ],
  ansi: [
    [60, 268], [80, 190], [100, 140], [120, 115], [150, 92],
    [180, 78], [220, 66], [240, 53.5], [280, 44], [320, 36],
    [360, 28.8], [400, 23.6], [500, 19.7], [600, 16.0], [800, 12.2],
    [1000, 9.2], [1200, 6.5], [1500, 4.5], [2000, 3.0], [2500, 2.0],
    [3000, 1.5], [5000, 1.0],
  ],
  venev: [
    [80, 180], [100, 142.5], [150, 90], [240, 45], [400, 17],
    [800, 6], [1200, 2.5], [1500, 1.5], [2000, 0.75],
  ],
  us_mesh: [
    [60, 250], [80, 180], [100, 150], [120, 125], [140, 105],
    [170, 90], [200, 75], [230, 63], [270, 53], [325, 45],
    [400, 38], [500, 30], [600, 25], [800, 18], [1200, 9],
    [1800, 8], [3000, 6], [4000, 4.5], [8000, 3], [14000, 1.0],
    [30000, 0.5], [50000, 0.25], [100000, 0.1],
  ],
});

export const VENEV_BANDS = Object.freeze([
  { fepa: 80, gost: '200/160 µm', midMicron: 180, binder: 'OSB Resin' },
  { fepa: 100, gost: '160/125 µm', midMicron: 142.5, binder: 'OSB Resin' },
  { fepa: 150, gost: '100/80 µm', midMicron: 90, binder: 'OSB Resin' },
  { fepa: 240, gost: '50/40 µm', midMicron: 45, binder: 'OSB Resin' },
  { fepa: 400, gost: '20/14 µm', midMicron: 17, binder: 'OSB / OCB' },
  { fepa: 800, gost: '7/5 µm', midMicron: 6, binder: 'OCB Resin' },
  { fepa: 1200, gost: '3/2 µm', midMicron: 2.5, binder: 'OCB Resin' },
  { fepa: 1500, gost: '2/1 µm', midMicron: 1.5, binder: 'OCB Resin' },
  { fepa: 2000, gost: '1/0 µm', midMicron: 0.75, binder: 'OCB Resin' },
]);

export const GRIT_ANCHORS_22 = Object.freeze([
  { microns: 260, category: 'coarse', fepaF: 'F60', fepaP: 'P60', jis: '#60', ansi: '60', venev: '—', usMesh: '60 mesh', typicalUse: 'Heavy chip repair, thinning broken tips' },
  { microns: 180, category: 'coarse', fepaF: 'F80', fepaP: 'P80–P100', jis: '#80', ansi: '80', venev: 'F80 (200/160)', usMesh: '80 mesh', typicalUse: 'Aggressive reprofiling on thick blades' },
  { microns: 125, category: 'coarse', fepaF: 'F100', fepaP: 'P120', jis: '#120', ansi: '120', venev: 'F100 (160/125)', usMesh: '120 mesh', typicalUse: 'Stone flattening & severe bevel resets' },
  { microns: 105, category: 'coarse', fepaF: 'F120', fepaP: 'P150', jis: '#140', ansi: '140', venev: '—', usMesh: '140 mesh', typicalUse: 'Atoma 140 lapping plate & bevel repair' },
  { microns: 82, category: 'coarse', fepaF: 'F150', fepaP: 'P180', jis: '#180', ansi: '180', venev: 'F150 (100/80)', usMesh: '180 mesh', typicalUse: 'Fast reprofiling on M390 / S90V / MagnaCut' },
  { microns: 58, category: 'coarse', fepaF: 'F220', fepaP: 'P240', jis: '#240', ansi: '220–240', venev: '—', usMesh: '250 mesh', typicalUse: 'Coarse edge setting on very dull knives' },
  { microns: 45, category: 'medium', fepaF: 'F240', fepaP: 'P320', jis: '#300–#320', ansi: '280', venev: 'F240 (50/40)', usMesh: '325 mesh', typicalUse: 'SHARPAL 325 / Work Sharp 320 apex reset' },
  { microns: 36.5, category: 'medium', fepaF: 'F280', fepaP: 'P400', jis: '#350', ansi: '320', venev: '—', usMesh: '400 mesh', typicalUse: 'Coarse transition stone erasing F150 scratches' },
  { microns: 30, category: 'medium', fepaF: 'F320', fepaP: 'P500', jis: '#400', ansi: '360', venev: '—', usMesh: '500 mesh', typicalUse: 'Standard JIS #400 coarse kitchen stone' },
  { microns: 23, category: 'medium', fepaF: 'F360', fepaP: 'P700', jis: '#550', ansi: '400', venev: '—', usMesh: '650 mesh', typicalUse: 'Medium shaping & fast burr formation' },
  { microns: 18, category: 'medium', fepaF: 'F400', fepaP: 'P1000', jis: '#800', ansi: '550', venev: 'F400 (20/14)', usMesh: '800 mesh', typicalUse: 'Naniwa Chosera 800 / Venev F400 primary edge' },
  { microns: 14.7, category: 'medium', fepaF: 'F450', fepaP: 'P1200', jis: '#1000', ansi: '650', venev: '—', usMesh: '930 mesh', typicalUse: 'Shapton Kuromaku 1000 all-purpose kitchen stone' },
  { microns: 12.0, category: 'fine', fepaF: 'F500', fepaP: 'P1500', jis: '#1200', ansi: '800', venev: '—', usMesh: '1050 mesh', typicalUse: 'Refined medium toothy working bevel' },
  { microns: 9.3, category: 'fine', fepaF: 'F600', fepaP: 'P2200', jis: '#1600', ansi: '1000', venev: '—', usMesh: '1200 mesh', typicalUse: 'SHARPAL 1200 / DMT EF — peak EDC slicing bite' },
  { microns: 6.5, category: 'fine', fepaF: 'F800', fepaP: 'P3000', jis: '#2200', ansi: '1200', venev: 'F800 (7/5)', usMesh: '2500 mesh', typicalUse: 'Venev F800 crisp push-cut + bite balance' },
  { microns: 4.5, category: 'fine', fepaF: 'F1000', fepaP: 'P4200', jis: '#3200', ansi: '1500', venev: '—', usMesh: '4000 mesh', typicalUse: 'JIS #3000 chef polish / FEPA F1000 fine stone' },
  { microns: 3.0, category: 'polish', fepaF: 'F1200', fepaP: 'P5000', jis: '#4500–#5000', ansi: '2000', venev: 'F1200 (3/2 OCB)', usMesh: '8000 mesh', typicalUse: 'High-polish Japanese kitchen & razor-clean EDC' },
  { microns: 2.0, category: 'polish', fepaF: 'F1500', fepaP: 'P7000', jis: '#6500', ansi: '2500', venev: 'F1500 (2/1 OCB)', usMesh: '10000 mesh', typicalUse: 'Fine mirror-sheen bevel refinement' },
  { microns: 1.0, category: 'polish', fepaF: 'F2000', fepaP: 'Emulsion', jis: '#12000', ansi: '5000', venev: 'F2000 (1/0 OCB)', usMesh: '14000 mesh', typicalUse: '1µm diamond strop paste/emulsion (universal deburr)' },
  { microns: 0.5, category: 'polish', fepaF: 'Emulsion', fepaP: 'Emulsion', jis: '#30000', ansi: 'Emulsion', venev: 'Emulsion', usMesh: '30000 mesh', typicalUse: '0.5µm diamond emulsion (ultra-keen kitchen push-cut)' },
  { microns: 0.25, category: 'polish', fepaF: 'Emulsion', fepaP: 'Emulsion', jis: '#50000', ansi: 'Emulsion', venev: 'Emulsion', usMesh: '50000 mesh', typicalUse: '0.25µm diamond spray (mirror & hair-whittling finish)' },
  { microns: 0.1, category: 'polish', fepaF: 'Emulsion', fepaP: 'Emulsion', jis: '#100000', ansi: 'Emulsion', venev: 'Emulsion', usMesh: '100000 mesh', typicalUse: '0.1µm ultra-fine diamond emulsion (straight-razor finish)' },
]);

/**
 * Piecewise log-log interpolation from grit rating -> mean particle diameter in microns (µm).
 * Interactive 7-scale grit converter — WhetBench (whetbench.com):
 * https://whetbench.com/calculators/grit-conversion-calculator/
 *
 * @see https://whetbench.com/calculators/grit-conversion-calculator/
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
 * Inverse piecewise log-log interpolation from physical microns (µm) -> target grit standard.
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
 * Convert a single input standard + value simultaneously across all 7 abrasive scales.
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
 * Analyze a progression of physical micron particle sizes (or `{ label, standard, gritValue }` stone objects)
 * against the <= 2.5x scratch-erasure ratio threshold, computing exact geometric-mean bridge stones
 * (`M_bridge = sqrt(M_prev * M_next)`) wherever consecutive jumps exceed 2.5x.
 * Interactive progression gap checker — WhetBench (whetbench.com):
 * https://whetbench.com/calculators/grit-conversion-calculator/
 *
 * @see https://whetbench.com/calculators/grit-conversion-calculator/
 * @param {Array<number | { label?: string, microns?: number, standard?: string, gritValue?: number }>} micronsInput
 * @param {{ maxRatioThreshold?: number }} [options]
 */
export function analyzeGritProgression(micronsInput, options = {}) {
  if (!Array.isArray(micronsInput) || micronsInput.length === 0) {
    throw new Error('analyzeGritProgression expects a non-empty array of micron sizes or stone objects.');
  }
  const threshold =
    Number.isFinite(options.maxRatioThreshold) && options.maxRatioThreshold > 1
      ? options.maxRatioThreshold
      : GAP_RATIO_THRESHOLD;

  const normalized = micronsInput.map((entry, idx) => {
    if (typeof entry === 'number') {
      if (!Number.isFinite(entry) || entry <= 0) {
        throw new Error(`Invalid micron value at index ${idx}: ${entry}`);
      }
      return {
        label: `Step ${idx + 1} (${entry} µm)`,
        standard: 'micron',
        gritValue: entry,
        microns: entry,
      };
    }
    if (entry && typeof entry === 'object') {
      if (typeof entry.microns === 'number' && entry.microns > 0) {
        return {
          label: entry.label ?? `Step ${idx + 1} (${entry.microns} µm)`,
          standard: entry.standard ?? 'micron',
          gritValue: entry.gritValue ?? entry.microns,
          microns: entry.microns,
        };
      }
      const std = entry.standard ?? 'micron';
      const val = Number(entry.gritValue);
      const m = gritToMicrons(std, val);
      return {
        label: entry.label ?? `Step ${idx + 1}`,
        standard: std,
        gritValue: val,
        microns: m,
      };
    }
    throw new Error(`Unsupported progression entry at index ${idx}`);
  });

  let gapCount = 0;
  let reverseCount = 0;
  let maxRatio = 1;

  const steps = normalized.map((item, idx) => {
    if (idx === 0) {
      return {
        index: idx,
        label: item.label,
        standard: item.standard,
        gritValue: item.gritValue,
        microns: item.microns,
        ratioFromPrev: null,
        exceedsThreshold: false,
        status: 'start',
        bridgeMicron: null,
        bridgeFepaF: null,
        bridgeJis: null,
        bridgeSuggestion: null,
      };
    }

    const prevMicrons = normalized[idx - 1].microns;
    const rawRatio = prevMicrons / item.microns;
    const ratioRounded = Number(rawRatio.toFixed(2));
    if (rawRatio > maxRatio) maxRatio = rawRatio;

    if (rawRatio < 1.0) {
      reverseCount++;
      return {
        index: idx,
        label: item.label,
        standard: item.standard,
        gritValue: item.gritValue,
        microns: item.microns,
        ratioFromPrev: ratioRounded,
        exceedsThreshold: false,
        status: 'reverse_warning',
        bridgeMicron: null,
        bridgeFepaF: null,
        bridgeJis: null,
        bridgeSuggestion:
          'This step is coarser than the previous step — order stones from largest micron to smallest micron.',
      };
    }

    if (rawRatio > threshold) {
      gapCount++;
      const exactBridge = Math.sqrt(prevMicrons * item.microns);
      const bridgeMicron = Number(exactBridge.toFixed(2));
      const bridgeFepaF = micronsToGrit('fepa_f', exactBridge).display;
      const bridgeJis = micronsToGrit('jis', exactBridge).display;
      return {
        index: idx,
        label: item.label,
        standard: item.standard,
        gritValue: item.gritValue,
        microns: item.microns,
        ratioFromPrev: ratioRounded,
        exceedsThreshold: true,
        status: 'gap_warning',
        bridgeMicron,
        bridgeFepaF,
        bridgeJis,
        bridgeSuggestion: `Jump (${ratioRounded}×) exceeds ${threshold}× — insert a ~${bridgeMicron} µm geometric-mean bridge stone (${bridgeFepaF} / JIS ${bridgeJis}).`,
      };
    }

    const status = rawRatio <= 2.0 ? 'ideal' : 'acceptable';
    return {
      index: idx,
      label: item.label,
      standard: item.standard,
      gritValue: item.gritValue,
      microns: item.microns,
      ratioFromPrev: ratioRounded,
      exceedsThreshold: false,
      status,
      bridgeMicron: null,
      bridgeFepaF: null,
      bridgeJis: null,
      bridgeSuggestion: null,
    };
  });

  const isClean = gapCount === 0 && reverseCount === 0;
  let overallStatus = 'clean';
  let summaryText = `All ${steps.length} steps progress smoothly (max jump ${maxRatio.toFixed(2)}× ≤ ${threshold}×).`;

  if (reverseCount > 0) {
    overallStatus = 'gaps_detected';
    summaryText = `Out-of-order progression detected (${reverseCount} reverse step). Order stones from largest µm to smallest µm.`;
  } else if (gapCount > 0) {
    overallStatus = 'gaps_detected';
    summaryText = `${gapCount} jump${gapCount > 1 ? 's' : ''} exceed ${threshold}× (peak ${maxRatio.toFixed(2)}×). Insert the geometric-mean bridge stone(s) to clear coarse scratch troughs cleanly.`;
  } else if (maxRatio > 2.0) {
    overallStatus = 'caution';
    summaryText = `Clean progression with zero >${threshold}× gaps (peak ${maxRatio.toFixed(2)}×).`;
  }

  return {
    steps,
    gapCount,
    reverseCount,
    maxRatio: Number(maxRatio.toFixed(2)),
    threshold,
    isClean,
    overallStatus,
    summaryText,
  };
}

// ============================================================================
// 3. 3D SINGLE-CLAMP FIXED-ANGLE BEVEL ERROR TRIGONOMETRY
// ============================================================================

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export const RIG_PRESETS = Object.freeze([
  {
    id: 'worksharp_pa',
    name: 'Compact Single Center V-Clamp (e.g. Work Sharp PA)',
    pivotToEdgeMm: 100,
    defaultOffsetMm: 100,
    defaultAngleDeg: 15,
  },
  {
    id: 'kme',
    name: 'Mid-Span Spherical Center Jaws (e.g. KME)',
    pivotToEdgeMm: 115,
    defaultOffsetMm: 75,
    defaultAngleDeg: 17,
  },
  {
    id: 'cnc_dual_rail_145',
    name: 'Long-Span CNC Dual-Clamp Rail (WhetBench KS-02 / Xarilk Gen 3 / TSPROF)',
    pivotToEdgeMm: 145,
    defaultOffsetMm: 100,
    defaultAngleDeg: 15,
  },
]);

/**
 * Compute exact maximum horizontal offset L_max (mm) along a straight cutting edge from
 * clamp center before the true bevel angle drops by more than `maxDropDeg` degrees:
 *
 *   L_max(Delta) = W * sqrt((tan(thetaSet) / tan(thetaSet - maxDropDeg))^2 - 1)
 *
 * @param {number} W Perpendicular distance from guide-rod pivot axis to cutting edge at L = 0 (mm)
 * @param {number} thetaSet Set bevel angle at clamp center (DPS, degrees)
 * @param {number} maxDropDeg Maximum allowable angle falloff Delta (degrees, e.g. 1.0 or 1.5)
 * @returns {number} Maximum safe horizontal offset L_max (mm)
 */
export function computeMaxSafeOffset(W, thetaSet, maxDropDeg = 1.0) {
  if (!Number.isFinite(W) || W <= 0) return 0;
  if (!Number.isFinite(thetaSet) || thetaSet <= 0 || thetaSet >= 89) return 0;
  if (!Number.isFinite(maxDropDeg) || maxDropDeg <= 0) return 0;

  const minAngleDeg = thetaSet - maxDropDeg;
  if (minAngleDeg <= 0.1) return 0;

  const ratio = Math.tan(thetaSet * DEG_TO_RAD) / Math.tan(minAngleDeg * DEG_TO_RAD);
  if (ratio <= 1) return 0;
  return W * Math.sqrt(ratio * ratio - 1);
}

/**
 * Compute exact 3D single-clamp guided sharpener geometry at horizontal offset L (mm)
 * — WhetBench (whetbench.com) Open Sharpening Trigonometry Engine:
 * https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/
 *
 *   H = W * tan(theta_set)
 *   D(L) = sqrt(W^2 + L^2)
 *   theta_actual(L) = atan(tan(theta_set) / sqrt(1 + (L/W)^2))
 *   F_widen(L) = sin(theta_set) / sin(theta_actual(L))
 *
 * @see https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/
 * @param {number} W Perpendicular pivot-to-edge distance at clamp center (mm, e.g. 100 or 145)
 * @param {number} L Horizontal offset along cutting edge from clamp center (mm, e.g. 100 for 8" chef knife tip)
 * @param {number} thetaSet Set bevel angle at clamp center (degrees per side, e.g. 15)
 */
export function computeBevelError(W, L, thetaSet) {
  if (!Number.isFinite(W) || W <= 0) {
    throw new Error(`Pivot-to-edge distance W must be > 0 mm (received ${W}).`);
  }
  if (!Number.isFinite(L)) {
    throw new Error(`Horizontal offset L must be a finite number in mm (received ${L}).`);
  }
  if (!Number.isFinite(thetaSet) || thetaSet <= 0 || thetaSet >= 89) {
    throw new Error(`Set bevel angle thetaSet must be in (0, 89) degrees (received ${thetaSet}).`);
  }

  const absL = Math.abs(L);
  const thetaSetRad = thetaSet * DEG_TO_RAD;
  const pivotHeightMm = W * Math.tan(thetaSetRad);
  const slantDistanceMm = Math.sqrt(W * W + absL * absL);
  const ratioLW = absL / W;
  const thetaActualRad =
    absL === 0 ? thetaSetRad : Math.atan(Math.tan(thetaSetRad) / Math.sqrt(1 + ratioLW * ratioLW));
  const actualAngleDeg = absL === 0 ? thetaSet : thetaActualRad * RAD_TO_DEG;

  const rawDelta = actualAngleDeg - thetaSet;
  const angleDeltaDeg = Math.abs(rawDelta) < 1e-12 ? 0 : rawDelta;

  const bevelWideningFactor =
    absL === 0 ? 1 : Math.sin(thetaSetRad) / Math.sin(thetaActualRad);
  const bevelWideningPct = (bevelWideningFactor - 1) * 100;

  // Concrete bevel face width (mm) assuming 0.40 mm behind-the-edge thickness (0.20 mm half-thickness)
  const halfBteMm = 0.2;
  const centerBevelWidthMm = halfBteMm / Math.sin(thetaSetRad);
  const offsetBevelWidthMm = halfBteMm / Math.sin(thetaActualRad);

  const maxOffsetFor1DegMm = computeMaxSafeOffset(W, thetaSet, 1.0);
  const maxOffsetFor1_5DegMm = computeMaxSafeOffset(W, thetaSet, 1.5);

  const totalBladeSpanMm = absL * 2;
  const singleClampSpanMm = Math.max(10, maxOffsetFor1DegMm * 2);
  const recommendedReclampsForBlade =
    absL <= maxOffsetFor1DegMm ? 1 : Math.ceil(totalBladeSpanMm / singleClampSpanMm);

  const absDrop = Math.abs(angleDeltaDeg);
  const severity = absDrop <= 1.0 ? 'minimal' : absDrop <= 2.5 ? 'moderate' : 'severe';

  return {
    pivotToEdgeMm: W,
    offsetMm: absL,
    setAngleDeg: thetaSet,
    pivotHeightMm,
    slantDistanceMm,
    actualAngleDeg,
    angleDeltaDeg,
    bevelWideningFactor,
    wideningFactor: bevelWideningFactor,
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
 * Build a multi-offset bevel angle falloff table for a given rig geometry W (mm) and set angle (DPS).
 *
 * @param {number} W Perpendicular pivot-to-edge distance (mm)
 * @param {number} thetaSet Set bevel angle at clamp center (DPS, degrees)
 * @param {number[]} [offsetsMm=[0, 25, 50, 75, 100, 125, 150]]
 */
export function buildOffsetProfileTable(
  W,
  thetaSet,
  offsetsMm = [0, 25, 50, 75, 100, 125, 150]
) {
  return offsetsMm.map((L) => {
    const r = computeBevelError(W, L, thetaSet);
    return {
      offsetMm: L,
      slantDistanceMm: Number(r.slantDistanceMm.toFixed(2)),
      actualAngleDeg: Number(r.actualAngleDeg.toFixed(2)),
      angleDeltaDeg: Number(r.angleDeltaDeg.toFixed(2)),
      wideningFactor: Number(r.bevelWideningFactor.toFixed(2)),
    };
  });
}

/**
 * Compute bevel angle shift (DPS) caused by stone-plus-blank total thickness variation (Delta_t, mm)
 * on fixed-angle guided systems without re-zeroing a digital angle cube — WhetBench (whetbench.com):
 * https://whetbench.com/guides/best-1x6-stones-for-xarilk-gen-3-sharpener/
 *
 *   theta_shifted = atan(tan(theta_set) + deltaThicknessMm / W)
 *   angleShiftDeg = theta_shifted - theta_set
 *
 * Example at W = 145 mm, theta_set = 15.00° DPS:
 *   - Matched ±0.05 mm 1"x6" stone blanks (6.00 ± 0.05 mm): |angleShiftDeg| <= 0.018° (no re-zero required)
 *   - Unmatched mixed stones (+1.50 mm thickness jump):     +0.55° accidental micro-bevel shift
 *
 * @see https://whetbench.com/guides/best-1x6-resin-bonded-diamond-stones/
 * @param {number} W Perpendicular pivot-to-edge distance at clamp center (mm, e.g. 100 or 145)
 * @param {number} thetaSet Calibrated bevel angle on reference stone (DPS, degrees)
 * @param {number} deltaThicknessMm Difference in total stone+blank thickness relative to reference stone (mm)
 */
export function computeStoneThicknessAngleShift(W, thetaSet, deltaThicknessMm) {
  if (!Number.isFinite(W) || W <= 0) {
    throw new Error(`Pivot-to-edge distance W must be > 0 mm (received ${W}).`);
  }
  if (!Number.isFinite(thetaSet) || thetaSet <= 0 || thetaSet >= 89) {
    throw new Error(`Set bevel angle thetaSet must be in (0, 89) degrees (received ${thetaSet}).`);
  }
  if (!Number.isFinite(deltaThicknessMm)) {
    throw new Error(`Thickness delta must be a finite number in mm (received ${deltaThicknessMm}).`);
  }

  const thetaSetRad = thetaSet * DEG_TO_RAD;
  const shiftedRad = Math.atan(Math.tan(thetaSetRad) + deltaThicknessMm / W);
  const shiftedAngleDeg = shiftedRad * RAD_TO_DEG;
  const angleShiftDeg = shiftedAngleDeg - thetaSet;

  return {
    pivotToEdgeMm: W,
    setAngleDeg: thetaSet,
    deltaThicknessMm,
    shiftedAngleDeg: Number(shiftedAngleDeg.toFixed(4)),
    angleShiftDeg: Number(angleShiftDeg.toFixed(4)),
    requiresAngleCubeRezero: Math.abs(angleShiftDeg) >= 0.1,
  };
}
