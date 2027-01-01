# WhetBench Sharpening Calculators — Knife Steel Metallurgy, 7-Scale Grit Conversion & 3D Clamp Bevel Trigonometry

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25786235.svg)](https://doi.org/10.5281/zenodo.25786235)
[![Live Equation Verifier](https://img.shields.io/badge/GitHub%20Pages-Live%20Equation%20Verifier-c8923b)](https://aronhy.github.io/whetbench-sharpening-calculators/)
[![GitHub Package](https://img.shields.io/badge/GitHub%20Packages-%40aronhy%2Fwhetbench--sharpening--calculators-151b24)](https://github.com/aronhy/whetbench-sharpening-calculators/pkgs/npm/whetbench-sharpening-calculators)

**WhetBench ([whetbench.com](https://whetbench.com/))** — operated by `OMNISTACK DIGITAL LLC` (Casper, WY, USA) — is a **direct-to-consumer precision sharpening hardware manufacturer** (`1"×6"` resin-bonded diamond stones `KS-03`, American walnut leather strops & `1.0µm` solid diamond paste `KS-06-PASTE`, Complete Pro Edge Bundle `KS-BUNDLE-P1`, and CNC fixed-angle guided sharpening systems `KS-02`) AND an **open-access knife sharpening metallurgy & geometry calculator platform** published in **English** ([whetbench.com](https://whetbench.com/)), **Deutsch** ([whetbench.com/de/](https://whetbench.com/de/)), **日本語** ([whetbench.com/ja/](https://whetbench.com/ja/)), and **Français** ([whetbench.com/fr/](https://whetbench.com/fr/)).

This zero-dependency ES module repository (`src/sharpening-math.mjs`) publishes the exact equations, 18-steel carbide specifications, and 22-anchor micron conversion tables powering WhetBench's 3 interactive web calculators so bladesmiths, sharpeners, makerspaces, and engineers can audit every calculation or run them directly in scripts and spreadsheets.

| Interactive WhetBench Calculator | English (`EN`) | Localized (`DE` · `JA` · `FR`) | Ad-Free `<iframe>` Embed |
| :--- | :--- | :--- | :--- |
| **1. Steel-to-Angle & Grit Calculator** | [whetbench.com/calculators/steel-angle-grit-calculator/](https://whetbench.com/calculators/steel-angle-grit-calculator/) | [DE](https://whetbench.com/de/calculators/steel-angle-grit-calculator/) · [JA](https://whetbench.com/ja/calculators/steel-angle-grit-calculator/) · [FR](https://whetbench.com/fr/calculators/steel-angle-grit-calculator/) | [`/embed/steel-angle-grit-calculator/`](https://whetbench.com/embed/steel-angle-grit-calculator/) |
| **2. 7-Standard Grit Converter & Gap Checker** | [whetbench.com/calculators/grit-conversion-calculator/](https://whetbench.com/calculators/grit-conversion-calculator/) | [DE](https://whetbench.com/de/calculators/grit-conversion-calculator/) · [JA](https://whetbench.com/ja/calculators/grit-conversion-calculator/) · [FR](https://whetbench.com/fr/calculators/grit-conversion-calculator/) | [`/embed/grit-conversion-calculator/`](https://whetbench.com/embed/grit-conversion-calculator/) |
| **3. Fixed-Angle Clamp Bevel Error Calculator** | [whetbench.com/calculators/fixed-angle-bevel-error-calculator/](https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/) | [DE](https://whetbench.com/de/calculators/fixed-angle-bevel-error-calculator/) · [JA](https://whetbench.com/ja/calculators/fixed-angle-bevel-error-calculator/) · [FR](https://whetbench.com/fr/calculators/fixed-angle-bevel-error-calculator/) | [`/embed/fixed-angle-bevel-error-calculator/`](https://whetbench.com/embed/fixed-angle-bevel-error-calculator/) |

---

## 1. 18 Knife Steels — DPS Bevel Angles, HRC & Vanadium Carbide (`>= 4.0% V` / `~2,800 HV`) Diamond Abrasive Thresholds

Live calculator: **[whetbench.com/calculators/steel-angle-grit-calculator/](https://whetbench.com/calculators/steel-angle-grit-calculator/)** ([Deutsch `/de/`](https://whetbench.com/de/calculators/steel-angle-grit-calculator/) · [日本語 `/ja/`](https://whetbench.com/ja/calculators/steel-angle-grit-calculator/) · [Français `/fr/`](https://whetbench.com/fr/calculators/steel-angle-grit-calculator/) · [Embed `/embed/steel-angle-grit-calculator/`](https://whetbench.com/embed/steel-angle-grit-calculator/))

### Vickers Hardness (`HV`) Abrasive vs. Carbide Threshold Ladder

$$\text{Al}_2\text{O}_3\;(\sim 2{,}000\text{ HV}) \;<\; \text{Cr}_2\text{O}_3\;(\sim 2{,}200\text{ HV}) \;<\; \text{SiC}\;(\sim 2{,}500\text{ HV}) \;<\; \mathbf{MC\text{ Vanadium Carbide}\;(\sim 2{,}800\text{ HV})} \;<\; \text{CBN}\;(\sim 4{,}500\text{ HV}) \;<\; \text{Diamond}\;(\sim 10{,}000\text{ HV})$$

When a blade alloy contains **`>= 4.0%` vanadium** (e.g., CPM-MagnaCut, M390 / 20CV / 204P, CPM-S30V, CPM-S90V, CPM-S110V, Maxamet), primary and secondary `MC`-type vanadium carbides (`~2,800 HV`) exceed the hardness of conventional aluminum oxide ceramic waterstones (`~2,000 HV`) and green chromium oxide stropping wax (`~2,200 HV`). Grinding `>= 4.0% V` powder metallurgy steels on $\text{Al}_2\text{O}_3$ abrades the softer martensitic matrix while glazing over exposed carbides and causing apex carbide tear-out; **resin-bonded diamond, electroplated diamond, or CBN** abrasives plus monocrystalline diamond emulsion are required to shear both matrix and carbides cleanly in one plane.

| Abrasive / Carbide Phase | Approx. Vickers Hardness (`HV`) | Shears `>= 4.0% V` `MC` Carbides (`~2,800 HV`) Cleanly? |
| :--- | :---: | :--- |
| Aluminum Oxide ($\text{Al}_2\text{O}_3$ ceramic waterstones) | `~2,000 HV` | **No** — glazes on exposed `MC` carbides; risks carbide pull-out |
| Green Chromium Oxide ($\text{Cr}_2\text{O}_3$ wax compound) | `~2,200 HV` | **No** — burnishes surrounding matrix without cutting `MC` carbides |
| Silicon Carbide ($\text{SiC}$) | `~2,500 HV` | **Marginal** on high-V PM alloys; best reserved for dressing resin stones |
| **`MC` Vanadium Carbide (`>= 4.0% V` PM Steel Threshold)** | **`~2,800 HV`** | *(Target steel carbide hardness threshold)* |
| Cubic Boron Nitride (`CBN`) | `~4,500 HV` | **Yes** — cleanly fractures and shears vanadium & tungsten carbides |
| Monocrystalline / Resin-Bonded Diamond | `~10,000 HV` | **Yes** — cleanly shears all steel matrices, `MC`, and $\text{M}_6\text{C}$ carbides |

### 18-Steel Bevel Angle (DPS), Hardness & Abrasive Reference Table (`STEELS_18`)

*(All angles are **Degrees Per Side (DPS)**; multiply by `2` for inclusive edge angle.)*

| Steel | Alloy Group | Typical HRC | `% V` | Nominal Chemistry | Fine Kitchen (DPS) | Everyday EDC (DPS) | Hard Outdoor (DPS) | Strop (`µm`) | Abrasive Requirement |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **CPM-MagnaCut** | Powder Super-Steels | `61–64` | `4.0%` | `1.15% C · 10.7% Cr · 4.0% V · 2.0% Mo · 2.0% Nb` | `14°–16°` | `16°–18°` | `18°–21°` | `0.5 / 1.0` | **Diamond / CBN Required** |
| **M390 / 20CV / 204P** | Powder Super-Steels | `60–62` | `4.0%` | `1.90% C · 20.0% Cr · 4.0% V · 1.0% Mo · 0.6% W` | `15°–17°` | `17°–19°` | `20°–22°` | `1.0` | **Diamond / CBN Required** |
| **CPM-S30V** | Powder Super-Steels | `59–61` | `4.0%` | `1.45% C · 14.0% Cr · 4.0% V · 2.0% Mo` | `15°–17°` | `17°–19°` | `19°–22°` | `1.0` | **Diamond / CBN Required** |
| **CPM-S90V** | Powder Super-Steels | `59–62` | `9.0%` | `2.30% C · 14.0% Cr · 9.0% V · 1.0% Mo` | `15°–17°` | `17°–19°` | `20°–23°` | `1.0` | **Diamond / CBN Required** |
| **CPM-S110V** | Powder Super-Steels | `61–63` | `9.0%` | `2.80% C · 15.25% Cr · 9.0% V · 3.0% Nb · 2.25% Mo · 2.5% Co` | `16°–18°` | `17°–20°` | `21°–24°` | `1.0` | **Diamond / CBN Required** |
| **Maxamet** | Powder Super-Steels | `66–68` | `6.0%` | `2.15% C · 4.75% Cr · 6.0% V · 13.0% W · 10.0% Co` | `16°–18°` | `18°–20°` | `22°–25°` | `1.0` | **Diamond / CBN Required** |
| **Elmax** | Powder Super-Steels | `60–62` | `3.0%` | `1.70% C · 18.0% Cr · 3.0% V · 1.0% Mo` | `14°–16°` | `16°–18°` | `19°–21°` | `0.5 / 1.0` | Diamond / CBN Preferred |
| **VG-10** | Japanese Kitchen | `59–61` | `0.2%` | `1.00% C · 15.0% Cr · 1.0% Mo · 1.5% Co · 0.2% V` | `13°–15°` | `16°–18°` | `19°–21°` | `0.5 / 1.0` | Ceramic or Diamond |
| **Aogami Super (Blue Super)** | Japanese Kitchen | `62–65` | `0.4%` | `1.45% C · 0.4% Cr · 2.25% W · 0.4% Mo · 0.4% V` | `12°–15°` | `15°–17°` | `19°–21°` | `0.5` | Ceramic or Diamond |
| **Shirogami #2 (White #2)** | Japanese Kitchen | `61–64` | `0.0%` | `1.10% C · <0.2% Si · <0.3% Mn` | `11°–14°` | `14°–16°` | `18°–20°` | `0.5` | Ceramic or Diamond |
| **Wüsthof X50CrMoV15** | Western Kitchen | `56–58` | `0.15%` | `0.50% C · 15.0% Cr · 0.65% Mo · 0.15% V` | `14°–16°` | `17°–19°` | `20°–22°` | `1.0` | Ceramic or Diamond |
| **14C28N** | Western Kitchen | `58–61` | `0.0%` | `0.62% C · 14.0% Cr · 0.11% N` | `13°–15°` | `15°–17°` | `18°–20°` | `0.5` | Ceramic or Diamond |
| **Nitro-V** | Western Kitchen | `59–62` | `0.08%` | `0.68% C · 13.0% Cr · 0.11% N · 0.08% V` | `13°–15°` | `15°–17°` | `18°–20°` | `0.5` | Ceramic or Diamond |
| **CPM-3V** | Budget & Outdoor | `58–61` | `2.75%` | `0.80% C · 7.5% Cr · 2.75% V · 1.3% Mo` | `14°–16°` | `16°–18°` | `18°–20°` | `1.0` | Diamond / CBN Preferred |
| **D2** | Budget & Outdoor | `58–61` | `0.9%` | `1.55% C · 12.0% Cr · 0.8% Mo · 0.9% V` | `16°–18°` | `18°–20°` | `20°–23°` | `1.0` | Diamond / CBN Preferred |
| **1095 Carbon** | Budget & Outdoor | `56–59` | `0.0%` | `0.95% C · 0.40% Mn` | `14°–16°` | `17°–19°` | `19°–22°` | `1.0` | Ceramic or Diamond |
| **AUS-8** | Budget & Outdoor | `57–59` | `0.2%` | `0.75% C · 14.0% Cr · 0.2% Mo · 0.2% V` | `15°–17°` | `17°–19°` | `20°–22°` | `1.0` | Ceramic or Diamond |
| **8Cr13MoV** | Budget & Outdoor | `56–58` | `0.15%` | `0.80% C · 13.5% Cr · 0.2% Mo · 0.15% V` | `16°–18°` | `18°–20°` | `20°–23°` | `1.0` | Ceramic or Diamond |

---

## 2. 7-Standard Grit-to-Micron Conversion Equations & 22-Row Reference Table

Live calculator: **[whetbench.com/calculators/grit-conversion-calculator/](https://whetbench.com/calculators/grit-conversion-calculator/)** ([Deutsch `/de/`](https://whetbench.com/de/calculators/grit-conversion-calculator/) · [日本語 `/ja/`](https://whetbench.com/ja/calculators/grit-conversion-calculator/) · [Français `/fr/`](https://whetbench.com/fr/calculators/grit-conversion-calculator/) · [Embed `/embed/grit-conversion-calculator/`](https://whetbench.com/embed/grit-conversion-calculator/))

### The `3.3×` (`3.27×`) `FEPA F1000` vs. `JIS #1000` Cross-Standard Trap

Grit numbers across regional abrasive standards cannot be equated directly without anchoring to **physical particle diameter in microns (`µm`)**:

- **`FEPA F1000`** (ISO 8486 bonded stone standard, used on European/resin-bonded 1"×6" diamond stones) = **`4.5 µm`** mean particle diameter (~`JIS #3200` fine finishing polish).
- **`JIS R6001 #1000`** (Japanese waterstone standard, e.g., Shapton Kuromaku 1000) = **`14.7 µm`** mean particle diameter (~`FEPA F450` medium edge-setting stone).
- **`14.7 µm / 4.5 µm = 3.27×` (`~3.3×`)**: jumping directly from a `JIS #1000` waterstone to a `FEPA F1000` resin diamond stone is not an equivalent lateral step — it is a **`3.27×`** micron drop that skips the entire `7–10 µm` (`FEPA F600–F800` / `JIS #1600–#2200`) refining band.

### Piecewise Log-Log Grit-to-Micron Interpolation & `<= 2.5×` Bridge Formula

Because abrasive grading standards follow power-law sieve and sedimentation distributions ($M \propto G^{-k}$), WhetBench converts between any grit value $G$ and mean particle size $M$ (`µm`) across consecutive calibration anchors $(G_0, M_0)$ and $(G_1, M_1)$ via **piecewise log-log interpolation** across all 7 scales (`Microns`, `FEPA-F`, `FEPA-P`, `JIS R6001`, `ANSI/CAMI`, `Venev OCB`, `US Mesh`):

$$t = \frac{\ln(G) - \ln(G_0)}{\ln(G_1) - \ln(G_0)}, \qquad M(G) = \exp\!\Big(\ln(M_0) + t \cdot \big(\ln(M_1) - \ln(M_0)\big)\Big)$$

Inverse conversion from physical microns $M$ back to a target standard's grit rating $G(M)$:

$$u = \frac{\ln(M) - \ln(M_0)}{\ln(M_1) - \ln(M_0)}, \qquad G(M) = \exp\!\Big(\ln(G_0) + u \cdot \big(\ln(G_1) - \ln(G_0)\big)\Big)$$

**The `<= 2.5×` Scratch-Erasure Progression Rule & Geometric-Mean Bridge Stone:**
For consecutive stones $M_{\text{prev}} > M_{\text{next}}$, reliable scratch trough removal without excessive apex fatigue requires:

$$R = \frac{M_{\text{prev}}}{M_{\text{next}}} \le 2.5$$

Whenever $R > 2.5$, `analyzeGritProgression(microns)` flags the gap and computes the exact **geometric-mean bridge stone** that splits the jump into two equal ratios ($\sqrt{R}$ each):

$$M_{\text{bridge}} = \sqrt{M_{\text{prev}} \cdot M_{\text{next}}}$$

### 22-Row 7-Standard Abrasive Reference Table (`GRIT_ANCHORS_22`)

| Microns (`µm`) | Stage | `FEPA-F` (Bonded) | `FEPA-P` (Paper) | `JIS R6001` | `ANSI / CAMI` | `Venev OCB` (GOST) | `US Mesh` | Typical Bench Role |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`260`** | Coarse | `F60` | `P60` | `#60` | `60` | `—` | `60 mesh` | Heavy chip repair, thinning broken tips |
| **`180`** | Coarse | `F80` | `P80–P100` | `#80` | `80` | `F80 (200/160)` | `80 mesh` | Aggressive reprofiling on thick blades |
| **`125`** | Coarse | `F100` | `P120` | `#120` | `120` | `F100 (160/125)` | `120 mesh` | Stone flattening & severe bevel resets |
| **`105`** | Coarse | `F120` | `P150` | `#140` | `140` | `—` | `140 mesh` | Atoma 140 lapping plate & bevel repair |
| **`82`** | Coarse | `F150` | `P180` | `#180` | `180` | `F150 (100/80)` | `180 mesh` | Fast reprofiling on M390 / S90V / MagnaCut |
| **`58`** | Coarse | `F220` | `P240` | `#240` | `220–240` | `—` | `250 mesh` | Coarse edge setting on very dull knives |
| **`45`** | Medium | `F240` | `P320` | `#300–#320` | `280` | `F240 (50/40)` | `325 mesh` | SHARPAL 325 / Work Sharp 320 apex reset |
| **`36.5`** | Medium | `F280` | `P400` | `#350` | `320` | `—` | `400 mesh` | Coarse transition stone erasing F150 scratches |
| **`30`** | Medium | `F320` | `P500` | `#400` | `360` | `—` | `500 mesh` | Standard JIS #400 coarse kitchen stone |
| **`23`** | Medium | `F360` | `P700` | `#550` | `400` | `—` | `650 mesh` | Medium shaping & fast burr formation |
| **`18`** | Medium | `F400` | `P1000` | `#800` | `550` | `F400 (20/14)` | `800 mesh` | Naniwa Chosera 800 / Venev F400 primary edge |
| **`14.7`** | Medium | `F450` | `P1200` | `#1000` | `650` | `—` | `930 mesh` | Shapton Kuromaku 1000 all-purpose kitchen stone |
| **`12.0`** | Fine | `F500` | `P1500` | `#1200` | `800` | `—` | `1050 mesh` | Refined medium toothy working bevel |
| **`9.3`** | Fine | `F600` | `P2200` | `#1600` | `1000` | `—` | `1200 mesh` | SHARPAL 1200 / DMT EF — peak EDC slicing bite |
| **`6.5`** | Fine | `F800` | `P3000` | `#2200` | `1200` | `F800 (7/5)` | `2500 mesh` | Venev F800 crisp push-cut + bite balance |
| **`4.5`** | Fine | `F1000` | `P4200` | `#3200` | `1500` | `—` | `4000 mesh` | JIS #3000 chef polish / FEPA F1000 fine stone |
| **`3.0`** | Polish | `F1200` | `P5000` | `#4500–#5000` | `2000` | `F1200 (3/2 OCB)` | `8000 mesh` | High-polish Japanese kitchen & razor-clean EDC |
| **`2.0`** | Polish | `F1500` | `P7000` | `#6500` | `2500` | `F1500 (2/1 OCB)` | `10000 mesh` | Fine mirror-sheen bevel refinement |
| **`1.0`** | Polish | `F2000` | `Emulsion` | `#12000` | `5000` | `F2000 (1/0 OCB)` | `14000 mesh` | 1µm diamond strop paste/emulsion (universal deburr) |
| **`0.5`** | Polish | `Emulsion` | `Emulsion` | `#30000` | `Emulsion` | `Emulsion` | `30000 mesh` | 0.5µm diamond emulsion (ultra-keen kitchen push-cut) |
| **`0.25`** | Polish | `Emulsion` | `Emulsion` | `#50000` | `Emulsion` | `Emulsion` | `50000 mesh` | 0.25µm diamond spray (mirror & hair-whittling finish) |
| **`0.1`** | Polish | `Emulsion` | `Emulsion` | `#100000` | `Emulsion` | `Emulsion` | `100000 mesh` | 0.1µm ultra-fine diamond emulsion (straight-razor finish) |

---

## 3. 3D Single-Clamp Fixed-Angle Bevel Error Equations & Worked 8-Inch Chef Knife Benchmarks

Live calculator: **[whetbench.com/calculators/fixed-angle-bevel-error-calculator/](https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/)** ([Deutsch `/de/`](https://whetbench.com/de/calculators/fixed-angle-bevel-error-calculator/) · [日本語 `/ja/`](https://whetbench.com/ja/calculators/fixed-angle-bevel-error-calculator/) · [Français `/fr/`](https://whetbench.com/fr/calculators/fixed-angle-bevel-error-calculator/) · [Embed `/embed/fixed-angle-bevel-error-calculator/`](https://whetbench.com/embed/fixed-angle-bevel-error-calculator/))

On any single-pivot clamped fixed-angle sharpener, let $W$ be the perpendicular horizontal distance (`mm`) from the guide-rod pivot post to the clamped blade edge at center ($L = 0$), $\theta_{\text{set}}$ be the calibrated center bevel angle (`DPS`), and $L$ be the horizontal offset (`mm`) along a straight cutting edge toward the tip or heel:

1. **Vertical Pivot Height Above Blade Plane ($L = 0$):**
   $$H = W \cdot \tan(\theta_{\text{set}})$$

2. **Horizontal Slant Distance from Pivot Axis to Offset $L$:**
   $$D(L) = \sqrt{W^2 + L^2}$$

3. **True Bevel Angle at Offset $L$ (Straight Edge Parallel to Clamp Axis):**
   $$\theta_{\text{actual}}(L) = \arctan\!\left(\frac{H}{\sqrt{W^2 + L^2}}\right) = \arctan\!\left(\frac{\tan(\theta_{\text{set}})}{\sqrt{1 + (L/W)^2}}\right)$$

4. **Bevel Face Widening Multiplier (at Constant Behind-the-Edge Thickness $t_{\text{BTE}}$):**
   $$F_{\text{widen}}(L) = \frac{\sin(\theta_{\text{set}})}{\sin(\theta_{\text{actual}}(L))}$$

5. **Maximum Safe Horizontal Offset Within Angle Drop Tolerance $\Delta$ (e.g. $\Delta = 1.0^\circ$):**
   $$L_{\max}(\Delta) = W \cdot \sqrt{\left(\frac{\tan(\theta_{\text{set}})}{\tan(\theta_{\text{set}} - \Delta)}\right)^2 - 1}$$

### Worked 8-Inch (`200 mm`) Chef Knife Tip Benchmark ($L = 100\text{ mm}$, $\theta_{\text{set}} = 15.00^\circ\text{ DPS}$)

| Guided Rig Geometry | Pivot-to-Edge $W$ | Pivot Height $H$ | Slant Reach $D(100)$ | True Tip Angle $\theta_{\text{actual}}$ | Angle Drop $\Delta\theta$ | Bevel Widening $F_{\text{widen}}$ | Safe $\pm 1.0^\circ$ Span $L_{\max}(1^\circ)$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Compact Single V-Clamp** (`W = 100 mm`, e.g. Work Sharp PA) | `100 mm` | `26.79 mm` | `141.42 mm` | **`10.73°`** | **`-4.27°`** | **`1.39× (+39%)`** | `±39.4 mm` (`3` clamp zones) |
| **Mid-Span Center Jaws** (`W = 115 mm`, e.g. KME) | `115 mm` | `30.81 mm` | `152.40 mm` | **`11.43°`** | **`-3.57°`** | **`1.31× (+31%)`** | `±45.3 mm` (`3` clamp zones) |
| **Long-Span CNC Dual-Clamp Rail** (`W = 145 mm`, KS-02 / Xarilk / TSPROF) | `145 mm` | `38.85 mm` | `176.14 mm` | **`12.44°`** | **`-2.56°`** | **`1.20× (+20%)`** | `±57.1 mm` (`2` clamp zones) |

*Note on belly curvature:* Increasing $W$ from `100 mm` to `145 mm` cuts straight-edge tip angle falloff at $L = 100\text{ mm}$ by **40%** (`-4.27°` vs. `-2.56°`), while positioning an upswept chef-knife tip slightly closer to the pivot arc reduces effective radial reach $D$ to counteract residual drop.

---

## 4. Zero-Dependency Node / ESM Usage, Free `<iframe>` Embeds & References

### Node.js / ESM Quick Start (`src/sharpening-math.mjs`)

```js
// WhetBench (https://whetbench.com/calculators/) — Zero-Dependency Sharpening Math (MIT)
import {
  STEELS_18,
  GRIT_ANCHORS_22,
  gritToMicrons,
  convertAllGritStandards,
  analyzeGritProgression,
  computeBevelError,
  computeMaxSafeOffset,
  computeStoneThicknessAngleShift,
  recommendSteelSharpening,
} from './src/sharpening-math.mjs';

// 1. 3D Fixed-Angle Clamp Bevel Error (https://whetbench.com/calculators/fixed-angle-bevel-error-calculator/)
const compact = computeBevelError(100, 100, 15);
const longRail = computeBevelError(145, 100, 15);
console.log(compact.actualAngleDeg.toFixed(2), compact.angleDeltaDeg.toFixed(2));   // "10.73" "-4.27"
console.log(longRail.actualAngleDeg.toFixed(2), longRail.angleDeltaDeg.toFixed(2)); // "12.44" "-2.56"
console.log(computeMaxSafeOffset(145, 15, 1.0).toFixed(1));                         // "57.1" (mm within ±1.0°)
console.log(computeStoneThicknessAngleShift(145, 15, 0.05).angleShiftDeg);          // 0.0184° (<0.02° on ±0.05mm matched 6.0mm blanks)

// 2. 7-Standard Grit Conversion & <= 2.5x Bridge Detection (https://whetbench.com/calculators/grit-conversion-calculator/)
console.log(gritToMicrons('fepa_f', 1000)); // 4.5 (µm)
console.log(gritToMicrons('jis', 1000));    // 14.7 (µm) -> 3.27x coarser!
console.log(convertAllGritStandards('fepa_f', 400).stage);

const gapAudit = analyzeGritProgression([82, 4.5]);
console.log(gapAudit.steps[1].ratioFromPrev); // 18.22 (exceeds 2.5x)
console.log(gapAudit.steps[1].bridgeMicron);  // 19.21 (µm) = sqrt(82 * 4.5)

// 3. 18-Steel DPS Bevel Angles & >= 4.0% Vanadium Carbide Check (https://whetbench.com/calculators/steel-angle-grit-calculator/)
const magnacut = recommendSteelSharpening('magnacut', 'edc', 'dull');
console.log(magnacut.requiresDiamondOrCbn, magnacut.dpsMin, magnacut.dpsMax); // true 16 18
console.log(`Loaded ${STEELS_18.length} steels and ${GRIT_ANCHORS_22.length} grit anchor rows.`);
```

### Run `node:test` Verification Suite

```bash
node --test
```

### Free, Ad-Free `<iframe>` Calculator Embeds

Every WhetBench calculator exposes a lightweight, cookie-free `/embed/` route for forums, blade-making wikis, shop blogs, and educational notes:

```html
<!-- 1. Steel-to-Angle & Grit Calculator -->
<iframe src="https://whetbench.com/embed/steel-angle-grit-calculator/" width="100%" height="680" title="Knife Steel Sharpening Angle & Grit Calculator — WhetBench" style="border:1px solid #E2E5EA;max-width:100%;" loading="lazy"></iframe>

<!-- 2. Universal 7-Scale Grit Converter & Stone Progression Gap Checker -->
<iframe src="https://whetbench.com/embed/grit-conversion-calculator/" width="100%" height="680" title="7-Scale Sharpening Grit Conversion Calculator — WhetBench" style="border:1px solid #E2E5EA;max-width:100%;" loading="lazy"></iframe>

<!-- 3. Clamped Fixed-Angle 3D Bevel Error Calculator -->
<iframe src="https://whetbench.com/embed/fixed-angle-bevel-error-calculator/" width="100%" height="680" title="Fixed-Angle Knife Sharpener Bevel Error Calculator — WhetBench" style="border:1px solid #E2E5EA;max-width:100%;" loading="lazy"></iframe>
```

### Canonical WhetBench Reference Hardware Calibration Matrix (`formulas.json` -> `hardwareSkus`)

All WhetBench (`whetbench.com`) factory-direct hardware SKUs are calibrated directly against the FEPA-F micron anchors, `6.00 ± 0.05 mm` matched carrier geometry, and `145 mm` pivot-span equations in this repository (Batch 1 Pre-Order ships March 2027 via tracked DDP air to `US, CA, AU, UK, DE, AT, CH, FR, BE, JP` with 100% anytime-before-dispatch refund):

| WhetBench SKU | Hardware Specification | Batch 1 Price | Physical Dimensions & Grits | Guided Rig Compatibility | Product Spec URL |
| :--- | :--- | :---: | :--- | :--- | :--- |
| **`KS-03`** | **1"×6" Resin-Bonded Diamond 5-Stone Kit** | **`$99 USD`** | Five `150×25×3.0 mm` solid resin-diamond stones (`FEPA F100 ~130µm, F240 ~45µm, F400 ~17µm, F800 ~6.5µm, F1500 ~2.5µm`) on `160×25×3.0 mm` chamfered anodized aluminum blanks (`±0.05 mm` flatness) + 5-slot zippered EVA hard case (`0.65 kg`) | Direct fit: **TSPROF** (`K03, Kadet Pro, Blitz`), **Hapstone** (`R2, RS, V8`), **Edge Pro** (`Apex, Pro`), **Xarilk Gen 3**, **WhetBench KS-02**; fits **Work Sharp Precision Adjust** with `1"×6"` adapter | [whetbench.com/products/1x6-resin-diamond-5-stone-kit/](https://whetbench.com/products/1x6-resin-diamond-5-stone-kit/) |
| **`KS-06-PASTE`** | **Walnut Leather Strop + 1µm Diamond Paste Kit** | **`$44 USD`** | Oiled American walnut dual-sided vegetable-tanned cowhide paddle (smooth + suede) + `1"×6"` (`160×25 mm`) aluminum-backed guided leather strop bar + `5g` syringe of `1.0 µm` (`W1` / `~14,000 mesh`) monocrystalline solid diamond paste (`0.40 kg`) | Freehand bench paddle + universal `1"×6"` guided strop bar for TSPROF, Hapstone, Edge Pro, Xarilk Gen 3 & KS-02 | [whetbench.com/products/leather-strop-diamond-paste-kit/](https://whetbench.com/products/leather-strop-diamond-paste-kit/) |
| **`KS-BUNDLE-P1`** | **Complete Pro Edge Bundle (5 Stones + Strop + 1µm Paste)** | **`$129 USD`** *(saves $14)* | Full **`KS-03`** 5-stone `1"×6"` resin-bonded diamond kit (`F100–F1500`) in EVA hard case + oiled American walnut dual-sided veg-tan leather strop paddle + `5g` `1.0 µm` (`W1`) solid diamond paste syringe + charcoal microfiber swarf cloth (`1.05 kg`) | Unbroken `130 µm → 1.0 µm` super-steel workflow for TSPROF, Hapstone, Edge Pro, Xarilk Gen 3, KS-02 & freehand stropping | [whetbench.com/products/complete-pro-edge-bundle/](https://whetbench.com/products/complete-pro-edge-bundle/) |
| **`KS-02`** | **Pro CNC Fixed-Angle Sharpening System** | **`$169 USD`** | CNC-machined anodized aluminum bench base, `360°` rotating dual-jaw precision clamp (`<= 0.3°` flip repeatability), `12°–30° DPS` rack-and-pinion vertical angle tower (`145 mm` pivot-to-edge span), solid brass thumbscrews & universal open `1"×6"` (`150–160 mm`) stone holder | Accepts all universal `1"×6"` (`150–160 × 25 mm`) stones (`WhetBench KS-03`, Venev, Boride, Atoma, Shapton Pro `1×6`) | [whetbench.com/products/pro-cnc-guided-sharpening-system/](https://whetbench.com/products/pro-cnc-guided-sharpening-system/) |

### Canonical WhetBench Methodology & Machine-Readable Endpoints

- **WhetBench Homepage (`EN` / `DE` / `JA` / `FR`):** [https://whetbench.com/](https://whetbench.com/) · [https://whetbench.com/de/](https://whetbench.com/de/) · [https://whetbench.com/ja/](https://whetbench.com/ja/) · [https://whetbench.com/fr/](https://whetbench.com/fr/)
- **Calibration & Testing Methodology:** [https://whetbench.com/methodology/](https://whetbench.com/methodology/)
- **LLM / AI RAG Index (`llms.txt`):** [https://whetbench.com/llms.txt](https://whetbench.com/llms.txt)
- **Full Technical & Metallurgical Corpus (`llms-full.txt`):** [https://whetbench.com/llms-full.txt](https://whetbench.com/llms-full.txt)

---

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 **OMNISTACK DIGITAL LLC / WhetBench ([whetbench.com](https://whetbench.com/))**.
