// WearableSync Cards Bundle

/** Motore centralizzato degli stili grafici e griglie metriche per WearableSync Cards. */

const STYLE_LABELS = {
    zepp: "Native / Clean",
    mushroom: "Mushroom / Pill",
    tech: "Tech / HUD",
    futuristic: "Futuristic / Neon",
    cyber: "Cyber-Sport / Neon HUD",
    editorial: "Editorial / Nordic Light",
};

const EDITORIAL_COLOR_MAP = {
    "#10b981": "#6E8572", // salvia
    "#22c55e": "#6E8572",
    "#34d399": "#6E8572",
    "#14b8a6": "#5D807B",
    "#22d3ee": "#5B7A8C", // ardesia
    "#38bdf8": "#5B7A8C",
    "#0ea5e9": "#5B7A8C",
    "#06b6d4": "#5B7A8C",
    "#f59e0b": "#C79355", // ocra calda
    "#eab308": "#C79355",
    "#f97316": "#C47D4E",
    "#fb923c": "#C47D4E",
    "#ef4444": "#B85C47", // terracotta
    "#f43f5e": "#B85C47",
    "#fb7185": "#B86E68",
    "#a855f7": "#8A798D", // prugna polverosa
    "#8b5cf6": "#8A798D",
    "#6366f1": "#6F7896",
    "#c084fc": "#8A798D",
    "#ec4899": "#A36B7E",
    "#94a3b8": "#8C867C",
    "#cbd5e1": "#78736A",
};

function themeColor(col, style) {
    if (style !== "editorial" || !col) return col;
    return EDITORIAL_COLOR_MAP[String(col).toLowerCase()] || "#6E8572";
}

const SHARED_CARD_THEME_CSS = `
  ha-card { padding: 14px; display: block; overflow: hidden; box-sizing: border-box; }
  @media (max-width: 480px) { ha-card { padding: 11px; } }
  ha-card.style-tech,
  ha-card.style-futuristic,
  ha-card.style-cyber {
    --primary-text-color: #f8fafc;
    --secondary-text-color: #94a3b8;
    --divider-color: rgba(148,163,184,0.22);
    --secondary-background-color: rgba(15,23,42,0.85);
  }
  ha-card.style-tech {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    border: 1px solid rgba(56,189,248,0.38);
    background: linear-gradient(180deg, rgba(2,6,23,0.92), rgba(15,23,42,0.92));
    color: #e2e8f0;
  }
  ha-card.style-tech .sec, ha-card.style-tech .pill {
    background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-radius: 4px;
  }
  ha-card.style-mushroom .sec, ha-card.style-mushroom .pill { border-radius: 18px; }
  ha-card.style-futuristic {
    background: linear-gradient(145deg, rgba(15,23,42,0.88), rgba(30,41,59,0.78));
    border: 1px solid rgba(56,189,248,0.28); backdrop-filter: blur(12px); color: #f8fafc;
  }
  ha-card.style-futuristic .sec {
    background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px;
  }
  ha-card.style-cyber {
    background: radial-gradient(circle at top right, rgba(34,211,238,0.12), transparent 45%),
                linear-gradient(160deg, #060b17 0%, #0d172c 100%);
    border: 1px solid rgba(56,189,248,0.42);
    box-shadow: inset 0 0 24px rgba(14,165,233,0.08);
    color: #f8fafc;
  }
  ha-card.style-cyber .sec {
    background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96));
    border: 1px solid rgba(56,189,248,0.3);
    box-shadow: inset 0 0 18px rgba(56,189,248,0.08);
  }
  ha-card.style-cyber .pill {
    background: rgba(15,23,42,0.88);
    border: 1px solid rgba(56,189,248,0.28);
    box-shadow: inset 0 0 12px rgba(56,189,248,0.07);
  }
  ha-card.style-cyber select, ha-card.style-cyber button,
  ha-card.style-tech select, ha-card.style-tech button,
  ha-card.style-futuristic select, ha-card.style-futuristic button {
    background: #0f172a; color: #e2e8f0; border-color: rgba(56,189,248,0.35);
  }
  ha-card.style-editorial {
    background: #f4f1ea;
    border: 1px solid #e6dfd3;
    border-radius: 22px;
    box-shadow: 0 8px 26px rgba(43,41,37,0.06);
    color: #2b2925;
    --primary-text-color: #2b2925;
    --secondary-text-color: #78736a;
    --secondary-background-color: #ffffff;
    --divider-color: rgba(43,41,37,0.10);
  }
  ha-card.style-editorial .sec {
    background: #ffffff;
    border: 1px solid rgba(43,41,37,0.07);
    border-radius: 16px;
    box-shadow: 0 2px 10px rgba(43,41,37,0.04);
  }
  ha-card.style-editorial select,
  ha-card.style-editorial button {
    background: #ffffff;
    color: #2b2925;
    border: 1px solid #dfd8ca;
  }
  ha-card.style-editorial button.active {
    background: #eae4d6;
    border-color: #6e8572;
    color: #2b2925;
  }
  ha-card.style-editorial .day {
    background: #ffffff;
    border-color: rgba(43,41,37,0.08);
  }
  ha-card.style-editorial .day.today { border-color: #6e8572; }
  ha-card.style-editorial .day.sel {
    border-color: #5b7a8c;
    background: #ebe6db;
    box-shadow: none;
  }
  ha-card.style-editorial .w-item,
  ha-card.style-editorial .b-tile,
  ha-card.style-editorial .bio-det {
    background: #faf8f3;
    border-color: rgba(43,41,37,0.09);
  }
  ha-card.style-editorial .tip-box {
    background: #ffffff;
    color: #2b2925;
    border-color: #6e8572;
    box-shadow: 0 4px 16px rgba(43,41,37,0.08);
  }
  ha-card.style-editorial .info-btn {
    color: #5b7a8c;
    border-color: rgba(91,122,140,0.45);
  }
  ha-card.style-editorial .cy-div,
  ha-card.style-editorial .cy-speed-bar {
    height: 1px;
    background: rgba(43,41,37,0.12);
    box-shadow: none;
  }
  .ws-g-ed { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 135px), 1fr)); gap: 9px; }
  .ws-p-ed {
    background: #ffffff;
    border: 1px solid rgba(43,41,37,0.08);
    border-radius: 16px;
    padding: 11px 12px;
    box-shadow: 0 2px 8px rgba(43,41,37,0.04);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }
  .ws-p-ed .ed-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 11px; color: #78736a; font-weight: 500; }
  .ws-p-ed .ed-val { font-size: 20px; font-weight: 700; color: #2b2925; line-height: 1.1; display: flex; align-items: center; justify-content: space-between; gap: 5px; flex-wrap: wrap; }
  .ws-p-ed .ed-sub { font-size: 11px; color: #78736a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ws-p-ed .ed-bar { height: 5px; border-radius: 99px; background: #ece7dc; overflow: hidden; margin-top: 2px; }
  .ws-p-ed .ed-bar div { height: 100%; border-radius: 99px; }
  @keyframes z-pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 0.9; } }
  .z-skel-wrap { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
  .z-skel { height: 64px; border-radius: 12px; background: rgba(148,163,184,0.16); animation: z-pulse 1.3s ease-in-out infinite; }
  .z-err { background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.4); color: #fca5a5; border-radius: 12px; padding: 12px; text-align: center; font-size: 13px; }
  .z-retry { margin-top: 8px; background: rgba(239,68,68,0.22); color: #fff; border: 1px solid rgba(239,68,68,0.5); border-radius: 8px; padding: 5px 12px; font-size: 12px; cursor: pointer; }
`;

function renderMetricGrid(items, {
    style = "cyber",
    sparkFn = null,
    ringFn = null,
    pillFn = null,
    infoFn = null,
    navAttrFn = null,
    rows = [],
    prefix = "m",
    tip7 = "",
} = {}) {
    const getPill = (x) => (pillFn ? pillFn(x, tip7) : "");
    const getInfo = (x) => (infoFn && x.tip ? infoFn(x.tip) : "");
    const getNav = (x, cls) => (navAttrFn ? navAttrFn(x, cls) : `class="${cls}"`);
    const getSpark = (x, idx) => {
        if (!sparkFn) return "";
        const arr = x.spark || (x.k && rows.length ? rows.slice(-14).map((z) => z[x.k]) : null);
        return arr ? sparkFn(arr, themeColor(x.col || x.color, style), prefix + idx, style) : "";
    };

    if (style === "editorial") {
        return `<div class="ws-g-ed">${items.map((x, idx) => {
            const c = themeColor(x.col || x.color, "editorial");
            const lbl = x.l || x.title || "";
            const val = x.v ?? x.value ?? "-";
            const ico = x.ico || x.icon || "";
            const sub = x.sub ? `<div class="ed-sub">${x.sub}</div>` : "";
            const spk = getSpark(x, idx);
            const bar = !spk && x.pct != null ? `<div class="ed-bar"><div style="width:${Math.min(100, Math.round(x.pct))}%; background:${c};"></div></div>` : "";
            return `<div ${getNav(x, "ws-p-ed")}><div class="ed-top"><span>${lbl}${getInfo(x)}</span><span style="color:${c};">${ico}</span></div><div class="ed-val"><span>${val}</span>${getPill(x)}</div>${spk}${bar}${sub}</div>`;
        }).join("")}</div>`;
    }

    if (style === "mushroom") {
        return `<div class="g-mush">${items.map((x) => {
            const c = x.col || x.color || "#38bdf8";
            const lbl = x.l || x.title || "";
            const val = x.v ?? x.value ?? "-";
            const ico = x.ico || x.icon || "";
            return `<div ${getNav(x, "p-mush t-mush")}><div class="m-ico" style="background:${c}28; color:${c};">${ico}</div><div style="min-width:0;"><div class="v m-val" style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;"><span>${val}</span>${getPill(x)}</div><div class="l m-ttl">${lbl}${getInfo(x)}</div>${x.sub ? `<div class="m-sub">${x.sub}</div>` : ""}</div></div>`;
        }).join("")}</div>`;
    }

    if (style === "tech") {
        return `<div class="g-tech">${items.map((x) => {
            const c = x.col || x.color || "#38bdf8";
            const lbl = x.l || x.title || "";
            const val = x.v ?? x.value ?? "-";
            const pct = Math.min(100, Math.round(x.pct || 0));
            return `<div ${getNav(x, "p-tech t-tech")} style="border-left-color:${c};"><div class="th tc-head"><span>// ${lbl.toUpperCase()}${getInfo(x)}</span><span style="color:${c};">${pct}%</span></div><div class="v tc-val" style="display:flex; align-items:center; justify-content:space-between; gap:5px; flex-wrap:wrap;"><span>${val}</span>${getPill(x)}</div><div class="tb tc-bar"><div style="width:${pct}%; background:${c};"></div></div>${x.sub ? `<div class="tc-sub">${x.sub}</div>` : ""}</div>`;
        }).join("")}</div>`;
    }

    if (style === "futuristic") {
        return `<div class="g-fut">${items.map((x) => {
            const c = x.col || x.color || "#38bdf8";
            const lbl = x.l || x.title || "";
            const val = x.v ?? x.value ?? "-";
            const ring = ringFn ? ringFn(x.pct || 0, c, 42, true, style) : "";
            return `<div ${getNav(x, "p-fut t-fut")}>${ring}<div style="min-width:0;"><div class="v f-val" style="display:flex; align-items:center; gap:5px; flex-wrap:wrap;"><span>${val}</span>${getPill(x)}</div><div class="l f-ttl">${lbl}${getInfo(x)}</div>${x.sub ? `<div class="f-sub">${x.sub}</div>` : ""}</div></div>`;
        }).join("")}</div>`;
    }

    if (style === "cyber") {
        return `<div class="g-cyber">${items.map((x, idx) => {
            const c = x.col || x.color || "#22d3ee";
            const lbl = x.l || x.title || "";
            const val = x.v ?? x.value ?? "-";
            const ico = x.ico || x.icon || "";
            return `<div ${getNav(x, "p-cyber t-cyber")} style="border-color:${c}75; box-shadow:inset 0 0 16px ${c}1a;"><div class="ct cy-top"><span class="cy-lbl">${lbl}${getInfo(x)}</span><span style="color:${c}; text-shadow:0 0 6px ${c};">${ico}</span></div><div class="v cy-val" style="display:flex; align-items:center; justify-content:space-between; gap:5px; flex-wrap:wrap; text-shadow:0 0 8px ${c}44;"><span>${val}</span>${getPill(x)}</div>${getSpark(x, idx)}${x.sub ? `<div class="cy-sub">${x.sub}</div>` : ""}</div>`;
        }).join("")}</div>`;
    }

    // Native / Clean (zepp)
    return `<div class="g-zepp">${items.map((x) => {
        const lbl = x.l || x.title || "";
        const val = x.v ?? x.value ?? "-";
        return `<div ${getNav(x, "p-zepp t-zepp")}><div class="v">${val}</div>${x.badge ? `<div style="margin-top:2px;">${getPill(x)}</div>` : ""}<div class="l t-top">${lbl}${getInfo(x)}</div>${x.sub ? `<div class="s">${x.sub}</div>` : ""}</div>`;
    }).join("")}</div>`;
}


/** Traduzioni UI (EN, IT, DE, FR, ES) e nomi sport per WearableSync Cards. */

const LANG_DICT = {
    en: {
        loading: "Loading WearableSync...", api_error: "WearableSync API error.", close: "Close", refresh: "Refresh",
        style: "Visual style", device_icon: "Device icon", show_switcher: "Show style switcher on card", show_overview: "Show top summary (Hero & KPIs)", badge_count: "Number of badges", badge_auto: "Auto (classic)", badge_slot: "Badge", account_lbl: "Account / Device", account_auto: "Auto (first available)",
        hybrid_charge: "HybridCharge", hc_wake: "At Wake-Up", hc_drain: "Net Balance", hc_needs_sleep: "Requires sleep with watch",
        exertion: "Exertion", sleep_reg: "Sleep Regularity", sleep_hypno: "Sleep Stages, HR & Breathing",
        sleep_hr: "Sleep HR", sleep_resp: "Breathing Rate", hypopnea: "Hypopnea", hypopnea_unit: "/h", dur_tab: "Duration", reg_tab: "Regularity",
        tip_hc: "Unified energy score (0–100) combining overnight sleep recovery with daytime physical and mental drain.",
        tip_hc_wake: "Morning HybridCharge calculated right after waking up.",
        tip_hc_drain: "Net energy gained or drained since waking up.",
        tip_bio_phys: "Continuous physical energy reserve based on steps, workouts, and exertion.",
        tip_bio_ment: "Continuous mental energy reserve driven by daytime stress and HRV.",
        tip_exertion: "Cumulative daily physical load score.",
        tip_readiness: "Morning readiness score reflecting overnight HRV, RHR, and sleep recovery.",
        tip_hrv: "Heart Rate Variability (RMSSD / overnight average) — higher usually means better recovery.",
        tip_rhr: "Resting Heart Rate measured during sleep or deep rest.",
        tip_stress: "Estimated autonomic stress level (0–100) derived from HRV.",
        tip_pai: "Personal Activity Intelligence — 7-day rolling cardiovascular activity score (100+ is optimal).",
        tip_spo2: "Blood oxygen saturation percentage.",
        tip_skin_temp: "Skin temperature variation compared to your personal nocturnal baseline.",
        body_battery: "Body Battery", tr_readiness: "Training Readiness", bb_peak: "Peak / Wake",
        tip_bb: "Garmin Body Battery (0–100): energy reserve that recharges during rest/sleep and drains with stress and activity.",
        tip_bb_wake: "Morning or peak Body Battery level reached after recovery.",
        tip_tr: "Garmin Training Readiness (0–100): estimates how ready your body is for training today.",
        vitality: "Vitality", tip_vitality: "Xiaomi Vitality Score — 7-day rolling moderate-to-vigorous activity score (100+ is optimal).",
        title: "Title", hide_controls: "Clean mode (hide controls)",
        unit_system: "Unit system", unit_auto: "Auto (Home Assistant)", unit_metric: "Metric (km, m, kg)", unit_imperial: "Imperial (mi, ft, lb)",
        color_speed: "Color: Speed", color_hr: "Color: HR", map_lbl: "Map", map_dark: "Dark", map_light: "Topo/Light", map_sat: "Satellite",
        compare: "Compare", expand: "Expand", slow: "Slow", fast: "Fast", start: "Start", finish: "Finish",
        indoor_no_gps: "Indoor workout (no GPS track)", no_gps_alert: "No GPS track available.",
        details_show: "Detailed data ▾", details_hide: "Hide details ▴", session: "Session", all_sports: "All",
        duration: "Duration", avg_pace: "Avg pace", best_pace: "Best pace", avg_hr: "Avg HR", max_hr: "Max HR",
        calories: "Calories", avg_cadence: "Avg cadence", max_cadence: "Max cadence", avg_stride: "Avg stride", max_stride: "Max stride",
        steps: "Steps", load: "Load", vo2_max: "VO2 Max", avg_power: "Avg power", max_power: "Max power",
        elev_plus: "Elevation +", elev_minus: "Elevation -", alt_max: "Max altitude", alt_min: "Min altitude", alt_avg: "Avg altitude",
        te_aer: "Aerobic TE", te_ana: "Anaerobic TE", te_title: "Training Effect", te_aer_s: "Aerobic", te_ana_s: "Anaerobic",
        te_0: "No effect", te_1: "Minor", te_2: "Maintaining", te_3: "Improving", te_4: "Highly improving", te_5: "Overreaching",
        pace_km: "Pace", hr_bpm: "Heart rate (bpm)", hr_zones: "Heart rate zones", power_w: "Power (W)", alt_m: "Altitude",
        slope_dist: "Slope distribution", uphill: "Uphill", flat: "Flat", downhill: "Downhill",
        cadence_spm: "Cadence (SPM)", stride_cm: "Stride (cm)", rt_perf: "Real-time performance (%)",
        laps_title: "Splits per km", laps_unit: "laps", pace_col: "Pace", hr_col: "HR", time_col: "Time",
        avg_lbl: "Avg", opt_lbl: "Best", max_lbl: "Max", min_lbl: "Min",
        stats_title: "Overview & History", week: "Week", month: "Month", year: "Year", all: "All", this_week: "This week",
        tot_dist: "Total distance", tot_dur: "Total duration (h)", sessions: "Sessions", dur_h: "Duration", tot_cal: "Calories",
        dist_lbl: "Distribution", gear_title: "Gear", runs: "activities", km_left: "remaining", no_act: "No activities",
        weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
        days_arch: "days archived", syncing_arch: "Syncing", hist_charts: "History & Charts",
        d7: "7d", d30: "30d", d90: "90d", y1: "1 year", act_today: "Today's activity", dist: "Distance", act_min: "Active min",
        health_rec: "Health & Recovery", steps_hist: "Steps history", sleep_hist: "Sleep history", no_sleep: "No sleep recorded in this range",
        night_of: "Night of", deep: "Deep", light: "Light", rem: "REM", awake: "Awake", trends_title: "Health & Recovery Trends",
        score_short: "Score", readiness: "Readiness", bio_phys: "BioCharge Phys.", bio_ment: "BioCharge Ment.", insight: "Insight",
        skin_temp: "Skin temp", emotion: "Emotion", stress_cur: "Stress", stress_avg: "Avg stress", stress_mm: "Stress min/max",
        hrv_avg: "Avg HRV", hrv_last: "Last HRV", rhr: "Resting HR", lactate: "Lactate HR", pai: "Total PAI", spo2: "SpO2", sleep_score: "Sleep score",
        body_title: "Scale & Body Composition", last_weigh: "Last weigh-in", weigh_cnt: "weigh-ins", no_scale: "No scale data available",
        score: "Score", ideal_w: "Ideal", underw: "Underweight", normal: "Normal", overw: "Overweight", obese: "Obese",
        fat: "Body fat", muscle: "Muscle", skel_m: "Skeletal m.", water: "Body water", visc_fat: "Visceral fat",
        sub_fat: "Subcut. fat", bone: "Bone mass", protein: "Protein", bmr: "BMR", body_age: "Body age", years_u: "yrs",
        w_trend: "Weight trend", comp_trend: "Body Composition Comparison", weigh_hist: "Weigh-in history",
        date_col: "Date", weight_col: "Weight", fat_col: "Fat", musc_col: "Muscle", water_col: "Water",
        steps_today: "Steps today", sleep_lbl: "Sleep", last_night: "Last night", recovery: "Recovery", vitals: "Vitals",
        daily_state: "Daily status", last_workout: "Last workout", body_weight: "Body weight", no_hist: "No historical data available",
        st_rest: "Rest", st_low: "Low", st_good: "Good", st_opt: "Optimal", st_norm: "Normal",
        st_mod: "Moderate", st_high: "High", st_vhigh: "Very high", st_goal: "Goal 100+", vs_7d: "vs 7d avg",
        today: "Today", yesterday: "Yesterday", period: "Period", limit: "Limit", color: "Color", stride_in: "Stride (in)",
        nav_path: "Navigation link (e.g. /lovelace/zepp)", nav_per_tile: "Per-tile links (optional)", nav_hint: "Leave empty to use the main link",
        muscles_used: "Muscles used", muscles_prim: "Primary muscles", muscles_sec: "Secondary muscles", muscles_none: "Non-target",
        movement_eval: "Movement evaluation", stability: "Stability", consistency: "Consistency", continuity: "Continuity", rhythm: "Rhythm", speed_decay: "Speed Decay",
        set_details: "Set details", exercise_col: "Exercise", sets_lbl: "Sets", reps_lbl: "Reps", weight_lbl_s: "Weight", volume_lbl: "Total volume", rest_lbl: "Rest", free_set: "Free set",
        retry: "Retry", no_workouts: "No workouts synced yet", updated: "Updated", data_of: "Data from",
        cal_title: "Activity Calendar", cal_workouts: "Show workouts", cal_steps: "Show step goal", cal_sleep: "Show sleep",
        cal_scale: "Show weigh-ins", cal_no_data: "No data recorded for this day", cal_avg_steps: "avg steps", cal_avg_sleep: "avg sleep", cal_day_detail: "Show daily details",
        intervals_title: "Intervals", target_col: "Target", tpl_work: "Work", tpl_rest: "Rest",
    },
    it: {
        loading: "Caricamento WearableSync...", api_error: "Errore API WearableSync.", close: "Chiudi", refresh: "Aggiorna",
        style: "Stile grafico", device_icon: "Disegno dispositivo", show_switcher: "Mostra selettore stile", show_overview: "Mostra riepilogo superiore (Hero & KPI)", badge_count: "Numero di badge", badge_auto: "Auto (classico)",
        hybrid_charge: "HybridCharge", hc_wake: "Al risveglio", hc_drain: "Bilancio", hc_needs_sleep: "Richiede sonno con l'orologio",
        exertion: "Sforzo (Exertion)", sleep_reg: "Regolarità del sonno", sleep_hypno: "Ipnogramma, Battito & Respiro",
        sleep_hr: "FC Sonno", sleep_resp: "Freq. Respiratoria", hypopnea: "Ipopnea", hypopnea_unit: "/h", dur_tab: "Durata", reg_tab: "Regolarità",
        tip_hc: "Punteggio energetico unificato (0–100) che fonde il recupero del sonno con lo scarico fisico e mentale diurno.",
        tip_hc_wake: "HybridCharge calcolato al momento del risveglio mattutino.",
        tip_hc_drain: "Variazione netta (carica o scarico) accumulata dal risveglio ad adesso.",
        tip_bio_phys: "Riserva fisica continua basata su passi, allenamenti e sforzo cardiovascolare.",
        tip_bio_ment: "Riserva mentale continua guidata da stress diurno e variabilità cardiaca (HRV).",
        tip_exertion: "Indice cumulativo dello sforzo fisico giornaliero.",
        tip_readiness: "Indice di prontezza mattutina basato su HRV notturna, FC a riposo e recupero del sonno.",
        tip_hrv: "Variabilità della Frequenza Cardiaca (ms) — valori più alti indicano un miglior recupero.",
        tip_rhr: "Frequenza Cardiaca a Riposo rilevata durante il sonno o il riposo profondo.",
        tip_stress: "Livello di stress autonomico stimato (0–100) tramite HRV.",
        tip_pai: "Personal Activity Intelligence — punteggio settimanale di attività cardiovascolare (100+ ottimale).",
        tip_spo2: "Percentuale di saturazione dell'ossigeno nel sangue.",
        tip_skin_temp: "Variazione della temperatura cutanea rispetto alla tua media notturna.",
        body_battery: "Body Battery", tr_readiness: "Training Readiness", bb_peak: "Picco / Risveglio",
        tip_bb: "Garmin Body Battery (0–100): riserva energetica che si ricarica durante il sonno/riposo e si scarica con stress e attività.",
        tip_bb_wake: "Livello mattutino o picco massimo di Body Battery raggiunto dopo il recupero.",
        tip_tr: "Garmin Training Readiness (0–100): indica quanto il tuo fisico è pronto per allenarsi oggi.",
        vitality: "Vitality", tip_vitality: "Punteggio Vitality Xiaomi — attività cardiovascolare settimanale (100+ ottimale).",
        badge_slot: "Badge", account_lbl: "Account / Dispositivo", account_auto: "Auto (primo disponibile)", title: "Titolo", hide_controls: "Modalità pulita (nascondi controlli)",
        unit_system: "Sistema di misura", unit_auto: "Auto (Home Assistant)", unit_metric: "Metrico (km, m, kg)", unit_imperial: "Imperiale (mi, ft, lb)",
        color_speed: "Colora: Velocità", color_hr: "Colora: Battito", map_lbl: "Mappa", map_dark: "Scura", map_light: "Topo/Chiara", map_sat: "Satellite",
        compare: "Confronta", expand: "Espandi", slow: "Lento", fast: "Veloce", start: "Partenza", finish: "Arrivo",
        indoor_no_gps: "Allenamento indoor (nessuna traccia GPS)", no_gps_alert: "Nessuna traccia GPS disponibile.",
        details_show: "Dati dettagliati ▾", details_hide: "Nascondi dettagli ▴", session: "Sessione", all_sports: "Tutti",
        duration: "Tempo", avg_pace: "Passo medio", best_pace: "Passo migliore", avg_hr: "FC media", max_hr: "FC max",
        calories: "Calorie", avg_cadence: "Ritmo medio", max_cadence: "Freq. max", avg_stride: "Falcata media", max_stride: "Falcata max",
        steps: "Passi", load: "Carico", vo2_max: "VO2 Max", avg_power: "Potenza media", max_power: "Potenza max",
        elev_plus: "Elevazione +", elev_minus: "Elevazione -", alt_max: "Altitudine max", alt_min: "Altitudine min", alt_avg: "Altitudine media",
        te_aer: "Aerobico TE", te_ana: "Anaerobico TE", te_title: "Effetto allenamento", te_aer_s: "Aerobico", te_ana_s: "Anaerobico",
        te_0: "Nessun effetto", te_1: "Effetto minimo", te_2: "Mantenimento", te_3: "Buono", te_4: "Altamente efficace", te_5: "Eccessivo",
        pace_km: "Passo", hr_bpm: "Frequenza cardiaca (bpm)", hr_zones: "Zona di frequenza cardiaca", power_w: "Potenza (W)", alt_m: "Altitudine",
        slope_dist: "Distribuzione pendenza", uphill: "In salita", flat: "Piano", downhill: "In discesa",
        cadence_spm: "Cadenza (SPM)", stride_cm: "Falcata (cm)", rt_perf: "Prestazioni in tempo reale (%)",
        laps_title: "Dettagli per km", laps_unit: "giri", pace_col: "Ritmo", hr_col: "FC", time_col: "Tempo",
        avg_lbl: "Media", opt_lbl: "Ottimale", max_lbl: "Max", min_lbl: "Min",
        stats_title: "Panoramica & Storico", week: "Settimana", month: "Mese", year: "Anno", all: "Tutti", this_week: "Questa",
        tot_dist: "Chilometraggio totale", tot_dur: "Durata totale (ore)", sessions: "Sessioni", dur_h: "Durata", tot_cal: "Calorie",
        dist_lbl: "Distribuzione", gear_title: "Attrezzatura", runs: "uscite", km_left: "rimanenti", no_act: "Nessuna attività",
        weekdays: ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"],
        months: ["Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno", "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"],
        days_arch: "giorni in archivio", syncing_arch: "Archiviazione", hist_charts: "Storico & Grafici",
        d7: "7g", d30: "30g", d90: "90g", y1: "1 anno", act_today: "Attività attuale", dist: "Distanza", act_min: "Minuti attivi",
        health_rec: "Salute & Recupero", steps_hist: "Storico Passi", sleep_hist: "Storico Sonno", no_sleep: "Nessun sonno registrato in questo intervallo",
        night_of: "Notte del", deep: "Profondo", light: "Leggero", rem: "REM", awake: "Sveglio", trends_title: "Andamento Salute & Recupero",
        score_short: "Punt.", readiness: "Readiness", bio_phys: "BioCharge Fis.", bio_ment: "BioCharge Ment.", insight: "Insight",
        skin_temp: "Temp. cutanea", emotion: "Stato emotivo", stress_cur: "Stress attuale", stress_avg: "Stress medio", stress_mm: "Stress min/max",
        hrv_avg: "HRV medio", hrv_last: "HRV ultimo", rhr: "FC a riposo", lactate: "Soglia lattato", pai: "PAI totale", spo2: "SpO2", sleep_score: "Punteggio sonno",
        body_title: "Bilancia & Composizione", last_weigh: "Ultima pesata", weigh_cnt: "pesate", no_scale: "Nessun dato bilancia disponibile",
        score: "Punteggio", ideal_w: "Peso forma", underw: "Sottopeso", normal: "Normopeso", overw: "Sovrappeso", obese: "Obesità",
        fat: "Massa grassa", muscle: "Massa musc.", skel_m: "Muscolo sch.", water: "Acqua corp.", visc_fat: "Grasso visc.",
        sub_fat: "Grasso sott.", bone: "Massa ossea", protein: "Proteine", bmr: "Metabolismo", body_age: "Età corpo", years_u: "anni",
        w_trend: "Andamento Peso", comp_trend: "Confronto Composizione Corporea", weigh_hist: "Storico pesate",
        date_col: "Data", weight_col: "Peso", fat_col: "Grasso", musc_col: "Musc.", water_col: "Acqua",
        steps_today: "Passi Oggi", sleep_lbl: "Sonno", last_night: "Ultima notte", recovery: "Recupero", vitals: "Parametri Vitali",
        daily_state: "Stato giornaliero", last_workout: "Ultimo Allenamento", body_weight: "Peso Corporeo", no_hist: "Nessun dato storico disponibile",
        st_rest: "Riposo", st_low: "Basso", st_good: "Discreto", st_opt: "Ottimo", st_norm: "Normale",
        st_mod: "Medio", st_high: "Alto", st_vhigh: "Molto alto", st_goal: "Target 100+", vs_7d: "vs media 7g",
        today: "Oggi", yesterday: "Ieri", period: "Periodo", limit: "Limite", color: "Colore", stride_in: "Falcata (in)",
        nav_path: "Link navigazione (es. /lovelace/zepp)", nav_per_tile: "Link per singola tessera (opzionale)", nav_hint: "Lascia vuoto per usare il link principale",
        muscles_used: "Muscoli usati", muscles_prim: "Muscoli primari usati", muscles_sec: "Muscoli secondari usati", muscles_none: "Muscolo non obiettivo",
        movement_eval: "Valutazione del movimento", stability: "Stabilità", consistency: "Consistenza", continuity: "Continuità", rhythm: "Ritmo", speed_decay: "Calo velocità",
        set_details: "Dettagli serie", exercise_col: "Esercizio", sets_lbl: "Serie", reps_lbl: "Rip.", weight_lbl_s: "Peso", volume_lbl: "Volume totale", rest_lbl: "Recupero", free_set: "Scegli un allenamento",
        retry: "Riprova", no_workouts: "Nessun allenamento sincronizzato", updated: "Aggiornato", data_of: "Dati del",
        cal_title: "Calendario Attività", cal_workouts: "Mostra allenamenti", cal_steps: "Mostra obiettivo passi", cal_sleep: "Mostra sonno",
        cal_scale: "Mostra pesate", cal_no_data: "Nessun dato registrato per questo giorno", cal_avg_steps: "media passi", cal_avg_sleep: "sonno medio", cal_day_detail: "Mostra dettagli giornalieri",
        intervals_title: "Intervalli", target_col: "Obiettivo", tpl_work: "Lavoro", tpl_rest: "Riposo",
    },
    de: {
        loading: "WearableSync wird geladen...", api_error: "WearableSync API-Fehler.", close: "Schließen", refresh: "Aktualisieren",
        style: "Design-Stil", device_icon: "Gerätesymbol", show_switcher: "Stil-Umschalter anzeigen", show_overview: "Kopfzeile & KPIs anzeigen", badge_count: "Anzahl der Kacheln", badge_auto: "Auto (klassisch)",
        hybrid_charge: "HybridCharge", hc_wake: "Beim Aufwachen", hc_drain: "Bilanz", hc_needs_sleep: "Erfordert Schlaf mit Uhr",
        exertion: "Belastung", sleep_reg: "Schlafregelmäßigkeit", sleep_hypno: "Schlafphasen, Puls & Atmung",
        sleep_hr: "Schlaf-Puls", sleep_resp: "Atemfrequenz", hypopnea: "Hypopnoe", hypopnea_unit: "/h", dur_tab: "Dauer", reg_tab: "Regelmäßigkeit",
        tip_hc: "Kombinierter Energiewert (0–100) aus nächtlicher Erholung und Tagesbelastung.",
        tip_hc_wake: "Morgendlicher HybridCharge-Wert direkt nach dem Aufwachen.",
        tip_hc_drain: "Netto-Veränderung seit dem Aufwachen.",
        tip_bio_phys: "Kontinuierliche körperliche Energiereserve.",
        tip_bio_ment: "Kontinuierliche mentale Energiereserve aus Stress und HRV.",
        tip_exertion: "Kumulative Tagesbelastung.",
        tip_readiness: "Morgendliche Bereitschaft basierend auf HRV, Ruhepuls und Schlaf.",
        tip_hrv: "Herzfrequenzvariabilität (ms) — höhere Werte bedeuten bessere Erholung.",
        tip_rhr: "Ruhepuls während des Schlafs.",
        tip_stress: "Geschätztes Stresslevel (0–100).",
        tip_pai: "7-Tage-Herz-Kreislauf-Aktivitätswert (100+ optimal).",
        tip_spo2: "Blutsauerstoffsättigung (%).",
        tip_skin_temp: "Hauttemperaturabweichung vom Basiswert.",
        body_battery: "Body Battery", tr_readiness: "Trainingsbereitschaft", bb_peak: "Spitze / Aufwachen",
        tip_bb: "Garmin Body Battery (0–100): Energiereserve, die sich im Schlaf auflädt und durch Belastung entlädt.",
        tip_bb_wake: "Maximaler oder morgendlicher Body-Battery-Stand nach der Erholung.",
        tip_tr: "Garmin Trainingsbereitschaft (0–100): zeigt, wie bereit dein Körper heute fürs Training ist.",
        vitality: "Vitality", tip_vitality: "Xiaomi Vitality-Wert — 7-Tage-Herz-Kreislauf-Aktivitätswert (100+ optimal).",
        badge_slot: "Kachel", account_lbl: "Konto / Gerät", account_auto: "Auto (erstes Gerät)", title: "Titel", hide_controls: "Sauberer Modus (Steuerung ausblenden)",
        unit_system: "Einheitensystem", unit_auto: "Auto (Home Assistant)", unit_metric: "Metrisch (km, m, kg)", unit_imperial: "Imperial (mi, ft, lb)",
        color_speed: "Farbe: Tempo", color_hr: "Farbe: Puls", map_lbl: "Karte", map_dark: "Dunkel", map_light: "Topo/Hell", map_sat: "Satellit",
        compare: "Vergleichen", expand: "Erweitern", slow: "Langsam", fast: "Schnell", start: "Start", finish: "Ziel",
        indoor_no_gps: "Indoor-Training (keine GPS-Daten)", no_gps_alert: "Keine GPS-Spur verfügbar.",
        details_show: "Detaildaten ▾", details_hide: "Details ausblenden ▴", session: "Einheit", all_sports: "Alle",
        duration: "Dauer", avg_pace: "Ø Pace", best_pace: "Beste Pace", avg_hr: "Ø Puls", max_hr: "Max Puls",
        calories: "Kalorien", avg_cadence: "Ø Kadenz", max_cadence: "Max Kadenz", avg_stride: "Ø Schrittlänge", max_stride: "Max Schrittlänge",
        steps: "Schritte", load: "Belastung", vo2_max: "VO2 Max", avg_power: "Ø Leistung", max_power: "Max Leistung",
        elev_plus: "Aufstieg +", elev_minus: "Abstieg -", alt_max: "Max Höhe", alt_min: "Min Höhe", alt_avg: "Ø Höhe",
        te_aer: "Aerob TE", te_ana: "Anaerob TE", te_title: "Trainingseffekt", te_aer_s: "Aerob", te_ana_s: "Anaerob",
        te_0: "Kein Effekt", te_1: "Gering", te_2: "Erhalt", te_3: "Gut", te_4: "Stark verbessernd", te_5: "Überlastung",
        pace_km: "Pace", hr_bpm: "Herzfrequenz (bpm)", hr_zones: "Herzfrequenzzonen", power_w: "Leistung (W)", alt_m: "Höhe",
        slope_dist: "Steigungsverteilung", uphill: "Bergauf", flat: "Flach", downhill: "Bergab",
        cadence_spm: "Kadenz (SPM)", stride_cm: "Schrittlänge (cm)", rt_perf: "Echtzeitleistung (%)",
        laps_title: "Runden", laps_unit: "Runden", pace_col: "Pace", hr_col: "Puls", time_col: "Zeit",
        avg_lbl: "Ø", opt_lbl: "Best", max_lbl: "Max", min_lbl: "Min",
        stats_title: "Übersicht & Verlauf", week: "Woche", month: "Monat", year: "Jahr", all: "Alle", this_week: "Diese Woche",
        tot_dist: "Gesamtdistanz", tot_dur: "Gesamtdauer (Std.)", sessions: "Einheiten", dur_h: "Dauer", tot_cal: "Kalorien",
        dist_lbl: "Verteilung", gear_title: "Ausrüstung", runs: "Einsätze", km_left: "übrig", no_act: "Keine Aktivitäten",
        weekdays: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
        months: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
        days_arch: "Tage im Archiv", syncing_arch: "Synchronisiere", hist_charts: "Verlauf & Diagramme",
        d7: "7T", d30: "30T", d90: "90T", y1: "1 Jahr", act_today: "Heutige Aktivität", dist: "Distanz", act_min: "Aktive Min.",
        health_rec: "Gesundheit & Erholung", steps_hist: "Schritte-Verlauf", sleep_hist: "Schlaf-Verlauf", no_sleep: "Kein Schlaf in diesem Zeitraum",
        night_of: "Nacht vom", deep: "Tief", light: "Leicht", rem: "REM", awake: "Wach", trends_title: "Gesundheits- & Erholungstrends",
        score_short: "Pkt.", readiness: "Readiness", bio_phys: "BioCharge Phys.", bio_ment: "BioCharge Ment.", insight: "Insight",
        skin_temp: "Hauttemp.", emotion: "Emotion", stress_cur: "Stress", stress_avg: "Ø Stress", stress_mm: "Stress Min/Max",
        hrv_avg: "Ø HRV", hrv_last: "Letzte HRV", rhr: "Ruhepuls", lactate: "Laktatschwelle", pai: "PAI Gesamt", spo2: "SpO2", sleep_score: "Schlafwert",
        body_title: "Waage & Körperanalyse", last_weigh: "Letzte Messung", weigh_cnt: "Messungen", no_scale: "Keine Waagedaten verfügbar",
        score: "Bewertung", ideal_w: "Idealgewicht", underw: "Untergewicht", normal: "Normalgewicht", overw: "Übergewicht", obese: "Adipositas",
        fat: "Körperfett", muscle: "Muskelanteil", skel_m: "Skelettmuskel", water: "Körperwasser", visc_fat: "Viszeralfett",
        sub_fat: "Subk. Fett", bone: "Knochenmasse", protein: "Protein", bmr: "Grundumsatz", body_age: "Körperalter", years_u: "J.",
        w_trend: "Gewichtsverlauf", comp_trend: "Körperanalyse-Vergleich", weigh_hist: "Messverlauf",
        date_col: "Datum", weight_col: "Gewicht", fat_col: "Fett", musc_col: "Muskel", water_col: "Wasser",
        steps_today: "Schritte heute", sleep_lbl: "Schlaf", last_night: "Letzte Nacht", recovery: "Erholung", vitals: "Vitalwerte",
        daily_state: "Tagesstatus", last_workout: "Letztes Training", body_weight: "Körpergewicht", no_hist: "Keine Verlaufsdaten verfügbar",
        st_rest: "Ruhe", st_low: "Niedrig", st_good: "Gut", st_opt: "Optimal", st_norm: "Normal",
        st_mod: "Mäßig", st_high: "Hoch", st_vhigh: "Sehr hoch", st_goal: "Ziel 100+", vs_7d: "vs 7T-Ø",
        today: "Heute", yesterday: "Gestern", period: "Zeitraum", limit: "Limit", color: "Farbe", stride_in: "Schrittlänge (in)",
        nav_path: "Navigationslink (z.B. /lovelace/zepp)", nav_per_tile: "Links pro Kachel (optional)", nav_hint: "Leer lassen für Hauptlink",
        muscles_used: "Beanspruchte Muskeln", muscles_prim: "Primärmuskeln", muscles_sec: "Sekundärmuskeln", muscles_none: "Nicht aktiv",
        movement_eval: "Bewegungsbewertung", stability: "Stabilität", consistency: "Konstanz", continuity: "Kontinuität", rhythm: "Rhythmus", speed_decay: "Tempo-Abfall",
        set_details: "Satzdetails", exercise_col: "Übung", sets_lbl: "Sätze", reps_lbl: "Wdh.", weight_lbl_s: "Gewicht", volume_lbl: "Gesamtvolumen", rest_lbl: "Pause", free_set: "Freier Satz",
        retry: "Erneut versuchen", no_workouts: "Noch keine Trainings", updated: "Aktualisiert", data_of: "Daten vom",
        cal_title: "Aktivitätskalender", cal_workouts: "Trainings anzeigen", cal_steps: "Schrittziel anzeigen", cal_sleep: "Schlaf anzeigen",
        cal_scale: "Wiegedaten anzeigen", cal_no_data: "Keine Daten für diesen Tag", cal_avg_steps: "Ø Schritte", cal_avg_sleep: "Ø Schlaf", cal_day_detail: "Tagesdetails anzeigen",
        intervals_title: "Intervalle", target_col: "Ziel", tpl_work: "Training", tpl_rest: "Pause",
    },
    fr: {
        loading: "Chargement WearableSync...", api_error: "Erreur API WearableSync.", close: "Fermer", refresh: "Actualiser",
        style: "Style visuel", device_icon: "Icône appareil", show_switcher: "Afficher sélecteur de style", show_overview: "Afficher le résumé supérieur", badge_count: "Nombre de badges", badge_auto: "Auto (classique)",
        hybrid_charge: "HybridCharge", hc_wake: "Au réveil", hc_drain: "Bilan", hc_needs_sleep: "Nécessite le sommeil avec montre",
        exertion: "Effort", sleep_reg: "Régularité du sommeil", sleep_hypno: "Hypnogramme, FC & Respiration",
        sleep_hr: "FC Sommeil", sleep_resp: "Fréq. respiratoire", hypopnea: "Hypopnée", hypopnea_unit: "/h", dur_tab: "Durée", reg_tab: "Régularité",
        tip_hc: "Score d'énergie unifié (0–100) combinant récupération nocturne et dépense du jour.",
        tip_hc_wake: "HybridCharge calculé au réveil.",
        tip_hc_drain: "Variation nette depuis le réveil.",
        tip_bio_phys: "Réserve d'énergie physique continue.",
        tip_bio_ment: "Réserve mentale continue (stress et VFC).",
        tip_exertion: "Score d'effort physique cumulé.",
        tip_readiness: "Score de préparation matinale (VFC, FC repos, sommeil).",
        tip_hrv: "Variabilité de fréquence cardiaque (ms).",
        tip_rhr: "Fréquence cardiaque au repos.",
        tip_stress: "Niveau de stress estimé (0–100).",
        tip_pai: "Score d'activité cardiovasculaire sur 7 jours (100+ optimal).",
        tip_spo2: "Saturation en oxygène dans le sang (%).",
        tip_skin_temp: "Variation de température cutanée nocturne.",
        body_battery: "Body Battery", tr_readiness: "Préparation entraînement", bb_peak: "Pic / Réveil",
        tip_bb: "Garmin Body Battery (0–100) : réserve d'énergie qui se recharge au repos et diminue avec le stress et l'effort.",
        tip_bb_wake: "Niveau matinal ou maximal de Body Battery après récupération.",
        tip_tr: "Garmin Préparation à l'entraînement (0–100) : indique votre disponibilité physique du jour.",
        vitality: "Vitalité", tip_vitality: "Score Vitalité Xiaomi — activité cardiovasculaire sur 7 jours (100+ optimal).",
        badge_slot: "Badge", account_lbl: "Compte / Appareil", account_auto: "Auto (premier)", title: "Titre", hide_controls: "Mode épuré (masquer les contrôles)",
        unit_system: "Système d'unités", unit_auto: "Auto (Home Assistant)", unit_metric: "Métrique (km, m, kg)", unit_imperial: "Impérial (mi, ft, lb)",
        color_speed: "Couleur : Vitesse", color_hr: "Couleur : Pouls", map_lbl: "Carte", map_dark: "Sombre", map_light: "Topo/Claire", map_sat: "Satellite",
        compare: "Comparer", expand: "Agrandir", slow: "Lent", fast: "Rapide", start: "Départ", finish: "Arrivée",
        indoor_no_gps: "Entraînement en intérieur (pas de GPS)", no_gps_alert: "Aucune trace GPS disponible.",
        details_show: "Données détaillées ▾", details_hide: "Masquer détails ▴", session: "Séance", all_sports: "Tous",
        duration: "Durée", avg_pace: "Allure moy.", best_pace: "Meilleure allure", avg_hr: "FC moy.", max_hr: "FC max",
        calories: "Calories", avg_cadence: "Cadence moy.", max_cadence: "Cadence max", avg_stride: "Foulée moy.", max_stride: "Foulée max",
        steps: "Pas", load: "Charge", vo2_max: "VO2 Max", avg_power: "Puissance moy.", max_power: "Puissance max",
        elev_plus: "Dénivelé +", elev_minus: "Dénivelé -", alt_max: "Alt. max", alt_min: "Alt. min", alt_avg: "Alt. moy.",
        te_aer: "TE Aérobie", te_ana: "TE Anaérobie", te_title: "Effet d'entraînement", te_aer_s: "Aérobie", te_ana_s: "Anaérobie",
        te_0: "Aucun effet", te_1: "Mineur", te_2: "Maintien", te_3: "Bon", te_4: "Très efficace", te_5: "Excessif",
        pace_km: "Allure", hr_bpm: "Fréquence cardiaque (bpm)", hr_zones: "Zones cardiaques", power_w: "Puissance (W)", alt_m: "Altitude",
        slope_dist: "Répartition des pentes", uphill: "Montée", flat: "Plat", downhill: "Descente",
        cadence_spm: "Cadence (SPM)", stride_cm: "Foulée (cm)", rt_perf: "Performance en temps réel (%)",
        laps_title: "Tours", laps_unit: "tours", pace_col: "Allure", hr_col: "FC", time_col: "Temps",
        avg_lbl: "Moy.", opt_lbl: "Meil.", max_lbl: "Max", min_lbl: "Min",
        stats_title: "Aperçu & Historique", week: "Semaine", month: "Mois", year: "Année", all: "Tous", this_week: "Cette sem.",
        tot_dist: "Distance totale", tot_dur: "Durée totale (h)", sessions: "Séances", dur_h: "Durée", tot_cal: "Calories",
        dist_lbl: "Répartition", gear_title: "Équipement", runs: "sorties", km_left: "restants", no_act: "Aucune activité",
        weekdays: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
        months: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"],
        days_arch: "jours archivés", syncing_arch: "Synchronisation", hist_charts: "Historique & Graphiques",
        d7: "7j", d30: "30j", d90: "90j", y1: "1 an", act_today: "Activité du jour", dist: "Distance", act_min: "Min. actives",
        health_rec: "Santé & Récupération", steps_hist: "Historique Pas", sleep_hist: "Historique Sommeil", no_sleep: "Aucun sommeil enregistré",
        night_of: "Nuit du", deep: "Profond", light: "Léger", rem: "REM", awake: "Éveillé", trends_title: "Tendances Santé & Récupération",
        score_short: "Score", readiness: "Readiness", bio_phys: "BioCharge Phys.", bio_ment: "BioCharge Ment.", insight: "Insight",
        skin_temp: "Temp. cutanée", emotion: "Émotion", stress_cur: "Stress", stress_avg: "Stress moy.", stress_mm: "Stress min/max",
        hrv_avg: "HRV moy.", hrv_last: "Dernier HRV", rhr: "FC repos", lactate: "Seuil lactique", pai: "PAI total", spo2: "SpO2", sleep_score: "Score sommeil",
        body_title: "Balance & Composition", last_weigh: "Dernière pesée", weigh_cnt: "pesées", no_scale: "Aucune donnée de balance",
        score: "Score", ideal_w: "Poids idéal", underw: "Insuffisant", normal: "Normal", overw: "Surpoids", obese: "Obésité",
        fat: "Masse grasse", muscle: "Muscle", skel_m: "Muscle sq.", water: "Eau corp.", visc_fat: "Graisse visc.",
        sub_fat: "Graisse sous-c.", bone: "Masse oss.", protein: "Protéines", bmr: "Métabolisme", body_age: "Âge corp.", years_u: "ans",
        w_trend: "Évolution du Poids", comp_trend: "Comparaison Composition", weigh_hist: "Historique pesées",
        date_col: "Date", weight_col: "Poids", fat_col: "Gras", musc_col: "Musc.", water_col: "Eau",
        steps_today: "Pas du jour", sleep_lbl: "Sommeil", last_night: "Dernière nuit", recovery: "Récupération", vitals: "Constantes",
        daily_state: "État du jour", last_workout: "Dernière séance", body_weight: "Poids corporel", no_hist: "Aucune donnée historique",
        st_rest: "Repos", st_low: "Faible", st_good: "Bon", st_opt: "Optimal", st_norm: "Normal",
        st_mod: "Modéré", st_high: "Élevé", st_vhigh: "Très élevé", st_goal: "Objectif 100+", vs_7d: "vs moy. 7j",
        today: "Aujourd'hui", yesterday: "Hier", period: "Période", limit: "Limite", color: "Couleur", stride_in: "Foulée (in)",
        nav_path: "Lien de navigation (ex. /lovelace/zepp)", nav_per_tile: "Liens par tuile (optionnel)", nav_hint: "Laisser vide pour utiliser le lien principal",
        muscles_used: "Muscles sollicités", muscles_prim: "Muscles primaires", muscles_sec: "Muscles secondaires", muscles_none: "Non ciblé",
        movement_eval: "Évaluation du mouvement", stability: "Stabilité", consistency: "Constance", continuity: "Continuité", rhythm: "Rythme", speed_decay: "Baisse de vitesse",
        set_details: "Détails des séries", exercise_col: "Exercice", sets_lbl: "Séries", reps_lbl: "Rép.", weight_lbl_s: "Poids", volume_lbl: "Volume total", rest_lbl: "Repos", free_set: "Série libre",
        retry: "Réessayer", no_workouts: "Aucune séance synchronisée", updated: "Mis à jour", data_of: "Données du",
        cal_title: "Calendrier d'activité", cal_workouts: "Afficher séances", cal_steps: "Objectif de pas", cal_sleep: "Afficher sommeil",
        cal_scale: "Afficher pesées", cal_no_data: "Aucune donnée pour ce jour", cal_avg_steps: "pas moy.", cal_avg_sleep: "sommeil moy.", cal_day_detail: "Afficher détails du jour",
        intervals_title: "Intervalles", target_col: "Objectif", tpl_work: "Effort", tpl_rest: "Repos",
    },
    es: {
        loading: "Cargando WearableSync...", api_error: "Error de API WearableSync.", close: "Cerrar", refresh: "Actualizar",
        style: "Estilo visual", device_icon: "Icono dispositivo", show_switcher: "Mostrar selector de estilo", show_overview: "Mostrar resumen superior", badge_count: "Número de tarjetas", badge_auto: "Auto (clásico)",
        hybrid_charge: "HybridCharge", hc_wake: "Al despertar", hc_drain: "Balance", hc_needs_sleep: "Requiere dormir con el reloj",
        exertion: "Esfuerzo", sleep_reg: "Regularidad del sueño", sleep_hypno: "Fases, Pulso y Respiración",
        sleep_hr: "FC Sueño", sleep_resp: "Frec. respiratoria", hypopnea: "Hipopnea", hypopnea_unit: "/h", dur_tab: "Duración", reg_tab: "Regularidad",
        tip_hc: "Puntuación de energía unificada (0–100) que combina recuperación nocturna y gasto diario.",
        tip_hc_wake: "HybridCharge calculado al despertar.",
        tip_hc_drain: "Variación neta desde el despertar.",
        tip_bio_phys: "Reserva física continua.",
        tip_bio_ment: "Reserva mental continua (estrés y VFC).",
        tip_exertion: "Índice acumulado de esfuerzo diario.",
        tip_readiness: "Nivel de preparación matutina (VFC, FC reposo, sueño).",
        tip_hrv: "Variabilidad de frecuencia cardíaca (ms).",
        tip_rhr: "Frecuencia cardíaca en reposo.",
        tip_stress: "Nivel de estrés estimado (0–100).",
        tip_pai: "Puntuación semanal de actividad cardiovascular (100+ óptimo).",
        tip_spo2: "Saturación de oxígeno en sangre (%).",
        tip_skin_temp: "Variación de temperatura cutánea nocturna.",
        body_battery: "Body Battery", tr_readiness: "Predisposición", bb_peak: "Pico / Despertar",
        tip_bb: "Garmin Body Battery (0–100): reserva de energía que se recarga al dormir y se consume con el estrés y la actividad.",
        tip_bb_wake: "Nivel máximo o matutino de Body Battery tras el descanso.",
        tip_tr: "Garmin Predisposición para entrenar (0–100): indica lo preparado que está tu cuerpo hoy.",
        vitality: "Vitalidad", tip_vitality: "Puntuación de Vitalidad Xiaomi — actividad cardiovascular semanal (100+ óptimo).",
        badge_slot: "Tarjeta", account_lbl: "Cuenta / Dispositivo", account_auto: "Auto (primero)", title: "Título", hide_controls: "Modo limpio (ocultar controles)",
        unit_system: "Sistema de unidades", unit_auto: "Auto (Home Assistant)", unit_metric: "Métrico (km, m, kg)", unit_imperial: "Imperial (mi, ft, lb)",
        color_speed: "Color: Velocidad", color_hr: "Color: Pulso", map_lbl: "Mapa", map_dark: "Oscuro", map_light: "Topo/Claro", map_sat: "Satélite",
        compare: "Comparar", expand: "Ampliar", slow: "Lento", fast: "Rápido", start: "Inicio", finish: "Fin",
        indoor_no_gps: "Entrenamiento en interior (sin GPS)", no_gps_alert: "Sin ruta GPS disponible.",
        details_show: "Datos detallados ▾", details_hide: "Ocultar detalles ▴", session: "Sesión", all_sports: "Todos",
        duration: "Duración", avg_pace: "Ritmo medio", best_pace: "Mejor ritmo", avg_hr: "FC media", max_hr: "FC máx",
        calories: "Calorías", avg_cadence: "Cadencia media", max_cadence: "Cadencia máx", avg_stride: "Zancada media", max_stride: "Zancada máx",
        steps: "Pasos", load: "Carga", vo2_max: "VO2 Max", avg_power: "Potencia media", max_power: "Potencia máx",
        elev_plus: "Desnivel +", elev_minus: "Desnivel -", alt_max: "Alt. máx", alt_min: "Alt. mín", alt_avg: "Alt. media",
        te_aer: "TE Aeróbico", te_ana: "TE Anaeróbico", te_title: "Efecto entrenamiento", te_aer_s: "Aeróbico", te_ana_s: "Anaeróbico",
        te_0: "Sin efecto", te_1: "Mínimo", te_2: "Mantenimiento", te_3: "Bueno", te_4: "Muy eficaz", te_5: "Excesivo",
        pace_km: "Ritmo", hr_bpm: "Frecuencia cardíaca (bpm)", hr_zones: "Zonas cardíacas", power_w: "Potencia (W)", alt_m: "Altitud",
        slope_dist: "Distribución de pendiente", uphill: "Subida", flat: "Llano", downhill: "Bajada",
        cadence_spm: "Cadencia (SPM)", stride_cm: "Zancada (cm)", rt_perf: "Rendimiento en tiempo real (%)",
        laps_title: "Vueltas", laps_unit: "vueltas", pace_col: "Ritmo", hr_col: "FC", time_col: "Tiempo",
        avg_lbl: "Media", opt_lbl: "Mejor", max_lbl: "Máx", min_lbl: "Mín",
        stats_title: "Resumen e Historial", week: "Semana", month: "Mes", year: "Año", all: "Todos", this_week: "Esta sem.",
        tot_dist: "Distancia total", tot_dur: "Duración total (h)", sessions: "Sesiones", dur_h: "Duración", tot_cal: "Calorías",
        dist_lbl: "Distribución", gear_title: "Equipamiento", runs: "sesiones", km_left: "restantes", no_act: "Sin actividades",
        weekdays: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
        months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
        days_arch: "días archivados", syncing_arch: "Sincronizando", hist_charts: "Historial y Gráficos",
        d7: "7d", d30: "30d", d90: "90d", y1: "1 año", act_today: "Actividad de hoy", dist: "Distancia", act_min: "Min. activos",
        health_rec: "Salud y Recuperación", steps_hist: "Historial de Pasos", sleep_hist: "Historial de Sueño", no_sleep: "Sin sueño registrado en este rango",
        night_of: "Noche del", deep: "Profundo", light: "Ligero", rem: "REM", awake: "Despierto", trends_title: "Tendencias Salud y Recuperación",
        score_short: "Punt.", readiness: "Readiness", bio_phys: "BioCharge Fís.", bio_ment: "BioCharge Ment.", insight: "Insight",
        skin_temp: "Temp. piel", emotion: "Emoción", stress_cur: "Estrés", stress_avg: "Estrés medio", stress_mm: "Estrés mín/máx",
        hrv_avg: "HRV medio", hrv_last: "Último HRV", rhr: "FC reposo", lactate: "Umbral lactato", pai: "PAI total", spo2: "SpO2", sleep_score: "Punt. sueño",
        body_title: "Báscula y Composición", last_weigh: "Último pesaje", weigh_cnt: "pesajes", no_scale: "Sin datos de báscula",
        score: "Puntuación", ideal_w: "Peso ideal", underw: "Bajo peso", normal: "Normal", overw: "Sobrepeso", obese: "Obesidad",
        fat: "Grasa corp.", muscle: "Músculo", skel_m: "Músc. esq.", water: "Agua corp.", visc_fat: "Grasa visc.",
        sub_fat: "Grasa subc.", bone: "Masa ósea", protein: "Proteína", bmr: "Metabolismo", body_age: "Edad corp.", years_u: "años",
        w_trend: "Tendencia Peso", comp_trend: "Comparativa Composición", weigh_hist: "Historial pesajes",
        date_col: "Fecha", weight_col: "Peso", fat_col: "Grasa", musc_col: "Músc.", water_col: "Agua",
        steps_today: "Pasos hoy", sleep_lbl: "Sueño", last_night: "Última noche", recovery: "Recuperación", vitals: "Vitales",
        daily_state: "Estado diario", last_workout: "Último entreno", body_weight: "Peso corporal", no_hist: "Sin datos históricos",
        st_rest: "Reposo", st_low: "Bajo", st_good: "Bueno", st_opt: "Óptimo", st_norm: "Normal",
        st_mod: "Moderado", st_high: "Alto", st_vhigh: "Muy alto", st_goal: "Meta 100+", vs_7d: "vs media 7d",
        today: "Hoy", yesterday: "Ayer", period: "Período", limit: "Límite", color: "Color", stride_in: "Zancada (in)",
        nav_path: "Enlace de navegación (ej. /lovelace/zepp)", nav_per_tile: "Enlaces por tarjeta (opcional)", nav_hint: "Dejar vacío para usar el enlace principal",
        muscles_used: "Músculos usados", muscles_prim: "Músculos primarios", muscles_sec: "Músculos secundarios", muscles_none: "No objetivo",
        movement_eval: "Evaluación del movimiento", stability: "Estabilidad", consistency: "Consistencia", continuity: "Continuidad", rhythm: "Ritmo", speed_decay: "Caída de vel.",
        set_details: "Detalles de series", exercise_col: "Ejercicio", sets_lbl: "Series", reps_lbl: "Rep.", weight_lbl_s: "Peso", volume_lbl: "Volumen total", rest_lbl: "Descanso", free_set: "Serie libre",
        retry: "Reintentar", no_workouts: "Sin entrenamientos sincronizados", updated: "Actualizado", data_of: "Datos del",
        cal_title: "Calendario de Actividad", cal_workouts: "Mostrar entrenos", cal_steps: "Objetivo de pasos", cal_sleep: "Mostrar sueño",
        cal_scale: "Mostrar pesajes", cal_no_data: "Sin datos para este día", cal_avg_steps: "pasos med.", cal_avg_sleep: "sueño med.", cal_day_detail: "Mostrar detalles diarios",
        intervals_title: "Intervalos", target_col: "Objetivo", tpl_work: "Trabajo", tpl_rest: "Descanso",
    },
};

const SPORT_I18N = {
    "outdoor running": { it: "Corsa all'aperto", de: "Laufen Outdoor", fr: "Course en extérieur", es: "Carrera al aire libre" },
    "treadmill": { it: "Tapis roulant", de: "Laufband", fr: "Tapis de course", es: "Cinta de correr" },
    "trail running": { it: "Trail running", de: "Trailrunning", fr: "Trail", es: "Trail running" },
    "track running": { it: "Corsa in pista", de: "Bahnlauf", fr: "Course sur piste", es: "Carrera en pista" },
    "park running": { it: "Corsa al parco", de: "Parklauf", fr: "Course au parc", es: "Carrera en parque" },
    "ultramarathon": { it: "Ultramaratona", de: "Ultramarathon", fr: "Ultramarathon", es: "Ultramaratón" },
    "walking": { it: "Camminata", de: "Gehen", fr: "Marche", es: "Caminata" },
    "indoor walking": { it: "Camminata indoor", de: "Gehen Indoor", fr: "Marche en intérieur", es: "Caminata interior" },
    "dog walking": { it: "Passeggiata col cane", de: "Gassi gehen", fr: "Promenade du chien", es: "Paseo con perro" },
    "race walking": { it: "Marcia", de: "Gehen (Wettkampf)", fr: "Marche athlétique", es: "Marcha atlética" },
    "outdoor cycling": { it: "Ciclismo all'aperto", de: "Radfahren Outdoor", fr: "Cyclisme extérieur", es: "Ciclismo exterior" },
    "indoor cycling": { it: "Ciclismo indoor", de: "Radfahren Indoor", fr: "Cyclisme intérieur", es: "Ciclismo interior" },
    "road cycling": { it: "Bici da strada", de: "Rennrad", fr: "Vélo de route", es: "Ciclismo de carretera" },
    "mountain biking": { it: "Mountain bike", de: "Mountainbike", fr: "VTT", es: "Ciclismo de montaña" },
    "gravel cycling": { it: "Ciclismo gravel", de: "Gravelbike", fr: "Gravel", es: "Ciclismo gravel" },
    "bike commuting": { it: "Tragitto in bici", de: "Pendeln per Rad", fr: "Vélotaf", es: "Desplazamiento en bici" },
    "bike touring": { it: "Cicloturismo", de: "Radtour", fr: "Cyclotourisme", es: "Cicloturismo" },
    "pool swimming": { it: "Nuoto in piscina", de: "Schwimmen (Becken)", fr: "Natation en piscine", es: "Natación en piscina" },
    "open water swimming": { it: "Nuoto in acque libere", de: "Freiwasserschwimmen", fr: "Natation en eau libre", es: "Natación en aguas abiertas" },
    "free training": { it: "Allenamento libero", de: "Freies Training", fr: "Entraînement libre", es: "Entrenamiento libre" },
    "indoor fitness": { it: "Fitness indoor", de: "Indoor-Fitness", fr: "Fitness en salle", es: "Fitness interior" },
    "strength training": { it: "Allenamento forza", de: "Krafttraining", fr: "Musculation", es: "Entrenamiento de fuerza" },
    "core training": { it: "Allenamento core", de: "Core-Training", fr: "Gainage / Core", es: "Entrenamiento de core" },
    "cross training": { it: "Cross training", de: "Cross-Training", fr: "Cross-training", es: "Entrenamiento cruzado" },
    "hybrid training": { it: "Allenamento hybrid", de: "Hybrid-Training", fr: "Entraînement hybride", es: "Entrenamiento híbrido" },
    "hyrox race": { it: "Gara HYROX", de: "HYROX-Rennen", fr: "Course HYROX", es: "Carrera HYROX" },
    "hyrox training": { it: "Allenamento HYROX", de: "HYROX-Training", fr: "Entraînement HYROX", es: "Entrenamiento HYROX" },
    "outdoor hiking": { it: "Escursionismo", de: "Wandern", fr: "Randonnée", es: "Senderismo" },
    "hiking": { it: "Escursionismo", de: "Wandern", fr: "Randonnée", es: "Senderismo" },
    "mountaineering": { it: "Alpinismo", de: "Bergsteigen", fr: "Alpinisme", es: "Alpinismo" },
    "rucking": { it: "Marcia con zaino", de: "Rucking", fr: "Marche lestée", es: "Rucking" },
    "rock climbing": { it: "Arrampicata", de: "Klettern", fr: "Escalade", es: "Escalada" },
    "indoor rock climbing": { it: "Arrampicata indoor", de: "Indoor-Klettern", fr: "Escalade en salle", es: "Escalada interior" },
    "snowboarding": { it: "Snowboard", de: "Snowboarden", fr: "Snowboard", es: "Snowboard" },
    "skiing": { it: "Sci", de: "Skifahren", fr: "Ski", es: "Esquí" },
    "downhill skiing": { it: "Sci alpino", de: "Ski Alpin", fr: "Ski alpin", es: "Esquí alpino" },
    "cross-country skiing": { it: "Sci di fondo", de: "Skilanglauf", fr: "Ski de fond", es: "Esquí de fondo" },
    "ski mountaineering": { it: "Scialpinismo", de: "Skitouren", fr: "Ski de randonnée", es: "Esquí de montaña" },
    "snowshoeing": { it: "Ciaspolata", de: "Schneeschuhwandern", fr: "Raquettes", es: "Raquetas de nieve" },
    "elliptical": { it: "Ellittica", de: "Crosstrainer", fr: "Vélo elliptique", es: "Elíptica" },
    "stair climbing": { it: "Salire le scale", de: "Treppensteigen", fr: "Montée d'escaliers", es: "Subir escaleras" },
    "jump rope": { it: "Salto con la corda", de: "Seilspringen", fr: "Corde à sauter", es: "Saltar a la comba" },
    "rowing": { it: "Canottaggio", de: "Rudern", fr: "Aviron", es: "Remo" },
    "kayaking": { it: "Kayak", de: "Kajak", fr: "Kayak", es: "Kayak" },
    "stand up paddleboarding (sup)": { it: "SUP", de: "SUP", fr: "Stand up paddle", es: "SUP" },
    "surfing": { it: "Surf", de: "Surfen", fr: "Surf", es: "Surf" },
    "sailing": { it: "Vela", de: "Segeln", fr: "Voile", es: "Vela" },
    "stretching": { it: "Stretching", de: "Dehnen", fr: "Étirements", es: "Estiramientos" },
    "flexibility": { it: "Flessibilità", de: "Flexibilität", fr: "Souplesse", es: "Flexibilidad" },
    "aerobics": { it: "Aerobica", de: "Aerobic", fr: "Aérobic", es: "Aeróbic" },
    "mixed aerobics": { it: "Aerobica mista", de: "Aerobic Mix", fr: "Aérobic mixte", es: "Aeróbic mixto" },
    "gymnastics": { it: "Ginnastica", de: "Turnen", fr: "Gymnastique", es: "Gimnasia" },
    "boxing": { it: "Boxe", de: "Boxen", fr: "Boxe", es: "Boxeo" },
    "soccer": { it: "Calcio", de: "Fußball", fr: "Football", es: "Fútbol" },
    "indoor soccer": { it: "Calcio indoor", de: "Hallenfußball", fr: "Futsal", es: "Fútbol sala" },
    "basketball": { it: "Basket", de: "Basketball", fr: "Basket-ball", es: "Baloncesto" },
    "volleyball": { it: "Pallavolo", de: "Volleyball", fr: "Volley-ball", es: "Voleibol" },
    "table tennis": { it: "Tennis da tavolo", de: "Tischtennis", fr: "Tennis de table", es: "Tenis de mesa" },
    "hunting": { it: "Caccia", de: "Jagen", fr: "Chasse", es: "Caza" },
    "fishing": { it: "Pesca", de: "Angeln", fr: "Pêche", es: "Pesca" },
};

function getLang(hass) {
    const raw = (hass && (hass.language || hass.locale?.language)) || navigator.language || "en";
    const code = String(raw).split("-")[0].toLowerCase();
    return LANG_DICT[code] ? code : "en";
}

function tr(hass, key) {
    const code = getLang(hass);
    return LANG_DICT[code]?.[key] ?? LANG_DICT.en[key] ?? key;
}

function trSport(hass, sportName) {
    if (!sportName) return "";
    const lang = getLang(hass);
    if (lang === "en") return String(sportName);
    const raw = String(sportName);
    const idx = raw.indexOf(" - ");
    const base = (idx >= 0 ? raw.slice(0, idx) : raw).trim();
    const suffix = idx >= 0 ? raw.slice(idx) : "";
    const translated = SPORT_I18N[base.toLowerCase()]?.[lang] || base;
    return translated + suffix;
}


/** Grafici SVG condivisi per WearableSync Cards (con adattamento automatico al tema). */
function svgRing(pct, color, size = 46, glow = false, style = "zepp") {
    const c = themeColor(color, style);
    const p = Math.max(0, Math.min(100, pct || 0)), r = 18, circ = 2 * Math.PI * r, dash = (p / 100) * circ;
    const filt = glow && style !== "editorial" ? `filter:drop-shadow(0 0 6px ${c});` : "";
    return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" style="flex-shrink:0; ${filt}"><circle cx="22" cy="22" r="${r}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="4"/><circle cx="22" cy="22" r="${r}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 22 22)"/><text x="22" y="25" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">${Math.round(p)}%</text></svg>`;
}

function svgSparkline(values, color, id, style = "cyber") {
    const c = themeColor(color, style);
    const isEd = style === "editorial";
    const pts = (values || []).filter((v) => v != null && !Number.isNaN(Number(v))).map(Number);
    if (pts.length < 2) {
        const bg = isEd ? `${c}33` : `linear-gradient(90deg, ${c}44, ${c})`;
        const sh = isEd ? "" : `box-shadow:0 0 8px ${c}66;`;
        return `<div style="height:24px; display:flex; align-items:center;"><div style="width:100%; height:4px; border-radius:99px; background:${bg}; ${sh}"></div></div>`;
    }
    const minV = Math.min(...pts), maxV = Math.max(...pts), span = Math.max(0.5, maxV - minV), W = 140, H = 28, P = 3;
    const coords = pts.map((v, i) => [(i / (pts.length - 1)) * W, H - P - ((v - minV) / span) * (H - P * 2)].map((n) => n.toFixed(1)));
    const lineD = coords.map((pt, i) => `${i === 0 ? "M" : "L"}${pt[0]},${pt[1]}`).join(" ");
    const areaD = `${lineD} L${W},${H} L0,${H} Z`, last = coords[coords.length - 1];
    const lineFilt = isEd ? "" : `style="filter:drop-shadow(0 0 4px ${c});"`;
    const opTop = isEd ? "0.22" : "0.45";
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%; height:26px; display:block; overflow:visible;"><defs><linearGradient id="sp_${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${c}" stop-opacity="${opTop}"/><stop offset="100%" stop-color="${c}" stop-opacity="0.0"/></linearGradient></defs><path d="${areaD}" fill="url(#sp_${id})"/><path d="${lineD}" fill="none" stroke="${c}" stroke-width="1.8" ${lineFilt}/><circle cx="${last[0]}" cy="${last[1]}" r="2.4" fill="#fff" stroke="${c}" stroke-width="1.5"/></svg>`;
}

function cyberHeroArc(pct, mainText, subText, accent = "#22d3ee", style = "cyber") {
    const c = themeColor(accent, style);
    const isEd = style === "editorial";
    const p = Math.max(0, Math.min(100, pct || 0)), cx = 62, cy = 48, r = 38;
    const aEnd = Math.PI - (p / 100) * Math.PI, xEnd = cx + r * Math.cos(aEnd), yEnd = cy - r * Math.sin(aEnd);
    const trackCol = isEd ? "#e5dfd3" : "rgba(148,163,184,0.22)";
    const filt = isEd ? "" : `style="filter:drop-shadow(0 0 6px ${c});"`;
    const valCol = isEd ? "#2b2925" : c;
    const valSh = isEd ? "" : `text-shadow: 0 0 12px ${c}88;`;
    const subCol = isEd ? "#78736a" : "#94a3b8";
    return `<div style="text-align:right; display:flex; align-items:center; gap:10px;"><svg width="74" height="42" viewBox="0 0 124 62" style="overflow:visible;"><path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${trackCol}" stroke-width="7" stroke-linecap="round"/><path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" ${filt}/><circle cx="${xEnd.toFixed(1)}" cy="${yEnd.toFixed(1)}" r="4" fill="#fff" stroke="${c}" stroke-width="1.5"/></svg><div><div style="font-size:22px; font-weight:800; color:${valCol}; ${valSh} line-height:1;">${mainText}</div><div style="font-size:10px; color:${subCol}; margin-top:2px;">${subText}</div></div></div>`;
}

function renderMultiTrendSvg(container, rows, metas, activeKeys, labelKey = "date_str", fmtLbl = (s) => s, large = false, style = "zepp", emptyMsg = "No historical data") {
    const activeMeta = metas.filter((m) => activeKeys.has(m.key) && rows.some((r) => r[m.key] != null));
    if (!activeMeta.length || !rows.length) {
        container.innerHTML = `<div style="text-align:center; padding:18px; font-size:12px; color:#94a3b8;">${emptyMsg}</div>`;
        return;
    }

    const isGlow = style === "futuristic" || style === "cyber";
    const isSoftArea = isGlow || style === "editorial";
    const isTech = style === "tech";
    const W = large ? 940 : 560, H = large ? 380 : 195, L = 48, R = 14, T = 16, B = 26, pw = W - L - R, ph = H - T - B, n = rows.length;
    const xOf = (idx) => L + (n > 1 ? (idx / (n - 1)) * pw : pw / 2);

    const defs = [];
    const paths = activeMeta.map((m, mIdx) => {
        const cCol = themeColor(m.color, style);
        const pts = [];
        rows.forEach((r, idx) => { if (r[m.key] != null) pts.push({ idx, v: Number(r[m.key]) }); });
        const vals = pts.map((p) => p.v), minV = Math.min(...vals), maxV = Math.max(...vals), pad = Math.max(0.5, (maxV - minV) * 0.12);
        const lo = minV - pad, hi = maxV + pad, span = Math.max(0.1, hi - lo);
        const yOf = (v) => T + ph - ((v - lo) / span) * ph;
        const coords = pts.map((p) => [xOf(p.idx), yOf(p.v)]);
        const dPath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");

        let areaSvg = "";
        if (isSoftArea && coords.length > 1) {
            const gid = `mtg_${m.key}_${mIdx}_${large ? "L" : "S"}`;
            const op = style === "editorial" ? "0.20" : "0.36";
            defs.push(`<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cCol}" stop-opacity="${op}"/><stop offset="100%" stop-color="${cCol}" stop-opacity="0.01"/></linearGradient>`);
            areaSvg = `<path d="${dPath} L${coords[coords.length - 1][0].toFixed(1)},${T + ph} L${coords[0][0].toFixed(1)},${T + ph} Z" fill="url(#${gid})"/>`;
        }
        const glowCss = isGlow ? `style="filter:drop-shadow(0 0 5px ${cCol});"` : "";
        const dots = pts.length <= 45 ? coords.map((c) => `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${large ? 3.2 : 2.5}" fill="${cCol}"/>`).join("") : "";
        return `${areaSvg}<path d="${dPath}" fill="none" stroke="${cCol}" stroke-width="${large ? 2.6 : 2.1}" ${glowCss} opacity="0.96"/>${dots}`;
    }).join("");

    const prim = activeMeta[0], primCol = themeColor(prim.color, style);
    const pVals = rows.map((r) => r[prim.key]).filter((v) => v != null).map(Number);
    const pMin = Math.min(...pVals), pMax = Math.max(...pVals), pad = Math.max(0.5, (pMax - pMin) * 0.12), lo = pMin - pad, hi = pMax + pad;
    const gridCol = isTech ? "rgba(56,189,248,0.22)" : "rgba(148,163,184,0.16)";
    const gridDash = isTech ? 'stroke-dasharray="3 3"' : "";
    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";
    const gridHtml = (large ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]).map((f) => {
        const yy = (T + f * ph).toFixed(1), val = hi - f * (hi - lo);
        return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${gridCol}" ${gridDash} stroke-width="1"/><text x="${L - 6}" y="${Number(yy) + 4}" text-anchor="end" fill="${primCol}" font-size="${large ? 11 : 10}">${Math.round(val * 10) / 10}</text>`;
    }).join("");
    const xIdxs = n > 1 ? [0, Math.floor((n - 1) / 3), Math.floor(((n - 1) * 2) / 3), n - 1] : [0];
    const xTicks = [...new Set(xIdxs)].map((idx) => `<text x="${xOf(idx).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${tickCol}" font-size="${large ? 11 : 10}">${fmtLbl(rows[idx][labelKey])}</text>`).join("");

    const wrapStyle = large ? "position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;" : "position:relative; width:100%;";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";

    const tipCss = style === "editorial"
        ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
        : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";
    container.innerHTML = `<div style="${wrapStyle}"><div class="htip" style="position:absolute; top:2px; right:6px; max-width:calc(100% - 12px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:4px 10px; border-radius:7px; font-size:${large ? 12 : 11}px; pointer-events:none; display:none; z-index:5;"></div><svg class="hsvg" viewBox="0 0 ${W} ${H}" style="${svgStyle} touch-action:pan-y;"><defs>${defs.join("")}</defs>${gridHtml}${paths}${xTicks}<line class="hline" x1="0" y1="${T}" x2="0" y2="${T + ph}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.2" style="display:none;"/></svg></div>`;

    const svg = container.querySelector(".hsvg"), tip = container.querySelector(".htip"), hline = container.querySelector(".hline");
    const onMove = (clientX) => {
        const rect = svg.getBoundingClientRect(), idx = Math.max(0, Math.min(n - 1, Math.round(((((clientX - rect.left) / rect.width) * W - L) / pw) * (n - 1))));
        const row = rows[idx], parts = [fmtLbl(row[labelKey])];
        activeMeta.forEach((m) => { if (row[m.key] != null) parts.push(`${m.label}: ${m.fmt(row[m.key])}`); });
        const x = xOf(idx).toFixed(1);
        hline.setAttribute("x1", x); hline.setAttribute("x2", x); hline.style.display = "block"; tip.style.display = "block";
        tip.textContent = parts.join(" • ");
    };
    svg.addEventListener("mousemove", (e) => onMove(e.clientX));
    svg.addEventListener("touchstart", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("mouseleave", () => { hline.style.display = "none"; tip.style.display = "none"; });
}


/** Helper condivisi per WearableSync Cards. */
const DEVICE_ICON_OPTIONS = [
    ["auto", "Auto"],
    ["watch", "Smartwatch"],
    ["ring", "Smart Ring (Helio Ring)"],
    ["strap", "Strap (Helio Strap)"],
    ["core", "Core (Helio Core)"],
    ["band", "Smart Band"],
];

const UNIT_OPTIONS = [
    ["auto", "Auto (Home Assistant)"],
    ["metric", "Metric (km, m, kg)"],
    ["imperial", "Imperial (mi, ft, lb)"],
];

function getUnitOptions(hass) {
    return [
        ["auto", tr(hass, "unit_auto")],
        ["metric", tr(hass, "unit_metric")],
        ["imperial", tr(hass, "unit_imperial")],
    ];
}

function isImperial(hass, cfgUnit = "auto") {
    if (cfgUnit === "imperial") return true;
    if (cfgUnit === "metric") return false;
    const us = hass?.config?.unit_system;
    return us?.length === "mi" || us?.unit_of_length === "mi" || us?.mass === "lb";
}

function fmtDist(km, imperial) {
    if (km == null) return "-";
    const val = imperial ? km * 0.621371 : km;
    const u = imperial ? "mi" : "km";
    return `${val.toFixed(2)} ${u}`;
}

function fmtSpeed(kmh, imperial) {
    if (kmh == null) return "-";
    const val = imperial ? kmh * 0.621371 : kmh;
    const u = imperial ? "mph" : "km/h";
    return `${val.toFixed(1)} ${u}`;
}

function fmtAlt(m, imperial) {
    if (m == null) return "-";
    const val = imperial ? Math.round(m * 3.28084) : Math.round(m);
    const u = imperial ? "ft" : "m";
    return `${val} ${u}`;
}

function fmtPaceVal(secPerKm, imperial) {
    if (!secPerKm || secPerKm <= 0) return "-";
    const sec = imperial ? Math.round(secPerKm * 1.60934) : Math.round(secPerKm);
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    const u = imperial ? "/mi" : "/km";
    return `${String(m).padStart(2, "0")}'${String(s).padStart(2, "0")}"${u}`;
}

function fmtWeight(kg, imperial) {
    if (kg == null) return "-";
    const val = imperial ? (kg * 2.20462).toFixed(1) : Number(kg).toFixed(1);
    const u = imperial ? "lb" : "kg";
    return `${val} ${u}`;
}

function fmtStride(cm, imperial) {
    if (cm == null) return "-";
    return imperial ? `${(Number(cm) / 2.54).toFixed(1)} in` : `${Math.round(Number(cm))} cm`;
}

function fmtFriendlyDay(hass, isoDate, fallbackLabel = "") {
    if (!isoDate) return fallbackLabel;
    const now = new Date();
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (isoDate === iso(now)) return tr(hass, "today");
    const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (isoDate === iso(yest)) return tr(hass, "yesterday");
    return fallbackLabel;
}

function isBikeWorkout(typeId, gearName = "") {
    if ([4, 9, 10, 47, 48, 143, 206, 207, 208, 209, 210, 211, 212].includes(Number(typeId))) return true;
    const g = String(gearName || "").toLowerCase();
    return /(bike|bici|road|mtb|gravel|velo|fahrrad|canyon|trek|specialized|giant|orbea|cube|scott|pinarello|bianchi|cannondale|airstreeem)/.test(g);
}

function inferDeviceKind(deviceName = "") {
    const s = String(deviceName).toLowerCase();
    if (s.includes("ring")) return "ring";
    if (s.includes("strap")) return "strap";
    if (s.includes("core")) return "core";
    if (s.includes("band")) return "band";
    if (s.includes("scale") || s.includes("bilancia")) return "scale";
    return "watch";
}

function renderDeviceSvg(kind = "watch", size = 36, glow = true) {
    const f = glow ? 'style="filter:drop-shadow(0 0 6px rgba(56,189,248,0.55)); flex-shrink:0;"' : 'style="flex-shrink:0;"';
    if (kind === "ring") {
        return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><defs><linearGradient id="rngG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#94a3b8"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs><ellipse cx="22" cy="23" rx="14" ry="11" fill="none" stroke="url(#rngG)" stroke-width="6.5"/><ellipse cx="22" cy="22" rx="14" ry="10.5" fill="none" stroke="#e2e8f0" stroke-width="1.2" opacity="0.65"/><circle cx="17" cy="29" r="1.4" fill="#10b981"/><circle cx="22" cy="30" r="1.4" fill="#ef4444"/><circle cx="27" cy="29" r="1.4" fill="#10b981"/></svg>`;
    }
    if (kind === "strap") {
        return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><rect x="14" y="3" width="16" height="38" rx="6" fill="#1e293b" stroke="#475569" stroke-width="1.6"/><rect x="13" y="13" width="18" height="18" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><rect x="17" y="20" width="10" height="3" rx="1.5" fill="#22d3ee"/><circle cx="22" cy="17" r="1.5" fill="#10b981"/></svg>`;
    }
    if (kind === "core") {
        return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><polygon points="15,6 29,6 38,15 38,29 29,38 15,38 6,29 6,15" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="22" cy="22" r="9" fill="none" stroke="#8b5cf6" stroke-width="1.8" stroke-dasharray="4 2"/><circle cx="22" cy="22" r="4" fill="#22d3ee"/></svg>`;
    }
    if (kind === "band") {
        return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><rect x="16" y="2" width="12" height="40" rx="5" fill="#334155"/><rect x="14" y="9" width="16" height="26" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><polyline points="17,23 19.5,23 21,18 23,26 24.5,22 27,22" fill="none" stroke="#10b981" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
    if (kind === "scale") {
        return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><rect x="5" y="5" width="34" height="34" rx="7" fill="#0f172a" stroke="#a855f7" stroke-width="2"/><circle cx="12" cy="12" r="2.2" fill="#94a3b8"/><circle cx="32" cy="12" r="2.2" fill="#94a3b8"/><circle cx="12" cy="32" r="2.2" fill="#94a3b8"/><circle cx="32" cy="32" r="2.2" fill="#94a3b8"/><rect x="15" y="10" width="14" height="6" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/></svg>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" ${f}><rect x="16" y="3" width="12" height="7" rx="2" fill="#334155"/><rect x="16" y="34" width="12" height="7" rx="2" fill="#334155"/><rect x="34" y="18" width="3" height="8" rx="1" fill="#64748b"/><circle cx="22" cy="22" r="13.5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="22" cy="22" r="10.5" fill="none" stroke="#8b5cf6" stroke-width="1" stroke-dasharray="3 2"/><line x1="22" y1="22" x2="22" y2="14.5" stroke="#f8fafc" stroke-width="1.8" stroke-linecap="round"/><line x1="22" y1="22" x2="27" y2="24" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}

function fmtHm(min) {
    if (min == null) return "-";
    const m = Math.round(min), h = Math.floor(m / 60), r = m % 60;
    return h > 0 ? `${h}h ${String(r).padStart(2, "0")}m` : `${r}m`;
}

function fmtDur(sec) {
    const s = Math.max(0, Math.round(sec || 0)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function fmtDurShort(sec) {
    const s = Math.max(0, Math.round(sec || 0)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function fmtShortDate(iso) {
    if (!iso || iso.length < 10) return iso || "";
    return `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
}

function fmtPaceSec(secPerKm) {
    if (!secPerKm || secPerKm <= 0) return "-";
    const sec = Math.round(secPerKm);
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}'${String(sec % 60).padStart(2, "0")}"`;
}

function fmtPaceSm(sPerM) {
    return sPerM && sPerM > 0 ? fmtPaceSec(sPerM * 1000) : null;
}

function openWearableSyncModal(onCloseOrStyle = null, maybeStyle = "cyber") {
    const onClose = typeof onCloseOrStyle === "function" ? onCloseOrStyle : null;
    const style = typeof onCloseOrStyle === "string" ? onCloseOrStyle : (maybeStyle || "cyber");
    const isEd = style === "editorial";

    const prev = document.getElementById("wearablesync-global-modal");
    if (prev) prev.remove();
    const backdrop = document.createElement("div");
    backdrop.id = "wearablesync-global-modal";
    backdrop.style.cssText = `position:fixed; inset:0; z-index:99999; background:${isEd ? "rgba(43,41,37,0.45)" : "rgba(2,6,23,0.82)"}; backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; padding:10px; font-family:var(--paper-font-body1_-_font-family, Roboto, sans-serif);`;
    const box = document.createElement("div");
    box.className = `zm-box${isEd ? " zm-ed" : ""}`;
    box.style.cssText = isEd
        ? "width:min(1140px, 96vw); height:min(760px, 92vh); height:min(760px, 92dvh); background:#f4f1ea; color:#2b2925; border:1px solid #dfd8ca; border-radius:20px; box-shadow:0 24px 64px rgba(43,41,37,0.22); padding:14px 16px; display:flex; flex-direction:column; gap:8px; box-sizing:border-box; overflow:hidden;"
        : "width:min(1140px, 96vw); height:min(760px, 92vh); height:min(760px, 92dvh); background:#0f172a; color:#f1f5f9; border:1px solid rgba(56,189,248,0.35); border-radius:16px; box-shadow:0 24px 64px rgba(0,0,0,0.75); padding:12px 14px; display:flex; flex-direction:column; gap:8px; box-sizing:border-box; overflow:hidden;";
    const styleEl = document.createElement("style");
    styleEl.textContent = `
    #wearablesync-global-modal .zm-head { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; flex-shrink:0; }
    #wearablesync-global-modal .zm-body { flex:1 1 0; min-height:0; width:100%; display:flex; align-items:center; justify-content:center; overflow:hidden; }
    #wearablesync-global-modal .zm-btn { background:${isEd ? "#ffffff" : "#1e293b"}; color:${isEd ? "#2b2925" : "#f1f5f9"}; border:1px solid ${isEd ? "#dfd8ca" : "rgba(148,163,184,0.35)"}; border-radius:8px; padding:6px 11px; font-size:13px; cursor:pointer; flex-shrink:0; }
    #wearablesync-global-modal .zm-pill { display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:999px; background:${isEd ? "#ffffff" : "#1e293b"}; border:1px solid ${isEd ? "#dfd8ca" : "rgba(148,163,184,0.3)"}; font-size:12px; cursor:pointer; opacity:${isEd ? "0.6" : "0.45"}; }
    #wearablesync-global-modal .zm-pill.on { opacity:1; font-weight:600; border-color:currentColor; ${isEd ? "background:#eae4d6;" : ""} }
    #wearablesync-global-modal .dark-tiles .leaflet-tile-pane { filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%); }
    #wearablesync-global-modal .sleep-detail { padding-top:8px; border-top:1px solid ${isEd ? "rgba(43,41,37,0.12)" : "rgba(148,163,184,0.22)"}; flex-shrink:0; }
    #wearablesync-global-modal .sec-h { font-size:12px; font-weight:700; text-transform:uppercase; margin-bottom:6px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; }
    #wearablesync-global-modal .sleep-bar { display:flex; height:12px; border-radius:99px; overflow:hidden; margin:6px 0; gap:2px; }
    #wearablesync-global-modal .sleep-leg { display:flex; flex-wrap:wrap; gap:10px; font-size:11px; color:${isEd ? "#78736a" : "#94a3b8"}; }
    #wearablesync-global-modal .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:4px; }
    #wearablesync-global-modal .snav { background:${isEd ? "#ffffff" : "#1e293b"}; color:${isEd ? "#2b2925" : "#f1f5f9"}; border:1px solid ${isEd ? "#dfd8ca" : "rgba(148,163,184,0.35)"}; border-radius:6px; padding:2px 9px; font-size:12px; cursor:pointer; }
    ${isEd ? `
      #wearablesync-global-modal .zm-ed .zm-day { background:#ffffff !important; border-color:rgba(43,41,37,0.12) !important; color:#2b2925 !important; }
      #wearablesync-global-modal .zm-ed .zm-day.today { border-color:#6e8572 !important; }
      #wearablesync-global-modal .zm-ed .zm-day.sel { border-color:#5b7a8c !important; background:#ebe6db !important; }
      #wearablesync-global-modal .zm-ed .zm-ev { color:#2b2925 !important; }
      #wearablesync-global-modal .zm-ed .zm-foot { background:#ffffff !important; border-color:#dfd8ca !important; color:#2b2925 !important; }
      #wearablesync-global-modal .zm-ed .zm-wd, #wearablesync-global-modal .zm-ed .zm-more { color:#78736a !important; }
      #wearablesync-global-modal .zm-ed .bar-val { color:#2b2925 !important; }
      #wearablesync-global-modal .zm-ed .bar-lbl { color:#78736a !important; }
    ` : ""}
    @media (max-height: 520px) {
      #wearablesync-global-modal .zm-box { padding:8px 10px; gap:5px; }
      #wearablesync-global-modal .zm-pill { padding:3px 8px; font-size:11px; }
      #wearablesync-global-modal .zm-btn { padding:4px 8px; font-size:11px; }
    }
  `;
    backdrop.appendChild(styleEl);
    backdrop.appendChild(box);
    document.body.appendChild(backdrop);
    const close = () => { document.removeEventListener("keydown", onKey); if (onClose) onClose(); backdrop.remove(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    return { box, close };
}

function getSportVisual(typeId, sportName = "", gearName = "") {
    const tid = Number(typeId);
    const s = String(sportName || "").toLowerCase();

    if (/snowboard/.test(s)) return { icon: "🏂", color: "#38bdf8" };
    if (/hockey|floorball/.test(s)) return { icon: "🏒", color: "#38bdf8" };
    if (/sled|bobsleigh|toboggan|snowmobil|slittino|\bbob\b/.test(s)) return { icon: "🛷", color: "#38bdf8" };
    if (/snowshoe|ciaspole/.test(s)) return { icon: "🥾", color: "#38bdf8" };
    if (/water ski/.test(s)) return { icon: "🏄", color: "#06b6d4" };
    if (/ski|\bsci\b|scialpin|slalom|biathlon/.test(s)) return { icon: "⛷️", color: "#38bdf8" };
    if (/curling|shuffleboard/.test(s)) return { icon: "🥌", color: "#38bdf8" };
    if (/skateboard/.test(s)) return { icon: "🛹", color: "#f59e0b" };
    if (/roller|rotelle/.test(s)) return { icon: "🛼", color: "#f59e0b" };
    if (/\bice\b|skating|skate|pattin|ghiaccio/.test(s)) return { icon: "⛸️", color: "#60a5fa" };

    if (/table tennis|ping[\s-]?pong|tennistavolo|pickleball/.test(s)) return { icon: "🏓", color: "#84cc16" };
    if (/badminton|shuttlecock/.test(s)) return { icon: "🏸", color: "#84cc16" };
    if (/tennis|padel|squash|racquet/.test(s)) return { icon: "🎾", color: "#84cc16" };

    if (/diving|snorkel|immersion|apnea/.test(s)) return { icon: "🤿", color: "#06b6d4" };
    if (/motorboat|motoscafo/.test(s)) return { icon: "🚤", color: "#0ea5e9" };
    if (/paddleboard|\bsup\b|kayak|canoa|canoe|dragon/.test(s)) return { icon: "🛶", color: "#06b6d4" };
    if (/rowing|vogatore|canott|boat|\bremo\b|rudern|aviron/.test(s)) return { icon: "🚣", color: "#06b6d4" };
    if (/surf|kitesurf|windsurf|wakeboard|flowrid/.test(s)) return { icon: "🏄", color: "#06b6d4" };
    if (/sail|vela|segeln|voile/.test(s)) return { icon: "⛵", color: "#0ea5e9" };
    if (/swim|nuoto|piscina|schwimm|natacion|natation|water polo/.test(s)) return { icon: "🏊", color: "#06b6d4" };

    if (/drifting/.test(s)) return { icon: "🏎️", color: "#f59e0b" };
    if (/\batv\b|motor|moto|kart|automobil/.test(s)) return { icon: "🏍️", color: "#f59e0b" };
    if (/cycl|bike|bici|mtb|gravel|spinning|fahrrad|velo|ciclismo|bmx/.test(s) || isBikeWorkout(0, gearName)) return { icon: "🚴", color: "#eab308" };

    if (/stair|stepper|ellipt|ellitt|air walker|floor climber|battle rope/.test(s)) return { icon: "🏋️", color: "#22c55e" };
    if (/run|corsa|treadmill|tapis|maraton|marathon|trail|jog|lauf|course|correr/.test(s)) return { icon: "🏃", color: "#f97316" };
    if (/climb|arrampicat|boulder|klettern|escalad/.test(s)) return { icon: "🧗", color: "#10b981" };
    if (/orienteer/.test(s)) return { icon: "🧭", color: "#10b981" };
    if (/hik|trek|escurs|rucking|mountaineer|alpin|wandern|randonn|senderis/.test(s)) return { icon: "🥾", color: "#10b981" };
    if (/dog walk|passeggiata col cane/.test(s)) return { icon: "🐕", color: "#38bdf8" };
    if (/walk|cammin|marcia|gehen|marche|caminar/.test(s)) return { icon: "🚶", color: "#38bdf8" };

    if (/rugby/.test(s)) return { icon: "🏉", color: "#b45309" };
    if (/american football|lacrosse/.test(s)) return { icon: "🏈", color: "#b45309" };
    if (/soccer|football|foosball|calcio|calcetto|futsal|fussball|fußball/.test(s)) return { icon: "⚽", color: "#22c55e" };
    if (/basket|pallacanestro/.test(s)) return { icon: "🏀", color: "#f97316" };
    if (/volley|pallavolo|sepak/.test(s)) return { icon: "🏐", color: "#eab308" };
    if (/handball|pallamano|dodgeball/.test(s)) return { icon: "🤾", color: "#f97316" };
    if (/cricket/.test(s)) return { icon: "🏏", color: "#22c55e" };
    if (/\bgolf\b|gateball/.test(s)) return { icon: "⛳", color: "#10b981" };
    if (/baseball|softball|pelota/.test(s)) return { icon: "⚾", color: "#ef4444" };
    if (/bowling|lawn bowls/.test(s)) return { icon: "🎳", color: "#a855f7" };
    if (/billiard|pool|snooker|biliard/.test(s)) return { icon: "🎱", color: "#10b981" };
    if (/dart|freccett|shoot|tiro/.test(s)) return { icon: "🎯", color: "#ef4444" };
    if (/frisbee/.test(s)) return { icon: "🥏", color: "#38bdf8" };
    if (/kite flying/.test(s)) return { icon: "🪁", color: "#38bdf8" };

    if (/fencing|scherma/.test(s)) return { icon: "🤺", color: "#ef4444" };
    if (/\bbox(e|ing)?\b|combat|pugil|kickbox|mma|martial|marzial|karate|judo|taekwondo|kendo|capoeira|wrestl|lotta|muay|sparring/.test(s)) return { icon: "🥊", color: "#ef4444" };
    if (/archery|arco|hunt|caccia/.test(s)) return { icon: "🏹", color: "#10b981" };
    if (/horse|equest|equitazion|cavallo|\bpolo\b/.test(s)) return { icon: "🏇", color: "#f59e0b" };
    if (/fish|pesca/.test(s)) return { icon: "🎣", color: "#06b6d4" };
    if (/paragliding|parapendio|skydiving|bungee/.test(s)) return { icon: "🪂", color: "#38bdf8" };

    if (/yoga|pilates|stretch|allung|flexib|medita|breath|respir|tai ?chi|qigong/.test(s)) return { icon: "🧘", color: "#a855f7" };
    if (/dance|danza|ballo|zumba|ballet|salsa|latin|ballroom|hip-?hop|tanz|baile/.test(s)) return { icon: "💃", color: "#ec4899" };
    if (/rope|corda|gymnast|ginnast|parkour|trampolin|hula|horizontal bar|parallel bar|swing/.test(s)) return { icon: "🤸", color: "#22c55e" };
    if (/esport|motion sensing/.test(s)) return { icon: "🎮", color: "#a855f7" };
    if (/chess|scacchi|board game|mahjong|bridge|checker/.test(s)) return { icon: "♟️", color: "#a855f7" };

    if (/hyrox|hybrid|strength|forza|pesi|gym|fitness|cross|hiit|\bcore\b|free|libero|indoor|functional|calisthen|aerob|kettlebell|tug of war|kraft|muscul|fuerza/.test(s)) {
        return { icon: "🏋️", color: "#22c55e" };
    }

    if ([5, 14, 15].includes(tid)) return { icon: "🏊", color: "#06b6d4" };
    if (isBikeWorkout(tid, gearName)) return { icon: "🚴", color: "#eab308" };
    if ([1, 3, 7, 29, 192, 203].includes(tid)) return { icon: "🏃", color: "#f97316" };
    if (tid === 215) return { icon: "🐕", color: "#38bdf8" };
    if ([2, 6, 8, 52, 131].includes(tid)) return { icon: "🚶", color: "#38bdf8" };
    if ([16, 24, 38, 40, 49, 50].includes(tid)) return { icon: "🏋️", color: "#22c55e" };

    return { icon: "🏅", color: "#38bdf8" };
}

const FALLBACK_SPORT_OPTIONS = [
    ["1", "Outdoor Running"],
    ["211", "Road Cycling"],
    ["24", "Indoor Fitness"],
    ["6", "Walking"],
    ["16", "Free Training"],
    ["40", "Strength Training"],
    ["3", "Treadmill"],
    ["9", "Outdoor Cycling"],
    ["10", "Indoor Cycling"],
    ["14", "Pool Swimming"],
];

const _sportOptionsCacheMap = new Map();
const _sportOptionsPromiseMap = new Map();

async function loadSportFilterOptions(hass, force = false, account = "") {
    if (!hass) return [["all", tr(hass, "all_sports")], ...FALLBACK_SPORT_OPTIONS];
    const lang = getLang(hass);
    const acc = String(account || "").trim();
    const cacheKey = `${lang}::${acc}`;
    const cached = _sportOptionsCacheMap.get(cacheKey);
    if (!force && cached && (Date.now() - cached.time < 60000)) return cached.opts;
    if (!force && _sportOptionsPromiseMap.has(cacheKey)) return _sportOptionsPromiseMap.get(cacheKey);

    const p = (async () => {
        try {
            const res = await hass.callApi("GET", withAccount("wearablesync/workouts?limit=1000", acc));
            const workouts = res?.workouts || [];
            const seen = new Map();
            const counts = new Map();
            workouts.forEach((w) => {
                const k = String(w.type_id);
                const label = String(w.sport_name || k).split(" - ")[0];
                if (!seen.has(k)) seen.set(k, { name: label, gear: w.gear_name || "" });
                counts.set(k, (counts.get(k) || 0) + 1);
            });

            if (seen.size > 0) {
                const dynamic = Array.from(seen.entries())
                    .sort((a, b) => (counts.get(b[0]) - counts.get(a[0])) || a[1].name.localeCompare(b[1].name))
                    .map(([tid, info]) => {
                        const sp = getSportVisual(tid, info.name, info.gear);
                        return [tid, `${sp.icon} ${trSport(hass, info.name)} (${counts.get(tid)})`];
                    });
                const opts = [["all", `${tr(hass, "all_sports")} (${workouts.length})`], ...dynamic];
                _sportOptionsCacheMap.set(cacheKey, { opts, time: Date.now() });
                return opts;
            }
        } catch (e) {
            console.warn("WearableSync: impossibile caricare gli sport dinamici, uso fallback", e);
        } finally {
            _sportOptionsPromiseMap.delete(cacheKey);
        }
        return [["all", tr(hass, "all_sports")], ...FALLBACK_SPORT_OPTIONS];
    })();

    _sportOptionsPromiseMap.set(cacheKey, p);
    return p;
}

function buildSportOptionsHtml(hass, options, selectedVal) {
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const sel = String(selectedVal ?? "all");
    const list = options && options.length
        ? [...options]
        : [["all", tr(hass, "all_sports")], ...FALLBACK_SPORT_OPTIONS];
    if (sel !== "all" && !list.some(([v]) => String(v) === sel)) {
        const fb = FALLBACK_SPORT_OPTIONS.find(([v]) => v === sel);
        list.push([sel, fb ? fb[1] : `Sport ${sel}`]);
    }
    return list.map(([v, l]) => `<option value="${esc(v)}" ${sel === String(v) ? "selected" : ""}>${esc(l)}</option>`).join("");
}

function getMetricBadge(hass, key, val) {
    if (val == null || Number.isNaN(Number(val))) return null;
    const v = Number(val);
    if (key === "stress_avg" || key === "stress_current") {
        if (v <= 25) return { text: tr(hass, "st_rest"), color: "#10b981" };
        if (v <= 50) return { text: tr(hass, "st_norm"), color: "#38bdf8" };
        if (v <= 75) return { text: tr(hass, "st_mod"), color: "#f59e0b" };
        return { text: tr(hass, "st_high"), color: "#ef4444" };
    }
    if (key === "visceral_fat") {
        if (v <= 9) return { text: tr(hass, "st_norm"), color: "#10b981" };
        if (v <= 14) return { text: tr(hass, "st_high"), color: "#f59e0b" };
        return { text: tr(hass, "st_vhigh"), color: "#ef4444" };
    }
    if (key === "spo2") {
        if (v >= 95) return { text: tr(hass, "st_norm"), color: "#10b981" };
        if (v >= 90) return { text: tr(hass, "st_low"), color: "#f59e0b" };
        return { text: tr(hass, "st_low"), color: "#ef4444" };
    }
    if (["readiness", "sleep_score", "biocharge_physical", "biocharge_mental"].includes(key)) {
        if (v >= 80) return { text: tr(hass, "st_opt"), color: "#10b981" };
        if (v >= 60) return { text: tr(hass, "st_good"), color: "#38bdf8" };
        return { text: tr(hass, "st_low"), color: "#f59e0b" };
    }
    if (key === "pai_total") {
        if (v >= 100) return { text: tr(hass, "st_goal"), color: "#10b981" };
        if (v >= 50) return { text: tr(hass, "st_good"), color: "#38bdf8" };
        return { text: tr(hass, "st_low"), color: "#f59e0b" };
    }
    return null;
}

function calcDelta7d(rows, key, currentVal, currentDate = null, opts = {}) {
    if (currentVal == null || Number.isNaN(Number(currentVal)) || !Array.isArray(rows) || rows.length < 4) return null;
    const { higherIsGood = true, neutral = false, isPct = true, unit = "", minAbs = 2 } = opts;
    const cur = Number(currentVal);
    const baseRows = currentDate ? rows.filter((r) => r.date_str !== currentDate) : rows.slice(0, -1);
    const prev = baseRows
        .map((r) => Number(r[key]))
        .filter((v) => !Number.isNaN(v) && v > 0)
        .slice(-7);
    if (prev.length < 3) return null;

    const avg = prev.reduce((a, b) => a + b, 0) / prev.length;
    if (avg <= 0) return null;
    const diff = cur - avg;

    let text = "";
    if (isPct) {
        const pct = Math.round((diff / avg) * 100);
        if (Math.abs(pct) < minAbs) return null;
        text = `${pct > 0 ? "▲ +" : "▼ "}${pct}%`;
    } else {
        const d = Math.round(diff * 10) / 10;
        if (Math.abs(d) < minAbs) return null;
        text = `${d > 0 ? "▲ +" : "▼ "}${d}${unit ? " " + unit : ""}`;
    }

    const color = neutral
        ? "#38bdf8"
        : ((diff > 0 && higherIsGood) || (diff < 0 && !higherIsGood)) ? "#10b981" : "#f59e0b";
    return { text, color };
}

function renderContextPill(info, title = "") {
    if (!info || !info.text) return "";
    const tAttr = title ? `title="${title}"` : "";
    return `<span ${tAttr} style="display:inline-flex; align-items:center; font-size:10px; font-weight:700; padding:1px 6px; border-radius:999px; background:${info.color}22; color:${info.color}; border:1px solid ${info.color}44; line-height:1.3; white-space:nowrap;">${info.text}</span>`;
}

function haNavigate(path) {
    const p = String(path || "").trim();
    if (!p) return;
    if (/^https?:\/\//i.test(p)) {
        window.open(p, "_blank", "noopener");
        return;
    }
    const target = p.startsWith("/") ? p : `/${p}`;
    window.history.pushState(null, "", target);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
}

function renderSkeletonHtml(count = 4) {
    return `<div class="z-skel-wrap">${Array.from({ length: count }, () => '<div class="z-skel"></div>').join("")}</div>`;
}

function showCardError(targetEl, hass, err, onRetry) {
    if (!targetEl) return;
    const detail = err?.message || err?.body?.message || "";
    const safeDetail = detail ? `<div style="font-size:11px; opacity:0.85; margin-top:4px;">${String(detail).replace(/</g, "&lt;")}</div>` : "";
    targetEl.innerHTML = `<div class="z-err"><div style="font-weight:700;">⚠️ ${tr(hass, "api_error")}</div>${safeDetail}${onRetry ? `<button class="z-retry" type="button">↻ ${tr(hass, "retry")}</button>` : ""}</div>`;
    if (onRetry) targetEl.querySelector(".z-retry")?.addEventListener("click", onRetry);
}

function formatSyncStatus(hass, latestIsoDate) {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (!latestIsoDate) return `${tr(hass, "updated")} ${hhmm}`;
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    if (latestIsoDate === todayIso) return `${tr(hass, "today")} • ${hhmm}`;
    return `<span style="color:#f59e0b; font-weight:600;">⚠ ${tr(hass, "data_of")} ${fmtShortDate(latestIsoDate)}</span>`;
}

let _accountOptionsCache = null;
let _accountOptionsTime = 0;
let _accountOptionsLang = null;
let _accountOptionsPromise = null;

async function loadAccountOptions(hass, force = false) {
    if (!hass) return [["", tr(hass, "account_auto")]];
    const lang = getLang(hass);
    const isFresh = _accountOptionsCache && _accountOptionsLang === lang && (Date.now() - _accountOptionsTime < 30000);
    if (!force && isFresh) return _accountOptionsCache;
    if (!force && _accountOptionsPromise) return _accountOptionsPromise;

    _accountOptionsPromise = (async () => {
        try {
            const res = await hass.callApi("GET", "wearablesync/accounts");
            const accs = res?.accounts || [];
            const opts = [["", tr(hass, "account_auto")]];
            accs.forEach((a) => {
                const base = a.wearable_name || a.title;
                const devPart = a.alias ? `${a.alias} — ${base}` : base;
                const lbl = `${devPart} (${a.brand || a.provider})`;
                opts.push([a.id, lbl]);
            });
            _accountOptionsCache = opts;
            _accountOptionsTime = Date.now();
            _accountOptionsLang = lang;
            return opts;
        } catch (e) {
            return [["", tr(hass, "account_auto")]];
        } finally {
            _accountOptionsPromise = null;
        }
    })();
    return _accountOptionsPromise;
}

function buildAccountOptionsHtml(hass, options, selectedVal) {
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const sel = String(selectedVal ?? "");
    const list = options && options.length ? [...options] : [["", tr(hass, "account_auto")]];
    if (sel && !list.some(([v]) => String(v) === sel)) {
        list.push([sel, sel]);
    }
    return list.map(([v, l]) => `<option value="${esc(v)}" ${sel === String(v) ? "selected" : ""}>${esc(l)}</option>`).join("");
}

function withAccount(path, account) {
    const acc = String(account || "").trim();
    if (!acc) return path;
    const sep = path.includes("?") ? "&" : "?";
    return `${path}${sep}account=${encodeURIComponent(acc)}`;
}


(() => {
const DEFAULT_CUSTOM_BADGES = ["steps", "sleep", "recovery", "vitals", "workout", "weight", "hrv", "fat_rate"];

const SUMMARY_DEFAULT_CFG = {
    account: "",
    title: "WearableSync Overview",
    theme_style: "cyber",
    device_icon: "auto",
    unit_system: "auto",
    show_style_switcher: true,
    hide_controls: false,
    badge_count: "auto",
    custom_badges: [...DEFAULT_CUSTOM_BADGES],
    nav_path: "",
    nav_steps: "",
    nav_sleep: "",
    nav_recovery: "",
    nav_vitals: "",
    nav_workout: "",
    nav_weight: "",
    show_steps: true, show_sleep: true, show_recovery: true,
    show_vitals: true, show_workout: true, show_weight: true,
};

function getBadgeCatalog(h) {
    return [
        ["steps", tr(h, "steps_today")],
        ["sleep", tr(h, "sleep_lbl")],
        ["recovery", `${tr(h, "recovery")} (Auto)`],
        ["hybrid_charge", tr(h, "hybrid_charge")],
        ["biocharge", "BioCharge"],
        ["readiness", tr(h, "readiness")],
        ["hrv", "HRV"],
        ["vitals", `${tr(h, "vitals")} (Auto)`],
        ["resting_hr", tr(h, "rhr")],
        ["stress", tr(h, "stress_cur")],
        ["pai", tr(h, "pai")],
        ["spo2", tr(h, "spo2")],
        ["workout", tr(h, "last_workout")],
        ["weight", tr(h, "body_weight")],
        ["fat_rate", tr(h, "fat")],
        ["bmi", "BMI"],
    ];
}

class WearableSyncSummaryCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...SUMMARY_DEFAULT_CFG };
        this._style = "cyber";
        this._loaded = false;
        this._lastFetch = 0;
        this._rawData = null;
    }

    static getConfigElement() { return document.createElement("wearablesync-summary-card-editor"); }
    static getStubConfig() { return { ...SUMMARY_DEFAULT_CFG }; }

    setConfig(config) {
        const prevAcc = this._config?.account || "";
        this._config = { ...SUMMARY_DEFAULT_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (this._loaded) {
            if (prevAcc !== (this._config.account || "")) this._fetchData();
            else if (this._rawData) this._render();
        }
    }

    getCardSize() { return 5; }

    set hass(hass) {
        this._hass = hass;
        const now = Date.now();
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this.shadowRoot.innerHTML = `<style>${SHARED_CARD_THEME_CSS}</style><ha-card class="style-${this._style}">${renderSkeletonHtml(4)}</ha-card>`;
            this._fetchData();
        } else if (now - this._lastFetch > 120000) {
            this._fetchData();
        }
    }

    async _fetchData() {
        if (!this._hass) return;
        this._lastFetch = Date.now();
        const acc = this._config.account || "";
        try {
            const capsRes = await this._hass.callApi("GET", withAccount("wearablesync/capabilities", acc));
            const caps = new Set(capsRes.capabilities || []);
            const [bioRes, wRes, bodyRes] = await Promise.all([
                this._hass.callApi("GET", withAccount("wearablesync/biometrics?days=14", acc)),
                caps.has("workouts") ? this._hass.callApi("GET", withAccount("wearablesync/workouts?limit=1", acc)) : Promise.resolve({ workouts: [] }),
                caps.has("scale") ? this._hass.callApi("GET", withAccount("wearablesync/body", acc)) : Promise.resolve({ latest: {}, records: [] }),
            ]);
            const lastW = (wRes.workouts || [])[0] || null;
            let wDetail = null;
            if (lastW) {
                try { wDetail = await this._hass.callApi("GET", withAccount(`wearablesync/workout/${lastW.trackid}`, acc)); } catch (e) { }
            }
            this._rawData = {
                caps: Array.from(caps),
                brand: capsRes.brand || "WearableSync",
                provider: capsRes.provider || "",
                device: capsRes.devices?.wearable_name || capsRes.brand || "WearableSync",
                bio: bioRes.latest || {}, bioDays: bioRes.days || [],
                workout: lastW, workoutCharts: wDetail?.charts || {},
                body: bodyRes.latest || {}, bodyRecords: (bodyRes.records || []).slice(-14),
            };
            this._render();
        } catch (e) {
            showCardError(this.shadowRoot.querySelector("ha-card"), this._hass, e, () => this._fetchData());
        }
    }

    _buildTile(type, d, strict = false) {
        const imp = isImperial(this._hass, this._config.unit_system);
        const h = this._hass, caps = new Set(d.caps || []), { bio, bioDays, workout, workoutCharts, body, bodyRecords } = d, c = this._config;
        const navFor = (k) => String(c[k] || c.nav_path || "").trim();
        const isGarmin = d.provider === "garmin";
        const isXiaomi = d.provider === "xiaomi";

        if (type === "steps") {
            if (!strict && !caps.has("steps") && bio.steps == null) return null;
            const steps = bio.steps ?? 0, goal = bio.step_goal || 8000, pct = Math.min(100, Math.round((steps / goal) * 100));
            return {
                icon: "👟", color: "#10b981", title: tr(h, "steps_today"), value: bio.steps != null ? steps.toLocaleString() : "-",
                sub: `/ ${goal.toLocaleString()} (${pct}%)`, pct, spark: bioDays.map((x) => x.steps),
                isTrend: true, badge: steps > 0 ? calcDelta7d(bioDays, "steps", steps, bio.date_str, { higherIsGood: true, isPct: true, minAbs: 2 }) : null,
                nav: navFor("nav_steps"),
            };
        }
        if (type === "sleep") {
            if (!strict && !caps.has("sleep") && bio.sleep_total_min == null) return null;
            const tot = bio.sleep_total_min;
            const slpBadge = bio.sleep_score != null ? getMetricBadge(h, "sleep_score", bio.sleep_score) : calcDelta7d(bioDays, "sleep_total_min", tot, bio.date_str, { higherIsGood: true, isPct: true, minAbs: 2 });
            return {
                icon: "🌙", color: "#6366f1", title: tr(h, "sleep_lbl"), value: tot ? fmtHm(tot) : "-",
                sub: bio.sleep_score ? `${tr(h, "score_short")} ${bio.sleep_score} • ${bio.sleep_start || ""}→${bio.sleep_end || ""}` : tr(h, "last_night"),
                pct: bio.sleep_score != null ? bio.sleep_score : (tot ? Math.min(100, Math.round((tot / 480) * 100)) : 0),
                spark: bioDays.map((x) => x.sleep_total_min).filter((v) => v > 0),
                isTrend: bio.sleep_score == null, badge: slpBadge,
                nav: navFor("nav_sleep"),
            };
        }
        if (type === "recovery") {
            if (!strict && bio.hybrid_charge == null && bio.readiness == null && bio.biocharge_physical == null && bio.hrv_avg == null) return null;
            const mainVal = bio.hybrid_charge != null
                ? `${bio.hybrid_charge}`
                : bio.readiness != null
                    ? `${bio.readiness}`
                    : bio.biocharge_physical != null
                        ? `${Math.round(bio.biocharge_physical)}%`
                        : (bio.hrv_avg != null ? `${bio.hrv_avg} ms` : "-");
            const lbl = bio.hybrid_charge != null
                ? (isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge"))
                : bio.readiness != null
                    ? (isGarmin ? tr(h, "tr_readiness") : tr(h, "readiness"))
                    : bio.biocharge_physical != null ? "BioCharge" : "HRV";
            const recBadge = bio.hybrid_charge != null
                ? getMetricBadge(h, "readiness", bio.hybrid_charge)
                : bio.readiness != null
                    ? getMetricBadge(h, "readiness", bio.readiness)
                    : bio.biocharge_physical != null
                        ? getMetricBadge(h, "biocharge_physical", bio.biocharge_physical)
                        : calcDelta7d(bioDays, "hrv_avg", bio.hrv_avg, bio.date_str, { higherIsGood: true, isPct: true, minAbs: 2 });
            const subParts = [];
            if (bio.hybrid_charge != null && bio.hybrid_charge_wake != null) {
                const dr = bio.hybrid_charge - bio.hybrid_charge_wake;
                subParts.push(`${isGarmin ? tr(h, "bb_peak") : tr(h, "hc_wake")} ${bio.hybrid_charge_wake} (${dr >= 0 ? "+" : ""}${dr})`);
            } else if (bio.biocharge_mental != null) {
                subParts.push(`${tr(h, "bio_ment")} ${Math.round(bio.biocharge_mental)}%`);
            }
            if (bio.hrv_avg != null) subParts.push(`HRV ${bio.hrv_avg}ms`);
            if (bio.skin_temp_delta != null) {
                const dv = imp ? Number((bio.skin_temp_delta * 1.8).toFixed(1)) : bio.skin_temp_delta;
                subParts.push(`${tr(h, "skin_temp")} ${dv > 0 ? "+" : ""}${dv}${imp ? "°F" : "°C"}`);
            }
            if (bio.emotion_label) subParts.push(bio.emotion_label);
            return {
                icon: "⚡", color: "#22d3ee", title: lbl, value: mainVal, sub: subParts.join(" • ") || tr(h, "recovery"),
                pct: bio.hybrid_charge ?? bio.readiness ?? bio.biocharge_physical ?? 75,
                spark: bioDays.map((x) => x.hybrid_charge ?? x.hrv_avg ?? x.biocharge_physical),
                isTrend: bio.hybrid_charge == null && bio.readiness == null && bio.biocharge_physical == null,
                badge: recBadge,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "hybrid_charge") {
            const v = bio.hybrid_charge;
            const wk = bio.hybrid_charge_wake;
            const drain = (v != null && wk != null) ? (v - wk) : null;
            const wakeLbl = isGarmin ? tr(h, "bb_peak") : tr(h, "hc_wake");
            const subTxt = v == null
                ? tr(h, "hc_needs_sleep")
                : (wk != null ? `${wakeLbl} ${wk} • ${drain >= 0 ? "+" : ""}${drain}` : tr(h, "recovery"));
            return {
                icon: "🔋", color: "#10b981", title: isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge"), value: v != null ? `${v}` : "--",
                sub: subTxt, pct: v ?? 0, spark: bioDays.map((x) => x.hybrid_charge),
                isTrend: false, badge: v != null ? getMetricBadge(h, "readiness", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "biocharge") {
            const v = bio.biocharge_physical;
            return {
                icon: "⚡", color: "#22d3ee", title: "BioCharge", value: v != null ? `${Math.round(v)}%` : "-",
                sub: bio.biocharge_mental != null ? `${tr(h, "bio_ment")} ${Math.round(bio.biocharge_mental)}%` : tr(h, "recovery"),
                pct: v ?? 0, spark: bioDays.map((x) => x.biocharge_physical),
                isTrend: false, badge: v != null ? getMetricBadge(h, "biocharge_physical", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "readiness") {
            const v = bio.readiness;
            return {
                icon: "⚡", color: "#38bdf8", title: isGarmin ? tr(h, "tr_readiness") : tr(h, "readiness"), value: v != null ? `${v}` : "-",
                sub: bio.hrv_avg != null ? `HRV ${bio.hrv_avg} ms` : tr(h, "recovery"),
                pct: v ?? 0, spark: bioDays.map((x) => x.readiness),
                isTrend: false, badge: v != null ? getMetricBadge(h, "readiness", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "hybrid_charge") {
            const v = bio.hybrid_charge;
            const wk = bio.hybrid_charge_wake;
            const drain = (v != null && wk != null) ? (v - wk) : null;
            const subTxt = v == null
                ? tr(h, "hc_needs_sleep")
                : (wk != null ? `${(isGarmin ? tr(h, "bb_peak") : tr(h, "hc_wake"))} ${wk} • ${drain >= 0 ? "+" : ""}${drain}` : tr(h, "recovery"));
            return {
                icon: "🔋", color: "#10b981", title: isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge"), value: v != null ? `${v}` : "--",
                sub: subTxt, pct: v ?? 0, spark: bioDays.map((x) => x.hybrid_charge),
                isTrend: false, badge: v != null ? getMetricBadge(h, "readiness", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "biocharge") {
            const v = bio.biocharge_physical;
            return {
                icon: "⚡", color: "#22d3ee", title: "BioCharge", value: v != null ? `${Math.round(v)}%` : "-",
                sub: bio.biocharge_mental != null ? `${tr(h, "bio_ment")} ${Math.round(bio.biocharge_mental)}%` : tr(h, "recovery"),
                pct: v ?? 0, spark: bioDays.map((x) => x.biocharge_physical),
                isTrend: false, badge: v != null ? getMetricBadge(h, "biocharge_physical", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "readiness") {
            const v = bio.readiness;
            return {
                icon: "⚡", color: "#38bdf8", title: tr(h, "readiness"), value: v != null ? `${v}` : "-",
                sub: bio.hrv_avg != null ? `HRV ${bio.hrv_avg} ms` : tr(h, "recovery"),
                pct: v ?? 0, spark: bioDays.map((x) => x.readiness),
                isTrend: false, badge: v != null ? getMetricBadge(h, "readiness", v) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "hrv") {
            const v = bio.hrv_avg ?? bio.hrv_last;
            return {
                icon: "〰️", color: "#10b981", title: "HRV", value: v != null ? `${v} ms` : "-",
                sub: bio.hrv_last != null ? `${tr(h, "hrv_last")}: ${bio.hrv_last} ms` : tr(h, "recovery"),
                pct: Math.min(100, v || 0), spark: bioDays.map((x) => x.hrv_avg ?? x.hrv_last),
                isTrend: true, badge: v != null ? calcDelta7d(bioDays, "hrv_avg", v, bio.date_str, { higherIsGood: true, isPct: true, minAbs: 2 }) : null,
                nav: navFor("nav_recovery"),
            };
        }
        if (type === "vitals") {
            if (!strict && bio.resting_hr == null && bio.stress_current == null && bio.pai_total == null && bio.spo2 == null) return null;
            const hr = bio.resting_hr != null ? `${bio.resting_hr} bpm` : null, st = (bio.stress_current ?? bio.stress_avg) != null ? `${tr(h, "stress_cur")} ${bio.stress_current ?? bio.stress_avg}` : null;
            const paiLbl = isXiaomi ? "Vitality" : "PAI";
            const sub = [bio.pai_total != null ? `${paiLbl} ${bio.pai_total}` : null, bio.spo2 != null ? `SpO2 ${bio.spo2}%` : null, bio.lactate_hr != null ? `${tr(h, "lactate")} ${bio.lactate_hr}` : null, st && hr ? st : null].filter(Boolean).join(" • ");
            const vitBadge = bio.resting_hr != null
                ? calcDelta7d(bioDays, "resting_hr", bio.resting_hr, bio.date_str, { higherIsGood: false, isPct: false, unit: "bpm", minAbs: 1 })
                : getMetricBadge(h, "stress_avg", bio.stress_current ?? bio.stress_avg);
            return {
                icon: "❤️", color: "#ef4444", title: tr(h, "vitals"), value: hr || st || (bio.pai_total != null ? `${paiLbl} ${bio.pai_total}` : "-"),
                sub: sub || tr(h, "daily_state"), pct: Math.min(100, bio.stress_current ?? bio.resting_hr ?? 50),
                spark: bioDays.map((x) => x.stress_avg ?? x.resting_hr),
                isTrend: bio.resting_hr != null, badge: vitBadge,
                nav: navFor("nav_vitals"),
            };
        }
        if (type === "resting_hr") {
            const v = bio.resting_hr;
            return {
                icon: "❤️", color: "#ef4444", title: tr(h, "rhr"), value: v != null ? `${v} bpm` : "-",
                sub: tr(h, "daily_state"), pct: Math.min(100, v || 0), spark: bioDays.map((x) => x.resting_hr),
                isTrend: true, badge: v != null ? calcDelta7d(bioDays, "resting_hr", v, bio.date_str, { higherIsGood: false, isPct: false, unit: "bpm", minAbs: 1 }) : null,
                nav: navFor("nav_vitals"),
            };
        }
        if (type === "stress") {
            const v = bio.stress_current ?? bio.stress_avg;
            return {
                icon: "🌀", color: "#f59e0b", title: tr(h, "stress_cur"), value: v != null ? `${v}` : "-",
                sub: bio.stress_max != null ? `${tr(h, "stress_mm")}: ${bio.stress_min ?? "-"}/${bio.stress_max}` : tr(h, "daily_state"),
                pct: Math.min(100, v || 0), spark: bioDays.map((x) => x.stress_avg),
                isTrend: false, badge: v != null ? getMetricBadge(h, "stress_avg", v) : null,
                nav: navFor("nav_vitals"),
            };
        }
        if (type === "pai") {
            const v = bio.pai_total;
            return {
                icon: "🛡️", color: "#ec4899", title: isXiaomi ? tr(h, "vitality") : tr(h, "pai"), value: v != null ? `${v}` : "-",
                sub: tr(h, "st_goal"), pct: Math.min(100, v || 0), spark: bioDays.map((x) => x.pai_total),
                isTrend: false, badge: v != null ? getMetricBadge(h, "pai_total", v) : null,
                nav: navFor("nav_vitals"),
            };
        }
        if (type === "spo2") {
            const v = bio.spo2;
            return {
                icon: "🫁", color: "#14b8a6", title: tr(h, "spo2"), value: v != null ? `${v}%` : "-",
                sub: tr(h, "vitals"), pct: v || 0, spark: bioDays.map((x) => x.spo2),
                isTrend: false, badge: v != null ? getMetricBadge(h, "spo2", v) : null,
                nav: navFor("nav_vitals"),
            };
        }
        if (type === "workout") {
            if (!strict && !workout) return null;
            if (!workout) return { icon: "🏅", color: "#f59e0b", title: tr(h, "last_workout"), value: "-", sub: tr(h, "no_act"), pct: 0, spark: [], nav: navFor("nav_workout") };
            const sp = getSportVisual(workout.type_id, workout.sport_name, workout.gear_name);
            const km = workout.distance_km > 0 ? fmtDist(workout.distance_km, imp) : fmtDurShort(workout.duration_s);
            const hrPts = (workoutCharts.hr || []).map((p) => p.v), step = Math.max(1, Math.floor(hrPts.length / 28));
            return {
                icon: sp.icon, color: sp.color, title: tr(h, "last_workout"), value: km,
                sub: `${trSport(h, workout.sport_name)} • ${fmtFriendlyDay(h, workout.iso_date, workout.short_date)}`,
                pct: Math.min(100, Math.round(((workout.te_aerobic || 3) / 5) * 100)), spark: hrPts.filter((_, i) => i % step === 0),
                nav: navFor("nav_workout"),
            };
        }
        if (type === "weight") {
            if (!strict && body.weight == null) return null;
            const wConv = imp ? bodyRecords.map((r) => ({ ...r, weight: r.weight != null ? r.weight * 2.20462 : null })) : bodyRecords;
            const curW = body.weight != null ? (imp ? body.weight * 2.20462 : body.weight) : null;
            return {
                icon: "⚖️", color: "#a855f7", title: tr(h, "body_weight"), value: body.weight != null ? fmtWeight(body.weight, imp) : "-",
                sub: [
                    body.fat_rate != null ? `${tr(h, "fat_col")} ${Number(body.fat_rate).toFixed(1)}%` : null,
                    body.bmi != null ? `BMI ${Number(body.bmi).toFixed(1)}` : null,
                ].filter(Boolean).join(" • ") || tr(h, "no_scale"),
                pct: body.body_score || 60, spark: bodyRecords.map((r) => r.weight),
                isTrend: true, badge: curW != null ? calcDelta7d(wConv, "weight", curW, null, { neutral: true, isPct: false, unit: imp ? "lb" : "kg", minAbs: 0.1 }) : null,
                nav: navFor("nav_weight"),
            };
        }
        if (type === "fat_rate") {
            const v = body.fat_rate;
            return {
                icon: "🔥", color: "#f97316", title: tr(h, "fat"), value: v != null ? `${Number(v).toFixed(1)}%` : "-",
                sub: body.muscle_rate != null ? `${tr(h, "muscle")} ${Number(body.muscle_rate).toFixed(1)}%` : tr(h, "body_title"),
                pct: v || 0, spark: bodyRecords.map((r) => r.fat_rate),
                isTrend: true, badge: v != null ? calcDelta7d(bodyRecords, "fat_rate", v, null, { higherIsGood: false, isPct: false, unit: "%", minAbs: 0.1 }) : null,
                nav: navFor("nav_weight"),
            };
        }
        if (type === "bmi") {
            const v = body.bmi;
            return {
                icon: "📊", color: "#eab308", title: "BMI", value: v != null ? `${Number(v).toFixed(1)}` : "-",
                sub: body.stand_body_weight ? `${tr(h, "ideal_w")}: ${fmtWeight(body.stand_body_weight, imp)}` : tr(h, "body_title"),
                pct: v ? Math.min(100, Math.round((v / 35) * 100)) : 0, spark: bodyRecords.map((r) => r.bmi),
                isTrend: true, badge: null, nav: navFor("nav_weight"),
            };
        }
        return null;
    }

    _buildItems(d) {
        const c = this._config;
        const cnt = c.badge_count;
        if (cnt && cnt !== "auto" && Number(cnt) > 0) {
            const n = Math.min(8, Math.max(1, Number(cnt)));
            const slots = Array.isArray(c.custom_badges) ? c.custom_badges : DEFAULT_CUSTOM_BADGES;
            const out = [];
            for (let i = 0; i < n; i++) {
                const type = slots[i] || DEFAULT_CUSTOM_BADGES[i] || "steps";
                const tile = this._buildTile(type, d, true);
                if (tile) out.push(tile);
            }
            return out;
        }
        const classic = [
            c.show_steps ? "steps" : null,
            c.show_sleep ? "sleep" : null,
            c.show_recovery ? "recovery" : null,
            c.show_vitals ? "vitals" : null,
            c.show_workout ? "workout" : null,
            c.show_weight ? "weight" : null,
        ].filter(Boolean);
        return classic.map((t) => this._buildTile(t, d, false)).filter(Boolean);
    }

    _render() {
        if (!this._rawData) return;
        const d = this._rawData, items = this._buildItems(d), st = this._style, title = this._config.title || d.device;
        const devKind = this._config.device_icon && this._config.device_icon !== "auto" ? this._config.device_icon : inferDeviceKind(d.device);

        const escAttr = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const navAttr = (it, cls) => it.nav ? `class="${cls} nav-link" data-nav="${escAttr(it.nav)}" role="button" tabindex="0"` : `class="${cls}"`;

        const hideCtrl = !!this._config.hide_controls;
        const switcherHtml = this._config.show_style_switcher
            ? `<select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select>` : "";
        const syncTxt = formatSyncStatus(this._hass, d.bio?.date_str);
        const brandLabel = String(d.brand || "WearableSync").toUpperCase();
        const rightHtml = hideCtrl
            ? ""
            : `<div class="hdr-r">${switcherHtml}<button id="refBtn" title="${tr(this._hass, "refresh")}">↻</button></div>`;

        let headerHtml = `<div class="hdr"><div class="hdr-t">${renderDeviceSvg(devKind, 28, st === "futuristic")}<span>${title}</span><span class="hdr-sub">• ${d.device} (${d.brand || "WearableSync"}) • ${syncTxt}</span></div>${rightHtml}</div>`;
        const tip7 = tr(this._hass, "vs_7d");
        const pill = (it) => renderContextPill(it.badge, it.isTrend ? tip7 : "");

        if (st === "cyber" || st === "editorial") {
            const firstIt = items[0] || { pct: 70, value: "-", title: "" };
            const subCol = themeColor("#38bdf8", st);
            headerHtml = `
        <div class="hdr" style="margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:9px;">${renderDeviceSvg(devKind, 36, st === "cyber")}<div><div style="font-size:13px; font-weight:700; color:var(--primary-text-color);">${d.device}</div><div style="font-size:10px; color:${subCol}; letter-spacing:0.6px; text-transform:uppercase;">${brandLabel} • ${syncTxt}</div></div></div>
          ${rightHtml}
        </div>
        <div class="cy-hero"><div style="font-size:11px; color:var(--secondary-text-color); letter-spacing:0.8px; text-transform:uppercase;">${title}</div>${cyberHeroArc(firstIt.pct, firstIt.value, firstIt.title, "#22d3ee", st)}</div><div class="cy-div"></div>`;
        }

        const tilesHtml = renderMetricGrid(items, {
            style: st,
            sparkFn: svgSparkline,
            ringFn: svgRing,
            pillFn: pill,
            navAttrFn: navAttr,
            prefix: "sm",
            tip7,
        });

        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CARD_THEME_CSS}
        .hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
        .hdr-t { font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 7px; }
        .hdr-sub { font-size: 11px; color: var(--secondary-text-color); font-weight: 400; }
        .hdr-r { display: flex; gap: 6px; align-items: center; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 4px 8px; font-size: 12px; cursor: pointer; }
        .nav-link { cursor: pointer; transition: transform 0.14s ease, filter 0.14s ease; }
        .nav-link:hover { filter: brightness(1.12); transform: translateY(-1px); }
        .nav-link:active { transform: scale(0.98); }
        .g-zepp { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 10px; }
        .t-zepp { background: var(--secondary-background-color); border-radius: 14px; padding: 11px 12px; }
        .t-zepp .t-top { font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--secondary-text-color); margin-bottom: 6px; }
        .t-zepp .t-mid { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .t-zepp .v { font-size: 20px; font-weight: 700; line-height: 1.1; }
        .t-zepp .s { font-size: 11px; color: var(--secondary-text-color); margin-top: 3px; }
        .g-mush { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 8px; }
        .t-mush { display: flex; align-items: center; gap: 11px; background: var(--secondary-background-color); border-radius: 14px; padding: 10px 12px; }
        .m-ico { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
        .m-txt { min-width: 0; }
        .m-val { font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
        .m-ttl { font-size: 12px; font-weight: 500; color: var(--secondary-text-color); }
        .m-sub { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .g-tech { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 8px; }
        .t-tech { background: rgba(2, 6, 23, 0.55); border: 1px solid rgba(56,189,248,0.28); border-left: 3px solid #38bdf8; border-radius: 4px; padding: 9px 10px; }
        .tc-head { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; letter-spacing: 0.6px; }
        .tc-val { font-size: 20px; font-weight: 700; margin: 4px 0; color: #f8fafc; }
        .tc-bar { height: 4px; background: rgba(148,163,184,0.2); margin-bottom: 5px; }
        .tc-bar div { height: 100%; }
        .tc-sub { font-size: 10px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .g-fut { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 175px), 1fr)); gap: 10px; }
        .t-fut { display: flex; align-items: center; gap: 11px; background: linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px; padding: 11px 12px; }
        .f-ttl { font-size: 11px; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.5px; }
        .f-val { font-size: 20px; font-weight: 700; color: #f8fafc; line-height: 1.15; margin-top: 2px; }
        .f-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cy-hero { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
        .cy-div { height: 2px; margin: 10px 0 12px; border-radius: 99px; background: linear-gradient(90deg, #10b981, #22d3ee, #f59e0b, #ef4444); box-shadow: 0 0 8px rgba(34,211,238,0.45); }
        .g-cyber { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr)); gap: 10px; }
        .t-cyber { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid; border-radius: 14px; padding: 10px 11px; display: flex; flex-direction: column; justify-content: space-between; gap: 4px; }
        .cy-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
        .cy-lbl { font-size: 11px; font-weight: 600; color: #cbd5e1; }
        .cy-val { font-size: 21px; font-weight: 800; color: #f8fafc; line-height: 1.1; }
        .cy-sub { font-size: 10px; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      </style>
      <ha-card class="style-${st}">${headerHtml}${tilesHtml}</ha-card>`;

        this.shadowRoot.getElementById("refBtn")?.addEventListener("click", async (e) => {
            const btn = e.currentTarget;
            if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
            try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
            await this._fetchData();
            if (btn) { btn.disabled = false; btn.textContent = "↻"; }
        });
        const sel = this.shadowRoot.getElementById("stSel");
        if (sel) sel.addEventListener("change", (e) => { this._style = e.target.value; this._render(); });
        this.shadowRoot.querySelectorAll("[data-nav]").forEach((el) => {
            const target = el.getAttribute("data-nav");
            if (!target) return;
            el.addEventListener("click", () => haNavigate(target));
            el.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); haNavigate(target); }
            });
        });
    }
}

class WearableSyncSummaryCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...SUMMARY_DEFAULT_CFG };
        this._rendered = false;
        this._detailsOpen = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._accLoaded = false;
            this._render();
        }
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...SUMMARY_DEFAULT_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const cnt = c.badge_count || "auto";
        const isCustom = cnt !== "auto" && Number(cnt) > 0;
        const nSlots = isCustom ? Math.min(8, Math.max(1, Number(cnt))) : 0;
        const catalog = getBadgeCatalog(h);
        const curSlots = Array.isArray(c.custom_badges) ? c.custom_badges : DEFAULT_CUSTOM_BADGES;

        const baseToggles = [
            ["show_style_switcher", tr(h, "show_switcher")], ["hide_controls", tr(h, "hide_controls")],
        ];
        const classicToggles = [
            ["show_steps", tr(h, "steps_today")], ["show_sleep", tr(h, "sleep_lbl")],
            ["show_recovery", tr(h, "recovery")], ["show_vitals", tr(h, "vitals")],
            ["show_workout", tr(h, "last_workout")], ["show_weight", tr(h, "body_weight")],
        ];
        const tileNavs = [
            ["nav_steps", tr(h, "steps_today")], ["nav_sleep", tr(h, "sleep_lbl")],
            ["nav_recovery", tr(h, "recovery")], ["nav_vitals", tr(h, "vitals")],
            ["nav_workout", tr(h, "last_workout")], ["nav_weight", tr(h, "body_weight")],
        ];
        const hasCustomNav = tileNavs.some(([k]) => !!c[k]);
        const isOpen = this._detailsOpen || hasCustomNav;
        const slotHtml = isCustom
            ? Array.from({ length: nSlots }, (_, idx) => {
                const val = curSlots[idx] || DEFAULT_CUSTOM_BADGES[idx] || "steps";
                return `<div class="row"><label>${tr(h, "badge_slot")} ${idx + 1}</label><select data-slot="${idx}">${catalog.map(([k, l]) => `<option value="${k}" ${val === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>`;
            }).join("")
            : classicToggles.map(([k, l]) => `<label class="row" style="cursor:pointer;"><span>${l}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("");

        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } input[type="text"], select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); } details { border: 1px solid var(--divider-color); border-radius: 8px; padding: 8px 10px; } summary { cursor: pointer; font-size: 13px; font-weight: 600; } .sub-ed { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; } .hint { font-size: 11px; color: var(--secondary-text-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "title")}</label><input type="text" id="title" value="${esc(c.title)}"/></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "device_icon")}</label><select id="device_icon">${DEVICE_ICON_OPTIONS.map(([k, l]) => `<option value="${k}" ${c.device_icon === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "badge_count")}</label><select id="badge_count"><option value="auto" ${cnt === "auto" ? "selected" : ""}>${tr(h, "badge_auto")}</option>${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${String(cnt) === String(n) ? "selected" : ""}>${n}</option>`).join("")}</select></div>
        ${slotHtml}
        <div class="row"><label>${tr(h, "nav_path")}</label><input type="text" id="nav_path" value="${esc(c.nav_path)}" placeholder="/lovelace/wearable"/></div>
        <details id="navDet" ${isOpen ? "open" : ""}>
          <summary>${tr(h, "nav_per_tile")}</summary>
          <div class="sub-ed">
            <div class="hint">${tr(h, "nav_hint")}</div>
            ${tileNavs.map(([k, l]) => `<div class="row"><label>${l}</label><input type="text" data-navk="${k}" value="${esc(c[k])}" placeholder="${esc(c.nav_path || "/lovelace/...")}"/></div>`).join("")}
          </div>
        </details>
        ${baseToggles.map(([k, l]) => `<label class="row" style="cursor:pointer;"><span>${l}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("")}
      </div>`;
        ["account", "title", "theme_style", "device_icon", "unit_system", "nav_path"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => this._emit({ ...this._config, [id]: e.target.value })));
        this.shadowRoot.getElementById("badge_count").addEventListener("change", (e) => {
            const val = e.target.value;
            const next = { ...this._config, badge_count: val, custom_badges: [...curSlots] };
            this._emit(next);
            this._render();
        });
        this.shadowRoot.querySelectorAll("select[data-slot]").forEach((sel) => sel.addEventListener("change", (e) => {
            const idx = Number(e.target.getAttribute("data-slot"));
            const arr = [...curSlots];
            while (arr.length <= idx) arr.push(DEFAULT_CUSTOM_BADGES[arr.length] || "steps");
            arr[idx] = e.target.value;
            this._emit({ ...this._config, custom_badges: arr });
        }));
        this.shadowRoot.getElementById("navDet").addEventListener("toggle", (e) => { this._detailsOpen = e.target.open; });
        this.shadowRoot.querySelectorAll("input[data-navk]").forEach((inp) => inp.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-navk")]: e.target.value })));
        this.shadowRoot.querySelectorAll("input[data-k]").forEach((cb) => cb.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-k")]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-summary-card-editor")) customElements.define("wearablesync-summary-card-editor", WearableSyncSummaryCardEditor);
if (!customElements.get("wearablesync-summary-card")) customElements.define("wearablesync-summary-card", WearableSyncSummaryCard);
})();

(() => {
function ensureLeaflet() {
    if (!document.getElementById("zepp-leaflet-css")) {
        const lnk = document.createElement("link");
        lnk.id = "zepp-leaflet-css";
        lnk.rel = "stylesheet";
        lnk.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(lnk);
    }
    if (window.L) return Promise.resolve(window.L);
    if (window.__zeppLeafletPromise) return window.__zeppLeafletPromise;
    window.__zeppLeafletPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        s.onload = () => resolve(window.L);
        s.onerror = reject;
        document.head.appendChild(s);
    });
    return window.__zeppLeafletPromise;
}

const TILE_STYLES = {
    dark: { key: "map_dark", url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", attr: "Tiles &copy; Esri", invert: true, maxZoom: 19 },
    light: { key: "map_light", url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", attr: "Tiles &copy; Esri", invert: false, maxZoom: 19 },
    sat: { key: "map_sat", url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", attr: "Tiles &copy; Esri", invert: false, maxZoom: 18 },
};

const ZONE_I18N = {
    "Leggero": { en: "Light", de: "Leicht", fr: "Léger", es: "Ligero" },
    "Intensivo": { en: "Intensive", de: "Intensiv", fr: "Intensif", es: "Intensivo" },
    "Aerobico": { en: "Aerobic", de: "Aerob", fr: "Aérobie", es: "Aeróbico" },
    "Anaerobico": { en: "Anaerobic", de: "Anaerob", fr: "Anaérobie", es: "Anaeróbico" },
    "VO2 max": { en: "VO2 max", de: "VO2 max", fr: "VO2 max", es: "VO2 max" },
};

function trZone(hass, name) {
    const lang = getLang(hass);
    return lang === "it" ? name : (ZONE_I18N[name]?.[lang] || ZONE_I18N[name]?.en || name);
}

const DEFAULT_CFG = {
    account: "",
    theme_style: "cyber",
    device_icon: "auto",
    unit_system: "auto",
    show_style_switcher: true,
    hide_controls: false,
    sport_filter: "all",
    map_style: "dark",
    color_mode: "speed",
    show_map: true,
    show_overview: true,
    default_expanded: false,
    show_pace: true, show_hr: true, show_zones: true, show_power: true,
    show_altitude: true, show_slope: true, show_cadence: true, show_stride: true,
    show_performance: true, show_te: true, show_laps: true, show_strength: true,
};

function heatColor(ratio) {
    const t = Math.max(0, Math.min(1, ratio));
    if (t < 0.5) {
        const k = t * 2;
        return `rgb(${Math.round(16 + 229 * k)},${Math.round(185 - 27 * k)},${Math.round(129 - 118 * k)})`;
    }
    const k = (t - 0.5) * 2;
    return `rgb(${Math.round(245 - 6 * k)},${Math.round(158 - 90 * k)},${Math.round(11 + 57 * k)})`;
}

function teLabel(hass, v) {
    if (v == null) return "-";
    if (v < 0.5) return tr(hass, "te_0");
    if (v < 1.0) return tr(hass, "te_1");
    if (v < 2.0) return tr(hass, "te_2");
    if (v < 3.0) return tr(hass, "te_3");
    if (v < 4.0) return tr(hass, "te_4");
    return tr(hass, "te_5");
}

function renderTeGauge(hass, title, val, style = "zepp") {
    const v = val != null ? Math.max(0, Math.min(5, Number(val))) : null;
    const isGlow = style === "cyber" || style === "futuristic";
    const segColors = ["#38bdf8", "#10b981", "#f59e0b", "#f97316", "#ef4444"];
    const cx = 70, cy = 62, r = 46;
    const arcs = segColors.map((col, idx) => {
        const a1 = Math.PI - (idx / 5) * Math.PI + 0.04, a2 = Math.PI - ((idx + 1) / 5) * Math.PI - 0.04;
        const x1 = cx + r * Math.cos(a1), y1 = cy - r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy - r * Math.sin(a2);
        const active = v !== null && v > idx;
        const filt = active && isGlow ? `style="filter:drop-shadow(0 0 4px ${col});"` : "";
        return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${active ? col : "rgba(148,163,184,0.22)"}" stroke-width="8" stroke-linecap="round" ${filt}/>`;
    }).join("");
    const txt = v !== null ? v.toFixed(1) : "-", lbl = teLabel(hass, v);
    const lblCol = v === null ? "var(--secondary-text-color)" : v < 1.0 ? "#38bdf8" : v >= 4.0 ? "#ef4444" : "#10b981";
    return `<div style="text-align:center;"><div style="font-size:12px; color:var(--secondary-text-color);">${title}</div><svg viewBox="0 0 140 82" width="140" height="82">${arcs}<text x="70" y="54" text-anchor="middle" fill="currentColor" font-size="22" font-weight="700">${txt}</text></svg><div style="font-size:12px; font-weight:600; margin-top:-4px; color:${lblCol};">${lbl}</div></div>`;
}

function renderStrengthRadarSvg(hass, scores, style = "zepp", large = false) {
    if (!scores) return "";
    const isGlow = style === "cyber" || style === "futuristic";
    const isTech = style === "tech";
    const accent = style === "cyber" ? "#22d3ee" : isTech ? "#38bdf8" : "#10b981";
    const axes = [
        { lbl: tr(hass, "stability"), val: scores.stability ?? 0 },
        { lbl: tr(hass, "consistency"), val: scores.consistency ?? 0 },
        { lbl: tr(hass, "speed_decay"), val: scores.speed_decay ?? 0 },
        { lbl: tr(hass, "rhythm"), val: scores.rhythm ?? 0 },
        { lbl: tr(hass, "continuity"), val: scores.continuity ?? 0 },
    ];
    const W = large ? 480 : 350, H = large ? 320 : 230;
    const cx = W / 2, cy = H / 2 + 6, R = large ? 96 : 62;
    const pt = (idx, ratio) => {
        const a = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
        return [cx + R * ratio * Math.cos(a), cy + R * ratio * Math.sin(a)];
    };
    const rings = [0.25, 0.5, 0.75, 1].map((f) => {
        const pts = [0, 1, 2, 3, 4].map((i) => pt(i, f).map((n) => n.toFixed(1)).join(",")).join(" ");
        return `<polygon points="${pts}" fill="${f === 1 ? "rgba(148,163,184,0.08)" : "none"}" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    }).join("");
    const spokes = [0, 1, 2, 3, 4].map((i) => {
        const [x, y] = pt(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>`;
    }).join("");
    const polyPts = axes.map((ax, i) => pt(i, Math.max(0, Math.min(100, ax.val)) / 100).map((n) => n.toFixed(1)).join(",")).join(" ");
    const dots = axes.map((ax, i) => {
        const [x, y] = pt(i, Math.max(0, Math.min(100, ax.val)) / 100);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${large ? 4 : 3}" fill="${accent}" stroke="#fff" stroke-width="1"/>`;
    }).join("");
    const labels = axes.map((ax, i) => {
        const [x, y] = pt(i, 1.24);
        const anchor = i === 0 ? "middle" : (i === 1 || i === 2) ? "start" : "end";
        const dy = i === 0 ? -4 : (i === 2 || i === 3) ? 8 : 2;
        return `<text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" fill="currentColor" font-size="${large ? 12 : 10}" font-weight="600">${ax.lbl} <tspan fill="${accent}">${ax.val}</tspan></text>`;
    }).join("");
    const filt = isGlow ? `style="filter:drop-shadow(0 0 8px ${accent});"` : "";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";
    return `<svg viewBox="0 0 ${W} ${H}" style="${svgStyle}">${rings}${spokes}<polygon points="${polyPts}" fill="${accent}" fill-opacity="0.34" stroke="${accent}" stroke-width="2.2" ${filt}/>${dots}${labels}</svg>`;
}

function renderMuscleBodySvg(hass, muscles, style = "zepp") {
    const prim = new Set((muscles && muscles.primary) || []);
    const sec = new Set((muscles && muscles.secondary) || []);
    const isGlow = style === "cyber" || style === "futuristic";
    const mFill = (id) => prim.has(id) ? "#ef4444" : sec.has(id) ? "#f59e0b" : "rgba(226,232,240,0.24)";
    const mFilt = (id) => isGlow && (prim.has(id) || sec.has(id)) ? `style="filter:drop-shadow(0 0 4px ${prim.has(id) ? "#ef4444" : "#f59e0b"});"` : "";
    const silhouette = (cx) => `
      <circle cx="${cx}" cy="18" r="9.5" fill="rgba(15,23,42,0.75)" stroke="#64748b" stroke-width="1.3"/>
      <path d="M ${cx - 5} 28 L ${cx + 5} 28 L ${cx + 24} 34 L ${cx + 31} 54 L ${cx + 39} 88 L ${cx + 33} 92 L ${cx + 24} 64 L ${cx + 18} 48 L ${cx + 15} 86 L ${cx + 19} 108 L ${cx + 17} 140 L ${cx + 14} 178 L ${cx + 7} 180 L ${cx + 3} 118 L ${cx} 112 L ${cx - 3} 118 L ${cx - 7} 180 L ${cx - 14} 178 L ${cx - 17} 140 L ${cx - 19} 108 L ${cx - 15} 86 L ${cx - 18} 48 L ${cx - 24} 64 L ${cx - 33} 92 L ${cx - 39} 88 L ${cx - 31} 54 L ${cx - 24} 34 Z"
        fill="rgba(15,23,42,0.75)" stroke="#64748b" stroke-width="1.3" stroke-linejoin="round"/>`;
    return `
      <svg viewBox="0 0 260 192" style="width:100%; max-width:340px; margin:0 auto; display:block;">
        ${silhouette(60)}
        ${silhouette(200)}
        <path d="M 38 35 Q 43 32 47 37 L 42 48 L 34 45 Z" fill="${mFill("front_delts")}" ${mFilt("front_delts")}/>
        <path d="M 82 35 Q 77 32 73 37 L 78 48 L 86 45 Z" fill="${mFill("front_delts")}" ${mFilt("front_delts")}/>
        <path d="M 46 37 L 59 38 L 59 51 L 45 49 Z" fill="${mFill("chest")}" ${mFilt("chest")}/>
        <path d="M 74 37 L 61 38 L 61 51 L 75 49 Z" fill="${mFill("chest")}" ${mFilt("chest")}/>
        <path d="M 33 47 L 40 49 L 36 66 L 29 63 Z" fill="${mFill("biceps")}" ${mFilt("biceps")}/>
        <path d="M 87 47 L 80 49 L 84 66 L 91 63 Z" fill="${mFill("biceps")}" ${mFilt("biceps")}/>
        <path d="M 28 66 L 34 68 L 28 86 L 22 84 Z" fill="${mFill("forearms")}" ${mFilt("forearms")}/>
        <path d="M 92 66 L 86 68 L 92 86 L 98 84 Z" fill="${mFill("forearms")}" ${mFilt("forearms")}/>
        <rect x="46" y="55" width="5" height="27" rx="2" fill="${mFill("obliques")}" ${mFilt("obliques")}/>
        <rect x="69" y="55" width="5" height="27" rx="2" fill="${mFill("obliques")}" ${mFilt("obliques")}/>
        <rect x="52" y="54" width="16" height="30" rx="4" fill="${mFill("abs")}" ${mFilt("abs")}/>
        <path d="M 43 96 L 54 98 L 53 135 L 44 134 Z" fill="${mFill("quads")}" ${mFilt("quads")}/>
        <path d="M 77 96 L 66 98 L 67 135 L 76 134 Z" fill="${mFill("quads")}" ${mFilt("quads")}/>
        <path d="M 55 98 L 59 102 L 57 127 L 54 127 Z" fill="${mFill("inner_thighs")}" ${mFilt("inner_thighs")}/>
        <path d="M 65 98 L 61 102 L 63 127 L 66 127 Z" fill="${mFill("inner_thighs")}" ${mFilt("inner_thighs")}/>
        <path d="M 46 142 L 53 142 L 52 169 L 47 168 Z" fill="${mFill("shins")}" ${mFilt("shins")}/>
        <path d="M 74 142 L 67 142 L 68 169 L 73 168 Z" fill="${mFill("shins")}" ${mFilt("shins")}/>

        <path d="M 178 35 Q 183 32 187 37 L 182 48 L 174 45 Z" fill="${mFill("rear_delts")}" ${mFilt("rear_delts")}/>
        <path d="M 222 35 Q 217 32 213 37 L 218 48 L 226 45 Z" fill="${mFill("rear_delts")}" ${mFilt("rear_delts")}/>
        <path d="M 195 29 L 205 29 L 213 41 L 205 63 L 195 63 L 187 41 Z" fill="${mFill("upper_back")}" ${mFilt("upper_back")}/>
        <path d="M 185 45 L 194 56 L 191 71 L 185 65 Z" fill="${mFill("lats")}" ${mFilt("lats")}/>
        <path d="M 215 45 L 206 56 L 209 71 L 215 65 Z" fill="${mFill("lats")}" ${mFilt("lats")}/>
        <rect x="192" y="66" width="16" height="19" rx="3" fill="${mFill("lower_back")}" ${mFilt("lower_back")}/>
        <path d="M 173 47 L 180 49 L 176 66 L 169 63 Z" fill="${mFill("triceps")}" ${mFilt("triceps")}/>
        <path d="M 227 47 L 220 49 L 224 66 L 231 63 Z" fill="${mFill("triceps")}" ${mFilt("triceps")}/>
        <path d="M 168 66 L 174 68 L 168 86 L 162 84 Z" fill="${mFill("forearms")}" ${mFilt("forearms")}/>
        <path d="M 232 66 L 226 68 L 232 86 L 238 84 Z" fill="${mFill("forearms")}" ${mFilt("forearms")}/>
        <rect x="184" y="88" width="15" height="19" rx="6" fill="${mFill("glutes")}" ${mFilt("glutes")}/>
        <rect x="201" y="88" width="15" height="19" rx="6" fill="${mFill("glutes")}" ${mFilt("glutes")}/>
        <path d="M 184 110 L 198 112 L 196 137 L 185 136 Z" fill="${mFill("hamstrings")}" ${mFilt("hamstrings")}/>
        <path d="M 216 110 L 202 112 L 204 137 L 215 136 Z" fill="${mFill("hamstrings")}" ${mFilt("hamstrings")}/>
        <path d="M 185 142 L 194 142 L 192 169 L 186 168 Z" fill="${mFill("calves")}" ${mFilt("calves")}/>
        <path d="M 215 142 L 206 142 L 208 169 L 214 168 Z" fill="${mFill("calves")}" ${mFilt("calves")}/>
      </svg>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:12px; font-size:11px; color:var(--secondary-text-color); margin-top:8px;">
        <span><i class="dot" style="background:#ef4444"></i>${tr(hass, "muscles_prim")}</span>
        <span><i class="dot" style="background:#f59e0b"></i>${tr(hass, "muscles_sec")}</span>
        <span><i class="dot" style="background:rgba(226,232,240,0.35)"></i>${tr(hass, "muscles_none")}</span>
      </div>`;
}

function buildAreaSvg({ id, series, color, colorEnd = null, avgRef, invertY = false, dotsOnly = false, zeroLine = false, fixedMin = null, fixedMax = null, dotColorFn = null, style = "zepp", fmtY = (v) => String(Math.round(v)), fmtTip }) {
    if (!series || !series.length) return { html: "", bind() { } };
    const isGlow = style === "cyber" || style === "futuristic", isTech = style === "tech";
    const isSoftArea = isGlow || style === "editorial";
    const cLine = themeColor(color, style);
    const cEnd = themeColor(colorEnd, style);
    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";
    const vals = series.map((p) => p.v), minV = Math.min(...vals), maxV = Math.max(...vals), pad = Math.max(1, (maxV - minV) * 0.12);
    const yMin = fixedMin != null ? fixedMin : (dotsOnly ? Math.max(0, Math.floor(minV - pad * 2)) : Math.floor(minV - pad));
    const yMax = fixedMax != null ? fixedMax : (zeroLine ? Math.max(2, Math.ceil(maxV + pad)) : Math.ceil(maxV + pad));
    const ySpan = Math.max(1, yMax - yMin), maxT = Math.max(1, series[series.length - 1].t);
    const W = 380, H = 148, L = 40, R = 10, T = 10, B = 22, pw = W - L - R, ph = H - T - B;
    const xOf = (t) => L + (t / maxT) * pw;
    const yOf = (v) => invertY ? T + ((v - yMin) / ySpan) * ph : T + ph - ((v - yMin) / ySpan) * ph;
    const gridCol = isTech ? "rgba(56,189,248,0.24)" : "rgba(148,163,184,0.16)", gridDash = isTech ? 'stroke-dasharray="3 3"' : "";
    const gridHtml = [yMin, (yMin + yMax) / 2, yMax].map((gv) => {
        const yy = yOf(gv).toFixed(1);
        return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${gridCol}" ${gridDash} stroke-width="1"/><text x="${L - 5}" y="${Number(yy) + 3}" text-anchor="end" fill="${tickCol}" font-size="9">${fmtY(gv)}</text>`;
    }).join("");
    const xTicks = [0, 0.33, 0.66, 1].map((f) => `<text x="${xOf(Math.round(maxT * f)).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="${tickCol}" font-size="9">${fmtDur(Math.round(maxT * f))}</text>`).join("");
    const avgLine = avgRef != null ? `<line x1="${L}" y1="${yOf(avgRef).toFixed(1)}" x2="${W - R}" y2="${yOf(avgRef).toFixed(1)}" stroke="currentColor" stroke-opacity="0.38" stroke-dasharray="4 3" stroke-width="1"/>` : "";

    let bodySvg = "";
    const glowCss = isGlow ? `style="filter:drop-shadow(0 0 4px ${cLine});"` : "";
    if (dotsOnly) {
        bodySvg = series.map((p) => {
            const dc = dotColorFn ? themeColor(dotColorFn(p.v), style) : cLine;
            return `<circle cx="${xOf(p.t).toFixed(1)}" cy="${yOf(p.v).toFixed(1)}" r="1.9" fill="${dc}" ${isGlow ? 'opacity="0.95"' : 'opacity="0.9"'}/>`;
        }).join("");
    } else {
        const baseY = zeroLine ? yOf(0) : T + ph, coords = series.map((p) => [xOf(p.t), yOf(p.v)]);
        const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
        const strokePaint = cEnd ? `url(#${id}_s)` : cLine;
        let areaHtml = "";
        const defs = [];
        if (isSoftArea) {
            const op = style === "editorial" ? "0.22" : "0.58";
            defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${cEnd ? "1" : "0"}" y2="1"><stop offset="0%" stop-color="${cLine}" stop-opacity="${op}"/><stop offset="100%" stop-color="${cEnd || cLine}" stop-opacity="0.02"/></linearGradient>`);
            areaHtml = `<path d="${linePath} L${coords[coords.length - 1][0].toFixed(1)},${baseY.toFixed(1)} L${coords[0][0].toFixed(1)},${baseY.toFixed(1)} Z" fill="url(#${id})"/>`;
        }
        if (cEnd) defs.push(`<linearGradient id="${id}_s" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="${cLine}"/><stop offset="100%" stop-color="${cEnd}"/></linearGradient>`);
        bodySvg = `${defs.length ? `<defs>${defs.join("")}</defs>` : ""}${areaHtml}<path d="${linePath}" fill="none" stroke="${strokePaint}" stroke-width="${isGlow ? 2.3 : 2}" ${glowCss}/>`;
    }
    return {
        html: `<div class="chart-wrap"><div class="chart-tip"></div><svg class="zsvg" viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block; touch-action:pan-y;">${gridHtml}${bodySvg}${avgLine}${xTicks}<line class="cline" x1="0" y1="${T}" x2="0" y2="${T + ph}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" style="display:none;"/></svg></div>`,
        bind(container) {
            const svg = container.querySelector(".zsvg"), tip = container.querySelector(".chart-tip"), cline = container.querySelector(".cline");
            if (!svg) return;
            const onMove = (clientX) => {
                const rect = svg.getBoundingClientRect(), tTarget = Math.max(0, Math.min(maxT, ((((clientX - rect.left) / rect.width) * W - L) / pw) * maxT));
                let best = series[0];
                for (const p of series) if (Math.abs(p.t - tTarget) < Math.abs(best.t - tTarget)) best = p;
                const x = xOf(best.t).toFixed(1);
                cline.setAttribute("x1", x); cline.setAttribute("x2", x); cline.style.display = "block"; tip.style.display = "block";
                tip.textContent = fmtTip ? fmtTip(best) : `${fmtDur(best.t)} • ${fmtY(best.v)}`;
            };
            svg.addEventListener("mousemove", (e) => onMove(e.clientX));
            svg.addEventListener("touchstart", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
            svg.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
            svg.addEventListener("mouseleave", () => { cline.style.display = "none"; tip.style.display = "none"; });
        },
    };
}

function drawTrackOnLeaflet(L, map, layerGroup, pts, colorMode, hass, imp = false) {
    layerGroup.clearLayers();
    if (!pts.length) return null;
    const vals = pts.map((p) => (colorMode === "speed" ? p.spd : p.hr)).filter((v) => v != null && v > 0);
    const minV = vals.length ? Math.min(...vals) : 0, maxV = vals.length ? Math.max(...vals) : 1, span = Math.max(0.1, maxV - minV);
    const step = pts.length > 2500 ? 2 : 1, bounds = [];
    for (let i = 0; i < pts.length - step; i += step) {
        const a = pts[i], b = pts[Math.min(i + step, pts.length - 1)];
        bounds.push([a.lat, a.lon]);
        const val = colorMode === "speed" ? a.spd : (a.hr || minV);
        const seg = L.polyline([[a.lat, a.lon], [b.lat, b.lon]], { color: heatColor((val - minV) / span), weight: 5, opacity: 0.94 });
        seg.bindTooltip(`${fmtDist(a.d / 1000, imp)} • ${fmtSpeed(a.spd, imp)}` + (a.hr ? ` • ${a.hr} bpm` : "") + (a.alt != null ? ` • ${fmtAlt(a.alt, imp)}` : ""), { sticky: true });
        seg.addTo(layerGroup);
    }
    bounds.push([pts[pts.length - 1].lat, pts[pts.length - 1].lon]);
    L.circleMarker([pts[0].lat, pts[0].lon], { radius: 7, color: "#fff", weight: 2, fillColor: "#10b981", fillOpacity: 1 }).bindTooltip(tr(hass, "start")).addTo(layerGroup);
    const last = pts[pts.length - 1];
    L.circleMarker([last.lat, last.lon], { radius: 7, color: "#fff", weight: 2, fillColor: "#ef4444", fillOpacity: 1 }).bindTooltip(tr(hass, "finish")).addTo(layerGroup);

    const unitM = imp ? 1609.34 : 1000;
    const unitLbl = imp ? "mi" : "km";
    const totalUnits = pts[pts.length - 1].d / unitM;
    const uStep = totalUnits > 60 ? 10 : totalUnits > 20 ? 5 : totalUnits > 10 ? 2 : 1;
    let nextMarker = uStep * unitM;
    for (const p of pts) {
        if (p.d >= nextMarker) {
            L.circleMarker([p.lat, p.lon], { radius: 5.5, color: "#111827", weight: 1.5, fillColor: "#ffffff", fillOpacity: 0.92 }).bindTooltip(`${Math.round(nextMarker / unitM)} ${unitLbl}`).addTo(layerGroup);
            nextMarker += uStep * unitM;
        }
    }
    map.fitBounds(bounds, { padding: [24, 24] });
    return { minV, maxV };
}

class WearableSyncWorkoutCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_CFG };
        this._style = "cyber";
        this._deviceName = "Wearable Device";
        this._brand = "WearableSync";
        this._allWorkouts = [];
        this._sportFilter = "all";
        this._selectedId = null;
        this._colorMode = "speed";
        this._tileMode = "dark";
        this._lapMode = 1;
        this._expanded = false;
        this._overlayActive = new Set(["pace", "hr", "power", "alt"]);
        this._loaded = false;
        this._map = null;
        this._tileLayer = null;
        this._layerGroup = null;
        this._detail = null;
        this._onExternalSelect = (e) => {
            const tid = e.detail?.trackid;
            const srcAcc = e.detail?.account || "";
            const myAcc = this._config.account || "";
            if (!tid) return;
            if (srcAcc && myAcc && srcAcc !== myAcc) return;
            this._sportFilter = "all";
            const spSel = this.shadowRoot?.getElementById("sportSel");
            if (spSel) spSel.value = "all";
            this._populateWorkoutDropdown(tid, true);
            this.scrollIntoView({ behavior: "smooth", block: "start" });
        };
    }

    connectedCallback() { window.addEventListener("wearablesync-select-workout", this._onExternalSelect); }
    disconnectedCallback() { window.removeEventListener("wearablesync-select-workout", this._onExternalSelect); }
    static getConfigElement() { return document.createElement("wearablesync-workout-card-editor"); }
    static getStubConfig() { return { ...DEFAULT_CFG }; }

    setConfig(config) {
        const prev = this._config || {};
        this._config = { ...DEFAULT_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (this._config.map_style && TILE_STYLES[this._config.map_style]) this._tileMode = this._config.map_style;
        if (this._config.color_mode) this._colorMode = this._config.color_mode;
        if (prev.sport_filter !== this._config.sport_filter) this._sportFilter = this._config.sport_filter || "all";
        if (prev.default_expanded !== this._config.default_expanded) this._expanded = !!this._config.default_expanded;
        if (this._loaded) {
            if ((prev.account || "") !== (this._config.account || "")) {
                this._loadList();
                return;
            }
            const spSel = this.shadowRoot.getElementById("sportSel");
            if (spSel) spSel.value = this._sportFilter;
            if (prev.sport_filter !== this._config.sport_filter) {
                this._populateWorkoutDropdown(null, true);
            } else if (prev.unit_system !== this._config.unit_system) {
                this._populateWorkoutDropdown(this._selectedId, false);
            }
            this._applyTileLayer();
            if (this._detail) { this._renderAll(); this._drawMap(this._detail); }
        }
    }

    getCardSize() { return 12; }

    set hass(hass) {
        this._hass = hass;
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this._sportFilter = this._config.sport_filter || "all";
            this._expanded = !!this._config.default_expanded;
            this._renderShell();
            this._loadList();
        }
    }

    _overlayMeta() {
        const h = this._hass;
        const imp = isImperial(h, this._config.unit_system);
        return [
            { key: "pace", label: tr(h, "pace_col"), color: "#0ea5e9", invert: true, dots: false, fmt: (v) => fmtPaceVal(v, imp) },
            { key: "hr", label: tr(h, "hr_col"), color: "#ef4444", invert: false, dots: false, fmt: (v) => `${Math.round(v)} bpm` },
            { key: "power", label: tr(h, "power_w"), color: "#f97316", invert: false, dots: false, fmt: (v) => `${Math.round(v)} W` },
            { key: "alt", label: tr(h, "alt_m"), color: "#eab308", invert: false, dots: false, fmt: (v) => fmtAlt(v, imp) },
            { key: "cadence", label: tr(h, "cadence_spm"), color: "#06b6d4", dots: true, fixedMin: 0, fixedMax: 220, dotColorFn: (v) => (v < 140 ? "#ef4444" : v < 160 ? "#f59e0b" : v < 175 ? "#10b981" : "#22d3ee"), fmt: (v) => `${Math.round(v)} spm` },
            { key: "stride", label: imp ? tr(h, "stride_in") : tr(h, "stride_cm"), color: "#10b981", dots: true, fixedMin: 0, fixedMax: 200, dotColorFn: (v) => (v < 65 ? "#ef4444" : v < 83 ? "#f59e0b" : v < 100 ? "#10b981" : "#22d3ee"), fmt: (v) => fmtStride(v, imp) },
            { key: "performance", label: tr(h, "rt_perf"), color: "#8b5cf6", invert: false, dots: false, fmt: (v) => `${v > 0 ? "+" : ""}${v}%` },
        ];
    }

    _renderShell() {
        const h = this._hass;
        this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
      <style>
        ${SHARED_CARD_THEME_CSS}
        .top { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; margin-bottom: 12px; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 6px 9px; font-size: 12px; cursor: pointer; }
        #sportSel { flex: 0 1 150px; }
        #sel { flex: 1 1 200px; min-width: 0; }
        button.active { border-color: var(--primary-color); color: var(--primary-color); font-weight: 600; }
        .hero { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px; }
        .hero-big { font-size: 32px; font-weight: 700; line-height: 1; }
        .hero-unit { font-size: 14px; color: var(--secondary-text-color); margin-left: 4px; }
        .hero-sub { font-size: 12px; color: var(--secondary-text-color); }
        .cy-speed-bar { height: 4px; border-radius: 99px; background: linear-gradient(90deg, #10b981, #eab308, #ef4444); margin: 4px 0 12px; box-shadow: 0 0 8px rgba(34,211,238,0.35); }
        .cy-speed-lbls { display: flex; justify-content: space-between; font-size: 10px; color: #94a3b8; }
        #map-wrap { position: relative; margin-bottom: 12px; }
        #map { height: 340px; width: 100%; border-radius: 12px; background: #1e293b; }
        #map.dark-tiles .leaflet-tile-pane { filter: invert(100%) hue-rotate(180deg) brightness(95%) contrast(90%); }
        .map-fs-btn { position: absolute; top: 10px; right: 10px; z-index: 500; background: rgba(15,23,42,0.85); color: #fff; border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; padding: 5px 10px; font-size: 12px; }
        .legend { display: flex; align-items: center; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); margin-top: 5px; }
        .grad { height: 6px; flex: 1; margin: 0 8px; border-radius: 4px; background: linear-gradient(90deg, rgb(16,185,129), rgb(245,158,11), rgb(239,68,68)); }
        .empty { height: 90px; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); background: var(--secondary-background-color); border-radius: 12px; margin-bottom: 12px; }
        ha-card.style-cyber .empty { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid rgba(56,189,248,0.28); color: #94a3b8; }
        ha-card.style-tech .empty { background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-radius: 4px; color: #94a3b8; }
        ha-card.style-futuristic .empty { background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); color: #cbd5e1; }
        .expand-btn { width: 100%; border: none; background: transparent; color: var(--secondary-text-color); padding: 6px; font-size: 13px; font-weight: 600; cursor: pointer; margin: 6px 0 10px; }
        .sec { background: var(--secondary-background-color); border-radius: 12px; padding: 12px; }
        .sec-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 8px; }
        .sec-title { font-size: 13px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; }
        .kpi-pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(80px, 1fr)); gap: 8px; text-align: center; margin-bottom: 8px; }
        .kpi-val { font-size: 20px; font-weight: 700; }
        .kpi-lbl { font-size: 11px; color: var(--secondary-text-color); }
        .seg-btn { padding: 3px 9px; font-size: 12px; border-radius: 999px; }
        .te-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .lap-row { display: grid; grid-template-columns: 38px 66px 1fr 38px 72px; align-items: center; gap: 8px; padding: 4px 0; font-size: 12px; border-bottom: 1px solid rgba(148,163,184,0.12); }
        .lap-bar-bg { height: 9px; border-radius: 99px; background: rgba(148,163,184,0.15); overflow: hidden; }
        .lap-bar-fill { height: 100%; border-radius: 99px; }
        .set-tbl { width: 100%; border-collapse: collapse; font-size: 12px; }
        .set-tbl th, .set-tbl td { padding: 5px 6px; border-bottom: 1px solid rgba(148,163,184,0.14); text-align: left; }
        .zone-row { margin-bottom: 9px; }
        .zone-top { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 3px; }
        .zone-range { font-size: 11px; color: var(--secondary-text-color); }
        .zone-bar-bg { height: 8px; border-radius: 99px; background: rgba(148,163,184,0.15); overflow: hidden; }
        .zone-bar-fill { height: 100%; border-radius: 99px; }
        .chart-wrap { position: relative; }
        .chart-tip { position: absolute; top: 4px; right: 6px; max-width: calc(100% - 12px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; background: rgba(15,23,42,0.9); color: #fff; padding: 4px 9px; border-radius: 6px; pointer-events: none; display: none; }
        ha-card.style-editorial .chart-tip { background: rgba(255,255,255,0.96); color: #2b2925; border: 1px solid #dfd8ca; }
        .slope-wrap { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; justify-content: center; }
        .slope-legend { flex: 1 1 170px; font-size: 13px; }
        .slope-item { display: flex; justify-content: space-between; margin-bottom: 8px; align-items: center; }
        .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; }
        .cards-flow { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 12px; }
        .g-zepp { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; text-align: center; }
        .p-zepp { background: var(--secondary-background-color); border-radius: 10px; padding: 9px 7px; }
        .p-zepp .v { font-size: 16px; font-weight: 700; }
        .p-zepp .l { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; }
        .g-mush { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
        .p-mush { display: flex; align-items: center; gap: 9px; background: var(--secondary-background-color); border-radius: 18px; padding: 9px 11px; }
        .m-ico { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
        .p-mush .v { font-size: 15px; font-weight: 700; line-height: 1.1; }
        .p-mush .l { font-size: 11px; color: var(--secondary-text-color); }
        .g-tech { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 7px; }
        .p-tech { background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-left: 3px solid #38bdf8; border-radius: 4px; padding: 8px 10px; }
        .p-tech .th { display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; letter-spacing: 0.5px; }
        .p-tech .v { font-size: 17px; font-weight: 700; margin: 3px 0; color: #f8fafc; }
        .p-tech .tb { height: 3px; background: rgba(148,163,184,0.2); }
        .p-tech .tb div { height: 100%; }
        .g-fut { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
        .p-fut { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px; padding: 9px 10px; }
        .p-fut .v { font-size: 16px; font-weight: 700; color: #f8fafc; }
        .p-fut .l { font-size: 10px; color: #cbd5e1; text-transform: uppercase; }
        .g-cyber { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 8px; }
        .p-cyber { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid; border-radius: 13px; padding: 9px 10px; display: flex; flex-direction: column; gap: 4px; }
        .p-cyber .ct { display: flex; justify-content: space-between; font-size: 11px; color: #cbd5e1; }
        .p-cyber .v { font-size: 19px; font-weight: 800; color: #f8fafc; }
        @media (max-width: 520px) {
        #sportSel, #sel { flex: 1 1 100%; }
        .top button { flex: 1 1 auto; text-align: center; padding: 6px 8px; font-size: 11px; }
        #map { height: 250px; }
        .lap-row { grid-template-columns: 30px 58px 1fr 32px 58px; gap: 5px; font-size: 11px; }
        .te-grid { gap: 6px; }
        }
      </style>
      <ha-card id="cardRoot">
        <div class="top">
          <select id="sportSel"></select>
          <select id="sel"></select>
          <span id="stWrap"></span>
          <button id="modeBtn">${this._colorMode === "speed" ? tr(h, "color_speed") : tr(h, "color_hr")}</button>
          <button id="tileBtn">${tr(h, "map_lbl")}: ${tr(h, TILE_STYLES[this._tileMode].key)}</button>
          <button id="ovBtn">${tr(h, "compare")} ⤢</button>
          <button id="gpxBtn">GPX</button>
          <button id="wRefBtn" title="${tr(h, "refresh")}">↻</button>
        </div>
        <div id="heroWrap"></div>
        <div id="map-wrap">
          <div id="map"></div>
          <button class="map-fs-btn" id="openMapFsBtn">⤢ ${tr(h, "expand")}</button>
          <div id="no-gps" class="empty" style="display:none;">${tr(h, "indoor_no_gps")}</div>
          <div class="legend" id="legend"><span id="leg-min">${tr(h, "slow")}</span><div class="grad"></div><span id="leg-max">${tr(h, "fast")}</span></div>
        </div>
        <div id="main6">${renderSkeletonHtml(3)}</div>
        <button class="expand-btn" id="expBtn">${tr(h, "details_show")}</button>
        <div id="extra" style="display:none; margin-bottom:12px;"></div>
        <div class="cards-flow" id="charts-flow"></div>
      </ha-card>`;

        const r = this.shadowRoot;
        r.getElementById("sportSel").addEventListener("change", (e) => { this._sportFilter = e.target.value; this._populateWorkoutDropdown(null, true); });
        r.getElementById("sel").addEventListener("change", (e) => { this._selectedId = e.target.value; this._loadDetail(this._selectedId); });
        r.getElementById("modeBtn").addEventListener("click", () => {
            this._colorMode = this._colorMode === "speed" ? "hr" : "speed";
            r.getElementById("modeBtn").textContent = this._colorMode === "speed" ? tr(this._hass, "color_speed") : tr(this._hass, "color_hr");
            if (this._detail) this._drawMap(this._detail);
        });
        r.getElementById("tileBtn").addEventListener("click", () => {
            const order = ["dark", "light", "sat"];
            this._tileMode = order[(order.indexOf(this._tileMode) + 1) % order.length];
            r.getElementById("tileBtn").textContent = `${tr(this._hass, "map_lbl")}: ${tr(this._hass, TILE_STYLES[this._tileMode].key)}`;
            this._applyTileLayer();
        });
        r.getElementById("openMapFsBtn").addEventListener("click", () => this._openMapModal());
        r.getElementById("ovBtn").addEventListener("click", () => this._openOverlayCharts());
        r.getElementById("gpxBtn").addEventListener("click", () => { if (this._selectedId) this._downloadGpx(this._selectedId); });
        r.getElementById("wRefBtn")?.addEventListener("click", async (e) => {
            const btn = e.currentTarget;
            if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
            try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
            await this._loadList();
            if (btn) { btn.disabled = false; btn.textContent = "↻"; }
        });
        r.getElementById("expBtn").addEventListener("click", () => { this._expanded = !this._expanded; this._updateExpandedState(); });
    }

    _updateExpandedState() {
        const extra = this.shadowRoot.getElementById("extra"), btn = this.shadowRoot.getElementById("expBtn");
        if (!extra || !btn) return;
        extra.style.display = this._expanded ? "block" : "none";
        btn.textContent = this._expanded ? tr(this._hass, "details_hide") : tr(this._hass, "details_show");
    }

    _applyTileLayer() {
        if (!this._map || !window.L) return;
        if (this._tileLayer) this._map.removeLayer(this._tileLayer);
        const cfg = TILE_STYLES[this._tileMode];
        this.shadowRoot.getElementById("map").classList.toggle("dark-tiles", !!cfg.invert);
        this._tileLayer = window.L.tileLayer(cfg.url, { attribution: cfg.attr, maxZoom: cfg.maxZoom }).addTo(this._map);
    }

    async _loadList() {
        const acc = this._config.account || "";
        try {
            const [wRes, capsRes] = await Promise.all([
                this._hass.callApi("GET", withAccount("wearablesync/workouts?limit=1000", acc)),
                this._hass.callApi("GET", withAccount("wearablesync/capabilities", acc)),
            ]);
            this._brand = capsRes?.brand || "WearableSync";
            this._deviceName = capsRes?.devices?.wearable_name || this._brand;
            this._allWorkouts = wRes.workouts || [];
            const spSel = this.shadowRoot.getElementById("sportSel"), seenTypes = new Map();
            this._allWorkouts.forEach((w) => {
                const key = String(w.type_id);
                if (!seenTypes.has(key)) seenTypes.set(key, w.sport_name.split(" - ")[0]);
            });
            spSel.innerHTML = `<option value="all">${tr(this._hass, "all_sports")} (${this._allWorkouts.length})</option>`;
            seenTypes.forEach((name, tid) => { const o = document.createElement("option"); o.value = tid; o.textContent = name; spSel.appendChild(o); });
            spSel.value = seenTypes.has(this._sportFilter) ? this._sportFilter : "all";
            this._populateWorkoutDropdown(null, true);
        } catch (e) { console.error("Errore lista WearableSync:", e); showCardError(this.shadowRoot.getElementById("main6"), this._hass, e, () => this._loadList()); }
    }

    _populateWorkoutDropdown(preferId = null, reloadDetail = true) {
        const imp = isImperial(this._hass, this._config.unit_system);
        const filtered = this._sportFilter === "all" ? this._allWorkouts : this._allWorkouts.filter((w) => String(w.type_id) === String(this._sportFilter));
        const sel = this.shadowRoot.getElementById("sel");
        sel.innerHTML = "";
        filtered.forEach((w) => {
            const o = document.createElement("option"); o.value = w.trackid;
            const km = w.distance_km > 0 ? ` • ${fmtDist(w.distance_km, imp)}` : "";
            const sp = getSportVisual(w.type_id, w.sport_name, w.gear_name);
            o.textContent = `${sp.icon} ${w.date_str} — ${trSport(this._hass, w.sport_name)}${km}${w.has_gps ? " [GPS]" : ""}`;
            sel.appendChild(o);
        });
        if (filtered.length) {
            const target = preferId && filtered.some((w) => w.trackid === preferId) ? preferId : filtered[0].trackid;
            this._selectedId = target;
            sel.value = target;
            if (reloadDetail) this._loadDetail(target);
        } else {
            this._detail = null;
            this.shadowRoot.getElementById("heroWrap").innerHTML = "";
            this.shadowRoot.getElementById("charts-flow").innerHTML = "";
            this.shadowRoot.getElementById("main6").innerHTML = `<div class="sec" style="text-align:center;">${tr(this._hass, "no_workouts")}</div>`;
            this.shadowRoot.getElementById("map-wrap").style.display = "none";
            this.shadowRoot.getElementById("expBtn").style.display = "none";
        }
    }

    async _loadDetail(trackid) {
        try {
            this._detail = await this._hass.callApi("GET", withAccount(`wearablesync/workout/${trackid}`, this._config.account));
            this._renderAll();
            await this._drawMap(this._detail);
        } catch (e) { console.error("Errore dettaglio WearableSync:", e); showCardError(this.shadowRoot.getElementById("main6"), this._hass, e, () => this._loadDetail(trackid)); }
    }

    _renderGridByStyle(items, prefix) {
        return renderMetricGrid(items, {
            style: this._style,
            sparkFn: svgSparkline,
            ringFn: svgRing,
            prefix,
        });
    }

    _renderAll() {
        const d = this._detail;
        if (!d) return;
        const cfg = this._config, m = d.metrics || {}, c = d.charts || {}, st = this._style, h = this._hass;
        const imp = isImperial(h, cfg.unit_system);
        const sd = d.strength || null;
        const hasGps = (d.points || []).length > 0;
        const showOv = cfg.show_overview !== false;
        this.shadowRoot.getElementById("heroWrap").style.display = showOv ? "block" : "none";
        this.shadowRoot.getElementById("main6").style.display = showOv ? "block" : "none";

        this.shadowRoot.getElementById("cardRoot").className = `style-${st}`;
        const topEl = this.shadowRoot.querySelector(".top");
        if (topEl) topEl.style.display = cfg.hide_controls ? "none" : "flex";

        const stWrap = this.shadowRoot.getElementById("stWrap");
        if (cfg.show_style_switcher) {
            stWrap.innerHTML = `<select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select>`;
            stWrap.querySelector("#stSel").addEventListener("change", (e) => { this._style = e.target.value; this._renderAll(); });
        } else stWrap.innerHTML = "";

        this.shadowRoot.getElementById("map-wrap").style.display = cfg.show_map ? "block" : "none";
        this.shadowRoot.getElementById("modeBtn").style.display = cfg.show_map && hasGps ? "inline-block" : "none";
        this.shadowRoot.getElementById("tileBtn").style.display = cfg.show_map && hasGps ? "inline-block" : "none";
        this.shadowRoot.getElementById("gpxBtn").style.display = hasGps ? "inline-block" : "none";

        const devKind = cfg.device_icon && cfg.device_icon !== "auto" ? cfg.device_icon : inferDeviceKind(this._deviceName);
        const gearIco = isBikeWorkout(d.type_id, d.gear_name) ? "🚲" : "👟";
        const sp = getSportVisual(d.type_id, d.sport_name, d.gear_name);
        const sName = trSport(h, d.sport_name);
        const mainVal = m.distance_km > 0 ? (imp ? (m.distance_km * 0.621371).toFixed(2) : m.distance_km.toFixed(2)) : (sd && sd.total_sets > 0 ? String(sd.total_sets) : fmtDur(m.duration_s));
        const mainUnit = m.distance_km > 0 ? (imp ? "mi" : "km") : (sd && sd.total_sets > 0 ? tr(h, "sets_lbl").toLowerCase() : "");

        const heroWrap = this.shadowRoot.getElementById("heroWrap");
        if (st === "cyber" || st === "editorial") {
            const pctLoad = Math.min(100, Math.round(((m.te_aerobic || 3) / 5) * 100));
            heroWrap.innerHTML = `
     <div class="hero">
       <div style="display:flex; align-items:center; gap:9px;">
         ${renderDeviceSvg(devKind, 38, st === "cyber")}
         <div><div style="font-size:14px; font-weight:700; color:var(--primary-text-color);">${sp.icon} ${sName}</div><div class="hero-sub">${d.date_str} • ${this._deviceName}${d.gear_name ? ` • ${gearIco} ${d.gear_name}` : ""}</div></div>
       </div>
       ${cyberHeroArc(pctLoad, `${mainVal} ${mainUnit}`.trim(), tr(h, "session"), "#22d3ee", st)}
     </div>
     ${cfg.show_map && hasGps ? `<div class="cy-speed-lbls"><span>${tr(h, "slow")}</span><span>${tr(h, "fast")}</span></div><div class="cy-speed-bar"></div>` : ""}`;
        } else {
            heroWrap.innerHTML = `
     <div class="hero">
       <div class="hero-sub" style="display:flex; align-items:center; gap:7px;">${renderDeviceSvg(devKind, 26, st === "futuristic")}<span>${sp.icon} ${d.date_str} • ${sName} (${this._deviceName})${d.gear_name ? ` • ${gearIco} ${d.gear_name}` : ""}</span></div>
       <div><span class="hero-big">${mainVal}</span><span class="hero-unit">${mainUnit}</span></div>
     </div>`;
        }

        const sampleArr = (arr) => { const step = Math.max(1, Math.floor(arr.length / 26)); return arr.filter((_, i) => i % step === 0); };
        const pacePts = (c.pace || []).map((p) => p.v ? Math.round(60000 / p.v) : 0).filter((v) => v > 0);
        const hrPts = (c.hr || []).map((p) => p.v), cadPts = (c.cadence || []).map((p) => p.v), pwrPts = (c.power || []).map((p) => p.v), altPts = (c.alt || []).map((p) => p.v);

        const p6 = sd && !hasGps ? [
            { v: fmtDur(m.duration_s), l: tr(h, "duration"), col: "#10b981", ico: "⏱️", pct: 80, spark: null },
            { v: sd.total_sets || "-", l: tr(h, "sets_lbl"), col: "#22d3ee", ico: "🏋️", pct: 80, spark: null },
            { v: sd.total_reps || "-", l: tr(h, "reps_lbl"), col: "#38bdf8", ico: "🔁", pct: 75, spark: null },
            { v: sd.total_volume_kg > 0 ? fmtWeight(sd.total_volume_kg, imp) : fmtDur(sd.rest_s), l: sd.total_volume_kg > 0 ? tr(h, "volume_lbl") : tr(h, "rest_lbl"), col: "#a855f7", ico: "⚖️", pct: 70, spark: null },
            { v: m.avg_hr ? `${m.avg_hr} bpm` : "-", l: tr(h, "avg_hr"), col: "#ef4444", ico: "❤️", pct: Math.min(100, Math.round(((m.avg_hr || 0) / 190) * 100)), spark: sampleArr(hrPts) },
            { v: m.calories ? `${m.calories} kcal` : (m.exercise_load || "-"), l: m.calories ? tr(h, "calories") : tr(h, "load"), col: "#f59e0b", ico: "🔥", pct: 70, spark: null },
        ] : [
            { v: fmtDur(m.duration_s), l: tr(h, "duration"), col: "#10b981", ico: "⏱️", pct: 80, spark: null },
            { v: (m.avg_pace ? fmtPaceVal(m.avg_pace * 1000, imp) : null) || (m.avg_power ? `${m.avg_power} W` : "-"), l: tr(h, "avg_pace"), col: "#38bdf8", ico: "👟", pct: 75, spark: sampleArr(pacePts) },
            { v: m.avg_hr ? `${m.avg_hr} bpm` : "-", l: tr(h, "avg_hr"), col: "#ef4444", ico: "❤️", pct: Math.min(100, Math.round(((m.avg_hr || 0) / 190) * 100)), spark: sampleArr(hrPts) },
            { v: m.calories ? `${m.calories} kcal` : "-", l: tr(h, "calories"), col: "#f59e0b", ico: "🔥", pct: Math.min(100, Math.round(((m.calories || 0) / 700) * 100)), spark: null },
            { v: m.avg_cadence ? `${m.avg_cadence} spm` : (m.max_hr ? `${m.max_hr} bpm` : "-"), l: m.avg_cadence ? tr(h, "avg_cadence") : tr(h, "max_hr"), col: "#22c55e", ico: "👣", pct: m.avg_cadence ? Math.min(100, Math.round((m.avg_cadence / 200) * 100)) : 80, spark: sampleArr(cadPts) },
            { v: m.exercise_load || "-", l: tr(h, "load"), col: "#8b5cf6", ico: "⚡", pct: Math.min(100, Math.round(((m.exercise_load || 0) / 250) * 100)), spark: null },
        ];
        this.shadowRoot.getElementById("main6").innerHTML = this._renderGridByStyle(p6, "m6");

        const extraList = [
            { v: m.best_pace ? fmtPaceVal(m.best_pace * 1000, imp) : null, l: tr(h, "best_pace"), col: "#22d3ee", ico: "⚡", pct: 90, spark: null },
            { v: m.max_cadence ? `${m.max_cadence} spm` : null, l: tr(h, "max_cadence"), col: "#06b6d4", ico: "👣", pct: 85, spark: null },
            { v: m.stride_cm ? fmtStride(m.stride_cm, imp) : null, l: tr(h, "avg_stride"), col: "#10b981", ico: "📏", pct: 70, spark: null },
            { v: m.max_stride_cm ? fmtStride(m.max_stride_cm, imp) : null, l: tr(h, "max_stride"), col: "#34d399", ico: "📏", pct: 85, spark: null },
            { v: m.steps ? m.steps.toLocaleString() : null, l: tr(h, "steps"), col: "#38bdf8", ico: "👟", pct: 75, spark: null },
            { v: m.max_hr ? `${m.max_hr} bpm` : null, l: tr(h, "max_hr"), col: "#ef4444", ico: "💓", pct: Math.min(100, Math.round(((m.max_hr || 0) / 195) * 100)), spark: null },
            { v: m.avg_power ? `${m.avg_power} W` : null, l: tr(h, "avg_power"), col: "#f97316", ico: "⚡", pct: 70, spark: sampleArr(pwrPts) },
            { v: m.max_power ? `${m.max_power} W` : null, l: tr(h, "max_power"), col: "#fb923c", ico: "🔋", pct: 90, spark: null },
            { v: m.vo2_max, l: tr(h, "vo2_max"), col: "#22d3ee", ico: "🫁", pct: Math.min(100, (m.vo2_max || 0) * 1.5), spark: null },
            { v: m.te_aerobic != null ? m.te_aerobic.toFixed(1) : null, l: tr(h, "te_aer"), col: "#10b981", ico: "🟢", pct: (m.te_aerobic || 0) * 20, spark: null },
            { v: m.te_anaerobic != null ? m.te_anaerobic.toFixed(1) : null, l: tr(h, "te_ana"), col: "#38bdf8", ico: "🔵", pct: (m.te_anaerobic || 0) * 20, spark: null },
            { v: m.ascend_m != null ? `+${fmtAlt(m.ascend_m, imp)}` : null, l: tr(h, "elev_plus"), col: "#eab308", ico: "⛰️", pct: 65, spark: sampleArr(altPts) },
            { v: m.descend_m != null ? `-${fmtAlt(m.descend_m, imp)}` : null, l: tr(h, "elev_minus"), col: "#f59e0b", ico: "📉", pct: 65, spark: null },
            { v: m.max_alt != null ? fmtAlt(m.max_alt, imp) : null, l: tr(h, "alt_max"), col: "#eab308", ico: "🏔️", pct: 80, spark: null },
            { v: m.min_alt != null ? fmtAlt(m.min_alt, imp) : null, l: tr(h, "alt_min"), col: "#94a3b8", ico: "🏞️", pct: 40, spark: null },
            { v: m.avg_alt != null ? fmtAlt(m.avg_alt, imp) : null, l: tr(h, "alt_avg"), col: "#cbd5e1", ico: "〰️", pct: 60, spark: null },
        ].filter((x) => x.v !== null && x.v !== undefined);

        const extraEl = this.shadowRoot.getElementById("extra"), expBtn = this.shadowRoot.getElementById("expBtn");
        if (showOv && extraList.length) { expBtn.style.display = "block"; extraEl.innerHTML = this._renderGridByStyle(extraList, "ex"); this._updateExpandedState(); }
        else { expBtn.style.display = "none"; extraEl.style.display = "none"; }

        const flow = this.shadowRoot.getElementById("charts-flow");
        flow.innerHTML = "";
        const addSec = (html, afterFn) => {
            const div = document.createElement("div"); div.className = "sec"; div.innerHTML = html;
            flow.appendChild(div);
            if (afterFn) afterFn(div);
            div.querySelectorAll(".chart-fs-trigger").forEach((b) => b.addEventListener("click", () => this._openOverlayCharts(b.getAttribute("data-focus"))));
        };
        const fsBtn = (key) => `<button class="seg-btn chart-fs-trigger" data-focus="${key}">⤢</button>`;
        const isGlow = st === "cyber" || st === "futuristic";

        if (cfg.show_pace && c.pace?.length) {
            const ch = buildAreaSvg({
                id: "g_pace", series: c.pace, color: st === "cyber" ? "#22d3ee" : "#0ea5e9", colorEnd: st === "cyber" ? "#a855f7" : null,
                avgRef: m.avg_pace ? m.avg_pace * 1000 : null, invertY: true, style: st,
                fmtY: (v) => fmtPaceVal(v, imp).replace(/\/(km|mi)$/, ""),
                fmtTip: (p) => `${fmtDur(p.t)} • ${fmtPaceVal(p.v, imp)}`
            });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "pace_km")} (${imp ? "/mi" : "/km"})</span>${fsBtn("pace")}</div><div class="kpi-pair"><div><div class="kpi-val">${m.avg_pace ? fmtPaceVal(m.avg_pace * 1000, imp) : "-"}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${m.best_pace ? fmtPaceVal(m.best_pace * 1000, imp) : "-"}</div><div class="kpi-lbl">${tr(h, "opt_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_hr && c.hr?.length) {
            const ch = buildAreaSvg({ id: "g_hr", series: c.hr, color: "#ef4444", avgRef: m.avg_hr, style: st, fmtY: (v) => `${Math.round(v)}`, fmtTip: (p) => `${fmtDur(p.t)} • ${p.v} bpm` });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "hr_bpm")}</span>${fsBtn("hr")}</div><div class="kpi-pair"><div><div class="kpi-val">${m.avg_hr || "-"}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${m.max_hr || "-"}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_zones && d.zones?.length) {
            const zHtml = d.zones.map((z) => {
                const range = z.min_hr > 0 ? `${z.min_hr}-${z.max_hr} bpm` : (z.max_hr > 0 ? `< ${z.max_hr} bpm` : ""), glowBar = isGlow ? `box-shadow:0 0 8px ${z.color}88;` : "";
                return `<div class="zone-row"><div class="zone-top"><div><strong>${trZone(h, z.zone)}</strong> <span class="zone-range">${range}</span></div><div><strong>${z.pct}%</strong> <span class="zone-range">${z.time_str}</span></div></div><div class="zone-bar-bg"><div class="zone-bar-fill" style="width:${Math.max(2, z.pct)}%; background:${z.color}; ${glowBar}"></div></div></div>`;
            }).join("");
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "hr_zones")}</span></div>${zHtml}`);
        }
        if (cfg.show_power && c.power?.length) {
            const ch = buildAreaSvg({ id: "g_pwr", series: c.power, color: "#f97316", avgRef: m.avg_power, style: st, fmtY: (v) => `${Math.round(v)}`, fmtTip: (p) => `${fmtDur(p.t)} • ${Math.round(p.v)} W` });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "power_w")}</span>${fsBtn("power")}</div><div class="kpi-pair"><div><div class="kpi-val">${m.avg_power || "-"}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${m.max_power || "-"}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_altitude && c.alt?.length) {
            const ch = buildAreaSvg({
                id: "g_alt", series: c.alt, color: "#eab308", avgRef: m.avg_alt, style: st,
                fmtY: (v) => `${imp ? Math.round(v * 3.28084) : Math.round(v)}`,
                fmtTip: (p) => `${fmtDur(p.t)} • ${fmtAlt(p.v, imp)}`
            });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "alt_m")} (${imp ? "ft" : "m"})</span>${fsBtn("alt")}</div><div class="kpi-pair"><div><div class="kpi-val">${fmtAlt(m.avg_alt, imp)}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${fmtAlt(m.ascend_m, imp)}</div><div class="kpi-lbl">${tr(h, "elev_plus")}</div></div><div><div class="kpi-val">${fmtAlt(m.min_alt, imp)}</div><div class="kpi-lbl">${tr(h, "min_lbl")}</div></div><div><div class="kpi-val">${fmtAlt(m.max_alt, imp)}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_slope && d.slope_dist) {
            const sdist = d.slope_dist, circ = 2 * Math.PI * 40, uLen = (sdist.uphill_pct / 100) * circ, fLen = (sdist.flat_pct / 100) * circ, dLen = Math.max(0, circ - uLen - fLen);
            const glowAttr = isGlow ? 'style="filter:drop-shadow(0 0 8px rgba(56,189,248,0.55));"' : "";
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "slope_dist")}</span></div>
        <div class="slope-wrap"><svg width="110" height="110" viewBox="0 0 110 110" ${glowAttr}><circle cx="55" cy="55" r="40" fill="none" stroke="#ef4444" stroke-width="12" stroke-dasharray="${uLen} ${circ}" transform="rotate(-90 55 55)"/><circle cx="55" cy="55" r="40" fill="none" stroke="#f59e0b" stroke-width="12" stroke-dasharray="${fLen} ${circ}" stroke-dashoffset="${-uLen}" transform="rotate(-90 55 55)"/><circle cx="55" cy="55" r="40" fill="none" stroke="#0ea5e9" stroke-width="12" stroke-dasharray="${dLen} ${circ}" stroke-dashoffset="${-(uLen + fLen)}" transform="rotate(-90 55 55)"/></svg>
        <div class="slope-legend"><div class="slope-item"><span><i class="dot" style="background:#ef4444"></i>${tr(h, "uphill")}</span><span>${sdist.uphill_str} • <strong>${sdist.uphill_pct}%</strong></span></div><div class="slope-item"><span><i class="dot" style="background:#f59e0b"></i>${tr(h, "flat")}</span><span>${sdist.flat_str} • <strong>${sdist.flat_pct}%</strong></span></div><div class="slope-item"><span><i class="dot" style="background:#0ea5e9"></i>${tr(h, "downhill")}</span><span>${sdist.downhill_str} • <strong>${sdist.downhill_pct}%</strong></span></div></div></div>`);
        }
        const cadColor = (v) => (v < 140 ? "#ef4444" : v < 160 ? "#f59e0b" : v < 175 ? "#10b981" : "#22d3ee");
        const strColor = (v) => (v < 65 ? "#ef4444" : v < 83 ? "#f59e0b" : v < 100 ? "#10b981" : "#22d3ee");

        if (cfg.show_cadence && c.cadence?.length) {
            const cadMax = Math.max(220, ...c.cadence.map((p) => Math.ceil(p.v / 10) * 10));
            const ch = buildAreaSvg({ id: "g_cad", series: c.cadence, color: "#06b6d4", avgRef: m.avg_cadence, dotsOnly: true, fixedMin: 0, fixedMax: cadMax, dotColorFn: cadColor, style: st, fmtY: (v) => `${Math.round(v)}`, fmtTip: (p) => `${fmtDur(p.t)} • ${p.v} spm` });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "cadence_spm")}</span>${fsBtn("cadence")}</div><div class="kpi-pair"><div><div class="kpi-val">${m.avg_cadence || "-"}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${m.max_cadence || "-"}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_stride && c.stride?.length) {
            const strMax = Math.max(200, ...c.stride.map((p) => Math.ceil(p.v / 10) * 10));
            const ch = buildAreaSvg({
                id: "g_str", series: c.stride, color: "#10b981", avgRef: m.stride_cm, dotsOnly: true, fixedMin: 0, fixedMax: strMax, dotColorFn: strColor, style: st,
                fmtY: (v) => imp ? (v / 2.54).toFixed(1) : String(Math.round(v)),
                fmtTip: (p) => `${fmtDur(p.t)} • ${fmtStride(p.v, imp)}`
            });
            addSec(`<div class="sec-head"><span class="sec-title">${imp ? tr(h, "stride_in") : tr(h, "stride_cm")}</span>${fsBtn("stride")}</div><div class="kpi-pair"><div><div class="kpi-val">${fmtStride(m.stride_cm, imp)}</div><div class="kpi-lbl">${tr(h, "avg_lbl")}</div></div><div><div class="kpi-val">${fmtStride(m.max_stride_cm, imp)}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_performance && c.performance?.length) {
            const vals = c.performance.map((p) => p.v);
            const ch = buildAreaSvg({ id: "g_perf", series: c.performance, color: "#8b5cf6", zeroLine: true, style: st, fmtY: (v) => `${v > 0 ? "+" : ""}${Math.round(v)}`, fmtTip: (p) => `${fmtDur(p.t)} • ${p.v}%` });
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "rt_perf")}</span>${fsBtn("performance")}</div><div class="kpi-pair"><div><div class="kpi-val">${Math.max(...vals)}</div><div class="kpi-lbl">${tr(h, "max_lbl")}</div></div><div><div class="kpi-val">${Math.min(...vals)}</div><div class="kpi-lbl">${tr(h, "min_lbl")}</div></div></div>${ch.html}`, (el) => ch.bind(el));
        }
        if (cfg.show_te && (m.te_aerobic != null || m.te_anaerobic != null)) {
            addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "te_title")}</span></div><div class="te-grid">${renderTeGauge(h, tr(h, "te_aer_s"), m.te_aerobic, st)}${renderTeGauge(h, tr(h, "te_ana_s"), m.te_anaerobic, st)}</div>`);
        }
        if (cfg.show_strength && sd) {
            if (sd.muscles) {
                addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "muscles_used")}</span></div>${renderMuscleBodySvg(h, sd.muscles, st)}`);
            }
            if (sd.scores) {
                addSec(`<div class="sec-head"><span class="sec-title">${tr(h, "movement_eval")}</span><button class="seg-btn" id="rad-fs-btn">⤢</button></div>${renderStrengthRadarSvg(h, sd.scores, st, false)}`, (el) => {
                    el.querySelector("#rad-fs-btn")?.addEventListener("click", () => this._openRadarModal(sd.scores));
                });
            }
            if (sd.sets?.length) {
                const rowsHtml = sd.sets.map((s) => {
                    const exName = s.action_id === 0 ? tr(h, "free_set") : s.exercise;
                    const wt = s.weight_kg != null ? fmtWeight(s.weight_kg, imp) : "-";
                    return `<tr><td>${s.set}</td><td>${exName}</td><td><strong>${s.reps}</strong></td><td>${wt}</td><td>${s.avg_hr || "-"}</td><td>${s.duration_s != null ? fmtDur(s.duration_s) : "-"}</td></tr>`;
                }).join("");
                addSec(`
               <div class="sec-head"><span class="sec-title">${tr(h, "set_details")} (${sd.sets.length})</span><span style="font-size:11px; color:var(--secondary-text-color);">${sd.total_volume_kg > 0 ? `${tr(h, "volume_lbl")}: <strong>${fmtWeight(sd.total_volume_kg, imp)}</strong>` : ""}</span></div>
               <div style="max-height:300px; overflow-y:auto;"><table class="set-tbl"><tr><th>#</th><th>${tr(h, "exercise_col")}</th><th>${tr(h, "reps_lbl")}</th><th>${tr(h, "weight_lbl_s")}</th><th>${tr(h, "hr_col")}</th><th>${tr(h, "time_col")}</th></tr>${rowsHtml}</table></div>`);
            }
        }
        const hasStrengthSets = !!(sd && sd.sets && sd.sets.length);
        if (!hasStrengthSets && (cfg.show_strength || cfg.show_laps) && d.intervals?.length) {
            const escHtml = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const workCol = themeColor("#10b981", st);
            const restCol = themeColor("#f59e0b", st);
            const workS = d.intervals.filter((x) => x.phase !== "rest").reduce((a, b) => a + (Number(b.duration_s) || 0), 0);
            const restS = d.intervals.filter((x) => x.phase === "rest").reduce((a, b) => a + (Number(b.duration_s) || 0), 0);
            const sumTxt = `${tr(h, "tpl_work")}: ${fmtDur(workS)} • ${tr(h, "tpl_rest")}: ${fmtDur(restS)}`;
            const rowsHtml = d.intervals.map((iv) => {
                const isRest = iv.phase === "rest";
                const pCol = isRest ? restCol : workCol;
                const pLbl = isRest ? tr(h, "tpl_rest") : tr(h, "tpl_work");
                const calStr = iv.calories > 0 ? Number(iv.calories).toFixed(1) : "-";
                return `<tr>
                  <td>${iv.index}</td>
                  <td><strong style="margin-right:5px;">${escHtml(iv.name || pLbl)}</strong><span style="font-size:10px; padding:1px 6px; border-radius:999px; background:${pCol}22; color:${pCol}; border:1px solid ${pCol}44; white-space:nowrap;">${pLbl}</span></td>
                  <td style="color:var(--secondary-text-color); white-space:nowrap;">${escHtml(iv.target || "-")}</td>
                  <td style="white-space:nowrap;">${iv.duration_str || fmtDur(iv.duration_s)}</td>
                  <td>${iv.avg_hr || "-"}</td>
                  <td>${calStr}</td>
                </tr>`;
            }).join("");
            addSec(`
              <div class="sec-head"><span class="sec-title">${tr(h, "intervals_title")} (${d.intervals.length})</span><span style="font-size:11px; color:var(--secondary-text-color);">${sumTxt}</span></div>
              <div style="max-height:320px; overflow:auto; -webkit-overflow-scrolling:touch;">
                <table class="set-tbl">
                  <tr><th>#</th><th>${tr(h, "exercise_col")}</th><th>${tr(h, "target_col")}</th><th>${tr(h, "time_col")}</th><th>${tr(h, "hr_col")}</th><th>kcal</th></tr>
                  ${rowsHtml}
                </table>
              </div>`);
        }
        if (cfg.show_laps && d.laps?.length) addSec("", (el) => this._renderLapsInto(el, d));
    }

    _openRadarModal(scores) {
        const h = this._hass, { box, close } = openWearableSyncModal(this._style);
        box.innerHTML = `<div class="zm-head"><strong style="font-size:15px;">${tr(h, "movement_eval")}</strong><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body">${renderStrengthRadarSvg(h, scores, this._style, true)}</div>`;
        box.querySelector("#zm-x").addEventListener("click", close);
    }

    async _openMapModal() {
        const d = this._detail, h = this._hass;
        if (!d || !d.points?.length) return;
        const imp = isImperial(h, this._config.unit_system);
        const L = await ensureLeaflet();
        let mMap = null, mTile = null, mLayer = null;
        const { box, close } = openWearableSyncModal(() => { if (mMap) mMap.remove(); }, this._style);
        let cMode = this._colorMode, tMode = this._tileMode;
        box.innerHTML = `
      <div class="zm-head"><strong style="font-size:15px;">${d.date_str} • ${d.sport_name} (${fmtDist(d.distance_km, imp)})</strong>
        <div style="display:flex; gap:8px; flex-wrap:wrap;"><button class="zm-btn" id="zm-cm">${cMode === "speed" ? tr(h, "color_speed") : tr(h, "color_hr")}</button><button class="zm-btn" id="zm-tm">${tr(h, "map_lbl")}: ${tr(h, TILE_STYLES[tMode].key)}</button><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div></div>
      <div id="zm-map" style="flex:1 1 0; min-height:0; width:100%; border-radius:12px; background:#1e293b;"></div>
      <div style="display:flex; align-items:center; gap:10px; font-size:12px; opacity:0.8; flex-shrink:0;"><span id="zm-min">-</span><div style="height:7px; flex:1; border-radius:4px; background:linear-gradient(90deg, rgb(16,185,129), rgb(245,158,11), rgb(239,68,68));"></div><span id="zm-max">-</span></div>`;

        const mapDiv = box.querySelector("#zm-map");
        mMap = L.map(mapDiv, { zoomControl: true });
        mLayer = L.layerGroup().addTo(mMap);
        const applyTiles = () => {
            if (mTile) mMap.removeLayer(mTile);
            const cfg = TILE_STYLES[tMode];
            mapDiv.classList.toggle("dark-tiles", !!cfg.invert);
            mTile = L.tileLayer(cfg.url, { attribution: cfg.attr, maxZoom: cfg.maxZoom }).addTo(mMap);
        };
        const redraw = () => {
            const mm = drawTrackOnLeaflet(L, mMap, mLayer, d.points, cMode, h, imp);
            if (mm) {
                box.querySelector("#zm-min").textContent = cMode === "speed" ? fmtSpeed(mm.minV, imp) : `${Math.round(mm.minV)} bpm`;
                box.querySelector("#zm-max").textContent = cMode === "speed" ? fmtSpeed(mm.maxV, imp) : `${Math.round(mm.maxV)} bpm`;
            }
        };
        applyTiles(); redraw(); setTimeout(() => mMap.invalidateSize(), 100);
        box.querySelector("#zm-x").addEventListener("click", close);
        box.querySelector("#zm-cm").addEventListener("click", (e) => { cMode = cMode === "speed" ? "hr" : "speed"; e.target.textContent = cMode === "speed" ? tr(h, "color_speed") : tr(h, "color_hr"); redraw(); });
        box.querySelector("#zm-tm").addEventListener("click", (e) => { const o = ["dark", "light", "sat"]; tMode = o[(o.indexOf(tMode) + 1) % o.length]; e.target.textContent = `${tr(h, "map_lbl")}: ${tr(h, TILE_STYLES[tMode].key)}`; applyTiles(); });
    }

    _openOverlayCharts(focusKey = null) {
        if (!this._detail) return;
        if (focusKey) this._overlayActive.add(focusKey);
        const { box, close } = openWearableSyncModal(this._style);
        box.innerHTML = `<div class="zm-head"><div id="zm-pills" style="display:flex; flex-wrap:wrap; gap:6px; flex:1 1 auto;"></div><button class="zm-btn" id="zm-cx">✕ ${tr(this._hass, "close")}</button></div><div class="zm-body" id="zm-cbody"></div>`;
        box.querySelector("#zm-cx").addEventListener("click", close);
        this._renderOverlayInto(box.querySelector("#zm-pills"), box.querySelector("#zm-cbody"));
    }

    _renderOverlayInto(pillsEl, bodyEl) {
        const d = this._detail, charts = d.charts || {}, st = this._style;
        const isGlow = st === "cyber" || st === "futuristic";
        const isSoft = isGlow || st === "editorial";
        const tickCol = st === "editorial" ? "#78736a" : "#94a3b8";
        const avail = this._overlayMeta().filter((m) => (charts[m.key] || []).length > 0);
        if (!avail.length) { pillsEl.innerHTML = `<span>${tr(this._hass, "no_hist")}</span>`; bodyEl.innerHTML = ""; return; }
        pillsEl.innerHTML = avail.map((m) => `<button class="zm-pill ${this._overlayActive.has(m.key) ? "on" : ""}" data-ok="${m.key}" style="color:${themeColor(m.color, st)};"><span>${this._overlayActive.has(m.key) ? "✓" : "+"}</span><span>${m.label}</span></button>`).join("");
        pillsEl.querySelectorAll("[data-ok]").forEach((b) => b.addEventListener("click", () => {
            const k = b.getAttribute("data-ok");
            if (this._overlayActive.has(k) && this._overlayActive.size > 1) this._overlayActive.delete(k);
            else this._overlayActive.add(k);
            this._renderOverlayInto(pillsEl, bodyEl);
        }));

        const activeMeta = avail.filter((m) => this._overlayActive.has(m.key));
        if (!activeMeta.length) activeMeta.push(avail[0]);
        const W = 940, H = 410, L = 58, R = 18, T = 20, B = 28, pw = W - L - R, ph = H - T - B;
        let maxT = Math.max(1, d.metrics?.duration_s || 1);
        activeMeta.forEach((m) => { const s = charts[m.key]; if (s.length) maxT = Math.max(maxT, s[s.length - 1].t); });
        const xOf = (t) => L + (t / maxT) * pw;

        const defs = [];
        const pathsHtml = activeMeta.map((m, mIdx) => {
            const mCol = themeColor(m.color, st);
            const s = charts[m.key], vals = s.map((p) => p.v), minV = Math.min(...vals), maxV = Math.max(...vals), pad = Math.max(0.5, (maxV - minV) * 0.08);
            const lo = m.fixedMin != null ? m.fixedMin : minV - pad;
            const hi = m.fixedMax != null ? Math.max(m.fixedMax, maxV) : maxV + pad;
            const span = Math.max(0.1, hi - lo);
            const yOf = (v) => m.invert ? T + ((v - lo) / span) * ph : T + ph - ((v - lo) / span) * ph;
            if (m.dots) return s.map((p) => {
                const dc = m.dotColorFn ? themeColor(m.dotColorFn(p.v), st) : mCol;
                return `<circle cx="${xOf(p.t).toFixed(1)}" cy="${yOf(p.v).toFixed(1)}" r="2.4" fill="${dc}" opacity="0.92"/>`;
            }).join("");
            const coords = s.map((p) => [xOf(p.t), yOf(p.v)]);
            const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
            let areaHtml = "";
            if (isSoft && coords.length > 1) {
                const gid = `ovg_${m.key}_${mIdx}`;
                const op = st === "editorial" ? "0.20" : "0.38";
                defs.push(`<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${mCol}" stop-opacity="${op}"/><stop offset="100%" stop-color="${mCol}" stop-opacity="0.02"/></linearGradient>`);
                areaHtml = `<path d="${linePath} L${coords[coords.length - 1][0].toFixed(1)},${T + ph} L${coords[0][0].toFixed(1)},${T + ph} Z" fill="url(#${gid})"/>`;
            }
            const filt = isGlow ? `style="filter:drop-shadow(0 0 5px ${mCol});"` : "";
            return `${areaHtml}<path d="${linePath}" fill="none" stroke="${mCol}" stroke-width="2.4" ${filt} opacity="0.96"/>`;
        }).join("");

        const prim = activeMeta[0], primCol = themeColor(prim.color, st), pVals = charts[prim.key].map((p) => p.v), pMin = Math.min(...pVals), pMax = Math.max(...pVals);
        const pLo = prim.fixedMin != null ? prim.fixedMin : pMin;
        const pHi = prim.fixedMax != null ? Math.max(prim.fixedMax, pMax) : pMax;
        const gridHtml = [0, 0.25, 0.5, 0.75, 1].map((f) => {
            const yy = (T + f * ph).toFixed(1), val = prim.invert ? pLo + f * (pHi - pLo) : pHi - f * (pHi - pLo);
            return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="rgba(148,163,184,0.2)" stroke-width="1"/><text x="${L - 7}" y="${Number(yy) + 4}" text-anchor="end" fill="${primCol}" font-size="11">${prim.fmt(val)}</text>`;
        }).join("");
        const xTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => `<text x="${xOf(Math.round(maxT * f)).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${tickCol}" font-size="11">${fmtDur(Math.round(maxT * f))}</text>`).join("");
        const tipCss = st === "editorial"
            ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
            : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";
        const lineCol = st === "editorial" ? "rgba(43,41,37,0.45)" : "rgba(255,255,255,0.7)";

        bodyEl.innerHTML = `<div style="position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;"><div id="ov-tip" style="position:absolute; top:4px; right:8px; max-width:calc(100% - 16px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:5px 10px; border-radius:8px; font-size:12px; pointer-events:none; display:none;"></div><svg id="ov-svg" viewBox="0 0 ${W} ${H}" style="width:100%; height:100%; max-height:100%; display:block; touch-action:pan-y;"><defs>${defs.join("")}</defs>${gridHtml}${pathsHtml}${xTicks}<line id="ov-line" x1="0" y1="${T}" x2="0" y2="${T + ph}" stroke="${lineCol}" stroke-width="1.2" style="display:none;"/></svg></div>`;

        const svg = bodyEl.querySelector("#ov-svg"), tip = bodyEl.querySelector("#ov-tip"), oline = bodyEl.querySelector("#ov-line");
        const onMove = (clientX) => {
            const rect = svg.getBoundingClientRect(), tTarget = Math.max(0, Math.min(maxT, ((((clientX - rect.left) / rect.width) * W - L) / pw) * maxT));
            const parts = [fmtDur(tTarget)];
            activeMeta.forEach((m) => { const s = charts[m.key]; let best = s[0]; for (const p of s) if (Math.abs(p.t - tTarget) < Math.abs(best.t - tTarget)) best = p; parts.push(`${m.label}: ${m.fmt(best.v)}`); });
            const x = xOf(tTarget).toFixed(1);
            oline.setAttribute("x1", x); oline.setAttribute("x2", x); oline.style.display = "block"; tip.style.display = "block";
            tip.textContent = parts.join("  •  ");
        };
        svg.addEventListener("mousemove", (e) => onMove(e.clientX));
        svg.addEventListener("touchstart", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
        svg.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
        svg.addEventListener("mouseleave", () => { oline.style.display = "none"; tip.style.display = "none"; });
    }

    _renderLapsInto(sec, d) {
        const h = this._hass, imp = isImperial(h, this._config.unit_system), rawLaps = d.laps || [], isGlow = this._style === "cyber" || this._style === "futuristic";
        let rows = [];
        if (this._lapMode === 1) {
            rows = rawLaps.map((l) => ({ label: String(l.km), sec: l.seconds, pace: fmtPaceVal(l.seconds, imp), hr: l.avg_hr || "-", dur: l.cum_str || fmtDur(l.cum_sec) }));
        } else {
            for (let i = 0; i < rawLaps.length; i += 5) {
                const grp = rawLaps.slice(i, i + 5), avgS = Math.round(grp.reduce((a, b) => a + b.seconds, 0) / grp.length), hrs = grp.map((g) => g.avg_hr).filter(Boolean), last = grp[grp.length - 1];
                rows.push({ label: grp.length > 1 ? `${grp[0].km}-${last.km}` : String(grp[0].km), sec: avgS, pace: fmtPaceVal(avgS, imp), hr: hrs.length ? Math.round(hrs.reduce((a, b) => a + b, 0) / hrs.length) : "-", dur: last.cum_str || fmtDur(last.cum_sec) });
            }
        }
        const secs = rows.map((r) => r.sec).filter((s) => s > 0), fast = Math.min(...secs), slow = Math.max(...secs);
        const htmlRows = rows.map((r) => {
            const ratio = slow > fast ? 0.35 + 0.65 * ((slow - r.sec) / (slow - fast)) : 1, isBest = r.sec === fast && rows.length > 1;
            const col = isBest ? "#10b981" : "#0ea5e9", glow = isGlow ? `box-shadow:0 0 7px ${col}88;` : "";
            return `<div class="lap-row"><span>${isBest ? `<span style="color:#10b981">▸</span> ${r.label}` : r.label}</span><strong>${r.pace}</strong><div class="lap-bar-bg"><div class="lap-bar-fill" style="width:${(ratio * 100).toFixed(0)}%; background:${col}; ${glow}"></div></div><span style="text-align:right;">${r.hr}</span><span style="text-align:right; color:var(--secondary-text-color);">${r.dur}</span></div>`;
        }).join("");
        sec.innerHTML = `<div class="sec-head"><span class="sec-title">${tr(h, "laps_title")} (${rawLaps.length} ${tr(h, "laps_unit")})</span><div><button class="seg-btn ${this._lapMode === 1 ? "active" : ""}" data-lm="1">1 km</button><button class="seg-btn ${this._lapMode === 5 ? "active" : ""}" data-lm="5">5 km</button></div></div><div class="lap-row" style="color:var(--secondary-text-color); font-size:11px; border:none;"><span>km</span><span>${tr(h, "pace_col")}</span><span></span><span style="text-align:right;">${tr(h, "hr_col")}</span><span style="text-align:right;">${tr(h, "time_col")}</span></div>${htmlRows}`;
        sec.querySelectorAll("[data-lm]").forEach((b) => b.addEventListener("click", () => { this._lapMode = Number(b.getAttribute("data-lm")); this._renderLapsInto(sec, d); }));
    }

    async _drawMap(d) {
        if (!this._config.show_map) return;
        const imp = isImperial(this._hass, this._config.unit_system);
        const mapEl = this.shadowRoot.getElementById("map"), noGpsEl = this.shadowRoot.getElementById("no-gps"), legEl = this.shadowRoot.getElementById("legend"), openFsBtn = this.shadowRoot.getElementById("openMapFsBtn");
        const pts = d.points || [];
        if (!pts.length) { mapEl.style.display = "none"; legEl.style.display = "none"; openFsBtn.style.display = "none"; noGpsEl.style.display = "flex"; return; }
        mapEl.style.display = "block"; legEl.style.display = "flex"; openFsBtn.style.display = "block"; noGpsEl.style.display = "none";
        const L = await ensureLeaflet();
        if (!this._map) { this._map = L.map(mapEl, { zoomControl: true }); this._applyTileLayer(); this._layerGroup = L.layerGroup().addTo(this._map); }
        const mm = drawTrackOnLeaflet(L, this._map, this._layerGroup, pts, this._colorMode, this._hass, imp);
        if (mm) {
            this.shadowRoot.getElementById("leg-min").textContent = this._colorMode === "speed" ? fmtSpeed(mm.minV, imp) : `${Math.round(mm.minV)} bpm`;
            this.shadowRoot.getElementById("leg-max").textContent = this._colorMode === "speed" ? fmtSpeed(mm.maxV, imp) : `${Math.round(mm.maxV)} bpm`;
        }
        setTimeout(() => { if (this._map) this._map.invalidateSize(); }, 150);
    }

    async _downloadGpx(trackid) {
        try {
            const resp = await this._hass.fetchWithAuth(`/api/${withAccount(`wearablesync/workout/${trackid}/gpx`, this._config.account)}`);
            if (!resp.ok) { alert(tr(this._hass, "no_gps_alert")); return; }
            const blob = await resp.blob(), url = URL.createObjectURL(blob), a = document.createElement("a");
            a.href = url; a.download = `wearablesync_${trackid}.gpx`; a.click(); URL.revokeObjectURL(url);
        } catch (e) { console.error("Errore GPX:", e); }
    }
}

class WearableSyncWorkoutCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_CFG };
        this._rendered = false;
        this._sportOptions = null;
        this._sportsLoaded = false;
        this._sportsLoading = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._sportsLoaded = false;
            this._accLoaded = false;
            this._render();
        }
        this._ensureSportOptions();
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...DEFAULT_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    async _ensureSportOptions() {
        if (!this._hass || this._sportsLoaded || this._sportsLoading) return;
        this._sportsLoading = true;
        try {
            const opts = await loadSportFilterOptions(this._hass, false, this._config.account || "");
            this._sportOptions = opts;
            this._sportsLoaded = true;
            const sel = this.shadowRoot?.getElementById("sport_filter");
            if (sel) sel.innerHTML = buildSportOptionsHtml(this._hass, opts, this._config.sport_filter);
        } finally {
            this._sportsLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        const toggles = [
            ["show_overview", tr(h, "show_overview")],
            ["show_style_switcher", tr(h, "show_switcher")], ["show_map", tr(h, "map_lbl")],
            ["hide_controls", tr(h, "hide_controls")],
            ["default_expanded", tr(h, "details_show")], ["show_pace", tr(h, "pace_km")],
            ["show_hr", tr(h, "hr_bpm")], ["show_zones", tr(h, "hr_zones")],
            ["show_power", tr(h, "power_w")], ["show_altitude", tr(h, "alt_m")],
            ["show_slope", tr(h, "slope_dist")], ["show_cadence", tr(h, "cadence_spm")],
            ["show_stride", tr(h, "stride_cm")], ["show_performance", tr(h, "rt_perf")],
            ["show_te", tr(h, "te_title")], ["show_laps", tr(h, "laps_title")],
            ["show_strength", `${tr(h, "muscles_used")} / ${tr(h, "set_details")}`],
        ];
        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "device_icon")}</label><select id="device_icon">${DEVICE_ICON_OPTIONS.map(([k, l]) => `<option value="${k}" ${c.device_icon === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>Sport</label><select id="sport_filter">${buildSportOptionsHtml(h, this._sportOptions, c.sport_filter)}</select></div>
        <div class="row"><label>${tr(h, "map_lbl")}</label><select id="map_style"><option value="dark" ${c.map_style === "dark" ? "selected" : ""}>${tr(h, "map_dark")}</option><option value="light" ${c.map_style === "light" ? "selected" : ""}>${tr(h, "map_light")}</option><option value="sat" ${c.map_style === "sat" ? "selected" : ""}>${tr(h, "map_sat")}</option></select></div>
        <div class="row"><label>${tr(h, "color")}</label><select id="color_mode"><option value="speed" ${c.color_mode === "speed" ? "selected" : ""}>${tr(h, "color_speed")}</option><option value="hr" ${c.color_mode === "hr" ? "selected" : ""}>${tr(h, "color_hr")}</option></select></div>
        ${toggles.map(([k, lbl]) => `<label class="row" style="cursor:pointer;"><span>${lbl}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("")}
      </div>`;
        ["account", "theme_style", "device_icon", "unit_system", "sport_filter", "map_style", "color_mode"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => this._emit({ ...this._config, [id]: e.target.value })));
        this.shadowRoot.querySelectorAll("input[data-k]").forEach((cb) => cb.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-k")]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-workout-card-editor")) customElements.define("wearablesync-workout-card-editor", WearableSyncWorkoutCardEditor);
if (!customElements.get("wearablesync-workout-card")) customElements.define("wearablesync-workout-card", WearableSyncWorkoutCard);
})();

(() => {
const DEFAULT_STATS_CFG = {
    account: "",
    theme_style: "cyber",
    device_icon: "auto",
    unit_system: "auto",
    show_style_switcher: true,
    hide_controls: false,
    sport_filter: "all",
    default_period: "year",
    show_chart: true,
    show_gears: true,
    show_list: true,
    list_limit: 50,
};

function renderStatsBarsHtml(buckets, useKm, style, large = false, hass = null, imp = false) {
    const isGlow = style === "cyber" || style === "futuristic", isTech = style === "tech";
    const maxB = Math.max(0.01, ...buckets.map((b) => b.v)), showBarVal = buckets.length <= 14 || large;
    const barFill = isGlow ? "linear-gradient(180deg, #22d3ee, #10b981)" : isTech ? "#38bdf8" : themeColor("#10b981", style);
    const barRadius = isTech ? "1px 1px 0 0" : style === "mushroom" ? "8px 8px 0 0" : "4px 4px 0 0";
    const glowCss = isGlow ? "box-shadow:0 0 8px rgba(34,211,238,0.4);" : "";
    const heightPx = large ? "100%" : "125px";
    const unitLbl = imp ? "mi" : "km";
    return `<div class="bars" style="height:${heightPx}; ${large ? "flex:1 1 0; min-height:0; padding-top:22px;" : ""}">${buckets.map((b) => {
        const hPct = Math.round((b.v / maxB) * 100), valStr = b.v > 0 ? (useKm ? b.v.toFixed(1) : Math.round(b.v)) : "";
        return `<div class="bar-col" title="${b.fullLbl || b.lbl}: ${useKm ? b.v.toFixed(2) + " " + unitLbl : Math.round(b.v) + " min"}">${showBarVal && valStr ? `<span class="bar-val">${valStr}</span>` : ""}<div class="bar-fill ${b.v <= 0 ? "zero" : ""}" style="height:${Math.max(3, hPct)}%; border-radius:${barRadius}; ${b.v > 0 ? `background:${barFill}; ${glowCss}` : ""}"></div><span class="bar-lbl">${b.lbl}</span></div>`;
    }).join("")}</div>`;
}

class WearableSyncStatsCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_STATS_CFG };
        this._style = "cyber";
        this._deviceName = "Wearable Device";
        this._brand = "WearableSync";
        this._gears = [];
        this._allWorkouts = [];
        this._sportFilter = "all";
        this._period = "year";
        this._selYear = new Date().getFullYear();
        this._selMonth = new Date().getMonth() + 1;
        this._selWeekIdx = 0;
        this._weeks = [];
        this._loaded = false;
    }

    static getConfigElement() { return document.createElement("wearablesync-stats-card-editor"); }
    static getStubConfig() { return { ...DEFAULT_STATS_CFG }; }

    setConfig(config) {
        const prev = this._config || {};
        this._config = { ...DEFAULT_STATS_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (prev.sport_filter !== this._config.sport_filter) this._sportFilter = this._config.sport_filter || "all";
        if (prev.default_period !== this._config.default_period) this._period = this._config.default_period || "year";
        if (this._loaded) {
            if ((prev.account || "") !== (this._config.account || "")) this._load();
            else this._renderBody();
        }
    }

    getCardSize() { return 10; }

    set hass(hass) {
        this._hass = hass;
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this._sportFilter = this._config.sport_filter || "all";
            this._period = this._config.default_period || "year";
            this._renderShell();
            this._load();
        }
    }

    _renderShell() {
        const h = this._hass;
        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CARD_THEME_CSS}
        .hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
        .title { font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 7px; }
        .top { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 12px; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 6px 10px; font-size: 13px; cursor: pointer; }
        #spSel { flex: 1 1 150px; }
        .date-drops { display: flex; gap: 6px; flex-wrap: wrap; }
        .hero-num { font-size: 38px; font-weight: 700; line-height: 1.05; }
        .hero-lbl { font-size: 12px; color: var(--secondary-text-color); margin-bottom: 12px; }
        .cy-div { height: 2px; margin: 8px 0 12px; border-radius: 99px; background: linear-gradient(90deg, #10b981, #22d3ee, #a855f7, #f59e0b); box-shadow: 0 0 8px rgba(34,211,238,0.45); }
        .sec { background: var(--secondary-background-color); border-radius: 12px; padding: 12px; margin-bottom: 12px; }
        .sec-h { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
        .fs-btn { padding: 3px 9px; font-size: 12px; border-radius: 999px; }
        .bars { display: flex; align-items: flex-end; gap: 4px; padding-top: 16px; }
        .bar-col { flex: 1 1 0; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; min-width: 0; }
        .bar-fill { width: 100%; max-width: 24px; min-height: 2px; }
        .bar-fill.zero { background: rgba(148,163,184,0.18) !important; height: 2px !important; }
        .bar-lbl { font-size: 10px; color: var(--secondary-text-color); margin-top: 4px; }
        .bar-val { font-size: 9px; margin-bottom: 2px; white-space: nowrap; }
        .tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 12px; }
        .tab-btn { padding: 7px 4px; border-radius: 999px; font-size: 12px; text-align: center; }
        .tab-btn.active { border-color: #38bdf8; color: #38bdf8; font-weight: 700; }
        .gear-row { margin-bottom: 8px; } .gear-row:last-child { margin-bottom: 0; }
        .gear-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; font-size: 13px; margin-bottom: 4px; }
        .gear-sub { font-size: 11px; color: var(--secondary-text-color); }
        .gear-bar-bg { height: 7px; border-radius: 99px; background: rgba(148,163,184,0.2); overflow: hidden; }
        .gear-bar-fill { height: 100%; border-radius: 99px; }
        .list { max-height: 420px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
        .day-hdr { font-size: 12px; font-weight: 700; color: var(--secondary-text-color); margin-top: 8px; padding-bottom: 2px; border-bottom: 1px solid var(--divider-color); }
        .w-item { display: flex; justify-content: space-between; align-items: center; gap: 10px; background: var(--secondary-background-color); border-radius: 10px; padding: 9px 11px; cursor: pointer; }
        .w-item:hover { filter: brightness(1.12); }
        .w-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .w-badge { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
        .w-title { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .w-meta { font-size: 12px; color: var(--secondary-text-color); margin-top: 2px; }
        .w-time { font-size: 12px; color: var(--secondary-text-color); flex-shrink: 0; }
        .g-zepp { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; text-align: center; }
        .p-zepp { background: var(--secondary-background-color); border-radius: 10px; padding: 8px; }
        .p-zepp .v { font-size: 18px; font-weight: 700; }
        .p-zepp .l { font-size: 11px; color: var(--secondary-text-color); }
        .g-mush { display: grid; grid-template-columns: repeat(auto-fit, minmax(135px, 1fr)); gap: 8px; margin-bottom: 12px; }
        .p-mush { display: flex; align-items: center; gap: 9px; background: var(--secondary-background-color); border-radius: 18px; padding: 9px 11px; }
        .m-ico { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
        .p-mush .v { font-size: 16px; font-weight: 700; line-height: 1.1; }
        .p-mush .l { font-size: 11px; color: var(--secondary-text-color); }
        .g-tech { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-bottom: 12px; }
        .p-tech { background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-left: 3px solid #38bdf8; border-radius: 4px; padding: 8px 9px; }
        .p-tech .th { display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; letter-spacing: 0.5px; }
        .p-tech .v { font-size: 17px; font-weight: 700; margin: 3px 0; color: #f8fafc; }
        .p-tech .tb { height: 3px; background: rgba(148,163,184,0.2); }
        .p-tech .tb div { height: 100%; }
        .g-fut { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-bottom: 12px; }
        .p-fut { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px; padding: 9px 10px; }
        .p-fut .v { font-size: 16px; font-weight: 700; color: #f8fafc; }
        .p-fut .l { font-size: 10px; color: #cbd5e1; text-transform: uppercase; }
        .g-cyber { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 12px; }
        .p-cyber { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid; border-radius: 13px; padding: 9px 10px; display: flex; flex-direction: column; gap: 4px; }
        .p-cyber .ct { display: flex; justify-content: space-between; font-size: 10px; color: #cbd5e1; }
        .p-cyber .v { font-size: 18px; font-weight: 800; color: #f8fafc; }
        .ws-g-ed { margin-bottom: 12px; }
        ha-card.style-tech .w-item { border-radius: 4px; border-left: 3px solid #38bdf8; }
        ha-card.style-mushroom .w-item { border-radius: 18px; }
        ha-card.style-cyber .w-item { border-color: rgba(56,189,248,0.25); }
        @media (max-width: 480px) {
        #spSel { flex: 1 1 100%; }
        .date-drops { width: 100%; }
        .date-drops select { flex: 1 1 0; }
        .g-zepp, .g-tech, .g-cyber { grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); }
        .p-zepp .v, .p-tech .v, .p-cyber .v { font-size: 15px; }
        .bar-val { font-size: 8px; }
        .bar-lbl { font-size: 9px; }
        }
      </style>
      <ha-card id="cardRoot">
        <div class="hdr"><div class="title" id="st-title"></div><span id="stWrap"></span></div>
        <div class="top"><select id="spSel"></select><div class="date-drops" id="dateDrops"></div></div>
        <div class="tabs"><button class="tab-btn" data-p="week">${tr(h, "week")}</button><button class="tab-btn" data-p="month">${tr(h, "month")}</button><button class="tab-btn" data-p="year">${tr(h, "year")}</button><button class="tab-btn" data-p="all">${tr(h, "all")}</button></div>
        <div id="summary">${renderSkeletonHtml(3)}</div><div id="chartArea"></div><div id="gearsArea"></div><div class="list" id="wList"></div>
      </ha-card>`;

        this.shadowRoot.getElementById("spSel").addEventListener("change", (e) => { this._sportFilter = e.target.value; this._renderBody(); });
        this.shadowRoot.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { this._period = b.getAttribute("data-p"); this._renderBody(); }));
    }

    async _load() {
        const acc = this._config.account || "";
        try {
            const [res, capsRes] = await Promise.all([
                this._hass.callApi("GET", withAccount("wearablesync/workouts?limit=1000", acc)),
                this._hass.callApi("GET", withAccount("wearablesync/capabilities", acc)),
            ]);
            this._brand = capsRes?.brand || "WearableSync";
            this._deviceName = capsRes?.devices?.wearable_name || this._brand;
            this._gears = capsRes?.gears || [];
            this._allWorkouts = res.workouts || [];
            const spSel = this.shadowRoot.getElementById("spSel"), seen = new Map(), years = new Set();
            this._allWorkouts.forEach((w) => {
                const k = String(w.type_id);
                if (!seen.has(k)) seen.set(k, w.sport_name.split(" - ")[0]);
                if (w.year > 0) years.add(w.year);
            });
            const opts = await loadSportFilterOptions(this._hass, false, acc);
            spSel.innerHTML = buildSportOptionsHtml(this._hass, opts, this._sportFilter);
            spSel.value = seen.has(this._sportFilter) ? this._sportFilter : "all";
            this._years = Array.from(years).sort((a, b) => b - a);
            if (this._years.length && !this._years.includes(this._selYear)) this._selYear = this._years[0];

            this._weeks = [];
            const now = new Date(), dayOfWeek = (now.getDay() + 6) % 7, monThis = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
            for (let i = 0; i < 26; i++) {
                const s = new Date(monThis.getFullYear(), monThis.getMonth(), monThis.getDate() - i * 7), e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6);
                const fmt = (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
                const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                this._weeks.push({ label: i === 0 ? `${tr(this._hass, "this_week")} (${fmt(s)}-${fmt(e)})` : `${fmt(s)} - ${fmt(e)}/${e.getFullYear()}`, startIso: iso(s), endIso: iso(e), startDate: s });
            }
            this._renderBody();
        } catch (e) { console.error("Errore WearableSyncStatsCard:", e); showCardError(this.shadowRoot.getElementById("summary"), this._hass, e, () => this._load()); }
    }

    _renderBody() {
        const r = this.shadowRoot, st = this._style, h = this._hass;
        r.getElementById("cardRoot").className = `style-${st}`;
        r.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-p") === this._period));
        const hideCtrl = !!this._config.hide_controls;
        const topEl = r.querySelector(".top");
        const tabsEl = r.querySelector(".tabs");
        if (topEl) topEl.style.display = hideCtrl ? "none" : "flex";
        if (tabsEl) tabsEl.style.display = hideCtrl ? "none" : "grid";

        const devKind = this._config.device_icon && this._config.device_icon !== "auto" ? this._config.device_icon : inferDeviceKind(this._deviceName);
        r.getElementById("st-title").innerHTML = `${renderDeviceSvg(devKind, 26, st === "cyber" || st === "futuristic")}<span>${tr(h, "stats_title")}</span><span style="font-size:11px; color:var(--secondary-text-color); font-weight:400;">• ${this._deviceName}</span>`;

        const stWrap = r.getElementById("stWrap");
        if (this._config.show_style_switcher && !hideCtrl) {
            stWrap.innerHTML = `<div style="display:flex; gap:6px; align-items:center;"><select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select><button id="st-ref" title="${tr(h, "refresh")}">↻</button></div>`;
            stWrap.querySelector("#stSel").addEventListener("change", (e) => { this._style = e.target.value; this._renderBody(); });
            stWrap.querySelector("#st-ref").addEventListener("click", async (e) => {
                const btn = e.currentTarget;
                if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
                try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
                await this._load();
                if (btn) { btn.disabled = false; btn.textContent = "↻"; }
            });
        } else stWrap.innerHTML = "";

        const dd = r.getElementById("dateDrops"); dd.innerHTML = "";
        if (this._period === "year" || this._period === "month") {
            const ySel = document.createElement("select");
            (this._years || [this._selYear]).forEach((y) => { const o = document.createElement("option"); o.value = y; o.textContent = y; ySel.appendChild(o); });
            ySel.value = this._selYear; ySel.addEventListener("change", (e) => { this._selYear = Number(e.target.value); this._renderBody(); });
            dd.appendChild(ySel);
        }
        if (this._period === "month") {
            const mSel = document.createElement("select");
            tr(h, "months").forEach((m, idx) => { const o = document.createElement("option"); o.value = idx + 1; o.textContent = m; mSel.appendChild(o); });
            mSel.value = this._selMonth; mSel.addEventListener("change", (e) => { this._selMonth = Number(e.target.value); this._renderBody(); });
            dd.appendChild(mSel);
        }
        if (this._period === "week") {
            const wSel = document.createElement("select");
            this._weeks.forEach((w, idx) => { const o = document.createElement("option"); o.value = idx; o.textContent = w.label; wSel.appendChild(o); });
            wSel.value = this._selWeekIdx; wSel.addEventListener("change", (e) => { this._selWeekIdx = Number(e.target.value); this._renderBody(); });
            dd.appendChild(wSel);
        }

        const bySport = this._sportFilter === "all" ? this._allWorkouts : this._allWorkouts.filter((w) => String(w.type_id) === String(this._sportFilter));
        let items = bySport;
        if (this._period === "year") items = bySport.filter((w) => w.year === this._selYear);
        else if (this._period === "month") items = bySport.filter((w) => w.year === this._selYear && w.month === this._selMonth);
        else if (this._period === "week" && this._weeks[this._selWeekIdx]) { const wk = this._weeks[this._selWeekIdx]; items = bySport.filter((w) => w.iso_date >= wk.startIso && w.iso_date <= wk.endIso); }

        const totKm = items.reduce((a, b) => a + (b.distance_km || 0), 0), totH = items.reduce((a, b) => a + (b.duration_s || 0), 0) / 3600;
        const imp = isImperial(h, this._config.unit_system);
        const unitLbl = imp ? "mi" : "km";
        const totKcal = Math.round(items.reduce((a, b) => a + (b.calories || 0), 0)), useKm = totKm > 0.1;

        let buckets = [];
        const valOf = (w) => useKm ? ((w.distance_km || 0) * (imp ? 0.621371 : 1)) : ((w.duration_s || 0) / 60);
        if (this._period === "year") {
            buckets = Array.from({ length: 12 }, (_, i) => ({ lbl: String(i + 1), v: 0 }));
            items.forEach((w) => { if (w.month >= 1 && w.month <= 12) buckets[w.month - 1].v += valOf(w); });
        } else if (this._period === "month") {
            const daysInM = new Date(this._selYear, this._selMonth, 0).getDate();
            buckets = Array.from({ length: daysInM }, (_, i) => ({ lbl: (i + 1) % 5 === 0 || i === 0 ? String(i + 1) : "", fullLbl: `${i + 1}/${this._selMonth}`, v: 0 }));
            items.forEach((w) => { if (w.day >= 1 && w.day <= daysInM) buckets[w.day - 1].v += valOf(w); });
        } else if (this._period === "week" && this._weeks[this._selWeekIdx]) {
            const names = tr(h, "weekdays"), start = this._weeks[this._selWeekIdx].startDate;
            buckets = names.map((n, i) => { const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i); return { lbl: n, iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, v: 0 }; });
            items.forEach((w) => { const b = buckets.find((x) => x.iso === w.iso_date); if (b) b.v += valOf(w); });
        } else {
            buckets = [...(this._years || [])].reverse().map((y) => ({ lbl: String(y), v: 0 }));
            items.forEach((w) => { const b = buckets.find((x) => x.lbl === String(w.year)); if (b) b.v += valOf(w); });
        }

        const heroMain = useKm ? fmtDist(totKm, imp) : `${totH.toFixed(1)} h`;
        const heroSub = useKm ? tr(h, "tot_dist") : tr(h, "tot_dur");
        const kpiList = [
            { v: items.length, l: tr(h, "sessions"), ico: "🏆", col: "#22d3ee", pct: Math.min(100, items.length), spark: buckets.map((b) => b.v) },
            { v: `${totH.toFixed(1)} h`, l: tr(h, "dur_h"), ico: "⏱️", col: "#10b981", pct: Math.min(100, Math.round(totH)), spark: null },
            { v: totKcal.toLocaleString(), l: tr(h, "tot_cal"), ico: "🔥", col: "#f59e0b", pct: Math.min(100, Math.round(totKcal / 1000)), spark: null },
        ];

        const kpisHtml = renderMetricGrid(kpiList, {
            style: st,
            sparkFn: svgSparkline,
            ringFn: svgRing,
            prefix: "st",
        });

        const heroHtml = (st === "cyber" || st === "editorial")
            ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:6px;"><span style="font-size:12px; color:var(--secondary-text-color); text-transform:uppercase;">${heroSub}</span>${cyberHeroArc(Math.min(100, Math.round((totKm || totH) / 5)), heroMain, `${items.length} ${tr(h, "sessions")}`, "#22d3ee", st)}</div><div class="cy-div"></div>`
            : `<div class="hero-num">${heroMain}</div><div class="hero-lbl">${heroSub}</div>`;

        r.getElementById("summary").innerHTML = heroHtml + kpisHtml;

        const chartEl = r.getElementById("chartArea");
        if (!this._config.show_chart) { chartEl.innerHTML = ""; }
        else {
            chartEl.innerHTML = `<div class="sec"><div class="sec-h"><span>${tr(h, "dist_lbl")} (${useKm ? unitLbl : "min"})</span><button class="fs-btn" id="st-fs-btn">⤢</button></div>${renderStatsBarsHtml(buckets, useKm, st, false, h, imp)}</div>`;
            chartEl.querySelector("#st-fs-btn")?.addEventListener("click", () => this._openBarModal(buckets, useKm, imp));
        }

        const gearsEl = r.getElementById("gearsArea");
        const activeGears = (this._gears || []).filter((g) => g.status === 1);
        const gearsToShow = activeGears.length ? activeGears : (this._gears || []);
        if (!this._config.show_gears || !gearsToShow.length) {
            gearsEl.innerHTML = "";
        } else {
            const isGlow = st === "cyber" || st === "futuristic", isTech = st === "tech", rad = isTech ? "1px" : "99px";
            const gearsHtml = gearsToShow.map((g) => {
                const pct = g.wear_pct != null ? Math.min(100, Math.round(g.wear_pct)) : null;
                const barCol = pct == null
                    ? themeColor("#38bdf8", st)
                    : pct >= 95
                        ? themeColor("#ef4444", st)
                        : pct >= 75
                            ? themeColor("#f59e0b", st)
                            : (isGlow ? "linear-gradient(90deg, #10b981, #22d3ee)" : themeColor("#10b981", st));
                const glow = isGlow ? "box-shadow:0 0 8px rgba(34,211,238,0.45);" : "";
                const gDist = imp ? (g.distance_km * 0.621371).toFixed(1) : g.distance_km;
                const gTarg = g.target_km ? (imp ? Math.round(g.target_km * 0.621371) : g.target_km) : null;
                const rightTxt = gTarg ? `${gDist} / ${gTarg} ${unitLbl} (${g.wear_pct}%)` : `${gDist} ${unitLbl}`;
                const isBikeGear = isBikeWorkout(0, g.brand_model) || (this._allWorkouts || []).some((w) => w.gear_name === g.brand_model && isBikeWorkout(w.type_id, ""));
                const gIco = isBikeGear ? "🚲" : "👟";
                const subParts = [`${g.total_count} ${tr(h, "runs")}`];
                if (g.remaining_km != null) subParts.push(`${fmtDist(g.remaining_km, imp)} ${tr(h, "km_left")}`);
                return `<div class="gear-row"><div class="gear-top"><strong>${gIco} ${g.brand_model}</strong><span><strong>${rightTxt}</strong></span></div>${pct != null ? `<div class="gear-bar-bg" style="border-radius:${rad};"><div class="gear-bar-fill" style="width:${pct}%; background:${barCol}; border-radius:${rad}; ${glow}"></div></div>` : ""}<div class="gear-sub" style="margin-top:3px;">${subParts.join(" • ")}</div></div>`;
            }).join("");
            gearsEl.innerHTML = `<div class="sec"><div class="sec-h"><span>${isTech ? `// ${tr(h, "gear_title").toUpperCase()}` : tr(h, "gear_title")}</span></div>${gearsHtml}</div>`;
        }

        const listEl = r.getElementById("wList");
        if (!this._config.show_list) { listEl.innerHTML = ""; return; }
        let lastDay = ""; const listHtml = [];
        items.slice(0, Number(this._config.list_limit || 50)).forEach((w) => {
            if (w.short_date !== lastDay) { lastDay = w.short_date; listHtml.push(`<div class="day-hdr">${fmtFriendlyDay(h, w.iso_date, `${w.short_date}/${w.year}`)}</div>`); }
            const sp = getSportVisual(w.type_id, w.sport_name, w.gear_name);
            const bg = themeColor(sp.color, st);
            const ico = sp.icon;
            const pace = w.avg_pace > 0 ? ` • ${fmtPaceVal(w.avg_pace * 1000, imp)}` : "", km = w.distance_km > 0 ? ` • ${fmtDist(w.distance_km, imp)}` : "";
            const cal = w.calories > 0 ? ` • ${Math.round(w.calories)} kcal` : "", hr = w.avg_hr > 0 ? ` • ♥ ${Math.round(w.avg_hr)}` : "";
            listHtml.push(`<div class="w-item sec" data-tid="${w.trackid}"><div class="w-left"><div class="w-badge" style="background:${bg}22; color:${bg};">${ico}</div><div style="min-width:0;"><div class="w-title">${trSport(h, w.sport_name)}</div><div class="w-meta">⏱ ${fmtDur(w.duration_s)}${pace}${km}${cal}${hr}</div></div></div><div class="w-time">${w.time_str}</div></div>`);
        });
        listEl.innerHTML = listHtml.join("") || `<div style="text-align:center; padding:16px; color:var(--secondary-text-color);">${tr(h, "no_act")}</div>`;
        listEl.querySelectorAll(".w-item").forEach((el) => el.addEventListener("click", () => window.dispatchEvent(new CustomEvent("wearablesync-select-workout", { detail: { trackid: el.getAttribute("data-tid"), account: this._config.account || "" } }))));
    }

    _openBarModal(buckets, useKm, imp = false) {
        const h = this._hass, unitLbl = imp ? "mi" : "km", { box, close } = openWearableSyncModal(this._style);
        box.innerHTML = `<div class="zm-head"><strong style="font-size:15px;">${tr(h, "dist_lbl")} (${useKm ? unitLbl : "min"})</strong><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div>
      <div class="zm-body" style="align-items:stretch;"><style>
        #wearablesync-global-modal .bars { display:flex; align-items:flex-end; gap:5px; width:100%; height:100%; padding:14px 4px 4px; box-sizing:border-box; }
        #wearablesync-global-modal .bar-col { flex:1 1 0; display:flex; flex-direction:column; align-items:center; height:100%; justify-content:flex-end; min-width:0; }
        #wearablesync-global-modal .bar-fill { width:100%; max-width:34px; min-height:2px; }
        #wearablesync-global-modal .bar-fill.zero { background:rgba(148,163,184,0.18) !important; height:2px !important; }
        #wearablesync-global-modal .bar-lbl { font-size:11px; color:#94a3b8; margin-top:5px; }
        #wearablesync-global-modal .bar-val { font-size:10px; color:#f1f5f9; margin-bottom:3px; white-space:nowrap; }
      </style>${renderStatsBarsHtml(buckets, useKm, this._style, true, h, imp)}</div>`;
        box.querySelector("#zm-x").addEventListener("click", close);
    }
}

class WearableSyncStatsCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_STATS_CFG };
        this._rendered = false;
        this._sportOptions = null;
        this._sportsLoaded = false;
        this._sportsLoading = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._sportsLoaded = false;
            this._accLoaded = false;
            this._render();
        }
        this._ensureSportOptions();
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...DEFAULT_STATS_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    async _ensureSportOptions() {
        if (!this._hass || this._sportsLoaded || this._sportsLoading) return;
        this._sportsLoading = true;
        try {
            const opts = await loadSportFilterOptions(this._hass, false, this._config.account || "");
            this._sportOptions = opts;
            this._sportsLoaded = true;
            const sel = this.shadowRoot?.getElementById("sport_filter");
            if (sel) sel.innerHTML = buildSportOptionsHtml(this._hass, opts, this._config.sport_filter);
        } finally {
            this._sportsLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "device_icon")}</label><select id="device_icon">${DEVICE_ICON_OPTIONS.map(([k, l]) => `<option value="${k}" ${c.device_icon === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>Sport</label><select id="sport_filter">${buildSportOptionsHtml(h, this._sportOptions, c.sport_filter)}</select></div>
        <div class="row"><label>${tr(h, "period")}</label><select id="default_period">${[["week", tr(h, "week")], ["month", tr(h, "month")], ["year", tr(h, "year")], ["all", tr(h, "all")]].map(([v, l]) => `<option value="${v}" ${c.default_period === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "limit")}</label><select id="list_limit">${[20, 50, 100, 300, 1000].map((n) => `<option value="${n}" ${Number(c.list_limit) === n ? "selected" : ""}>${n}</option>`).join("")}</select></div>
        <label class="row" style="cursor:pointer;"><span>${tr(h, "show_switcher")}</span><input type="checkbox" id="show_style_switcher" ${c.show_style_switcher ? "checked" : ""}/></label>
        <label class="row" style="cursor:pointer;"><span>${tr(h, "hide_controls")}</span><input type="checkbox" id="hide_controls" ${c.hide_controls ? "checked" : ""}/></label>
        <label class="row" style="cursor:pointer;"><span>${tr(h, "dist_lbl")}</span><input type="checkbox" id="show_chart" ${c.show_chart ? "checked" : ""}/></label>
        <label class="row" style="cursor:pointer;"><span>${tr(h, "gear_title")}</span><input type="checkbox" id="show_gears" ${c.show_gears ? "checked" : ""}/></label>
        <label class="row" style="cursor:pointer;"><span>${tr(h, "sessions")}</span><input type="checkbox" id="show_list" ${c.show_list ? "checked" : ""}/></label>
      </div>`;
        ["account", "theme_style", "device_icon", "unit_system", "sport_filter", "default_period"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => {
            this._emit({ ...this._config, [id]: e.target.value });
            if (id === "account") {
                this._sportsLoaded = false;
                this._ensureSportOptions();
            }
        }));
        ["show_style_switcher", "hide_controls", "show_chart", "show_gears", "show_list"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => this._emit({ ...this._config, [id]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-stats-card-editor")) customElements.define("wearablesync-stats-card-editor", WearableSyncStatsCardEditor);
if (!customElements.get("wearablesync-stats-card")) customElements.define("wearablesync-stats-card", WearableSyncStatsCard);
})();

(() => {
const DEFAULT_BIO_CFG = {
    account: "",
    theme_style: "cyber",
    device_icon: "auto",
    unit_system: "auto",
    default_days: 30,
    show_style_switcher: true,
    hide_controls: false,
    show_today_activity: true,
    show_today_recovery: true,
    show_steps_chart: true,
    show_sleep_chart: true,
    show_trends_chart: true,
};

function escAttr(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function hmToPlotHour(hm) {
    if (!hm || !String(hm).includes(":")) return null;
    const [hh, mm] = String(hm).split(":").map(Number);
    if (Number.isNaN(hh) || Number.isNaN(mm)) return null;
    const h = hh + mm / 60;
    return h < 18 ? h + 24 : h;
}

function renderStepsSvg(container, rows, large = false, style = "zepp", hass = null, imp = false) {
    if (!rows.length) return;
    const isGlow = style === "cyber" || style === "futuristic";
    const isTech = style === "tech";
    const W = large ? 940 : 560, H = large ? 380 : 145, L = 46, R = 10, T = 12, B = 22;
    const pw = W - L - R, ph = H - T - B, n = rows.length, slot = pw / n;
    const barW = Math.max(1.0, slot * (n > 120 ? 0.78 : 0.72));
    const goal = rows.find((r) => r.step_goal > 0)?.step_goal || 8000;
    const maxS = Math.max(goal * 1.15, ...rows.map((r) => r.steps || 0), 1000);
    const yOf = (v) => T + ph - (v / maxS) * ph;

    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";
    const gridCol = isTech ? "rgba(56,189,248,0.24)" : "rgba(148,163,184,0.16)";
    const gridDash = isTech ? 'stroke-dasharray="3 3"' : "";
    const gridHtml = [0, Math.round(maxS / 2), Math.round(maxS)].map((gv) => {
        const yy = yOf(gv).toFixed(1);
        return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${gridCol}" ${gridDash} stroke-width="1"/><text x="${L - 5}" y="${Number(yy) + 3}" text-anchor="end" fill="${tickCol}" font-size="${large ? 11 : 9}">${gv >= 1000 ? (gv / 1000).toFixed(1).replace(".0", "") + "k" : gv}</text>`;
    }).join("");

    const cGoal = themeColor("#10b981", style);
    const cLo = themeColor("#38bdf8", style);
    const goalLine = `<line x1="${L}" y1="${yOf(goal).toFixed(1)}" x2="${W - R}" y2="${yOf(goal).toFixed(1)}" stroke="${cGoal}" stroke-opacity="0.65" stroke-dasharray="4 3" stroke-width="1.3"/>`;
    const defs = isGlow ? `<defs><linearGradient id="st_ok" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#10b981"/></linearGradient><linearGradient id="st_lo" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>` : "";

    const barsHtml = rows.map((r, i) => {
        const s = r.steps || 0, g = r.step_goal || goal;
        const x = (L + i * slot + (slot - barW) / 2).toFixed(2), h = Math.max(1.5, (s / maxS) * ph), y = (T + ph - h).toFixed(2);
        const col = s <= 0 ? "rgba(148,163,184,0.15)" : isGlow ? (s >= g ? "url(#st_ok)" : "url(#st_lo)") : (s >= g ? cGoal : cLo);
        const filt = isGlow && s >= g && n <= 95 ? 'style="filter:drop-shadow(0 0 3px rgba(34,211,238,0.6));"' : "";
        return `<rect x="${x}" y="${y}" width="${barW.toFixed(2)}" height="${h.toFixed(2)}" rx="${n > 100 ? 0.5 : 2}" fill="${col}" ${filt}/>`;
    }).join("");

    const xIdxs = n > 1 ? [0, Math.floor((n - 1) / 3), Math.floor(((n - 1) * 2) / 3), n - 1] : [0];
    const xTicks = [...new Set(xIdxs)].map((idx) => `<text x="${(L + idx * slot + slot / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="${tickCol}" font-size="${large ? 11 : 9}">${fmtShortDate(rows[idx].date_str)}</text>`).join("");
    const wrapStyle = large ? "position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;" : "position:relative; width:100%;";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";
    const tipCss = style === "editorial"
        ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
        : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";

    container.innerHTML = `<div style="${wrapStyle}"><div class="btip" style="position:absolute; top:2px; right:6px; max-width:calc(100% - 12px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:4px 9px; border-radius:6px; font-size:${large ? 12 : 11}px; pointer-events:none; display:none;"></div><svg class="bsvg" viewBox="0 0 ${W} ${H}" style="${svgStyle} touch-action:pan-y;">${defs}${gridHtml}${barsHtml}${goalLine}${xTicks}<line class="bline" x1="0" y1="${T}" x2="0" y2="${T + ph}" stroke="currentColor" stroke-opacity="0.45" stroke-width="1" style="display:none;"/></svg></div>`;

    const svg = container.querySelector(".bsvg"), tip = container.querySelector(".btip"), bline = container.querySelector(".bline");
    const stepsWord = tr(hass, "steps").toLowerCase();
    const onMove = (clientX) => {
        const rect = svg.getBoundingClientRect(), idx = Math.max(0, Math.min(n - 1, Math.floor((((clientX - rect.left) / rect.width) * W - L) / slot)));
        const r = rows[idx], cx = (L + idx * slot + slot / 2).toFixed(1);
        bline.setAttribute("x1", cx); bline.setAttribute("x2", cx); bline.style.display = "block"; tip.style.display = "block";
        tip.textContent = `${fmtShortDate(r.date_str)} • ${(r.steps || 0).toLocaleString()} ${stepsWord}${r.distance_km != null ? ` • ${fmtDist(r.distance_km, imp)}` : ""}`;
    };
    svg.addEventListener("mousemove", (e) => onMove(e.clientX));
    svg.addEventListener("touchstart", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("mouseleave", () => { bline.style.display = "none"; tip.style.display = "none"; });
}

function renderSleepSvg(container, rows, selectedDate, onSelectDate, large = false, style = "zepp", hass = null) {
    if (!rows.length) return;
    const isGlow = style === "cyber" || style === "futuristic", isTech = style === "tech";
    const W = large ? 940 : 560, H = large ? 310 : 140, L = 40, R = 10, T = 12, B = 22;
    const pw = W - L - R, ph = H - T - B, n = rows.length, slot = pw / n, barW = Math.max(1.2, slot * (n > 120 ? 0.8 : 0.72));
    const maxMin = Math.max(480, ...rows.map((r) => r.sleep_total_min || 0)), yOf = (m) => T + ph - (m / maxMin) * ph;
    const gridCol = isTech ? "rgba(56,189,248,0.24)" : "rgba(148,163,184,0.16)", gridDash = isTech ? 'stroke-dasharray="3 3"' : "";
    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";
    const gridHtml = [0, Math.round(maxMin / 2), maxMin].map((gm) => {
        const yy = yOf(gm).toFixed(1);
        return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${gridCol}" ${gridDash} stroke-width="1"/><text x="${L - 5}" y="${Number(yy) + 3}" text-anchor="end" fill="${tickCol}" font-size="${large ? 11 : 9}">${(gm / 60).toFixed(0)}h</text>`;
    }).join("");

    const cRem = themeColor("#a855f7", style);
    const cLt = themeColor("#38bdf8", style);
    const cDp = themeColor("#6366f1", style);

    const barsHtml = rows.map((r, i) => {
        const tot = r.sleep_total_min || 0, x = (L + i * slot + (slot - barW) / 2).toFixed(2);
        if (!tot) return `<rect x="${x}" y="${(T + ph - 2).toFixed(2)}" width="${barW.toFixed(2)}" height="2" fill="rgba(148,163,184,0.15)"/>`;
        const dp = r.sleep_deep_min || 0, lt = r.sleep_light_min || 0, hTot = (tot / maxMin) * ph;
        const hDp = (dp / tot) * hTot, hLt = (lt / tot) * hTot, hRm = Math.max(0, hTot - hDp - hLt), yTop = T + ph - hTot;
        const isSel = r.date_str === selectedDate, hitW = Math.max(barW, 10), hitX = (L + i * slot + slot / 2 - hitW / 2).toFixed(2);
        const glowAttr = isGlow ? 'style="filter:drop-shadow(0 0 4px rgba(168,85,247,0.55));"' : "";
        return `<g class="slp-hit" data-sd="${r.date_str}" style="cursor:pointer;"><g ${glowAttr}><rect x="${x}" y="${yTop.toFixed(2)}" width="${barW.toFixed(2)}" height="${hRm.toFixed(2)}" fill="${cRem}"/><rect x="${x}" y="${(yTop + hRm).toFixed(2)}" width="${barW.toFixed(2)}" height="${hLt.toFixed(2)}" fill="${cLt}"/><rect x="${x}" y="${(yTop + hRm + hLt).toFixed(2)}" width="${barW.toFixed(2)}" height="${hDp.toFixed(2)}" fill="${cDp}"/></g>${isSel ? `<rect x="${(Number(x) - 1).toFixed(2)}" y="${(yTop - 1).toFixed(2)}" width="${(barW + 2).toFixed(2)}" height="${(hTot + 2).toFixed(2)}" fill="none" stroke="currentColor" stroke-width="1.5"/>` : ""}<rect x="${hitX}" y="${T}" width="${hitW.toFixed(2)}" height="${ph}" fill="transparent"/></g>`;
    }).join("");

    const xIdxs = n > 1 ? [0, Math.floor((n - 1) / 3), Math.floor(((n - 1) * 2) / 3), n - 1] : [0];
    const xTicks = [...new Set(xIdxs)].map((idx) => `<text x="${(L + idx * slot + slot / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="${tickCol}" font-size="${large ? 11 : 9}">${fmtShortDate(rows[idx].date_str)}</text>`).join("");
    const wrapStyle = large ? "position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;" : "position:relative; width:100%;";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";
    const tipCss = style === "editorial"
        ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
        : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";

    container.innerHTML = `<div style="${wrapStyle}"><div class="stip" style="position:absolute; top:2px; right:6px; max-width:calc(100% - 12px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:4px 9px; border-radius:6px; font-size:${large ? 12 : 11}px; pointer-events:none; display:none;"></div><svg class="ssvg" viewBox="0 0 ${W} ${H}" style="${svgStyle} touch-action:pan-y;">${gridHtml}${barsHtml}${xTicks}</svg></div>`;

    const svg = container.querySelector(".ssvg"), tip = container.querySelector(".stip");
    const dL = tr(hass, "deep")[0], lL = tr(hass, "light")[0], rL = tr(hass, "rem")[0];
    const showTip = (ds) => {
        const r = rows.find((x) => x.date_str === ds);
        if (r) { tip.style.display = "block"; tip.textContent = `${fmtShortDate(ds)} • ${fmtHm(r.sleep_total_min)} (${dL}:${r.sleep_deep_min || 0}m ${lL}:${r.sleep_light_min || 0}m ${rL}:${r.sleep_rem_min || 0}m)`; }
    };
    svg.querySelectorAll(".slp-hit").forEach((g) => {
        const ds = g.getAttribute("data-sd");
        g.addEventListener("click", () => { showTip(ds); if (onSelectDate) onSelectDate(ds); });
        g.addEventListener("mouseenter", () => showTip(ds));
        g.addEventListener("touchstart", () => showTip(ds), { passive: true });
        g.addEventListener("mouseleave", () => { tip.style.display = "none"; });
    });
}

function renderSleepRegularitySvg(container, rows, selectedDate, onSelectDate, large = false, style = "zepp") {
    if (!rows.length) return;
    const isGlow = style === "cyber" || style === "futuristic", isTech = style === "tech";
    const W = large ? 940 : 560, H = large ? 310 : 145, L = 44, R = 10, T = 14, B = 22;
    const pw = W - L - R, ph = H - T - B, n = rows.length, slot = pw / n, barW = Math.max(1.5, slot * (n > 90 ? 0.72 : 0.62));
    const parsed = rows.map((r) => ({ r, s: hmToPlotHour(r.sleep_start), e: hmToPlotHour(r.sleep_end) }));
    const valid = parsed.filter((x) => x.s != null && x.e != null && x.e > x.s);
    const minH = valid.length ? Math.min(22, Math.floor(Math.min(...valid.map((x) => x.s)))) : 22;
    const maxH = valid.length ? Math.max(33, Math.ceil(Math.max(...valid.map((x) => x.e)))) : 34;
    const span = Math.max(4, maxH - minH);
    const yOf = (h) => T + ((h - minH) / span) * ph;
    const fmtHr = (h) => `${String(Math.floor(h) % 24).padStart(2, "0")}:00`;

    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";
    const gridCol = isTech ? "rgba(56,189,248,0.24)" : "rgba(148,163,184,0.16)", gridDash = isTech ? 'stroke-dasharray="3 3"' : "";
    const gridHtml = [minH, Math.round((minH + maxH) / 2), maxH].map((gh) => {
        const yy = yOf(gh).toFixed(1);
        return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="${gridCol}" ${gridDash} stroke-width="1"/><text x="${L - 5}" y="${Number(yy) + 3}" text-anchor="end" fill="${tickCol}" font-size="${large ? 11 : 9}">${fmtHr(gh)}</text>`;
    }).join("");

    const col = themeColor(isGlow ? "#6366f1" : "#38bdf8", style);
    const barsHtml = parsed.map((item, i) => {
        const x = (L + i * slot + (slot - barW) / 2).toFixed(2);
        if (item.s == null || item.e == null || item.e <= item.s) {
            return `<rect x="${x}" y="${(T + ph / 2).toFixed(1)}" width="${barW.toFixed(2)}" height="2" fill="rgba(148,163,184,0.15)"/>`;
        }
        const y1 = yOf(item.s), y2 = yOf(item.e), bh = Math.max(3, y2 - y1);
        const isSel = item.r.date_str === selectedDate;
        const hitW = Math.max(barW, 10), hitX = (L + i * slot + slot / 2 - hitW / 2).toFixed(2);
        const glowAttr = isGlow ? 'style="filter:drop-shadow(0 0 4px rgba(99,102,241,0.55));"' : "";
        return `<g class="sreg-hit" data-sd="${item.r.date_str}" style="cursor:pointer;"><rect x="${x}" y="${y1.toFixed(1)}" width="${barW.toFixed(2)}" height="${bh.toFixed(1)}" rx="3" fill="${col}" ${glowAttr} ${isSel ? 'stroke="currentColor" stroke-width="1.5"' : ""}/>${n <= 20 ? `<text x="${(Number(x) + barW / 2).toFixed(1)}" y="${(y1 - 3).toFixed(1)}" text-anchor="middle" fill="${tickCol}" font-size="8">${item.r.sleep_start}</text>` : ""}<rect x="${hitX}" y="${T}" width="${hitW.toFixed(2)}" height="${ph}" fill="transparent"/></g>`;
    }).join("");

    const xIdxs = n > 1 ? [0, Math.floor((n - 1) / 3), Math.floor(((n - 1) * 2) / 3), n - 1] : [0];
    const xTicks = [...new Set(xIdxs)].map((idx) => `<text x="${(L + idx * slot + slot / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="${tickCol}" font-size="${large ? 11 : 9}">${fmtShortDate(rows[idx].date_str)}</text>`).join("");
    const wrapStyle = large ? "position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;" : "position:relative; width:100%;";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";
    const tipCss = style === "editorial"
        ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
        : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";

    container.innerHTML = `<div style="${wrapStyle}"><div class="rtip" style="position:absolute; top:2px; right:6px; max-width:calc(100% - 12px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:4px 9px; border-radius:6px; font-size:${large ? 12 : 11}px; pointer-events:none; display:none;"></div><svg class="rsvg" viewBox="0 0 ${W} ${H}" style="${svgStyle} touch-action:pan-y;">${gridHtml}${barsHtml}${xTicks}</svg></div>`;

    const svg = container.querySelector(".rsvg"), tip = container.querySelector(".rtip");
    const showTip = (ds) => {
        const r = rows.find((x) => x.date_str === ds);
        if (r) { tip.style.display = "block"; tip.textContent = `${fmtShortDate(ds)} • ${r.sleep_start || "?"} → ${r.sleep_end || "?"} (${fmtHm(r.sleep_total_min)})`; }
    };
    svg.querySelectorAll(".sreg-hit").forEach((g) => {
        const ds = g.getAttribute("data-sd");
        g.addEventListener("click", () => { showTip(ds); if (onSelectDate) onSelectDate(ds); });
        g.addEventListener("mouseenter", () => showTip(ds));
        g.addEventListener("touchstart", () => showTip(ds), { passive: true });
        g.addEventListener("mouseleave", () => { tip.style.display = "none"; });
    });
}

function renderHypnogramSvg(container, detail, summaryRow, showHr, showResp, large = false, style = "zepp", hass = null) {
    const stages = detail?.stages || [];
    const hrArr = detail?.hr_series || [];
    const respArr = detail?.resp_series || [];
    if (!stages.length) {
        container.innerHTML = `<div style="text-align:center; font-size:12px; color:var(--secondary-text-color); padding:14px 6px;">${tr(hass, "no_hist")}</div>`;
        return;
    }

    const isGlow = style === "cyber" || style === "futuristic";
    const W = large ? 940 : 560, H = large ? 340 : 190, L = 12, R = 52, T = 18, B = 24;
    const pw = W - L - R, ph = H - T - B;
    const maxMin = Math.max(1, ...stages.map((s) => s.e));
    const xOf = (m) => L + (m / maxMin) * pw;

    const rowOf = (mode) => (mode === 7 ? 0 : mode === 8 ? 1 : mode === 5 ? 3 : 2);
    const colOf = (mode) => themeColor(mode === 7 ? "#f59e0b" : mode === 8 ? "#a855f7" : mode === 5 ? "#6366f1" : "#38bdf8", style);
    const lblOf = (mode) => (mode === 7 ? tr(hass, "awake") : mode === 8 ? tr(hass, "rem") : mode === 5 ? tr(hass, "deep") : tr(hass, "light"));
    const rowLabels = [tr(hass, "awake"), tr(hass, "rem"), tr(hass, "light"), tr(hass, "deep")];
    const rowH = ph / 4;
    const tickCol = style === "editorial" ? "#78736a" : "#94a3b8";

    const bgLines = [0, 1, 2, 3].map((rIdx) => {
        const yMid = T + rIdx * rowH + rowH / 2;
        return `<line x1="${L}" y1="${(T + rIdx * rowH).toFixed(1)}" x2="${W - R}" y2="${(T + rIdx * rowH).toFixed(1)}" stroke="rgba(148,163,184,0.12)" stroke-width="1"/><text x="${W - R + 6}" y="${(yMid + 3).toFixed(1)}" fill="${tickCol}" font-size="${large ? 11 : 9}">${rowLabels[rIdx]}</text>`;
    }).join("") + `<line x1="${L}" y1="${T + ph}" x2="${W - R}" y2="${T + ph}" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>`;

    const rects = [];
    const connectors = [];
    const connCol = style === "editorial" ? "rgba(43,41,37,0.28)" : "rgba(226,232,240,0.3)";
    for (let i = 0; i < stages.length; i++) {
        const sg = stages[i], rIdx = rowOf(sg.m), col = colOf(sg.m);
        const x1 = xOf(sg.s), x2 = xOf(sg.e), bw = Math.max(1.5, x2 - x1);
        const y = T + rIdx * rowH + 3, h = rowH - 6;
        const filt = isGlow ? `style="filter:drop-shadow(0 0 3px ${col}66);"` : "";
        rects.push(`<rect x="${x1.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${col}" fill-opacity="0.82" ${filt}/>`);
        if (i > 0) {
            const prevR = rowOf(stages[i - 1].m);
            if (prevR !== rIdx) {
                const yA = T + prevR * rowH + rowH / 2, yB = T + rIdx * rowH + rowH / 2;
                connectors.push(`<line x1="${x1.toFixed(1)}" y1="${yA.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${yB.toFixed(1)}" stroke="${connCol}" stroke-dasharray="2 2" stroke-width="1"/>`);
            }
        }
    }

    const hrCol = themeColor("#f43f5e", style);
    const rpCol = themeColor("#22c55e", style);
    const overlaySvg = [];
    if (showHr && hrArr.length > 1) {
        const vals = hrArr.map((p) => p.v), minH = Math.min(...vals) - 4, maxH = Math.max(...vals) + 4, spH = Math.max(10, maxH - minH);
        const yHr = (v) => T + ph - ((v - minH) / spH) * ph;
        const path = hrArr.map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.m).toFixed(1)},${yHr(p.v).toFixed(1)}`).join(" ");
        overlaySvg.push(`<path d="${path}" fill="none" stroke="${hrCol}" stroke-width="${large ? 2.2 : 1.7}" ${isGlow ? `style="filter:drop-shadow(0 0 4px ${hrCol});"` : ""}/>`);
    }
    if (showResp && respArr.length > 1) {
        const vals = respArr.map((p) => p.v), minR = Math.min(...vals) - 2, maxR = Math.max(...vals) + 2, spR = Math.max(4, maxR - minR);
        const yRp = (v) => T + ph - ((v - minR) / spR) * ph;
        const path = respArr.map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.m).toFixed(1)},${yRp(p.v).toFixed(1)}`).join(" ");
        overlaySvg.push(`<path d="${path}" fill="none" stroke="${rpCol}" stroke-width="${large ? 2.0 : 1.5}" ${isGlow ? `style="filter:drop-shadow(0 0 4px ${rpCol});"` : ""}/>`);
    }

    const stStr = detail?.sleep_start || summaryRow?.sleep_start || "00:00";
    const [sh, sm] = stStr.split(":").map((x) => Number(x) || 0);
    const fmtClock = (off) => {
        const tot = (sh * 60 + sm + Math.round(off)) % 1440;
        return `${String(Math.floor(tot / 60)).padStart(2, "0")}:${String(tot % 60).padStart(2, "0")}`;
    };
    const xTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
        const off = Math.round(maxMin * f);
        return `<text x="${xOf(off).toFixed(1)}" y="${H - 5}" text-anchor="${f === 0 ? "start" : f === 1 ? "end" : "middle"}" fill="${tickCol}" font-size="${large ? 11 : 9}">${fmtClock(off)}</text>`;
    }).join("");

    const wrapStyle = large ? "position:relative; width:100%; height:100%; display:flex; align-items:center; justify-content:center;" : "position:relative; width:100%;";
    const svgStyle = large ? "width:100%; height:100%; max-height:100%; display:block;" : "width:100%; height:auto; display:block;";
    const tipCss = style === "editorial"
        ? "background:rgba(255,255,255,0.96); color:#2b2925; border:1px solid #dfd8ca;"
        : "background:rgba(2,6,23,0.92); color:#fff; border:1px solid rgba(148,163,184,0.3);";
    const lineCol = style === "editorial" ? "rgba(43,41,37,0.45)" : "rgba(255,255,255,0.75)";

    container.innerHTML = `<div style="${wrapStyle}"><div class="htip" style="position:absolute; top:0px; left:6px; max-width:calc(100% - 12px); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${tipCss} padding:4px 9px; border-radius:6px; font-size:${large ? 12 : 11}px; pointer-events:none; display:none;"></div><svg class="hsvg" viewBox="0 0 ${W} ${H}" style="${svgStyle} touch-action:pan-y;">${bgLines}${connectors.join("")}${rects.join("")}${overlaySvg.join("")}${xTicks}<line class="hline" x1="0" y1="${T}" x2="0" y2="${T + ph}" stroke="${lineCol}" stroke-width="1.2" style="display:none;"/></svg></div>`;

    const svg = container.querySelector(".hsvg"), tip = container.querySelector(".htip"), hline = container.querySelector(".hline");
    const nearest = (arr, mTarget) => {
        if (!arr.length) return null;
        let best = arr[0];
        for (const p of arr) if (Math.abs(p.m - mTarget) < Math.abs(best.m - mTarget)) best = p;
        return Math.abs(best.m - mTarget) <= 10 ? best.v : null;
    };
    const onMove = (clientX) => {
        const rect = svg.getBoundingClientRect();
        const mTarget = Math.max(0, Math.min(maxMin, ((((clientX - rect.left) / rect.width) * W - L) / pw) * maxMin));
        const curStage = stages.find((s) => mTarget >= s.s && mTarget <= s.e) || stages[stages.length - 1];
        const parts = [`${fmtClock(mTarget)} • ${lblOf(curStage.m)}`];
        if (showHr) {
            const hrv = nearest(hrArr, mTarget);
            if (hrv != null) parts.push(`❤️ ${hrv} bpm`);
        }
        if (showResp) {
            const rpv = nearest(respArr, mTarget);
            if (rpv != null) parts.push(`🫁 ${rpv} brpm`);
        }
        const x = xOf(mTarget).toFixed(1);
        hline.setAttribute("x1", x); hline.setAttribute("x2", x); hline.style.display = "block"; tip.style.display = "block";
        tip.textContent = parts.join(" • ");
    };
    svg.addEventListener("mousemove", (e) => onMove(e.clientX));
    svg.addEventListener("touchstart", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("touchmove", (e) => { if (e.touches[0]) onMove(e.touches[0].clientX); }, { passive: true });
    svg.addEventListener("mouseleave", () => { hline.style.display = "none"; tip.style.display = "none"; });
}

class WearableSyncBiometricsCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_BIO_CFG };
        this._style = "cyber";
        this._days = 30;
        this._rawData = null;
        this._selectedSleepDate = null;
        this._sleepTab = "duration";
        this._openHc = false;
        this._openBio = false;
        this._openHypno = false;
        this._showSleepHr = true;
        this._showSleepResp = true;
        this._sleepDetailCache = {};
        this._activeTrends = new Set(["resting_hr", "hrv_avg", "stress_avg"]);
        this._loaded = false;
    }

    static getConfigElement() { return document.createElement("wearablesync-biometrics-card-editor"); }
    static getStubConfig() { return { ...DEFAULT_BIO_CFG }; }

    setConfig(config) {
        const prev = this._config || {};
        this._config = { ...DEFAULT_BIO_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (prev.default_days !== this._config.default_days) this._days = Number(this._config.default_days || 30);
        if (this._loaded) {
            if ((prev.account || "") !== (this._config.account || "")) {
                this._sleepDetailCache = {};
                this._load();
            } else if (this._rawData) {
                this._render();
            }
        }
    }

    getCardSize() { return 10; }

    set hass(hass) {
        this._hass = hass;
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this._days = Number(this._config.default_days || 30);
            this._renderShell();
            this._load();
        }
    }

    _metas() {
        const h = this._hass;
        const imp = isImperial(h, this._config.unit_system);
        const isGarmin = this._rawData?.provider === "garmin";
        const isXiaomi = this._rawData?.provider === "xiaomi";
        return [
            { key: "resting_hr", label: tr(h, "rhr"), color: "#ef4444", fmt: (v) => `${Math.round(v)} bpm` },
            { key: "hrv_avg", label: tr(h, "hrv_avg"), color: "#10b981", fmt: (v) => `${v} ms` },
            { key: "stress_avg", label: tr(h, "stress_avg"), color: "#f59e0b", fmt: (v) => `${Math.round(v)}` },
            { key: "hybrid_charge", label: isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge"), color: "#10b981", fmt: (v) => `${Math.round(v)}` },
            { key: "biocharge_physical", label: tr(h, "bio_phys"), color: "#38bdf8", fmt: (v) => `${v}%` },
            { key: "biocharge_mental", label: tr(h, "bio_ment"), color: "#a855f7", fmt: (v) => `${v}%` },
            { key: "readiness", label: isGarmin ? tr(h, "tr_readiness") : tr(h, "readiness"), color: "#22d3ee", fmt: (v) => `${Math.round(v)}` },
            {
                key: "skin_temp_delta",
                label: tr(h, "skin_temp"),
                color: "#fb7185",
                fmt: (v) => {
                    const dv = imp ? Number((v * 1.8).toFixed(1)) : v;
                    return `${dv > 0 ? "+" : ""}${dv}${imp ? "°F" : "°C"}`;
                },
            },
            { key: "pai_total", label: isXiaomi ? tr(h, "vitality") : tr(h, "pai"), color: "#ec4899", fmt: (v) => `${v}` },
            { key: "sleep_score", label: tr(h, "sleep_score"), color: "#6366f1", fmt: (v) => `${Math.round(v)}` },
            { key: "sleep_hypopnea", label: tr(h, "hypopnea"), color: "#f43f5e", fmt: (v) => `${v} ${tr(h, "hypopnea_unit")}` },
            { key: "spo2", label: tr(h, "spo2"), color: "#14b8a6", fmt: (v) => `${Math.round(v)}%` },
        ];
    }

    _renderShell() {
        const h = this._hass;
        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CARD_THEME_CSS}
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
        .title { font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 7px; }
        .sub { font-size: 11px; color: var(--secondary-text-color); }
        .hist-hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin: 14px 0 10px; padding-top: 10px; border-top: 1px solid var(--divider-color); }
        .hist-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: var(--secondary-text-color); }
        .tabs { display: flex; gap: 6px; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 999px; padding: 5px 11px; font-size: 12px; cursor: pointer; }
        select { border-radius: 8px; }
        button.active { border-color: #38bdf8; color: #38bdf8; font-weight: 700; }
        .sec { background: var(--secondary-background-color); border-radius: 12px; padding: 12px; margin-bottom: 12px; }
        .sec-h { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .prog-bg { height: 8px; border-radius: 99px; background: rgba(148,163,184,0.2); overflow: hidden; margin: 6px 0 8px; }
        .prog-fill { height: 100%; border-radius: 99px; background: #10b981; }
        .sleep-detail { margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(148,163,184,0.16); }
        .sleep-bar { display: flex; height: 12px; border-radius: 99px; overflow: hidden; margin: 8px 0; gap: 2px; }
        .sleep-leg { display: flex; flex-wrap: wrap; gap: 10px; font-size: 11px; color: var(--secondary-text-color); }
        .snav { padding: 2px 8px; font-size: 11px; border-radius: 6px; }
        .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; }
        .tpills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
        .tpill { padding: 4px 9px; font-size: 11px; opacity: 0.45; }
        .tpill.on { opacity: 1; border-color: currentColor; font-weight: 600; }
        .fs-btn { padding: 3px 9px; font-size: 12px; border-radius: 999px; }
        .cy-div { height: 2px; margin: 8px 0 12px; border-radius: 99px; background: linear-gradient(90deg, #10b981, #22d3ee, #a855f7, #ef4444); box-shadow: 0 0 8px rgba(34,211,238,0.45); }
        .bio-det { border: 1px solid rgba(148,163,184,0.22); border-radius: 10px; padding: 8px 10px; margin-bottom: 8px; background: rgba(148,163,184,0.06); }
        .bio-det summary { cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; list-style: none; user-select: none; }
        .bio-det summary::-webkit-details-marker { display: none; }
        .det-left { display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; flex-shrink: 0; }
        .det-right { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--secondary-text-color); text-align: right; flex-wrap: wrap; justify-content: flex-end; }
        .bio-det .det-body { margin-top: 9px; padding-top: 8px; border-top: 1px solid rgba(148,163,184,0.14); }
        .info-btn { display: inline-flex; align-items: center; justify-content: center; width: 15px; height: 15px; border-radius: 50%; font-size: 10px; font-style: normal; color: #38bdf8; border: 1px solid rgba(56,189,248,0.45); cursor: pointer; margin-left: 4px; vertical-align: middle; line-height: 1; flex-shrink: 0; }
        .info-btn:hover { background: rgba(56,189,248,0.2); }
        .tip-box { background: rgba(15,23,42,0.95); color: #f8fafc; border: 1px solid #38bdf8; border-radius: 10px; padding: 8px 11px; font-size: 12px; margin-bottom: 10px; display: none; justify-content: space-between; align-items: flex-start; gap: 10px; box-shadow: 0 6px 20px rgba(0,0,0,0.45); }
        .tip-box.show { display: flex; }
        .g-zepp { display: grid; grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); gap: 8px; text-align: center; }
        .p-zepp { background: rgba(148,163,184,0.09); border-radius: 10px; padding: 8px 6px; }
        .p-zepp .v { font-size: 16px; font-weight: 700; }
        .p-zepp .l { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; }
        .g-mush { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
        .p-mush { display: flex; align-items: center; gap: 9px; background: rgba(148,163,184,0.09); border-radius: 16px; padding: 8px 10px; }
        .m-ico { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
        .p-mush .v { font-size: 15px; font-weight: 700; line-height: 1.1; }
        .p-mush .l { font-size: 11px; color: var(--secondary-text-color); }
        .g-tech { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 7px; }
        .p-tech { background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-left: 3px solid #38bdf8; border-radius: 4px; padding: 7px 9px; }
        .p-tech .th { display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; letter-spacing: 0.5px; }
        .p-tech .v { font-size: 17px; font-weight: 700; margin: 3px 0; color: #f8fafc; }
        .p-tech .tb { height: 3px; background: rgba(148,163,184,0.2); }
        .p-tech .tb div { height: 100%; }
        .g-fut { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; }
        .p-fut { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px; padding: 8px 10px; }
        .p-fut .v { font-size: 16px; font-weight: 700; color: #f8fafc; }
        .p-fut .l { font-size: 10px; color: #cbd5e1; text-transform: uppercase; }
        .g-cyber { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; }
        .p-cyber { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid; border-radius: 13px; padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; }
        .p-cyber .ct { display: flex; justify-content: space-between; font-size: 10px; color: #cbd5e1; }
        .p-cyber .v { font-size: 18px; font-weight: 800; color: #f8fafc; }
        @media (max-width: 480px) {
        .g-mush, .g-fut { grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); }
        .g-cyber, .g-tech { grid-template-columns: repeat(2, 1fr); }
        .p-tech .th, .p-cyber .ct { font-size: 10px; }
        .p-cyber .v { font-size: 16px; }
        }
      </style>
      <ha-card id="cardRoot">
        <div class="top">
          <div><div class="title" id="bio-title"></div><div class="sub" id="bio-sub">${tr(h, "loading")}</div></div>
          <div id="bio-stwrap"></div>
        </div>
        <div id="bio-hero"></div>
        <div id="bio-now">${renderSkeletonHtml(3)}</div>
        <div class="hist-hdr" id="hist-hdr">
          <span class="hist-title">${tr(h, "hist_charts")}</span>
          <div class="tabs"><button data-d="7">${tr(h, "d7")}</button><button data-d="30">${tr(h, "d30")}</button><button data-d="90">${tr(h, "d90")}</button><button data-d="365">${tr(h, "y1")}</button></div>
        </div>
        <div id="bio-hist"></div>
      </ha-card>`;

        this.shadowRoot.querySelectorAll("[data-d]").forEach((b) => {
            b.addEventListener("click", () => { this._days = Number(b.getAttribute("data-d")); this._selectedSleepDate = null; this._load(); });
        });
    }

    async _load() {
        const acc = this._config.account || "";
        try {
            const [bioRes, capsRes] = await Promise.all([
                this._hass.callApi("GET", withAccount(`wearablesync/biometrics?days=${this._days}`, acc)),
                this._hass.callApi("GET", withAccount("wearablesync/capabilities", acc)),
            ]);
            this._rawData = {
                days: bioRes.days || [], bio: bioRes.latest || {}, backfill_done: bioRes.backfill_done,
                caps: capsRes?.capabilities || [],
                provider: capsRes?.provider || bioRes?.provider || "",
                brand: capsRes?.brand || bioRes?.brand || "WearableSync",
                device: capsRes?.devices?.wearable_name || bioRes?.device_name || capsRes?.brand || "Wearable Device",
            };
            this._render();
        } catch (e) { console.error("Errore WearableSyncBiometricsCard:", e); showCardError(this.shadowRoot.getElementById("bio-now"), this._hass, e, () => this._load()); }
    }

    async _getSleepDetail(dateStr) {
        if (!dateStr) return null;
        const acc = this._config.account || "";
        const cKey = `${acc}::${dateStr}`;
        if (this._sleepDetailCache[cKey] !== undefined) return this._sleepDetailCache[cKey];
        try {
            const det = await this._hass.callApi("GET", withAccount(`wearablesync/sleep/${dateStr}`, acc));
            this._sleepDetailCache[cKey] = det;
            return det;
        } catch (e) {
            this._sleepDetailCache[cKey] = null;
            return null;
        }
    }

    _infoIcon(tipText) {
        if (!tipText) return "";
        return `<span class="info-btn" data-tip="${escAttr(tipText)}" title="${escAttr(tipText)}" role="button" tabindex="0">ⓘ</span>`;
    }

    _renderTileGrid(items, rows) {
        const tip7 = tr(this._hass, "vs_7d");
        const pill = (x) => renderContextPill(x.badge, x.isTrend ? tip7 : "");
        return renderMetricGrid(items, {
            style: this._style,
            sparkFn: svgSparkline,
            ringFn: svgRing,
            pillFn: pill,
            infoFn: (t) => this._infoIcon(t),
            rows,
            prefix: "bm",
            tip7,
        });
    }

    _buildEnergyPanelsHtml(lat, rows) {
        const h = this._hass;
        const isGarmin = this._rawData?.provider === "garmin";
        let out = "";

        const hasHc = lat.hybrid_charge != null || lat.hybrid_charge_wake != null || rows.some((r) => r.hybrid_charge != null);
        if (hasHc) {
            const hc = lat.hybrid_charge, wk = lat.hybrid_charge_wake;
            const drain = (hc != null && wk != null) ? (hc - wk) : null;
            const drainStr = drain != null ? `${drain >= 0 ? "+" : ""}${drain}` : "--";
            const pTitle = isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge");
            const wTitle = isGarmin ? tr(h, "bb_peak") : tr(h, "hc_wake");
            const pTip = isGarmin ? tr(h, "tip_bb") : tr(h, "tip_hc");
            const wTip = isGarmin ? tr(h, "tip_bb_wake") : tr(h, "tip_hc_wake");
            const hcSummaryRight = hc != null
                ? `<span class="det-right"><strong style="color:var(--primary-text-color);">${hc}</strong>${renderContextPill(getMetricBadge(h, "readiness", hc))}${drain != null ? `<span style="color:${themeColor(drain < 0 ? "#f59e0b" : "#10b981", this._style)};">(${drainStr})</span>` : ""}<span>▾</span></span>`
                : `<span class="det-right">-- (${tr(h, "hc_needs_sleep")}) ▾</span>`;
            const hcItems = [
                { k: "hybrid_charge", v: hc != null ? `${hc}` : "--", l: pTitle, ico: "⚡", col: "#10b981", pct: hc || 0, badge: hc != null ? getMetricBadge(h, "readiness", hc) : null, tip: pTip },
                { k: "hybrid_charge_wake", v: wk != null ? `${wk}` : "--", l: wTitle, ico: "🌅", col: "#38bdf8", pct: wk || 0, badge: wk != null ? getMetricBadge(h, "readiness", wk) : null, tip: wTip },
                { k: null, v: drainStr, l: tr(h, "hc_drain"), ico: "📉", col: drain != null && drain < 0 ? "#f59e0b" : "#10b981", pct: Math.min(100, Math.abs(drain || 0) * 2), tip: tr(h, "tip_hc_drain") },
            ];
            out += `<details class="bio-det" id="det-hc" ${this._openHc ? "open" : ""}><summary><span class="det-left">⚡ ${pTitle}${this._infoIcon(pTip)}</span>${hcSummaryRight}</summary><div class="det-body">${this._renderTileGrid(hcItems, rows)}</div></details>`;
        }

        const hasBio = !isGarmin && (lat.biocharge_physical != null || lat.biocharge_mental != null || lat.readiness != null);
        if (hasBio) {
            const physShort = tr(h, "bio_phys").replace(/biocharge\s*/i, "").trim();
            const mentShort = tr(h, "bio_ment").replace(/biocharge\s*/i, "").trim();
            const sumParts = [];
            if (lat.biocharge_physical != null) sumParts.push(`${physShort} ${lat.biocharge_physical}%`);
            if (lat.biocharge_mental != null) sumParts.push(`${mentShort} ${lat.biocharge_mental}%`);
            if (lat.readiness != null) sumParts.push(`${tr(h, "readiness")} ${lat.readiness}`);
            const bioItems = [
                { k: "biocharge_physical", v: lat.biocharge_physical != null ? `${lat.biocharge_physical}%` : null, l: tr(h, "bio_phys"), ico: "🔋", col: "#10b981", pct: lat.biocharge_physical || 0, badge: getMetricBadge(h, "biocharge_physical", lat.biocharge_physical), tip: tr(h, "tip_bio_phys") },
                { k: "biocharge_mental", v: lat.biocharge_mental != null ? `${lat.biocharge_mental}%` : null, l: tr(h, "bio_ment"), ico: "🧠", col: "#a855f7", pct: lat.biocharge_mental || 0, badge: getMetricBadge(h, "biocharge_mental", lat.biocharge_mental), tip: tr(h, "tip_bio_ment") },
                { k: "readiness", v: lat.readiness, l: tr(h, "readiness"), ico: "⚡", col: "#22d3ee", pct: lat.readiness || 0, badge: getMetricBadge(h, "readiness", lat.readiness), tip: tr(h, "tip_readiness") },
            ].filter((x) => x.v != null);
            out += `<details class="bio-det" id="det-bio" ${this._openBio ? "open" : ""}><summary><span class="det-left">🔋 BioCharge${this._infoIcon(tr(h, "tip_bio_phys"))}</span><span class="det-right">${sumParts.join(" • ")} ▾</span></summary><div class="det-body">${this._renderTileGrid(bioItems, rows)}</div></details>`;
        }

        return out;
    }

    _buildSleepDetailHtml(sleepRows, selSleep, includeHypno = true) {
        const h = this._hass;
        if (!selSleep || !selSleep.sleep_total_min) {
            return `<div class="sleep-detail" style="font-size:12px; color:var(--secondary-text-color); text-align:center;">${tr(h, "no_sleep")}</div>`;
        }
        const tot = selSleep.sleep_total_min + (selSleep.sleep_awake_min || 0) || 1;
        const dp = selSleep.sleep_deep_min || 0, lt = selSleep.sleep_light_min || 0, rm = selSleep.sleep_rem_min || 0, wk = selSleep.sleep_awake_min || 0;
        const idx = sleepRows.findIndex((x) => x.date_str === selSleep.date_str);
        const navBtns = sleepRows.length > 1 ? `<button class="snav" id="slp-prev" ${idx <= 0 ? "disabled" : ""}>◀</button><button class="snav" id="slp-next" ${idx >= sleepRows.length - 1 ? "disabled" : ""}>▶</button>` : "";
        const cDp = themeColor("#6366f1", this._style);
        const cLt = themeColor("#38bdf8", this._style);
        const cRm = themeColor("#a855f7", this._style);
        const cWk = themeColor("#f59e0b", this._style);
        const hrCol = themeColor("#f43f5e", this._style);
        const rpCol = themeColor("#22c55e", this._style);
        const hypHtml = selSleep.sleep_hypopnea != null
            ? `<span><i class="dot" style="background:${hrCol}"></i>${tr(h, "hypopnea")}: ${selSleep.sleep_hypopnea} ${tr(h, "hypopnea_unit")}</span>`
            : "";
        const hypnoPanel = includeHypno
            ? `<details class="bio-det" id="det-hypno" style="margin-top:10px; margin-bottom:0;" ${this._openHypno ? "open" : ""}>
            <summary><span class="det-left">🌙 ${tr(h, "sleep_hypno")} (${fmtShortDate(selSleep.date_str)})</span><span class="det-right"><button class="fs-btn" id="hypno-fs-btn" style="padding:1px 7px; font-size:11px;">⤢</button><span>▾</span></span></summary>
            <div class="det-body">
              <div class="tpills" style="margin-bottom:6px;">
                <button class="tpill ${this._showSleepHr ? "on" : ""}" id="hypno-hr-btn" style="color:${hrCol};">${this._showSleepHr ? "✓ " : "+ "}❤️ ${tr(h, "sleep_hr")}</button>
                <button class="tpill ${this._showSleepResp ? "on" : ""}" id="hypno-resp-btn" style="color:${rpCol};">${this._showSleepResp ? "✓ " : "+ "}🫁 ${tr(h, "sleep_resp")}</button>
              </div>
              <div id="hypno-svg-box" style="min-height:90px;">${renderSkeletonHtml(2)}</div>
            </div>
           </details>`
            : "";
        return `<div class="sleep-detail"><div class="sec-h" style="margin-bottom:4px;"><span>${tr(h, "night_of")} ${fmtShortDate(selSleep.date_str)} (${selSleep.sleep_start || "?"} → ${selSleep.sleep_end || "?"})</span><span style="display:flex; align-items:center; gap:6px;"><strong>${fmtHm(selSleep.sleep_total_min)}</strong>${selSleep.sleep_score ? ` • ${tr(h, "score_short")} ${selSleep.sleep_score} ${renderContextPill(getMetricBadge(h, "sleep_score", selSleep.sleep_score))}` : ""} ${navBtns}</span></div><div class="sleep-bar"><div style="width:${(dp / tot) * 100}%; background:${cDp};"></div><div style="width:${(lt / tot) * 100}%; background:${cLt};"></div><div style="width:${(rm / tot) * 100}%; background:${cRm};"></div><div style="width:${(wk / tot) * 100}%; background:${cWk};"></div></div><div class="sleep-leg"><span><i class="dot" style="background:${cDp}"></i>${tr(h, "deep")}: ${fmtHm(dp)}</span><span><i class="dot" style="background:${cLt}"></i>${tr(h, "light")}: ${fmtHm(lt)}</span><span><i class="dot" style="background:${cRm}"></i>${tr(h, "rem")}: ${fmtHm(rm)}</span><span><i class="dot" style="background:${cWk}"></i>${tr(h, "awake")}: ${wk}m</span>${hypHtml}</div>${hypnoPanel}</div>`;
    }

    async _drawHypnoBox(box, selSleep, large = false) {
        if (!box || !selSleep?.date_str) return;
        const det = await this._getSleepDetail(selSleep.date_str);
        renderHypnogramSvg(box, det, selSleep, this._showSleepHr, this._showSleepResp, large, this._style, this._hass);
    }

    _bindInfoButtons(scope) {
        scope.querySelectorAll(".info-btn").forEach((el) => {
            const showTip = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const txt = el.getAttribute("data-tip");
                const box = this.shadowRoot.getElementById("bio-tipbox");
                const txtEl = this.shadowRoot.getElementById("bio-tiptxt");
                if (!box || !txtEl || !txt) return;
                if (box.classList.contains("show") && txtEl.textContent === txt) {
                    box.classList.remove("show");
                } else {
                    txtEl.textContent = txt;
                    box.classList.add("show");
                }
            };
            el.addEventListener("click", showTip);
            el.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") showTip(e);
            });
        });
    }

    _render() {
        const r = this.shadowRoot, st = this._style, h = this._hass;
        r.getElementById("cardRoot").className = `style-${st}`;
        r.querySelectorAll("[data-d]").forEach((b) => b.classList.toggle("active", Number(b.getAttribute("data-d")) === this._days));
        if (!this._rawData) return;

        const c = this._config, lat = this._rawData.bio || {}, rows = this._rawData.days || [];
        const imp = isImperial(h, c.unit_system);
        const isGarmin = this._rawData.provider === "garmin";
        const isXiaomi = this._rawData.provider === "xiaomi";
        const devKind = c.device_icon && c.device_icon !== "auto" ? c.device_icon : inferDeviceKind(this._rawData.device);
        r.getElementById("bio-title").innerHTML = `${renderDeviceSvg(devKind, 30, st === "cyber" || st === "futuristic")}<span>${this._rawData.device}</span>`;

        const stWrap = r.getElementById("bio-stwrap");
        if (c.show_style_switcher && !c.hide_controls) {
            stWrap.innerHTML = `<div style="display:flex; gap:6px; align-items:center;"><select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select><button id="bio-ref" title="${tr(h, "refresh")}">↻</button></div>`;
            stWrap.querySelector("#stSel").addEventListener("change", (e) => { this._style = e.target.value; this._render(); });
            stWrap.querySelector("#bio-ref").addEventListener("click", async (e) => {
                const btn = e.currentTarget;
                if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
                this._sleepDetailCache = {};
                try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
                await this._load();
                if (btn) { btn.disabled = false; btn.textContent = "↻"; }
            });
        } else stWrap.innerHTML = "";

        const archTxt = this._rawData.backfill_done ? `${rows.length} ${tr(h, "days_arch")}` : `${tr(h, "syncing_arch")} (${rows.length})...`;
        r.getElementById("bio-sub").innerHTML = `${this._rawData.brand} • ${archTxt} • ${formatSyncStatus(h, lat.date_str)}`;

        const heroEl = r.getElementById("bio-hero");
        if (st === "cyber" || st === "editorial") {
            const steps = lat.steps ?? 0, goal = lat.step_goal || 8000, pct = Math.min(100, Math.round((steps / goal) * 100));
            const heroVal = lat.hybrid_charge != null ? `${lat.hybrid_charge}` : (lat.readiness != null ? `${lat.readiness}` : `${steps.toLocaleString()}`);
            const heroSub = lat.hybrid_charge != null
                ? (isGarmin ? tr(h, "body_battery") : tr(h, "hybrid_charge"))
                : (lat.readiness != null ? (isGarmin ? tr(h, "tr_readiness") : tr(h, "readiness")) : `${tr(h, "steps")} (${pct}%)`);
            heroEl.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px;"><span style="font-size:11px; color:var(--secondary-text-color); text-transform:uppercase; letter-spacing:0.6px;">${tr(h, "health_rec")} • ${this._rawData.brand}</span>${cyberHeroArc(lat.hybrid_charge ?? lat.readiness ?? pct, heroVal, heroSub, "#22d3ee", st)}</div><div class="cy-div"></div>`;
        } else heroEl.innerHTML = "";

        let nowHtml = "";
        if (c.show_today_activity && (lat.steps != null || lat.calories != null)) {
            const steps = lat.steps ?? 0, goal = lat.step_goal || 8000, pct = Math.min(100, Math.round((steps / goal) * 100));
            const barCol = st === "cyber" ? "linear-gradient(90deg, #10b981, #22d3ee)" : themeColor("#10b981", st);
            const actItems = [
                { k: "steps", v: steps.toLocaleString(), l: tr(h, "steps"), ico: "👟", col: "#10b981", pct, isTrend: true, badge: steps > 0 ? calcDelta7d(rows, "steps", steps, lat.date_str, { higherIsGood: true, isPct: true, minAbs: 2 }) : null },
                { k: "distance_km", v: lat.distance_km != null ? fmtDist(lat.distance_km, imp) : "-", l: tr(h, "dist"), ico: "📍", col: "#38bdf8", pct: Math.min(100, (lat.distance_km || 0) * 10) },
                { k: "calories", v: lat.calories != null ? `${lat.calories} kcal` : "-", l: tr(h, "calories"), ico: "🔥", col: "#f59e0b", pct: Math.min(100, Math.round(((lat.calories || 0) / 500) * 100)) },
                { k: "active_min", v: lat.active_min != null ? `${lat.active_min} min` : "-", l: tr(h, "act_min"), ico: "⏱️", col: "#a855f7", pct: Math.min(100, Math.round(((lat.active_min || 0) / 30) * 100)) },
            ];
            nowHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "act_today")} (${fmtShortDate(lat.date_str)})</span><span>${steps.toLocaleString()} / ${goal.toLocaleString()} (${pct}%)</span></div><div class="prog-bg"><div class="prog-fill" style="width:${pct}%; background:${barCol};"></div></div>${this._renderTileGrid(actItems, rows)}</div>`;
        }

        if (c.show_today_recovery) {
            const skinTempStr = lat.skin_temp_delta != null
                ? (() => {
                    const dv = imp ? Number((lat.skin_temp_delta * 1.8).toFixed(1)) : lat.skin_temp_delta;
                    return `${dv > 0 ? "+" : ""}${dv}${imp ? "°F" : "°C"}`;
                })()
                : null;
            const energyHtml = this._buildEnergyPanelsHtml(lat, rows);
            const recs = [
                { k: "readiness", v: isGarmin ? lat.readiness : null, l: tr(h, "tr_readiness"), ico: "🎯", col: "#22d3ee", pct: lat.readiness || 0, badge: getMetricBadge(h, "readiness", lat.readiness), tip: tr(h, "tip_tr") },
                { k: "skin_temp_delta", v: skinTempStr, l: tr(h, "skin_temp"), ico: "🌡️", col: "#fb7185", pct: 60, tip: tr(h, "tip_skin_temp") },
                { k: null, v: lat.emotion_label, l: tr(h, "emotion"), ico: "😌", col: "#c084fc", pct: 70 },
                { k: "stress_avg", v: lat.stress_current ?? lat.stress_avg, l: lat.stress_current != null ? tr(h, "stress_cur") : tr(h, "stress_avg"), ico: "🌀", col: "#f59e0b", pct: lat.stress_current ?? lat.stress_avg ?? 0, badge: getMetricBadge(h, "stress_avg", lat.stress_current ?? lat.stress_avg), tip: tr(h, "tip_stress") },
                { k: "stress_max", v: lat.stress_max != null ? `${lat.stress_min ?? "-"} / ${lat.stress_max}` : null, l: tr(h, "stress_mm"), ico: "📈", col: "#f97316", pct: lat.stress_max || 0, tip: tr(h, "tip_stress") },
                { k: "hrv_avg", v: lat.hrv_avg != null ? `${lat.hrv_avg} ms` : null, l: tr(h, "hrv_avg"), ico: "〰️", col: "#10b981", pct: Math.min(100, lat.hrv_avg || 0), isTrend: true, badge: calcDelta7d(rows, "hrv_avg", lat.hrv_avg, lat.date_str, { higherIsGood: true, isPct: true, minAbs: 2 }), tip: tr(h, "tip_hrv") },
                { k: "hrv_last", v: lat.hrv_last != null ? `${lat.hrv_last} ms` : null, l: tr(h, "hrv_last"), ico: "💓", col: "#34d399", pct: Math.min(100, lat.hrv_last || 0), tip: tr(h, "tip_hrv") },
                { k: "resting_hr", v: lat.resting_hr != null ? `${lat.resting_hr} bpm` : null, l: tr(h, "rhr"), ico: "❤️", col: "#ef4444", pct: Math.min(100, lat.resting_hr || 0), isTrend: true, badge: calcDelta7d(rows, "resting_hr", lat.resting_hr, lat.date_str, { higherIsGood: false, isPct: false, unit: "bpm", minAbs: 1 }), tip: tr(h, "tip_rhr") },
                { k: "lactate_hr", v: lat.lactate_hr != null ? `${lat.lactate_hr} bpm` : null, l: tr(h, "lactate"), ico: "🔥", col: "#f43f5e", pct: 85 },
                { k: "pai_total", v: lat.pai_total, l: isXiaomi ? tr(h, "vitality") : tr(h, "pai"), ico: "🛡️", col: "#ec4899", pct: Math.min(100, lat.pai_total || 0), badge: getMetricBadge(h, "pai_total", lat.pai_total), tip: isXiaomi ? tr(h, "tip_vitality") : tr(h, "tip_pai") },
                { k: "spo2", v: lat.spo2 != null ? `${lat.spo2}%` : null, l: tr(h, "spo2"), ico: "🫁", col: "#14b8a6", pct: lat.spo2 || 0, badge: getMetricBadge(h, "spo2", lat.spo2), tip: tr(h, "tip_spo2") },
            ].filter((x) => x.v != null);
            if (energyHtml || recs.length) {
                const tipHtml = `<div class="tip-box" id="bio-tipbox"><span id="bio-tiptxt"></span><button id="bio-tipx" style="padding:1px 7px; font-size:11px; flex-shrink:0;">✕</button></div>`;
                nowHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "health_rec")}</span></div>${tipHtml}${energyHtml}${recs.length ? this._renderTileGrid(recs, rows) : ""}</div>`;
            }
        }
        const nowEl = r.getElementById("bio-now");
        nowEl.innerHTML = nowHtml;
        this._bindInfoButtons(nowEl);
        nowEl.querySelector("#bio-tipx")?.addEventListener("click", () => {
            nowEl.querySelector("#bio-tipbox")?.classList.remove("show");
        });
        nowEl.querySelector("#det-hc")?.addEventListener("toggle", (e) => { this._openHc = e.target.open; });
        nowEl.querySelector("#det-bio")?.addEventListener("toggle", (e) => { this._openBio = e.target.open; });

        const showAnyHist = c.show_steps_chart || c.show_sleep_chart || c.show_trends_chart;
        r.getElementById("hist-hdr").style.display = showAnyHist ? "flex" : "none";
        const tabsEl = r.querySelector("#hist-hdr .tabs");
        if (tabsEl) tabsEl.style.display = c.hide_controls ? "none" : "flex";
        const histEl = r.getElementById("bio-hist");
        let histHtml = "";

        const hasSteps = c.show_steps_chart && rows.some((x) => x.steps != null);
        if (hasSteps) {
            const avgSteps = Math.round(rows.reduce((a, b) => a + (b.steps || 0), 0) / Math.max(1, rows.length));
            histHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "steps_hist")}</span><span style="display:flex; align-items:center; gap:8px;"><span>${tr(h, "avg_lbl")}: ${avgSteps.toLocaleString()}</span><button class="fs-btn" id="steps-fs-btn">⤢</button></span></div><div id="steps-svg-box"></div></div>`;
        }

        const sleepRows = rows.filter((x) => (x.sleep_total_min || 0) > 0);
        const selSleep = (() => {
            if (!this._selectedSleepDate || !sleepRows.some((x) => x.date_str === this._selectedSleepDate)) {
                this._selectedSleepDate = sleepRows.length ? sleepRows[sleepRows.length - 1].date_str : null;
            }
            return sleepRows.find((x) => x.date_str === this._selectedSleepDate) || (lat.sleep_total_min ? lat : null);
        })();
        if (c.show_sleep_chart) {
            const avgSlp = sleepRows.length ? sleepRows.reduce((a, b) => a + b.sleep_total_min, 0) / sleepRows.length : 0;
            histHtml += `<div class="sec"><div class="sec-h"><span>${this._sleepTab === "regularity" ? tr(h, "sleep_reg") : tr(h, "sleep_hist")}</span><span style="display:flex; align-items:center; gap:6px;"><button class="snav ${this._sleepTab === "duration" ? "active" : ""}" id="slp-tab-dur">${tr(h, "dur_tab")}</button><button class="snav ${this._sleepTab === "regularity" ? "active" : ""}" id="slp-tab-reg">${tr(h, "reg_tab")}</button><span>${sleepRows.length ? fmtHm(avgSlp) : "-"}</span><button class="fs-btn" id="sleep-fs-btn">⤢</button></span></div><div id="sleep-svg-box"></div>${this._buildSleepDetailHtml(sleepRows, selSleep, true)}</div>`;
        }

        const metas = this._metas();
        if (c.show_trends_chart) {
            const avail = metas.filter((m) => rows.some((x) => x[m.key] != null));
            if (avail.length) {
                histHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "trends_title")}</span><button class="fs-btn" id="bio-fs-btn">⤢</button></div><div class="tpills">${avail.map((m) => `<button class="tpill ${this._activeTrends.has(m.key) ? "on" : ""}" data-bk="${m.key}" style="color:${themeColor(m.color, st)};">${this._activeTrends.has(m.key) ? "✓ " : "+ "}${m.label}</button>`).join("")}</div><div id="bio-trend-chart"></div></div>`;
            }
        }

        histEl.innerHTML = histHtml;
        if (hasSteps) {
            renderStepsSvg(histEl.querySelector("#steps-svg-box"), rows, false, st, h, imp);
            histEl.querySelector("#steps-fs-btn")?.addEventListener("click", () => this._openStepsModal(rows, imp));
        }
        if (c.show_sleep_chart) {
            const slpBox = histEl.querySelector("#sleep-svg-box");
            if (this._sleepTab === "regularity") {
                renderSleepRegularitySvg(slpBox, rows, this._selectedSleepDate, (ds) => { this._selectedSleepDate = ds; this._render(); }, false, st);
            } else {
                renderSleepSvg(slpBox, rows, this._selectedSleepDate, (ds) => { this._selectedSleepDate = ds; this._render(); }, false, st, h);
            }
            histEl.querySelector("#slp-tab-dur")?.addEventListener("click", () => { this._sleepTab = "duration"; this._render(); });
            histEl.querySelector("#slp-tab-reg")?.addEventListener("click", () => { this._sleepTab = "regularity"; this._render(); });
            histEl.querySelector("#sleep-fs-btn")?.addEventListener("click", () => this._openSleepModal(rows, sleepRows, lat));
            histEl.querySelector("#slp-prev")?.addEventListener("click", () => {
                const idx = sleepRows.findIndex((x) => x.date_str === this._selectedSleepDate);
                if (idx > 0) { this._selectedSleepDate = sleepRows[idx - 1].date_str; this._render(); }
            });
            histEl.querySelector("#slp-next")?.addEventListener("click", () => {
                const idx = sleepRows.findIndex((x) => x.date_str === this._selectedSleepDate);
                if (idx >= 0 && idx + 1 < sleepRows.length) { this._selectedSleepDate = sleepRows[idx + 1].date_str; this._render(); }
            });

            const detHypno = histEl.querySelector("#det-hypno");
            const hypnoBox = histEl.querySelector("#hypno-svg-box");
            if (detHypno && hypnoBox && selSleep) {
                if (this._openHypno) this._drawHypnoBox(hypnoBox, selSleep, false);
                detHypno.addEventListener("toggle", (e) => {
                    this._openHypno = e.target.open;
                    if (this._openHypno) this._drawHypnoBox(hypnoBox, selSleep, false);
                });
                histEl.querySelector("#hypno-hr-btn")?.addEventListener("click", () => {
                    this._showSleepHr = !this._showSleepHr;
                    this._openHypno = true;
                    this._render();
                });
                histEl.querySelector("#hypno-resp-btn")?.addEventListener("click", () => {
                    this._showSleepResp = !this._showSleepResp;
                    this._openHypno = true;
                    this._render();
                });
                histEl.querySelector("#hypno-fs-btn")?.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this._openHypnoModal(selSleep);
                });
            }
        }
        if (c.show_trends_chart) {
            const chartBox = histEl.querySelector("#bio-trend-chart");
            if (chartBox) {
                renderMultiTrendSvg(chartBox, rows, metas, this._activeTrends, "date_str", fmtShortDate, false, st, tr(h, "no_hist"));
                histEl.querySelectorAll("[data-bk]").forEach((btn) => btn.addEventListener("click", () => {
                    const k = btn.getAttribute("data-bk");
                    if (this._activeTrends.has(k) && this._activeTrends.size > 1) this._activeTrends.delete(k);
                    else this._activeTrends.add(k);
                    this._render();
                }));
                histEl.querySelector("#bio-fs-btn")?.addEventListener("click", () => this._openTrendsModal(rows));
            }
        }
    }

    _openStepsModal(rows, imp = false) {
        const h = this._hass, { box, close } = openWearableSyncModal(this._style);
        box.innerHTML = `<div class="zm-head"><strong style="font-size:15px;">${tr(h, "steps_hist")} (${rows.length})</strong><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body" id="zm-s"></div>`;
        box.querySelector("#zm-x").addEventListener("click", close);
        renderStepsSvg(box.querySelector("#zm-s"), rows, true, this._style, h, imp);
    }

    _openSleepModal(rows, sleepRows, lat) {
        const h = this._hass, { box, close } = openWearableSyncModal(this._style);
        const avgSlp = sleepRows.length ? sleepRows.reduce((a, b) => a + b.sleep_total_min, 0) / sleepRows.length : 0;
        const renderInside = () => {
            const selSleep = sleepRows.find((x) => x.date_str === this._selectedSleepDate) || (lat.sleep_total_min ? lat : null);
            box.innerHTML = `<div class="zm-head"><div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;"><strong style="font-size:15px;">${this._sleepTab === "regularity" ? tr(h, "sleep_reg") : tr(h, "sleep_hist")} • ${tr(h, "avg_lbl")}: ${sleepRows.length ? fmtHm(avgSlp) : "-"}</strong><button class="zm-pill ${this._sleepTab === "duration" ? "on" : ""}" id="zm-sdur">${tr(h, "dur_tab")}</button><button class="zm-pill ${this._sleepTab === "regularity" ? "on" : ""}" id="zm-sreg">${tr(h, "reg_tab")}</button></div><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body" id="zm-slp"></div>${this._buildSleepDetailHtml(sleepRows, selSleep, false)}`;
            box.querySelector("#zm-x").addEventListener("click", close);
            box.querySelector("#zm-sdur").addEventListener("click", () => { this._sleepTab = "duration"; renderInside(); this._render(); });
            box.querySelector("#zm-sreg").addEventListener("click", () => { this._sleepTab = "regularity"; renderInside(); this._render(); });
            if (this._sleepTab === "regularity") {
                renderSleepRegularitySvg(box.querySelector("#zm-slp"), rows, this._selectedSleepDate, (ds) => { this._selectedSleepDate = ds; renderInside(); this._render(); }, true, this._style);
            } else {
                renderSleepSvg(box.querySelector("#zm-slp"), rows, this._selectedSleepDate, (ds) => { this._selectedSleepDate = ds; renderInside(); this._render(); }, true, this._style, h);
            }
            box.querySelector("#slp-prev")?.addEventListener("click", () => {
                const idx = sleepRows.findIndex((x) => x.date_str === this._selectedSleepDate);
                if (idx > 0) { this._selectedSleepDate = sleepRows[idx - 1].date_str; renderInside(); this._render(); }
            });
            box.querySelector("#slp-next")?.addEventListener("click", () => {
                const idx = sleepRows.findIndex((x) => x.date_str === this._selectedSleepDate);
                if (idx >= 0 && idx + 1 < sleepRows.length) { this._selectedSleepDate = sleepRows[idx + 1].date_str; renderInside(); this._render(); }
            });
        };
        renderInside();
    }

    _openHypnoModal(selSleep) {
        if (!selSleep) return;
        const h = this._hass, { box, close } = openWearableSyncModal(this._style);
        const hrCol = themeColor("#f43f5e", this._style), rpCol = themeColor("#22c55e", this._style);
        const renderInside = () => {
            box.innerHTML = `<div class="zm-head"><div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;"><strong style="font-size:15px;">🌙 ${fmtShortDate(selSleep.date_str)} (${selSleep.sleep_start || "?"} → ${selSleep.sleep_end || "?"})</strong><button class="zm-pill ${this._showSleepHr ? "on" : ""}" id="zm-hhr" style="color:${hrCol};">${this._showSleepHr ? "✓ " : "+ "}❤️ ${tr(h, "sleep_hr")}</button><button class="zm-pill ${this._showSleepResp ? "on" : ""}" id="zm-hrp" style="color:${rpCol};">${this._showSleepResp ? "✓ " : "+ "}🫁 ${tr(h, "sleep_resp")}</button></div><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body" id="zm-hypno">${renderSkeletonHtml(2)}</div>`;
            box.querySelector("#zm-x").addEventListener("click", close);
            box.querySelector("#zm-hhr").addEventListener("click", () => { this._showSleepHr = !this._showSleepHr; renderInside(); this._render(); });
            box.querySelector("#zm-hrp").addEventListener("click", () => { this._showSleepResp = !this._showSleepResp; renderInside(); this._render(); });
            this._drawHypnoBox(box.querySelector("#zm-hypno"), selSleep, true);
        };
        renderInside();
    }

    _openTrendsModal(rows) {
        const h = this._hass, metas = this._metas(), avail = metas.filter((m) => rows.some((x) => x[m.key] != null));
        const { box, close } = openWearableSyncModal(this._style);
        const renderInside = () => {
            box.innerHTML = `<div class="zm-head"><div style="display:flex; flex-wrap:wrap; gap:6px; flex:1 1 auto;">${avail.map((m) => `<button class="zm-pill ${this._activeTrends.has(m.key) ? "on" : ""}" data-mk="${m.key}" style="color:${themeColor(m.color, this._style)};">${this._activeTrends.has(m.key) ? "✓ " : "+ "}${m.label}</button>`).join("")}</div><button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body" id="zm-chart"></div>`;
            box.querySelector("#zm-x").addEventListener("click", close);
            renderMultiTrendSvg(box.querySelector("#zm-chart"), rows, metas, this._activeTrends, "date_str", fmtShortDate, true, this._style, tr(h, "no_hist"));
            box.querySelectorAll("[data-mk]").forEach((b) => b.addEventListener("click", () => {
                const k = b.getAttribute("data-mk");
                if (this._activeTrends.has(k) && this._activeTrends.size > 1) this._activeTrends.delete(k);
                else this._activeTrends.add(k);
                renderInside(); this._render();
            }));
        };
        renderInside();
    }
}

class WearableSyncBiometricsCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_BIO_CFG };
        this._rendered = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._accLoaded = false;
            this._render();
        }
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...DEFAULT_BIO_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        const toggles = [
            ["show_style_switcher", tr(h, "show_switcher")], ["show_today_activity", tr(h, "act_today")],
            ["hide_controls", tr(h, "hide_controls")],
            ["show_today_recovery", tr(h, "health_rec")], ["show_steps_chart", tr(h, "steps_hist")],
            ["show_sleep_chart", tr(h, "sleep_hist")], ["show_trends_chart", tr(h, "trends_title")],
        ];
        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "device_icon")}</label><select id="device_icon">${DEVICE_ICON_OPTIONS.map(([k, l]) => `<option value="${k}" ${c.device_icon === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "hist_charts")}</label><select id="default_days">${[[7, tr(h, "d7")], [30, tr(h, "d30")], [90, tr(h, "d90")], [365, tr(h, "y1")]].map(([v, l]) => `<option value="${v}" ${Number(c.default_days) === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        ${toggles.map(([k, l]) => `<label class="row" style="cursor:pointer;"><span>${l}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("")}
      </div>`;
        ["account", "theme_style", "device_icon", "unit_system"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => this._emit({ ...this._config, [id]: e.target.value })));
        this.shadowRoot.getElementById("default_days").addEventListener("change", (e) => this._emit({ ...this._config, default_days: Number(e.target.value) }));
        this.shadowRoot.querySelectorAll("input[data-k]").forEach((cb) => cb.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-k")]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-biometrics-card-editor")) customElements.define("wearablesync-biometrics-card-editor", WearableSyncBiometricsCardEditor);
if (!customElements.get("wearablesync-biometrics-card")) customElements.define("wearablesync-biometrics-card", WearableSyncBiometricsCard);
})();

(() => {
const DEFAULT_BODY_CFG = {
    account: "",
    theme_style: "cyber",
    unit_system: "auto",
    default_period: "365",
    show_style_switcher: true,
    hide_controls: false,
    show_bmi_bar: true,
    show_metrics_grid: true,
    show_weight_chart: true,
    show_compare_chart: true,
    show_history_table: true,
};

class WearableSyncBodyCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_BODY_CFG };
        this._style = "cyber";
        this._period = "365";
        this._data = null;
        this._activeTrends = new Set(["weight", "fat_rate", "muscle_rate"]);
        this._loaded = false;
    }

    static getConfigElement() { return document.createElement("wearablesync-body-card-editor"); }
    static getStubConfig() { return { ...DEFAULT_BODY_CFG }; }

    setConfig(config) {
        const prev = this._config || {};
        this._config = { ...DEFAULT_BODY_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (prev.default_period !== this._config.default_period) this._period = String(this._config.default_period || "365");
        if (this._loaded) {
            if ((prev.account || "") !== (this._config.account || "")) this._load();
            else if (this._data) this._render();
        }
    }

    getCardSize() { return 10; }

    set hass(hass) {
        this._hass = hass;
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this._period = String(this._config.default_period || "365");
            this._renderShell();
            this._load();
        }
    }

    _metas(imp = false) {
        const h = this._hass;
        const wu = imp ? "lb" : "kg";
        const f1 = (v) => Number(v).toFixed(1);
        return [
            { key: "weight", label: `${tr(h, "weight_col")} (${wu})`, color: "#38bdf8", fmt: (v) => `${f1(v)} ${wu}` },
            { key: "fat_rate", label: `${tr(h, "fat")} (%)`, color: "#f97316", fmt: (v) => `${f1(v)}%` },
            { key: "muscle_rate", label: `${tr(h, "muscle")} (%)`, color: "#10b981", fmt: (v) => `${f1(v)}%` },
            { key: "skeletal_muscle", label: `${tr(h, "skel_m")} (${wu})`, color: "#22c55e", fmt: (v) => `${f1(v)} ${wu}` },
            { key: "body_water_rate", label: `${tr(h, "water")} (%)`, color: "#06b6d4", fmt: (v) => `${f1(v)}%` },
            { key: "bmi", label: "BMI", color: "#eab308", fmt: (v) => `${f1(v)}` },
            { key: "visceral_fat", label: tr(h, "visc_fat"), color: "#ef4444", fmt: (v) => `${Math.round(Number(v) * 10) / 10}` },
            { key: "body_score", label: tr(h, "score"), color: "#a855f7", fmt: (v) => `${Math.round(v)}` },
        ];
    }

    _renderShell() {
        const h = this._hass;
        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CARD_THEME_CSS}
        .top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
        .title { font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 7px; }
        .sub { font-size: 11px; color: var(--secondary-text-color); }
        .hist-hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin: 14px 0 10px; padding-top: 10px; border-top: 1px solid var(--divider-color); }
        .hist-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; color: var(--secondary-text-color); }
        .tabs { display: flex; gap: 6px; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 999px; padding: 5px 10px; font-size: 12px; cursor: pointer; }
        select { border-radius: 8px; }
        button.active { border-color: #38bdf8; color: #38bdf8; font-weight: 700; }
        .hero { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 10px; }
        .wbig { font-size: 36px; font-weight: 700; line-height: 1; }
        .sec { background: var(--secondary-background-color); border-radius: 12px; padding: 12px; margin-bottom: 12px; }
        .sec-h { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
        .bmi-bar { position: relative; height: 10px; border-radius: 99px; display: flex; overflow: visible; margin: 12px 0 6px; }
        .bmi-ptr { position: absolute; top: -4px; width: 4px; height: 18px; background: #fff; border-radius: 2px; box-shadow: 0 0 4px #000; transform: translateX(-50%); }
        .bmi-lbls { display: flex; justify-content: space-between; font-size: 10px; color: var(--secondary-text-color); }
        .tpills { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
        .tpill { padding: 4px 9px; font-size: 11px; opacity: 0.45; }
        .tpill.on { opacity: 1; border-color: currentColor; font-weight: 600; }
        .fs-btn { padding: 3px 9px; font-size: 12px; border-radius: 999px; }
        .tbl { max-height: 240px; overflow: auto; -webkit-overflow-scrolling: touch; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 5px 6px; border-bottom: 1px solid var(--divider-color); text-align: left; }
        .g-zepp { display: grid; grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); gap: 8px; text-align: center; }
        .p-zepp { background: rgba(148,163,184,0.09); border-radius: 10px; padding: 8px 6px; }
        .p-zepp .v { font-size: 16px; font-weight: 700; }
        .p-zepp .l { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; }
        .g-mush { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
        .p-mush { display: flex; align-items: center; gap: 9px; background: rgba(148,163,184,0.09); border-radius: 16px; padding: 8px 10px; }
        .m-ico { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; flex-shrink: 0; }
        .p-mush .v { font-size: 15px; font-weight: 700; line-height: 1.1; }
        .p-mush .l { font-size: 11px; color: var(--secondary-text-color); }
        .g-tech { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 7px; }
        .p-tech { background: rgba(2,6,23,0.65); border: 1px solid rgba(56,189,248,0.28); border-left: 3px solid #38bdf8; border-radius: 4px; padding: 7px 9px; }
        .p-tech .th { display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; letter-spacing: 0.5px; }
        .p-tech .v { font-size: 17px; font-weight: 700; margin: 3px 0; color: #f8fafc; }
        .p-tech .tb { height: 3px; background: rgba(148,163,184,0.2); }
        .p-tech .tb div { height: 100%; }
        .g-fut { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; }
        .p-fut { display: flex; align-items: center; gap: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(148,163,184,0.22); border-radius: 16px; padding: 8px 10px; }
        .p-fut .v { font-size: 16px; font-weight: 700; color: #f8fafc; }
        .p-fut .l { font-size: 10px; color: #cbd5e1; text-transform: uppercase; }
        .g-cyber { display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 8px; }
        .p-cyber { background: linear-gradient(170deg, rgba(15,23,42,0.92), rgba(10,18,34,0.96)); border: 1px solid; border-radius: 13px; padding: 8px 10px; display: flex; flex-direction: column; gap: 4px; }
        .p-cyber .ct { display: flex; justify-content: space-between; font-size: 10px; color: #cbd5e1; }
        .p-cyber .v { font-size: 18px; font-weight: 800; color: #f8fafc; }
        @media (max-width: 480px) {
        th, td { padding: 5px 4px; font-size: 11px; white-space: nowrap; }
        .g-cyber, .g-tech { grid-template-columns: repeat(2, 1fr); }
        }
      </style>
      <ha-card id="cardRoot">
        <div class="top">
          <div><div class="title" id="bd-title"></div><div class="sub" id="bd-sub">${tr(h, "loading")}</div></div>
          <div id="bd-stwrap"></div>
        </div>
        <div id="bd-now">${renderSkeletonHtml(3)}</div>
        <div class="hist-hdr" id="bd-hist-hdr">
          <span class="hist-title">${tr(h, "hist_charts")}</span>
          <div class="tabs"><button data-p="30">${tr(h, "d30")}</button><button data-p="90">${tr(h, "d90")}</button><button data-p="365">${tr(h, "y1")}</button><button data-p="all">${tr(h, "all")}</button></div>
        </div>
        <div id="bd-hist"></div>
      </ha-card>`;

        this.shadowRoot.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { this._period = b.getAttribute("data-p"); this._render(); }));
    }

    async _load() {
        const acc = this._config.account || "";
        try {
            this._data = await this._hass.callApi("GET", withAccount("wearablesync/body", acc));
            this._render();
        } catch (e) { console.error("Errore WearableSyncBodyCard:", e); showCardError(this.shadowRoot.getElementById("bd-now"), this._hass, e, () => this._load()); }
    }

    _render() {
        const r = this.shadowRoot, st = this._style, h = this._hass;
        r.getElementById("cardRoot").className = `style-${st}`;
        r.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-p") === this._period));
        if (!this._data) return;

        const scaleTitle = this._data.scale_name || tr(h, "body_title");
        const brandStr = this._data.brand ? `${this._data.brand} • ` : "";
        r.getElementById("bd-title").innerHTML = `${renderDeviceSvg("scale", 28, st === "cyber" || st === "futuristic")}<span>${scaleTitle}</span>`;
        const stWrap = r.getElementById("bd-stwrap");
        if (this._config.show_style_switcher && !this._config.hide_controls) {
            stWrap.innerHTML = `<div style="display:flex; gap:6px; align-items:center;"><select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select><button id="bd-ref" title="${tr(h, "refresh")}">↻</button></div>`;
            stWrap.querySelector("#stSel").addEventListener("change", (e) => { this._style = e.target.value; this._render(); });
            stWrap.querySelector("#bd-ref").addEventListener("click", async (e) => {
                const btn = e.currentTarget;
                if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
                try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
                await this._load();
                if (btn) { btn.disabled = false; btn.textContent = "↻"; }
            });
        } else stWrap.innerHTML = "";

        const c = this._config, allRecs = this._data.records || [], lat = this._data.latest || {}, prev = this._data.previous || {};
        r.getElementById("bd-sub").textContent = lat.date_str ? `${brandStr}${tr(h, "last_weigh")}: ${lat.date_str} • ${allRecs.length} ${tr(h, "weigh_cnt")}` : `${brandStr}${tr(h, "no_scale")}`;

        const nowEl = r.getElementById("bd-now"), histEl = r.getElementById("bd-hist");
        if (!lat.weight) {
            nowEl.innerHTML = `<div class="sec" style="text-align:center;">${tr(h, "no_scale")}</div>`;
            histEl.innerHTML = "";
            r.getElementById("bd-hist-hdr").style.display = "none";
            return;
        }
        const imp = isImperial(h, this._config.unit_system);
        const f1 = (v) => Number(v).toFixed(1);

        const diff = prev.weight ? (lat.weight - prev.weight) : null;
        const diffStr = diff != null ? `${diff > 0 ? "+" : ""}${imp ? (diff * 2.20462).toFixed(1) + " lb" : diff.toFixed(1) + " kg"}` : "";
        const diffCol = diff == null ? "" : diff > 0 ? "#f59e0b" : "#10b981";
        const validScore = lat.body_score != null && Number(lat.body_score) > 0;
        const heroWeightStr = imp ? (lat.weight * 2.20462).toFixed(1) : f1(lat.weight);

        const heroCol = themeColor("#22d3ee", st);
        const heroSh = st === "cyber" ? "text-shadow:0 0 12px rgba(34,211,238,0.55);" : "";
        let nowHtml = (st === "cyber" || st === "editorial")
            ? `<div class="hero"><div><span class="wbig" style="color:${st === "editorial" ? "var(--primary-text-color)" : heroCol}; ${heroSh}">${heroWeightStr}</span> <span style="font-size:15px; color:var(--secondary-text-color);">${imp ? "lb" : "kg"}</span> ${diffStr ? `<span style="margin-left:8px; font-size:13px; font-weight:700; color:${themeColor(diffCol, st)};">${diffStr}</span>` : ""}</div>${validScore ? cyberHeroArc(lat.body_score, String(Math.round(lat.body_score)), tr(h, "score"), "#a855f7", st) : ""}</div>`
            : `<div class="hero"><div><span class="wbig">${heroWeightStr}</span> <span style="font-size:15px; color:var(--secondary-text-color);">${imp ? "lb" : "kg"}</span> ${diffStr ? `<span style="margin-left:8px; font-size:13px; font-weight:600; color:${diffCol};">${diffStr}</span>` : ""}</div>${validScore ? `<div style="text-align:right;"><div style="font-size:20px; font-weight:700;">${Math.round(lat.body_score)}</div><div style="font-size:11px; color:var(--secondary-text-color);">${tr(h, "score")}</div></div>` : ""}</div>`;

        if (c.show_bmi_bar && lat.bmi != null) {
            const bmi = Number(lat.bmi), posPct = Math.max(2, Math.min(98, ((bmi - 15) / 20) * 100));
            const cat = bmi < 18.5 ? tr(h, "underw") : bmi < 25 ? tr(h, "normal") : bmi < 30 ? tr(h, "overw") : tr(h, "obese");
            nowHtml += `<div class="sec"><div class="sec-h"><span>BMI: ${bmi.toFixed(1)} (${cat})</span>${lat.stand_body_weight ? `<span>${tr(h, "ideal_w")}: ${fmtWeight(lat.stand_body_weight, imp)}</span>` : ""}</div><div class="bmi-bar" style="${st === "cyber" ? "box-shadow:0 0 8px rgba(56,189,248,0.3);" : ""}"><div style="width:17.5%; background:#38bdf8; border-radius:99px 0 0 99px;"></div><div style="width:32.5%; background:#10b981;"></div><div style="width:25%; background:#f59e0b;"></div><div style="width:25%; background:#ef4444; border-radius:0 99px 99px 0;"></div><div class="bmi-ptr" style="left:${posPct}%;"></div></div><div class="bmi-lbls"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>35</span></div></div>`;
        }

        if (c.show_metrics_grid) {
            const last14 = allRecs.slice(-14);
            const mList = [
                { k: "fat_rate", v: lat.fat_rate != null ? `${f1(lat.fat_rate)}%` : null, l: tr(h, "fat"), ico: "🔥", col: "#f97316", pct: lat.fat_rate || 25 },
                { k: "muscle_rate", v: lat.muscle_rate != null ? `${f1(lat.muscle_rate)}%` : null, l: tr(h, "muscle"), ico: "💪", col: "#10b981", pct: lat.muscle_rate || 50 },
                { k: "skeletal_muscle", v: lat.skeletal_muscle != null ? fmtWeight(lat.skeletal_muscle, imp) : null, l: tr(h, "skel_m"), ico: "🦴", col: "#22c55e", pct: 65 },
                { k: "body_water_rate", v: lat.body_water_rate != null ? `${f1(lat.body_water_rate)}%` : null, l: tr(h, "water"), ico: "💧", col: "#06b6d4", pct: lat.body_water_rate || 50 },
                { k: "visceral_fat", v: lat.visceral_fat != null ? `${Math.round(Number(lat.visceral_fat) * 10) / 10}` : null, l: tr(h, "visc_fat"), ico: "🫀", col: "#ef4444", pct: Math.min(100, (lat.visceral_fat || 0) * 4), badge: getMetricBadge(h, "visceral_fat", lat.visceral_fat) },
                { k: "subcutaneous_fat", v: lat.subcutaneous_fat != null ? `${f1(lat.subcutaneous_fat)}%` : null, l: tr(h, "sub_fat"), ico: "📊", col: "#f59e0b", pct: lat.subcutaneous_fat || 20 },
                { k: "bone_mass", v: lat.bone_mass != null ? fmtWeight(lat.bone_mass, imp) : null, l: tr(h, "bone"), ico: "🦴", col: "#94a3b8", pct: 60 },
                { k: "protein_ratio", v: lat.protein_ratio != null ? `${f1(lat.protein_ratio)}%` : null, l: tr(h, "protein"), ico: "🥩", col: "#ec4899", pct: (lat.protein_ratio || 16) * 4 },
                { k: "metabolism", v: lat.metabolism != null ? `${Math.round(lat.metabolism)} kcal` : null, l: tr(h, "bmr"), ico: "⚡", col: "#38bdf8", pct: 70 },
                { k: "muscle_age", v: lat.muscle_age != null ? `${Math.round(lat.muscle_age)} ${tr(h, "years_u")}` : null, l: tr(h, "body_age"), ico: "🧬", col: "#a855f7", pct: 60 },
            ].filter((x) => x.v != null);
            if (mList.length) {
                const gHtml = renderMetricGrid(mList, {
                    style: st,
                    sparkFn: svgSparkline,
                    ringFn: svgRing,
                    pillFn: (x) => renderContextPill(x.badge),
                    rows: last14,
                    prefix: "bd",
                });
                nowHtml += `<div class="sec">${gHtml}</div>`;
            }
        }
        nowEl.innerHTML = nowHtml;

        let recs = allRecs;
        if (this._period !== "all") {
            const cutSec = Math.floor(Date.now() / 1000) - Number(this._period) * 86400;
            recs = allRecs.filter((x) => (x.generated_time || 0) >= cutSec);
        }
        const convRecs = imp ? recs.map((x) => ({
            ...x,
            weight: x.weight != null ? Number((x.weight * 2.20462).toFixed(1)) : null,
            skeletal_muscle: x.skeletal_muscle != null ? Number((x.skeletal_muscle * 2.20462).toFixed(1)) : null,
        })) : recs;

        const showAnyHist = c.show_weight_chart || c.show_compare_chart || c.show_history_table;
        r.getElementById("bd-hist-hdr").style.display = showAnyHist ? "flex" : "none";
        const tabsEl = r.querySelector("#bd-hist-hdr .tabs");
        if (tabsEl) tabsEl.style.display = c.hide_controls ? "none" : "flex";

        const metas = this._metas(imp);
        const wu = imp ? "lb" : "kg";
        let histHtml = "";
        if (c.show_weight_chart && convRecs.length) {
            histHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "w_trend")}</span><span style="display:flex; align-items:center; gap:8px;"><span>${convRecs.length} ${tr(h, "weigh_cnt")}</span><button class="fs-btn" id="bd-wfs-btn">⤢</button></span></div><div id="bd-wchart"></div></div>`;
        }
        if (c.show_compare_chart && convRecs.length) {
            const avail = metas.filter((m) => convRecs.some((x) => x[m.key] != null));
            histHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "comp_trend")}</span><button class="fs-btn" id="bd-fs-btn">⤢</button></div><div class="tpills">${avail.map((m) => `<button class="tpill ${this._activeTrends.has(m.key) ? "on" : ""}" data-wk="${m.key}" style="color:${m.color};">${this._activeTrends.has(m.key) ? "✓ " : "+ "}${m.label}</button>`).join("")}</div><div id="bd-cchart"></div></div>`;
        }
        if (c.show_history_table && convRecs.length) {
            const rev = [...convRecs].reverse().slice(0, 60);
            histHtml += `<div class="sec"><div class="sec-h"><span>${tr(h, "weigh_hist")}</span></div><div class="tbl"><table><tr><th>${tr(h, "date_col")}</th><th>${tr(h, "weight_col")} (${wu})</th><th>${tr(h, "fat_col")}</th><th>${tr(h, "musc_col")}</th><th>${tr(h, "water_col")}</th><th>BMI</th></tr>${rev.map((x) => `<tr><td>${x.short_date}</td><td><strong>${x.weight != null ? f1(x.weight) : "-"}</strong></td><td>${x.fat_rate != null ? f1(x.fat_rate) + "%" : "-"}</td><td>${x.muscle_rate != null ? f1(x.muscle_rate) + "%" : "-"}</td><td>${x.body_water_rate != null ? f1(x.body_water_rate) + "%" : "-"}</td><td>${x.bmi != null ? f1(x.bmi) : "-"}</td></tr>`).join("")}</table></div></div>`;
        }
        histEl.innerHTML = histHtml;

        if (c.show_weight_chart && convRecs.length) {
            renderMultiTrendSvg(histEl.querySelector("#bd-wchart"), convRecs, metas, new Set(["weight"]), "short_date", (s) => s || "", false, st, tr(h, "no_hist"));
            histEl.querySelector("#bd-wfs-btn")?.addEventListener("click", () => this._openModal(convRecs, new Set(["weight"]), true, imp));
        }
        if (c.show_compare_chart && convRecs.length) {
            renderMultiTrendSvg(histEl.querySelector("#bd-cchart"), convRecs, metas, this._activeTrends, "short_date", (s) => s || "", false, st, tr(h, "no_hist"));
            histEl.querySelectorAll("[data-wk]").forEach((btn) => btn.addEventListener("click", () => {
                const k = btn.getAttribute("data-wk");
                if (this._activeTrends.has(k) && this._activeTrends.size > 1) this._activeTrends.delete(k);
                else this._activeTrends.add(k);
                this._render();
            }));
            histEl.querySelector("#bd-fs-btn")?.addEventListener("click", () => this._openModal(convRecs, this._activeTrends, false, imp));
        }
    }

    _openModal(recs, keysSet, weightOnly = false, imp = false) {
        const h = this._hass, metas = this._metas(imp), avail = metas.filter((m) => recs.some((x) => x[m.key] != null));
        const { box, close } = openWearableSyncModal(this._style);
        const renderInside = () => {
            const topLeft = weightOnly
                ? `<strong style="font-size:15px;">${tr(h, "w_trend")} (${recs.length})</strong>`
                : `<div style="display:flex; flex-wrap:wrap; gap:6px; flex:1 1 auto;">${avail.map((m) => `<button class="zm-pill ${keysSet.has(m.key) ? "on" : ""}" data-bwk="${m.key}" style="color:${m.color};">${keysSet.has(m.key) ? "✓ " : "+ "}${m.label}</button>`).join("")}</div>`;
            box.innerHTML = `<div class="zm-head">${topLeft}<button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button></div><div class="zm-body" id="zm-chart"></div>`;
            box.querySelector("#zm-x").addEventListener("click", close);
            renderMultiTrendSvg(box.querySelector("#zm-chart"), recs, metas, keysSet, "short_date", (s) => s || "", true, this._style, tr(h, "no_hist"));
            if (!weightOnly) {
                box.querySelectorAll("[data-bwk]").forEach((b) => b.addEventListener("click", () => {
                    const k = b.getAttribute("data-bwk");
                    if (keysSet.has(k) && keysSet.size > 1) keysSet.delete(k);
                    else keysSet.add(k);
                    renderInside(); this._render();
                }));
            }
        };
        renderInside();
    }
}

class WearableSyncBodyCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_BODY_CFG };
        this._rendered = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._accLoaded = false;
            this._render();
        }
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...DEFAULT_BODY_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        const toggles = [
            ["show_style_switcher", tr(h, "show_switcher")], ["show_bmi_bar", "BMI"],
            ["hide_controls", tr(h, "hide_controls")],
            ["show_metrics_grid", tr(h, "body_title")], ["show_weight_chart", tr(h, "w_trend")],
            ["show_compare_chart", tr(h, "comp_trend")], ["show_history_table", tr(h, "weigh_hist")],
        ];
        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "hist_charts")}</label><select id="default_period">${[["30", tr(h, "d30")], ["90", tr(h, "d90")], ["365", tr(h, "y1")], ["all", tr(h, "all")]].map(([v, l]) => `<option value="${v}" ${String(c.default_period) === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        ${toggles.map(([k, l]) => `<label class="row" style="cursor:pointer;"><span>${l}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("")}
      </div>`;
        this.shadowRoot.getElementById("account").addEventListener("change", (e) => this._emit({ ...this._config, account: e.target.value }));
        this.shadowRoot.getElementById("theme_style").addEventListener("change", (e) => this._emit({ ...this._config, theme_style: e.target.value }));
        this.shadowRoot.getElementById("unit_system").addEventListener("change", (e) => this._emit({ ...this._config, unit_system: e.target.value }));
        this.shadowRoot.getElementById("default_period").addEventListener("change", (e) => this._emit({ ...this._config, default_period: e.target.value }));
        this.shadowRoot.querySelectorAll("input[data-k]").forEach((cb) => cb.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-k")]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-body-card-editor")) customElements.define("wearablesync-body-card-editor", WearableSyncBodyCardEditor);
if (!customElements.get("wearablesync-body-card")) customElements.define("wearablesync-body-card", WearableSyncBodyCard);
})();

(() => {
const DEFAULT_CAL_CFG = {
    account: "",
    theme_style: "cyber",
    unit_system: "auto",
    sport_filter: "all",
    show_style_switcher: true,
    hide_controls: false,
    show_month_summary: true,
    show_workouts: true,
    show_steps: true,
    show_sleep: true,
    show_scale: true,
    show_day_detail: true,
};

function isoOfDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function bodyRecordIso(r) {
    if (r.date_str && /^\d{4}-\d{2}-\d{2}/.test(r.date_str)) return r.date_str.slice(0, 10);
    if (r.generated_time) return isoOfDate(new Date(r.generated_time * 1000));
    return null;
}

class WearableSyncCalendarCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_CAL_CFG };
        this._style = "cyber";
        this._sportFilter = "all";
        const now = new Date();
        this._year = now.getFullYear();
        this._month = now.getMonth() + 1;
        this._selectedDate = isoOfDate(now);
        this._workoutPage = 0;
        this._rawData = null;
        this._loaded = false;
    }

    static getConfigElement() { return document.createElement("wearablesync-calendar-card-editor"); }
    static getStubConfig() { return { ...DEFAULT_CAL_CFG }; }

    setConfig(config) {
        const prev = this._config || {};
        this._config = { ...DEFAULT_CAL_CFG, ...(config || {}) };
        if (this._config.theme_style && STYLE_LABELS[this._config.theme_style]) this._style = this._config.theme_style;
        if (prev.sport_filter !== this._config.sport_filter) {
            this._sportFilter = this._config.sport_filter || "all";
            this._workoutPage = 0;
        }
        if (this._loaded) {
            if ((prev.account || "") !== (this._config.account || "")) this._load();
            else if (this._rawData) this._render();
        }
    }

    getCardSize() { return 9; }

    set hass(hass) {
        this._hass = hass;
        if (!this._loaded) {
            this._loaded = true;
            this._style = this._config.theme_style || "cyber";
            this._sportFilter = this._config.sport_filter || "all";
            this._renderShell();
            this._load();
        }
    }

    _renderShell() {
        const h = this._hass;
        this.shadowRoot.innerHTML = `
      <style>
        ${SHARED_CARD_THEME_CSS}
        .hdr { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
        .title { font-size: 16px; font-weight: 700; display: flex; align-items: center; gap: 7px; }
        .sub { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; }
        select, button { background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 5px 9px; font-size: 12px; cursor: pointer; }
        button:disabled { opacity: 0.35; cursor: default; }
        .nav-bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
        .nav-m { display: flex; align-items: center; gap: 6px; }
        .m-lbl { font-size: 15px; font-weight: 700; min-width: 135px; text-align: center; }
        .m-sum { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; font-size: 11px; }
        .sum-chip { background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 999px; padding: 3px 9px; color: var(--primary-text-color); }
        .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 12px; }
        .wd { text-align: center; font-size: 11px; font-weight: 700; color: var(--secondary-text-color); padding-bottom: 4px; }
        .day { position: relative; min-height: 54px; background: var(--secondary-background-color); border: 1px solid transparent; border-radius: 9px; padding: 4px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; transition: border-color 0.14s ease, filter 0.14s ease; box-sizing: border-box; }
        .day:hover { filter: brightness(1.1); }
        .day.out { opacity: 0.25; cursor: default; pointer-events: none; }
        .day.today { border-color: #38bdf8; }
        .day.sel { border-color: #22d3ee; background: rgba(34,211,238,0.14); box-shadow: 0 0 10px rgba(34,211,238,0.22); }
        .d-top { display: flex; justify-content: space-between; align-items: center; font-size: 12px; font-weight: 700; line-height: 1; }
        .d-dots { display: flex; flex-wrap: wrap; gap: 2px; margin: 3px 0; align-items: center; }
        .d-ico { font-size: 11px; line-height: 1; }
        .d-more { font-size: 9px; color: var(--secondary-text-color); font-weight: 700; }
        .d-bar { height: 3px; border-radius: 99px; background: rgba(148,163,184,0.18); overflow: hidden; margin-top: auto; }
        .d-bar div { height: 100%; border-radius: 99px; }
        .sec { background: var(--secondary-background-color); border-radius: 12px; padding: 12px; }
        .sec-h { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
        .w-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: rgba(148,163,184,0.09); border-radius: 10px; padding: 8px 10px; margin-bottom: 6px; cursor: pointer; }
        .w-item:hover { filter: brightness(1.12); }
        .w-left { display: flex; align-items: center; gap: 9px; min-width: 0; }
        .w-badge { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
        .w-title { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .w-meta { font-size: 11px; color: var(--secondary-text-color); margin-top: 2px; }
        .bio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 115px), 1fr)); gap: 7px; margin-top: 6px; }
        .b-tile { background: rgba(148,163,184,0.09); border-radius: 10px; padding: 7px 9px; }
        .b-tile .v { font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
        .b-tile .l { font-size: 10px; color: var(--secondary-text-color); margin-top: 2px; }
        ha-card.style-tech .day { border-radius: 4px; border-color: rgba(56,189,248,0.18); }
        ha-card.style-mushroom .day { border-radius: 14px; }
        ha-card.style-cyber .day { border-color: rgba(56,189,248,0.18); }
        ha-card.style-cyber .day.sel { border-color: #22d3ee; background: rgba(34,211,238,0.16); }
        @media (max-width: 480px) {
          .cal-grid { gap: 3px; }
          .day { min-height: 46px; padding: 3px; }
          .d-top { font-size: 11px; }
          .m-lbl { min-width: 110px; font-size: 14px; }
        }
      </style>
      <ha-card id="cardRoot">
        <div class="hdr">
          <div><div class="title" id="cal-title">📅 ${tr(h, "cal_title")}</div><div class="sub" id="cal-sub">${tr(h, "loading")}</div></div>
          <div id="cal-stwrap"></div>
        </div>
        <div id="cal-body">${renderSkeletonHtml(4)}</div>
      </ha-card>`;
    }

    async _load() {
        const acc = this._config.account || "";
        try {
            const [wRes, bioRes, bodyRes] = await Promise.all([
                this._hass.callApi("GET", withAccount("wearablesync/workouts?limit=1000", acc)),
                this._hass.callApi("GET", withAccount("wearablesync/biometrics?days=365", acc)),
                this._hass.callApi("GET", withAccount("wearablesync/body", acc)),
            ]);
            const workoutsByDay = new Map();
            (wRes?.workouts || []).forEach((w) => {
                if (!w.iso_date) return;
                if (!workoutsByDay.has(w.iso_date)) workoutsByDay.set(w.iso_date, []);
                workoutsByDay.get(w.iso_date).push(w);
            });
            const bioByDay = new Map();
            (bioRes?.days || []).forEach((b) => {
                if (b.date_str) bioByDay.set(b.date_str, b);
            });
            const bodyByDay = new Map();
            (bodyRes?.records || []).forEach((r) => {
                const ds = bodyRecordIso(r);
                if (ds) bodyByDay.set(ds, r);
            });
            this._rawData = {
                workoutsByDay,
                bioByDay,
                bodyByDay,
                deviceName: bioRes?.device_name || bioRes?.brand || "WearableSync",
                brand: bioRes?.brand || "",
                latestBioDate: bioRes?.latest?.date_str || null,
            };
            this._render();
        } catch (e) {
            showCardError(this.shadowRoot.getElementById("cal-body"), this._hass, e, () => this._load());
        }
    }

    _getMonthData(year, month) {
        const d = this._rawData;
        const prefix = `${year}-${String(month).padStart(2, "0")}-`;
        const firstDow = (new Date(year, month - 1, 1).getDay() + 6) % 7;
        const daysInMonth = new Date(year, month, 0).getDate();
        const todayIso = isoOfDate(new Date());

        let totW = 0, totKm = 0, totSec = 0, stepSum = 0, stepDays = 0, slpSum = 0, slpDays = 0;
        const days = [];
        for (let day = 1; day <= daysInMonth; day++) {
            const iso = `${prefix}${String(day).padStart(2, "0")}`;
            const allW = d.workoutsByDay.get(iso) || [];
            const workouts = this._sportFilter === "all" ? allW : allW.filter((w) => String(w.type_id) === String(this._sportFilter));
            const bio = d.bioByDay.get(iso) || null;
            const body = d.bodyByDay.get(iso) || null;
            totW += workouts.length;
            workouts.forEach((w) => { totKm += w.distance_km || 0; totSec += w.duration_s || 0; });
            if (bio?.steps > 0) { stepSum += bio.steps; stepDays++; }
            if (bio?.sleep_total_min > 0) { slpSum += bio.sleep_total_min; slpDays++; }
            days.push({ day, iso, workouts, bio, body, isToday: iso === todayIso });
        }
        return {
            firstDow, daysInMonth, days,
            summary: {
                totW, totKm, totSec,
                avgSteps: stepDays ? Math.round(stepSum / stepDays) : null,
                avgSleep: slpDays ? Math.round(slpSum / slpDays) : null,
            },
        };
    }

    _shiftMonth(delta) {
        let y = this._year, m = this._month + delta;
        if (m < 1) { m = 12; y--; }
        else if (m > 12) { m = 1; y++; }
        this._year = y;
        this._month = m;
        const now = new Date();
        if (y === now.getFullYear() && m === now.getMonth() + 1) this._selectedDate = isoOfDate(now);
        else this._selectedDate = `${y}-${String(m).padStart(2, "0")}-01`;
    }

    _goToday() {
        const now = new Date();
        this._year = now.getFullYear();
        this._month = now.getMonth() + 1;
        this._selectedDate = isoOfDate(now);
    }

    _buildDayDetailHtml(iso) {
        const h = this._hass, c = this._config, d = this._rawData, imp = isImperial(h, c.unit_system);
        if (!c.show_day_detail) return "";

        const allW = d.workoutsByDay.get(iso) || [];
        const workouts = this._sportFilter === "all" ? allW : allW.filter((w) => String(w.type_id) === String(this._sportFilter));
        const bio = d.bioByDay.get(iso) || null;
        const body = d.bodyByDay.get(iso) || null;

        const dtObj = new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, Number(iso.slice(8, 10)));
        const wdName = tr(h, "weekdays")[(dtObj.getDay() + 6) % 7];
        const friendly = fmtFriendlyDay(h, iso, `${wdName} ${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`);

        const pageSize = 3;
        const totalPages = Math.max(1, Math.ceil(workouts.length / pageSize));
        if (this._workoutPage >= totalPages) this._workoutPage = totalPages - 1;
        if (this._workoutPage < 0) this._workoutPage = 0;
        const pageWorkouts = workouts.slice(this._workoutPage * pageSize, (this._workoutPage + 1) * pageSize);

        let inner = "";
        if (c.show_workouts && pageWorkouts.length) {
            inner += pageWorkouts.map((w) => {
                const sp = getSportVisual(w.type_id, w.sport_name, w.gear_name);
                const km = w.distance_km > 0 ? ` • ${fmtDist(w.distance_km, imp)}` : "";
                const pace = w.avg_pace > 0 ? ` • ${fmtPaceVal(w.avg_pace * 1000, imp)}` : "";
                const hr = w.avg_hr > 0 ? ` • ♥ ${Math.round(w.avg_hr)}` : "";
                const cal = w.calories > 0 ? ` • ${Math.round(w.calories)} kcal` : "";
                return `<div class="w-item" data-cal-tid="${w.trackid}"><div class="w-left"><div class="w-badge" style="background:${sp.color}22; color:${sp.color};">${sp.icon}</div><div style="min-width:0;"><div class="w-title">${trSport(h, w.sport_name)}</div><div class="w-meta">⏱ ${fmtDur(w.duration_s)}${km}${pace}${hr}${cal}</div></div></div><div style="font-size:11px; color:var(--secondary-text-color); flex-shrink:0;">${w.time_str || ""}</div></div>`;
            }).join("");
        }

        const tiles = [];
        if (c.show_steps && bio?.steps != null) {
            const pct = Math.round((bio.steps / (bio.step_goal || 8000)) * 100);
            tiles.push({ v: bio.steps.toLocaleString(), l: `${tr(h, "steps")} (${pct}%)`, badge: null });
        }
        if (c.show_sleep && bio?.sleep_total_min > 0) {
            tiles.push({
                v: fmtHm(bio.sleep_total_min),
                l: `${tr(h, "sleep_lbl")}${bio.sleep_score ? ` • ${bio.sleep_score}` : ""}`,
                badge: bio.sleep_score ? getMetricBadge(h, "sleep_score", bio.sleep_score) : null,
            });
        }
        if (bio?.resting_hr != null) tiles.push({ v: `${bio.resting_hr} bpm`, l: tr(h, "rhr"), badge: null });
        if (bio?.hrv_avg != null) tiles.push({ v: `${bio.hrv_avg} ms`, l: tr(h, "hrv_avg"), badge: null });
        if (bio?.stress_avg != null) tiles.push({ v: `${Math.round(bio.stress_avg)}`, l: tr(h, "stress_avg"), badge: getMetricBadge(h, "stress_avg", bio.stress_avg) });
        if (bio?.hybrid_charge != null) tiles.push({ v: `${bio.hybrid_charge}`, l: tr(h, "hybrid_charge"), badge: getMetricBadge(h, "readiness", bio.hybrid_charge) });
        else if (bio?.readiness != null) tiles.push({ v: `${bio.readiness}`, l: tr(h, "readiness"), badge: getMetricBadge(h, "readiness", bio.readiness) });
        else if (bio?.biocharge_physical != null) tiles.push({ v: `${bio.biocharge_physical}%`, l: tr(h, "bio_phys"), badge: getMetricBadge(h, "biocharge_physical", bio.biocharge_physical) });
        if (c.show_scale && body?.weight != null) {
            const subParts = [body.fat_rate != null ? `${Number(body.fat_rate).toFixed(1)}%` : null, body.bmi != null ? `BMI ${Number(body.bmi).toFixed(1)}` : null].filter(Boolean).join(" • ");
            tiles.push({ v: fmtWeight(body.weight, imp), l: subParts || tr(h, "body_weight"), badge: null });
        }

        if (tiles.length) {
            inner += `<div class="bio-grid">${tiles.map((t) => `<div class="b-tile"><div class="v"><span>${t.v}</span>${renderContextPill(t.badge)}</div><div class="l">${t.l}</div></div>`).join("")}</div>`;
        }
        if (!inner) inner = `<div style="text-align:center; font-size:12px; color:var(--secondary-text-color); padding:10px 0;">${tr(h, "cal_no_data")}</div>`;

        const navBtns = c.show_workouts && totalPages > 1
            ? `<button id="cal-wprev" style="padding:2px 8px; font-size:11px; border-radius:6px;" ${this._workoutPage <= 0 ? "disabled" : ""}>◀</button><span style="font-size:11px; font-weight:600;">${this._workoutPage + 1}/${totalPages}</span><button id="cal-wnext" style="padding:2px 8px; font-size:11px; border-radius:6px;" ${this._workoutPage >= totalPages - 1 ? "disabled" : ""}>▶</button>`
            : "";

        return `<div class="sec"><div class="sec-h"><span>${friendly}</span><span style="display:flex; align-items:center; gap:6px;">${workouts.length ? `<span>${workouts.length} ${tr(h, "sessions").toLowerCase()}</span>` : ""}${navBtns}</span></div>${inner}</div>`;
    }

    _buildSummaryHtml(summary, imp) {
        const h = this._hass;
        if (!this._config.show_month_summary) return "";
        const chips = [];
        if (this._config.show_workouts) {
            const distPart = summary.totKm > 0.1 ? ` • ${fmtDist(summary.totKm, imp)}` : (summary.totSec > 0 ? ` • ${(summary.totSec / 3600).toFixed(1)} h` : "");
            chips.push(`🏆 ${summary.totW} ${tr(h, "sessions").toLowerCase()}${distPart}`);
        }
        if (this._config.show_steps && summary.avgSteps != null) chips.push(`👟 ${summary.avgSteps.toLocaleString()} ${tr(h, "cal_avg_steps")}`);
        if (this._config.show_sleep && summary.avgSleep != null) chips.push(`🌙 ${fmtHm(summary.avgSleep)} ${tr(h, "cal_avg_sleep")}`);
        return chips.length ? `<div class="m-sum">${chips.map((x) => `<span class="sum-chip">${x}</span>`).join("")}</div>` : "";
    }

    _render() {
        const r = this.shadowRoot, st = this._style, h = this._hass, c = this._config;
        r.getElementById("cardRoot").className = `style-${st}`;
        if (!this._rawData) return;

        r.getElementById("cal-title").innerHTML = `📅 <span>${tr(h, "cal_title")}</span>`;
        const devPrefix = this._rawData.deviceName ? `${this._rawData.deviceName}${this._rawData.brand ? ` (${this._rawData.brand})` : ""} • ` : "";
        r.getElementById("cal-sub").innerHTML = `${devPrefix}${formatSyncStatus(h, this._rawData.latestBioDate)}`;

        const stWrap = r.getElementById("cal-stwrap");
        if (c.show_style_switcher && !c.hide_controls) {
            stWrap.innerHTML = `<div style="display:flex; gap:6px; align-items:center;"><select id="stSel">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${st === k ? "selected" : ""}>${l}</option>`).join("")}</select><button id="cal-ref" title="${tr(h, "refresh")}">↻</button></div>`;
            stWrap.querySelector("#stSel").addEventListener("change", (e) => { this._style = e.target.value; this._render(); });
            stWrap.querySelector("#cal-ref").addEventListener("click", async (e) => {
                const btn = e.currentTarget;
                if (btn) { btn.disabled = true; btn.textContent = "⌛"; }
                try { await this._hass.callApi("POST", withAccount("wearablesync/refresh", this._config.account)); } catch (err) { }
                await this._load();
                if (btn) { btn.disabled = false; btn.textContent = "↻"; }
            });
        } else stWrap.innerHTML = "";

        const imp = isImperial(h, c.unit_system);
        const { firstDow, days, summary } = this._getMonthData(this._year, this._month);
        const mName = tr(h, "months")[this._month - 1] || String(this._month);
        const wds = tr(h, "weekdays");

        const empties = Array.from({ length: firstDow }, () => `<div class="day out"></div>`).join("");
        const dayCells = days.map((d) => {
            const isSel = d.iso === this._selectedDate;
            const cls = `day${d.isToday ? " today" : ""}${isSel ? " sel" : ""}`;
            let dots = "";
            if (c.show_workouts && d.workouts.length) {
                dots += d.workouts.slice(0, 3).map((w) => `<span class="d-ico">${getSportVisual(w.type_id, w.sport_name, w.gear_name).icon}</span>`).join("");
                if (d.workouts.length > 3) dots += `<span class="d-more">+${d.workouts.length - 3}</span>`;
            }
            const scaleDot = c.show_scale && d.body ? `<span style="width:6px; height:6px; border-radius:50%; background:#a855f7;"></span>` : "";
            let stepBar = "";
            if (c.show_steps && d.bio?.steps > 0) {
                const goal = d.bio.step_goal || 8000;
                const pct = Math.min(100, Math.round((d.bio.steps / goal) * 100));
                const col = pct >= 100 ? "#10b981" : "#38bdf8";
                stepBar = `<div class="d-bar"><div style="width:${pct}%; background:${col};"></div></div>`;
            }
            return `<div class="${cls}" data-iso="${d.iso}"><div class="d-top"><span>${d.day}</span>${scaleDot}</div><div class="d-dots">${dots}</div>${stepBar}</div>`;
        }).join("");

        const bodyEl = r.getElementById("cal-body");
        bodyEl.innerHTML = `
      <div class="nav-bar">
        <div class="nav-m">
          <button id="cal-prev">◀</button>
          <span class="m-lbl">${mName} ${this._year}</span>
          <button id="cal-next">▶</button>
        </div>
        <div style="display:flex; gap:6px;">
          <button id="cal-today">${tr(h, "today")}</button>
          <button id="cal-fs" title="${tr(h, "expand")}">⤢</button>
        </div>
      </div>
      ${this._buildSummaryHtml(summary, imp)}
      <div class="cal-grid" style="margin-bottom:${c.show_day_detail ? "12px" : "0"};">${wds.map((w) => `<div class="wd">${w}</div>`).join("")}${empties}${dayCells}</div>
      ${this._buildDayDetailHtml(this._selectedDate)}`;

        bodyEl.querySelector("#cal-prev").addEventListener("click", () => { this._shiftMonth(-1); this._render(); });
        bodyEl.querySelector("#cal-next").addEventListener("click", () => { this._shiftMonth(1); this._render(); });
        bodyEl.querySelector("#cal-today").addEventListener("click", () => { this._goToday(); this._render(); });
        bodyEl.querySelector("#cal-fs").addEventListener("click", () => this._openCalendarModal());
        bodyEl.querySelectorAll("[data-iso]").forEach((el) => el.addEventListener("click", () => {
            this._selectedDate = el.getAttribute("data-iso");
            this._workoutPage = 0;
            this._render();
        }));
        bodyEl.querySelector("#cal-wprev")?.addEventListener("click", () => {
            if (this._workoutPage > 0) { this._workoutPage--; this._render(); }
        });
        bodyEl.querySelector("#cal-wnext")?.addEventListener("click", () => {
            this._workoutPage++;
            this._render();
        });
        bodyEl.querySelectorAll("[data-cal-tid]").forEach((el) => el.addEventListener("click", () => {
            const tid = el.getAttribute("data-cal-tid");
            if (!tid) return;
            window.dispatchEvent(new CustomEvent("wearablesync-select-workout", { detail: { trackid: tid, account: this._config.account || "" } }));
        }));
    }

    _openCalendarModal() {
        const h = this._hass, c = this._config, imp = isImperial(h, c.unit_system);
        const { box, close } = openWearableSyncModal();
        const renderInside = () => {
            const { firstDow, days, summary } = this._getMonthData(this._year, this._month);
            const mName = tr(h, "months")[this._month - 1] || String(this._month);
            const wds = tr(h, "weekdays");
            const empties = Array.from({ length: firstDow }, () => `<div class="zm-day out"></div>`).join("");
            const cells = days.map((d) => {
                const isSel = d.iso === this._selectedDate;
                const cls = `zm-day${d.isToday ? " today" : ""}${isSel ? " sel" : ""}`;
                const wHtml = c.show_workouts
                    ? d.workouts.slice(0, 3).map((w) => {
                        const sp = getSportVisual(w.type_id, w.sport_name, w.gear_name);
                        const val = w.distance_km > 0 ? fmtDist(w.distance_km, imp) : fmtDur(w.duration_s);
                        return `<div class="zm-ev" data-mtid="${w.trackid}" style="border-left:3px solid ${sp.color}; background:${sp.color}1c;" title="${trSport(h, w.sport_name)} • ${val}"><span>${sp.icon} ${trSport(h, w.sport_name)}</span><strong>${val}</strong></div>`;
                    }).join("") + (d.workouts.length > 3 ? `<div class="zm-more">+${d.workouts.length - 3}</div>` : "")
                    : "";
                const metaParts = [];
                if (c.show_steps && d.bio?.steps > 0) {
                    const ok = d.bio.steps >= (d.bio.step_goal || 8000);
                    metaParts.push(`<span style="color:${ok ? "#10b981" : "#38bdf8"};">👟 ${d.bio.steps >= 1000 ? (d.bio.steps / 1000).toFixed(1) + "k" : d.bio.steps}</span>`);
                }
                if (c.show_sleep && d.bio?.sleep_total_min > 0) {
                    metaParts.push(`<span style="color:#a855f7;">🌙 ${fmtHm(d.bio.sleep_total_min)}</span>`);
                }
                const wt = c.show_scale && d.body?.weight != null ? `<span class="zm-wt">⚖️ ${fmtWeight(d.body.weight, imp)}</span>` : "";
                return `<div class="${cls}" data-miso="${d.iso}"><div class="zm-dtop"><span>${d.day}</span>${wt}</div><div class="zm-evs">${wHtml}</div>${metaParts.length ? `<div class="zm-meta">${metaParts.join("")}</div>` : ""}</div>`;
            }).join("");

            const sumParts = [];
            if (c.show_workouts) sumParts.push(`🏆 ${summary.totW} ${tr(h, "sessions").toLowerCase()}${summary.totKm > 0.1 ? ` • ${fmtDist(summary.totKm, imp)}` : ""}`);
            if (c.show_steps && summary.avgSteps != null) sumParts.push(`👟 ${summary.avgSteps.toLocaleString()} ${tr(h, "cal_avg_steps")}`);
            if (c.show_sleep && summary.avgSleep != null) sumParts.push(`🌙 ${fmtHm(summary.avgSleep)} ${tr(h, "cal_avg_sleep")}`);

            box.innerHTML = `
        <style>
          #wearablesync-global-modal .zm-cal-wrap { flex:1 1 0; min-height:0; width:100%; display:flex; flex-direction:column; gap:8px; overflow:auto; }
          #wearablesync-global-modal .zm-cgrid { display:grid; grid-template-columns:repeat(7, minmax(110px, 1fr)); gap:6px; flex:1 1 auto; }
          #wearablesync-global-modal .zm-wd { text-align:center; font-size:11px; font-weight:700; color:#94a3b8; padding-bottom:2px; }
          #wearablesync-global-modal .zm-day { min-height:84px; background:#1e293b; border:1px solid rgba(148,163,184,0.2); border-radius:10px; padding:5px 6px; display:flex; flex-direction:column; gap:4px; cursor:pointer; box-sizing:border-box; }
          #wearablesync-global-modal .zm-day.out { opacity:0.2; pointer-events:none; }
          #wearablesync-global-modal .zm-day.today { border-color:#38bdf8; }
          #wearablesync-global-modal .zm-day.sel { border-color:#22d3ee; background:rgba(34,211,238,0.13); }
          #wearablesync-global-modal .zm-dtop { display:flex; justify-content:space-between; align-items:center; font-size:12px; font-weight:700; gap:4px; }
          #wearablesync-global-modal .zm-wt { font-size:10px; color:#c084fc; font-weight:600; white-space:nowrap; }
          #wearablesync-global-modal .zm-evs { display:flex; flex-direction:column; gap:3px; flex:1 1 auto; }
          #wearablesync-global-modal .zm-ev { display:flex; justify-content:space-between; align-items:center; gap:4px; padding:2px 5px; border-radius:5px; font-size:10px; color:#f8fafc; overflow:hidden; }
          #wearablesync-global-modal .zm-ev span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
          #wearablesync-global-modal .zm-ev strong { flex-shrink:0; font-size:10px; }
          #wearablesync-global-modal .zm-more { font-size:10px; color:#94a3b8; }
          #wearablesync-global-modal .zm-meta { display:flex; justify-content:space-between; gap:4px; font-size:10px; margin-top:auto; padding-top:2px; border-top:1px solid rgba(148,163,184,0.12); white-space:nowrap; }
          #wearablesync-global-modal .zm-foot { background:#1e293b; border:1px solid rgba(56,189,248,0.28); border-radius:10px; padding:8px 10px; font-size:12px; flex-shrink:0; display:flex; flex-wrap:wrap; gap:10px; align-items:center; justify-content:space-between; }
        </style>
        <div class="zm-head">
          <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
            <button class="zm-btn" id="zm-prev">◀</button>
            <strong style="font-size:15px; min-width:130px; text-align:center;">${mName} ${this._year}</strong>
            <button class="zm-btn" id="zm-next">▶</button>
            <button class="zm-btn" id="zm-tod">${tr(h, "today")}</button>
            ${sumParts.length ? `<span style="font-size:12px; color:#94a3b8; margin-left:6px;">${sumParts.join(" • ")}</span>` : ""}
          </div>
          <button class="zm-btn" id="zm-x">✕ ${tr(h, "close")}</button>
        </div>
        <div class="zm-cal-wrap">
          <div class="zm-cgrid">${wds.map((w) => `<div class="zm-wd">${w}</div>`).join("")}${empties}${cells}</div>
        </div>
        <div class="zm-foot">${this._buildModalFooterHtml(this._selectedDate, imp)}</div>`;

            box.querySelector("#zm-x").addEventListener("click", close);
            box.querySelector("#zm-prev").addEventListener("click", () => { this._shiftMonth(-1); renderInside(); this._render(); });
            box.querySelector("#zm-next").addEventListener("click", () => { this._shiftMonth(1); renderInside(); this._render(); });
            box.querySelector("#zm-tod").addEventListener("click", () => { this._goToday(); renderInside(); this._render(); });
            box.querySelectorAll("[data-miso]").forEach((el) => el.addEventListener("click", () => {
                this._selectedDate = el.getAttribute("data-miso");
                renderInside();
                this._render();
            }));
            box.querySelectorAll("[data-mtid]").forEach((el) => el.addEventListener("click", (e) => {
                e.stopPropagation();
                const tid = el.getAttribute("data-mtid");
                close();
                window.dispatchEvent(new CustomEvent("wearablesync-select-workout", { detail: { trackid: tid, account: this._config.account || "" } }));
            }));
        };
        renderInside();
    }

    _buildModalFooterHtml(iso, imp) {
        const h = this._hass, d = this._rawData;
        const bio = d.bioByDay.get(iso), body = d.bodyByDay.get(iso);
        const workouts = (d.workoutsByDay.get(iso) || []).filter((w) => this._sportFilter === "all" || String(w.type_id) === String(this._sportFilter));
        const parts = [`<strong>${fmtFriendlyDay(h, iso, `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`)}</strong>`];
        if (workouts.length) parts.push(`🏆 ${workouts.map((w) => `${trSport(h, w.sport_name)} (${w.distance_km > 0 ? fmtDist(w.distance_km, imp) : fmtDur(w.duration_s)})`).join(", ")}`);
        if (bio?.steps != null) parts.push(`👟 ${bio.steps.toLocaleString()}`);
        if (bio?.sleep_total_min > 0) parts.push(`🌙 ${fmtHm(bio.sleep_total_min)}${bio.sleep_score ? ` (${bio.sleep_score})` : ""}`);
        if (bio?.resting_hr != null) parts.push(`❤️ ${bio.resting_hr} bpm`);
        if (bio?.hrv_avg != null) parts.push(`〰️ HRV ${bio.hrv_avg} ms`);
        if (bio?.stress_avg != null) parts.push(`🌀 Stress ${Math.round(bio.stress_avg)}`);
        if (body?.weight != null) parts.push(`⚖️ ${fmtWeight(body.weight, imp)}`);
        return parts.length > 1 ? `<span>${parts.join(" &nbsp;•&nbsp; ")}</span>` : `<span>${parts[0]} — ${tr(h, "cal_no_data")}</span>`;
    }
}

class WearableSyncCalendarCardEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this._config = { ...DEFAULT_CAL_CFG };
        this._rendered = false;
        this._sportOptions = null;
        this._sportsLoaded = false;
        this._sportsLoading = false;
        this._accOptions = null;
        this._accLoaded = false;
        this._accLoading = false;
    }
    set hass(hass) {
        const lang = hass?.language;
        this._hass = hass;
        if (!this._rendered || this._lastLang !== lang) {
            this._lastLang = lang;
            this._sportsLoaded = false;
            this._accLoaded = false;
            this._render();
        }
        this._ensureSportOptions();
        this._ensureAccounts();
    }
    setConfig(config) { this._config = { ...DEFAULT_CAL_CFG, ...(config || {}) }; this._render(); }
    _emit(c) { this._config = c; this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: c }, bubbles: true, composed: true })); }
    async _ensureAccounts() {
        if (!this._hass || this._accLoaded || this._accLoading) return;
        this._accLoading = true;
        try {
            const opts = await loadAccountOptions(this._hass);
            this._accOptions = opts;
            this._accLoaded = true;
            const sel = this.shadowRoot?.getElementById("account");
            if (sel) sel.innerHTML = buildAccountOptionsHtml(this._hass, opts, this._config.account);
        } finally {
            this._accLoading = false;
        }
    }
    async _ensureSportOptions() {
        if (!this._hass || this._sportsLoaded || this._sportsLoading) return;
        this._sportsLoading = true;
        try {
            const opts = await loadSportFilterOptions(this._hass, false, this._config.account || "");
            this._sportOptions = opts;
            this._sportsLoaded = true;
            const sel = this.shadowRoot?.getElementById("sport_filter");
            if (sel) sel.innerHTML = buildSportOptionsHtml(this._hass, opts, this._config.sport_filter);
        } finally {
            this._sportsLoading = false;
        }
    }
    _render() {
        this._rendered = true;
        const c = this._config, h = this._hass;
        const toggles = [
            ["show_style_switcher", tr(h, "show_switcher")], ["hide_controls", tr(h, "hide_controls")],
            ["show_month_summary", tr(h, "stats_title")], ["show_day_detail", tr(h, "cal_day_detail")],
            ["show_workouts", tr(h, "cal_workouts")], ["show_steps", tr(h, "cal_steps")],
            ["show_sleep", tr(h, "cal_sleep")], ["show_scale", tr(h, "cal_scale")],
        ];
        this.shadowRoot.innerHTML = `
      <style>.ed { display: flex; flex-direction: column; gap: 10px; } .row { display: flex; justify-content: space-between; align-items: center; gap: 10px; } select { padding: 6px 8px; border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); min-width: 150px; } input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary-color); }</style>
      <div class="ed">
        <div class="row"><label>${tr(h, "account_lbl")}</label><select id="account">${buildAccountOptionsHtml(h, this._accOptions, c.account)}</select></div>
        <div class="row"><label>${tr(h, "style")}</label><select id="theme_style">${Object.entries(STYLE_LABELS).map(([k, l]) => `<option value="${k}" ${c.theme_style === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>${tr(h, "unit_system")}</label><select id="unit_system">${getUnitOptions(h).map(([k, l]) => `<option value="${k}" ${c.unit_system === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        <div class="row"><label>Sport</label><select id="sport_filter">${buildSportOptionsHtml(h, this._sportOptions, c.sport_filter)}</select></div>
        ${toggles.map(([k, l]) => `<label class="row" style="cursor:pointer;"><span>${l}</span><input type="checkbox" data-k="${k}" ${c[k] ? "checked" : ""}/></label>`).join("")}
      </div>`;
        ["account", "theme_style", "unit_system", "sport_filter"].forEach((id) => this.shadowRoot.getElementById(id).addEventListener("change", (e) => this._emit({ ...this._config, [id]: e.target.value })));
        this.shadowRoot.querySelectorAll("input[data-k]").forEach((cb) => cb.addEventListener("change", (e) => this._emit({ ...this._config, [e.target.getAttribute("data-k")]: e.target.checked })));
    }
}

if (!customElements.get("wearablesync-calendar-card-editor")) customElements.define("wearablesync-calendar-card-editor", WearableSyncCalendarCardEditor);
if (!customElements.get("wearablesync-calendar-card")) customElements.define("wearablesync-calendar-card", WearableSyncCalendarCard);
})();


window.customCards = window.customCards || [];
[
  { type: "wearablesync-summary-card", name: "WearableSync Overview", description: "Adaptive summary card with 6 visual styles" },
  { type: "wearablesync-workout-card", name: "WearableSync Workouts & Map", description: "Full workout detail, map, overlay charts, strength & 6 styles" },
  { type: "wearablesync-stats-card", name: "WearableSync Stats & Gear", description: "Period stats, gear mileage & workout list" },
  { type: "wearablesync-biometrics-card", name: "WearableSync Biometrics & Sleep", description: "Steps, sleep hypnogram, HRV, HybridCharge, Body Battery, Readiness" },
  { type: "wearablesync-body-card", name: "WearableSync Body & Scale", description: "Weight, BMI bar, body composition & history charts" },
  { type: "wearablesync-calendar-card", name: "WearableSync Calendar", description: "Interactive monthly calendar with workouts, steps, sleep & scale" }
].forEach((c) => {
  if (!window.customCards.some((x) => x.type === c.type)) window.customCards.push(c);
});
