# WhetBench Sharpening Calculators — Open-Source Grit Conversion, Steel Metallurgy & 3D Bevel Trigonometry

**WhetBench ([whetbench.com](https://whetbench.com))** publishes free, zero-ad precision knife sharpening calculators, unified abrasive particle reference tables, and spec-verified guided sharpening hardware guides.

This open-source ES module & JSON dataset repository contains the exact mathematical equations, piecewise log-log grit calibration curves, and 18-steel carbide datasets powering our 3 live web calculators so sharpeners, makerspaces, woodworking guilds, and developers can verify every formula or reuse them in scripts and spreadsheets.

---

## Live Interactive Calculators on WhetBench (`https://whetbench.com`)

| Calculator | Engineering Scope | Live Web Tool | Clean Embed Widget (`<iframe>`) |
| :--- | :--- | :--- | :--- |
| **Steel-to-Angle & Grit Recommender** | Matches 18 real knife steels (MagnaCut, M390, S90V, Maxamet, VG-10, Aogami Super, X50CrMoV15) to DPS bevel angles, `>= 4.0%` vanadium carbide diamond warnings, and 4-to-5-step grit progressions | [whetbench.com/calculators/steel-angle-grit-calculator/](https://whetbench.com/calculators/steel-angle-grit-calculator/) | [whetbench.com/embed/steel-angle-grit-calculator/](https://whetbench.com/embed/steel-angle-grit-calculator/) |
| **Universal 7-Scale Grit Converter & Gap Checker** | Bidirectional micron-anchored conversion across Microns, FEPA-F, FEPA-P, JIS R6001, ANSI/CAMI, Venev OCB, and US Mesh + automatic `> 2.5×` jump gap detection | [whetbench.com/calculators/grit-conversion-calculator/](https://whetbench.com/calculators/grit-conversion-calculator/) | [whetbench.com/embed/grit-conversion-calculator/](https://whetbench.com/embed/grit-conversion-calculator/) |
| **Fixed-Angle Clamp Bevel Error Calculator** | Exact 3D guide-rod trigonometry computing true tip/heel bevel angle drop, bevel widening factor, and `±1.0°` clamp repositioning zones across guided rigs | [whetbench.com/calculators/fixed-angle-bevel-error-calculator/](https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/) | [whetbench.com/embed/fixed-angle-bevel-error-calculator/](https://whetbench.com/embed/fixed-angle-bevel-error-calculator/) |

Full calibration & editorial methodology: **[https://whetbench.com/methodology/](https://whetbench.com/methodology/)**

---

## Core Mathematical & Metallurgical Formulas

### 1. 3D Single-Clamp Fixed-Angle Bevel Error Trigonometry (`src/bevel-geometry.js`)

On any single-pivot clamped guided sharpener (Work Sharp Precision Adjust, KME, Xarilk Gen 3, TSPROF, WhetBench KS-02), the guide rod forms a 3D right triangle from the central pivot post of vertical height $H$ above the blade plane out to the cutting edge:

1. **Pivot Height at Clamp Center ($L = 0$):**
   $$H = W \cdot \tan(\theta_{\text{set}})$$
2. **Horizontal Slant Reach at Offset $L$ Along a Straight Cutting Edge:**
   $$D(L) = \sqrt{W^2 + L^2}$$
3. **True Bevel Angle at Tip/Heel Offset $L$:**
   $$\theta_{\text{actual}}(L) = \arctan\left(\frac{H}{\sqrt{W^2 + L^2}}\right) = \arctan\left(\frac{\tan(\theta_{\text{set}})}{\sqrt{1 + (L/W)^2}}\right)$$
4. **Bevel Face Widening Multiplier (Constant Behind-the-Edge Thickness):**
   $$F_{\text{widen}}(L) = \frac{\sin(\theta_{\text{set}})}{\sin(\theta_{\text{actual}}(L))}$$
5. **Maximum Safe Horizontal Offset Within Angle Tolerance $\Delta$:**
   $$L_{\max}(\Delta) = W \cdot \sqrt{\left(\frac{\tan(\theta_{\text{set}})}{\tan(\theta_{\text{set}} - \Delta)}\right)^2 - 1}$$

#### Verified 8-Inch Chef Knife Benchmark ($L = 100\text{ mm}$, $\theta_{\text{set}} = 15.00^\circ\text{ DPS}$)

| Guided Rig Geometry | Pivot-to-Edge $W$ | Pivot Height $H$ | Slant Reach $D$ | True Tip Angle $\theta_{\text{actual}}$ | Angle Drop $\Delta\theta$ | Bevel Widening | Safe $\pm 1.0^\circ$ Zone |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Compact Single V-Clamp (e.g. Work Sharp PA) | `100 mm` | `26.79 mm` | `141.42 mm` | **`10.73°`** | **`-4.27°`** | **`1.39× (+39%)`** | `±39 mm` |
| Mid-Span Center Jaws (e.g. KME) | `115 mm` | `30.81 mm` | `152.40 mm` | **`11.43°`** | **`-3.57°`** | **`1.31× (+31%)`** | `±45 mm` |
| Long-Span CNC Dual-Clamp Rail (`W = 145 mm`) | `145 mm` | `38.85 mm` | `176.14 mm` | **`12.44°`** | **`-2.56°`** | **`1.20× (+20%)`** | `±57 mm` |

---

### 2. Multi-Standard Grit-to-Micron Interpolation & 2.5× Progression Rule (`src/grit-converter.js`)

Raw grit numbers across international standards cannot be compared directly:
- **FEPA F1000** (ISO 8486 bonded stone standard) = **`4.5 µm`** mean particle size (~JIS `#3200` fine polish).
- **JIS R6001 #1000** (Japanese waterstone standard) = **`14.7 µm`** mean particle size (~FEPA `F450` medium edge-setting).
- That is a **`3.27×` (~`3.3×`)** physical abrasive diameter gap at the exact same `"1000"` label.

Between consecutive calibration points $(G_0, M_0)$ and $(G_1, M_1)$ in `data/grit-scales.json`, conversions use **piecewise log-log interpolation**:

$$t = \frac{\ln(G) - \ln(G_0)}{\ln(G_1) - \ln(G_0)}, \qquad M = \exp\Big(\ln(M_0) + t \cdot \big(\ln(M_1) - \ln(M_0)\big)\Big)$$

**The 2.5× Scratch-Erasure Progression Rule:**
When consecutive stones step down by more than $M_{i-1} / M_i > 2.5$, finer grains remove steel too slowly to clear the deepest coarse scratch troughs at the apex. `analyzeStoneProgression()` flags any ratio $> 2.5\times$ and computes the exact geometric-mean bridge stone:

$$M_{\text{bridge}} = \sqrt{M_{i-1} \cdot M_i}$$

---

### 3. Vanadium Carbide Vickers Hardness Threshold (`data/steels-18.json`)

| Abrasive / Carbide Phase | Approximate Vickers Hardness (HV) | Cuts `>= 4%` Vanadium Carbides Cleanly? |
| :--- | :---: | :--- |
| Aluminum Oxide ($\text{Al}_2\text{O}_3$ ceramic waterstones) | `~2,000 HV` | No — burnishes matrix & risks carbide tear-out |
| Green Chromium Oxide ($\text{Cr}_2\text{O}_3$ wax compound) | `~2,200 HV` | No — stalls on exposed MC vanadium carbides |
| Silicon Carbide ($\text{SiC}$) | `~2,500 HV` | Marginal on high-V powder steels; ideal for dressing resin stones |
| **MC Vanadium Carbides** (`>= 4.0% V` in MagnaCut, M390, S30V, S90V, S110V, Maxamet) | **`~2,800 HV`** | *(Target steel carbide hardness threshold)* |
| Cubic Boron Nitride (CBN) | `~4,500 HV` | **Yes** — shears MC carbides cleanly |
| Monocrystalline / Resin-Bonded Diamond | `~10,000 HV` | **Yes** — cleanly shears all steel matrices & carbides |

---

## Repository Structure

```text
whetbench-sharpening-calculators/
├── data/
│   ├── grit-scales.json       # 7-standard calibration curves, Venev GOST bands & 22-row reference table
│   └── steels-18.json         # 18 knife steels: HRC, % vanadium, DPS angles & strop micron targets
├── src/
│   ├── bevel-geometry.js      # 3D fixed-angle clamp trigonometry & offset profile generator
│   ├── grit-converter.js      # Bidirectional 7-scale grit/micron converter & >2.5x progression analyzer
│   └── index.js               # Unified ESM barrel + recommendSteelAngles() helper
├── test/
│   └── verify.mjs             # Zero-dependency Node.js self-test suite
├── LICENSE                    # MIT License
├── package.json
└── README.md
```

---

## Quick Start (Node.js >= 18, Zero Dependencies)

```js
import {
  gritToMicrons,
  convertAllGritStandards,
  analyzeStoneProgression,
  calculateBevelError,
  recommendSteelAngles,
} from './src/index.js';

// 1. Compare FEPA F1000 vs JIS #1000 in physical microns
console.log(gritToMicrons('fepa_f', 1000)); // 4.5 (µm)
console.log(gritToMicrons('jis', 1000));    // 14.7 (µm) -> 3.27x coarser!
console.log(convertAllGritStandards('fepa_f', 400));

// 2. Audit a 5-stone FEPA-F resin diamond progression for >2.5x gaps
const progression = analyzeStoneProgression([
  { label: 'F100 Coarse', standard: 'fepa_f', gritValue: 100 },
  { label: 'F240 Medium', standard: 'fepa_f', gritValue: 240 },
  { label: 'F400 Working', standard: 'fepa_f', gritValue: 400 },
  { label: 'F800 Fine', standard: 'fepa_f', gritValue: 800 },
  { label: 'F1500 Polish', standard: 'fepa_f', gritValue: 1500 },
]);
console.log(progression.summaryText);

// 3. Compute 3D tip bevel drop on an 8" chef knife (W = 100mm, L = 100mm, 15° DPS)
const bevel = calculateBevelError(15, 100, 100);
console.log(bevel.actualAngleDeg.toFixed(2));      // "10.73"
console.log(bevel.bevelWideningFactor.toFixed(2)); // "1.39"

// 4. Query metallurgy-backed angles for CPM-MagnaCut or M390
console.log(recommendSteelAngles('magnacut', 'edc'));
```

### Run Verification Suite

```bash
node test/verify.mjs
```

---

## License

Released under the [MIT License](./LICENSE) by **WhetBench ([https://whetbench.com](https://whetbench.com))** (`OMNISTACK DIGITAL LLC`).
