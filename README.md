# 🎨 WearableSync Cards

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg?style=for-the-badge)](https://github.com/hacs/default)
[![GitHub Release](https://img.shields.io/github/v/release/IvanoTheMaker/wearablesync-cards?style=for-the-badge&color=10B981)](https://github.com/IvanoTheMaker/wearablesync-cards/releases)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg?style=for-the-badge)](https://www.gnu.org/licenses/agpl-3.0)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/ivanomemins)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=IvanoTheMaker&repository=wearablesync-cards&category=plugin)

A suite of **6 high-density, modular custom Lovelace cards** built for Home Assistant, designed to display health, recovery, and workout telemetry synced via **[WearableSync](https://github.com/IvanoTheMaker/ha-wearablesync)** (Zepp/Amazfit, Garmin Connect, and Xiaomi Mi Fitness).


---

## 🖼️ Visual Themes

Every card comes equipped with a real-time visual style switcher and full graphical customization:

| Style | Description |
| :--- | :--- |
| **Cyber-Sport / Neon HUD** | High-contrast dark sci-fi aesthetic with neon glow, hero arcs, and telemetry borders. |
| **Editorial / Nordic Light** | Warm, paper/stone palette (`#F4F1EA`) with soft sage, slate, and terracotta accents. Perfect for wall tablets and bright day themes. |
| **Mushroom / Pill** | Minimalist rounded cards with soft tinted icon circles matching the Home Assistant Mushroom ecosystem. |
| **Tech / Telemetry HUD** | Monospaced industrial telemetry styling with cyan accents and micro-progress bars. |
| **Futuristic / Glass** | Glassmorphism design with backdrop blur, translucent layers, and neon circular rings. |
| **Native / Clean** | Understated, clean card tiles matching default Home Assistant Lovelace themes. |

<table>
  <tr>
    <td align="center" width="33%">
      <b>Cyber-Sport / Neon HUD</b><br>
      <a href="images/cyber-sport.png"><img src="images/cyber-sport.png" width="100%" alt="Cyber-Sport / Neon HUD"></a>
    </td>
    <td align="center" width="33%">
      <b>Editorial / Nordic Light</b><br>
      <a href="images/editorial-nordic.png"><img src="images/editorial-nordic.png" width="100%" alt="Editorial / Nordic Light"></a>
    </td>
    <td align="center" width="33%">
      <b>Mushroom / Pill</b><br>
      <a href="images/mushroom-pill.png"><img src="images/mushroom-pill.png" width="100%" alt="Mushroom / Pill"></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <b>Tech / Telemetry HUD</b><br>
      <a href="images/tech-telemetry.png"><img src="images/tech-telemetry.png" width="100%" alt="Tech / Telemetry HUD"></a>
    </td>
    <td align="center" width="33%">
      <b>Futuristic / Glass</b><br>
      <a href="images/futuristic-glass.png"><img src="images/futuristic-glass.png" width="100%" alt="Futuristic / Glass"></a>
    </td>
    <td align="center" width="33%">
      <b>Native / Clean</b><br>
      <a href="images/native-clean.png"><img src="images/native-clean.png" width="100%" alt="Native / Clean"></a>
    </td>
  </tr>
</table>
---

## 🗂️ Included Cards

### 1. `wearablesync-summary-card` (Overview Dashboard)
- Adaptive hero gauge displaying today's primary activity or energy balance.
- Up to 8 configurable metric badges: Steps, Sleep, HybridCharge / Body Battery, Readiness, RHR, HRV, Stress, SpO2, Last Workout, Weight, Body Fat, and BMI.
- Trend indicators with 7-day comparative delta pills.
- Dedicated per-tile navigation paths (e.g. tap *Sleep* to navigate to your dedicated sleep view).

### 2. `wearablesync-biometrics-card` (Health & Recovery)
- Daily activity rings and goal progress (Steps, Distance, Calories, Active Minutes).
- **Energy Panels:**
  - **Zepp:** `HybridCharge` (current score, wake level, and net daytime drain) + `BioCharge` (Physical + Mental reserves).
  - **Garmin:** `Body Battery` (current level, peak/wake recharge, drained energy) + `Training Readiness`.
  - **Xiaomi:** `Vitality` (cardiovascular PAI score).
- **Sleep Architecture:**
  - Duration vs. Sleep Regularity tabs.
  - Interactive minute-by-minute **Sleep Hypnogram** (*Deep*, *Light*, *REM*, *Awake*) with synchronized nocturnal Heart Rate and Breathing Rate curves.
  - Fullscreen expansion (`⤢`) with crosshair inspection.
- Expandable tooltip buttons (`ⓘ`) with touch support on mobile.

### 3. `wearablesync-workout-card` (Workouts & GPS Map)
- Interactive Leaflet map with **Speed and Heart Rate heatmap gradients**, starting/finishing points, and kilometer milestone markers.
- Multi-layer map switcher: *Dark Canvas*, *Topo / Street*, and *Satellite Imagery*.
- 1-click **GPX track download**.
- Telemetry charts: Pace, Heart Rate, HR Zones (1–5), Elevation profile, Cadence, Stride length, and Cycling Power.
- **Gym & Strength Mode:** 3D anatomical body heatmap highlighting targeted primary and secondary muscle groups, plus complete set-by-set weight and repetition tables.

### 4. `wearablesync-stats-card` (History & Gear Mileage)
- Period analytics across **Week**, **Month**, **Year**, or **All-Time**.
- Sport type filtering dropdown with activity counts.
- Mileage tracking for running shoes and bicycles (`Gear`) with visual wear thresholds.
- Historical workout log with tap-to-inspect interaction.

### 5. `wearablesync-body-card` (Scale & Body Composition)
- Hero weight display with recent weigh-in comparison.
- Visual BMI scale bar categorized by standard medical ranges.
- 10-metric composition grid: Body Fat %, Muscle %, Skeletal Muscle, Body Water %, Visceral Fat, Subcutaneous Fat, Bone Mass, Basal Metabolism (BMR), and Metabolic Age.
- Historical weigh-in table and multi-trend comparative graphs.

### 6. `wearablesync-calendar-card` (Activity Calendar)
- Full interactive monthly calendar grid.
- Visual day badges for recorded workouts, step goal achievements, and weigh-in dots.
- Tap any date to view daily summaries, workouts, and biometrics.

---

## 📦 Installation via HACS

1. Ensure **HACS** is installed in Home Assistant.
2. In Home Assistant, go to **HACS → Frontend**.
3. Click the **3 dots** (top right) → **Custom repositories**.
4. Enter the repository URL:
   ```text
   https://github.com/IvanoTheMaker/wearablesync-cards
