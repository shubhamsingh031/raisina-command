/* ==========================================================================
   RAISINA COMMAND v8.0 — NATIONAL POWER GRID (GW), RAILWAYS & AVIATION,
   DPI 2.0 & SOVEREIGN AI STACK, AND AIR INDIA ONE GLOBAL TOUR PLANNER
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* -------------------- 1. DPI 2.0 STACK CATALOG ------------------------ */
  const DPI_BASE = [
    { id: 'dpi_upi',    name: 'UPI 3.0 Cross-Border & IoT Rails',     level: 78, desc: 'Real-time merchant, credit-line & diaspora clearing cutting cash leakage.' },
    { id: 'dpi_ondc',   name: 'ONDC Open Digital Commerce Network',   level: 58, desc: 'Unbundles e-commerce & logistics for millions of small Indian kiranas.' },
    { id: 'dpi_abdm',   name: 'ABDM Universal Digital Health IDs',    level: 54, desc: 'Unified hospital records, e-prescriptions & tele-ICU interoperability.' },
    { id: 'dpi_bhash',  name: 'Bhashini 22-Language Sovereign AI',    level: 60, desc: 'Voice-first regional AI bringing welfare, courts & banking to every citizen.' },
    { id: 'dpi_courts', name: 'e-Courts & DigiLocker Smart Registry', level: 64, desc: 'Paperless land titles, commercial arbitration & instant document verification.' },
    { id: 'dpi_compute',name: 'IndiaAI National Sovereign GPU Grid',  level: 50, desc: 'Domestic subsidized compute cluster for startups, labs & defence AI.' }
  ];

  /* ---------------- 2. PM GLOBAL TOUR DOCTRINES ------------------------- */
  const TOUR_DOCTRINES = [
    { id: 'tour_fdi',    name: 'Viksit FDI & Semiconductor Roadshow',  sub: 'Each stop: +$7B Forex, +0.08% GDP, +6 Rel',        perStop: (s, n) => { s.economy.forex += 7; s.economy.gdpGrowth += 0.08; n.relation += 6; n.trade += 8; } },
    { id: 'tour_def',    name: 'Defence Co-Production & Tech Transfer', sub: 'Each stop: +3 Forces Mod, +7 Rel, +2 Influence',   perStop: (s, n) => { s.defence.branches.airforce.modernization += 2; s.defence.branches.navy.modernization += 2; n.relation += 7; s.diplomacy.influence += 2; } },
    { id: 'tour_energy', name: 'Energy Security & Diaspora Welfare',   sub: 'Each stop: -0.15% CPI, +$5B Forex, +6 Rel',        perStop: (s, n) => { s.economy.inflation -= 0.15; s.economy.forex += 5; n.relation += 6; s.demographics.urban += 1.5; } },
    { id: 'tour_auto',   name: 'Vishwamitra Strategic Autonomy Tour',  sub: 'Each stop: +4 Autonomy, +3 Influence, +6 Rel',     perStop: (s, n) => { s.diplomacy.autonomy += 4; s.diplomacy.influence += 3; n.relation += 6; } }
  ];

  let activeV80Tab = 'grid';
  let tourPicks = new Set(['us', 'japan', 'gulf']);
  let tourDoctrine = 'tour_fdi';

  function ensureV80State(s) {
    if (!s.v80) {
      s.v80 = {
        grid: {
          coalGW: 218,
          renewGW: 196,
          nuclearGW: 8.8,
          hydroGW: 52,
          bessGW: 10,
          peakDemandGW: 262,
          tariffRs: 6.40
        },
        transport: {
          kavachPct: 24,
          railFreightShare: 29,
          vandeFleet: 148,
          railOpRatio: 96.2,
          airports: 162,
          greenfieldHubs: 2,
          mroIndex: 46
        },
        dpi: DPI_BASE.map((d) => ({ ...d })),
        activeTour: null, // { stops: [], doctrineId, monthsLeft, totalMonths }
        toursCompleted: 0
      };
    }
    return s.v80;
  }

  function computeFirmCapacityGW(g) {
    // Realistic capacity factors: Thermal 82%, Nuclear 90%, Hydro 62%, Solar/Wind 24% + BESS 85%
    return Number((g.coalGW * 0.82 + g.nuclearGW * 0.90 + g.hydroGW * 0.62 + g.renewGW * 0.24 + g.bessGW * 0.85).toFixed(1));
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV80State(s);
    const g = v.grid;
    const calM = ((4 + s.month) % 12 + 12) % 12;

    // 1. Power Grid Demand Growth & Peak Balance
    const summerBump = (calM >= 3 && calM <= 5) ? 18 : 0; // Apr–Jun peak heat
    const baseDemand = 262 * (s.economy.gdp / 4.28) * 0.96;
    g.peakDemandGW = Math.round(clamp(baseDemand + summerBump, 220, 900));

    // Sync clean grid growth subtly with Infra budget
    g.renewGW = Number(clamp(g.renewGW + 0.55 + Math.max(0, s.budget.infra - 20) * 0.08, 160, 950).toFixed(1));
    const firmGW = computeFirmCapacityGW(g);
    const marginGW = firmGW - g.peakDemandGW;

    const targetTariff = clamp(6.45 - marginGW * 0.014 - (g.renewGW + g.nuclearGW) * 0.002 + (s.v14 ? (s.v14.brent - 78) * 0.015 : 0), 4.10, 9.80);
    g.tariffRs = Number(clamp(g.tariffRs + (targetTariff - g.tariffRs) * 0.22, 4.10, 9.80).toFixed(2));

    if (marginGW < -6) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 0.14, -1.5, 11.5);
      s.demographics.business = clamp(s.demographics.business - 0.8, 5, 95);
    } else if (marginGW >= 16) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
    }

    // 2. Railways & Aviation Passive Logistics Dividend
    const tr = v.transport;
    if (tr.railFreightShare >= 36 && tr.kavachPct >= 50) {
      s.economy.inflation = clamp(s.economy.inflation - 0.05, 1.2, 16.5);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
    }
    if (tr.mroIndex >= 65) {
      s.economy.forex = clamp(s.economy.forex + 0.8, 140, 1400);
    }

    // 3. DPI 2.0 Passive Tax Formalization & Productivity Dividend
    const avgDpi = v.dpi.reduce((a, d) => a + d.level, 0) / v.dpi.length;
    if (avgDpi >= 78) {
      s.economy.deficit = clamp(s.economy.deficit - 0.04, 1.5, 13.5);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
    }

    // 4. Active Air India One Global State Visit Tour Progression
    if (v.activeTour) {
      v.activeTour.monthsLeft -= 1;
      if (v.activeTour.monthsLeft <= 0) {
        const doc = TOUR_DOCTRINES.find((d) => d.id === v.activeTour.doctrineId) || TOUR_DOCTRINES[0];
        const names = [];
        v.activeTour.stops.forEach((nk) => {
          const n = s.diplomacy.nations[nk];
          if (n) {
            doc.perStop(s, n);
            names.push(n.name);
          }
        });
        v.toursCompleted += 1;
        v.activeTour = null;
        B.clampAllState();
        B.addTicker(s, `AIR INDIA ONE RETURNS: PM concludes 3-nation ${doc.name} (${names.join(' → ')})!`);
        B.addMilestone(s, `Completed 3-Nation State Visit Tour (${names.join(', ')}): ${doc.name}.`);
      }
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV80Modal(tab = 'grid') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV80Tab(tab);
    $('modal-v80').classList.remove('hidden');
  }

  function switchV80Tab(tab) {
    activeV80Tab = tab;
    document.querySelectorAll('#v80-tabs [data-v80-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v80Tab === tab));
    ['grid', 'transport', 'dpi', 'tour'].forEach((k) => {
      const el = $(`v80-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV80Content();
  }

  function renderV80Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV80State(s);

    if (activeV80Tab === 'grid') renderGrid(s, v, B);
    if (activeV80Tab === 'transport') renderTransport(s, v, B);
    if (activeV80Tab === 'dpi') renderDpi(s, v, B);
    if (activeV80Tab === 'tour') renderTour(s, v, B);
  }

  function renderGrid(s, v, B) {
    const g = v.grid;
    const totalGW = Math.round(g.coalGW + g.renewGW + g.nuclearGW + g.hydroGW + g.bessGW);
    const firmGW = computeFirmCapacityGW(g);
    const margin = Number((firmGW - g.peakDemandGW).toFixed(1));
    const nonFossilPct = Math.round(((g.renewGW + g.nuclearGW + g.hydroGW) / Math.max(1, totalGW)) * 100);

    $('v80-grid-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">INSTALLED CAPACITY</span><span class="metric-val mono">${totalGW} GW</span><span class="metric-sub">${nonFossilPct}% Non-Fossil Share</span></div>
      <div class="metric-box"><span class="metric-label">FIRM PEAK SUPPLY</span><span class="metric-val mono">${firmGW} GW</span><span class="metric-sub">Dispatchable Peak Output</span></div>
      <div class="metric-box"><span class="metric-label">PEAK DEMAND / MARGIN</span><span class="metric-val mono ${margin >= 10 ? 'val-good' : margin < 0 ? 'val-danger' : 'val-warn'}">${g.peakDemandGW} GW (${margin >= 0 ? '+' : ''}${margin})</span><span class="metric-sub">Summer Apr–Jun Surge Active</span></div>
      <div class="metric-box"><span class="metric-label">INDUSTRIAL TARIFF</span><span class="metric-val mono ${g.tariffRs <= 6.2 ? 'val-good' : g.tariffRs >= 7.5 ? 'val-danger' : 'val-warn'}">₹${g.tariffRs.toFixed(2)}/kWh</span><span class="metric-sub">Lower = Factory Boom</span></div>
    `;

    const st = $('v80-grid-status');
    st.textContent = margin >= 10 ? 'RESERVE: SURPLUS' : margin >= 0 ? 'RESERVE: TIGHT' : 'DEFICIT: BROWNOUTS';
    st.className = `badge mono ${margin >= 10 ? 'badge-emerald' : margin >= 0 ? 'badge-saffron' : 'badge-crimson'}`;
    $('v80-tariff-badge').textContent = `TARIFF: ₹${g.tariffRs.toFixed(2)}/kWh`;

    const barRow = (lbl, val, max, fill) => `
      <div class="meter-row"><span>${lbl}</span><span class="mono">${val.toFixed(1)} GW</span></div>
      <div class="progress-track"><div class="progress-fill ${fill}" style="width:${clamp((val / max) * 100, 4, 100)}%"></div></div>
    `;
    $('v80-grid-bars').innerHTML = [
      barRow('Thermal Coal Baseload (82% Firm)', g.coalGW, 340, 'fill-saffron'),
      barRow('Solar & Wind Parks (24% Firm)', g.renewGW, 550, 'fill-emerald'),
      barRow('Hydro & Pumped Storage (62% Firm)', g.hydroGW, 120, 'fill-blue'),
      barRow('Nuclear Fleet PHWR/SMR (90% Firm)', g.nuclearGW, 60, 'fill-blue'),
      barRow('Grid Battery Storage — BESS (85% Firm)', g.bessGW, 90, 'fill-emerald')
    ].join('');

    const actions = [
      { id: 'add_solar',  title: 'Commission +24 GW Ultra-Mega Solar & Wind', sub: '+24 GW Renew (+5.8 GW Firm), Clean Grid ↑ · Deficit +0.16%', run: () => { g.renewGW += 24; s.economy.deficit += 0.16; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 2.5, 38, 78); } },
      { id: 'add_bess',   title: 'Deploy +12 GW Grid Battery & Pumped Storage', sub: '+12 GW BESS (+10.2 GW Firm Peak) · Deficit +0.20%', run: () => { g.bessGW += 12; s.economy.deficit += 0.20; s.economy.inflation -= 0.12; } },
      { id: 'add_nuc',    title: 'Commission +6 GW Indigenous Nuclear Units', sub: '+6 GW Nuclear (+5.4 GW 24x7 Zero-Carbon) · Deficit +0.22%', run: () => { g.nuclearGW += 6; s.economy.deficit += 0.22; s.diplomacy.influence += 2; } },
      { id: 'add_coal',   title: 'Fast-Track +14 GW Supercritical Thermal Units', sub: '+14 GW Thermal (+11.5 GW Firm), Slight Climate Friction · Def +0.15%', run: () => { g.coalGW += 14; s.economy.deficit += 0.15; s.demographics.business += 2; } }
    ];

    $('v80-grid-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['grid_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-grid-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : 'CAPEX'}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v80-grid-actions').querySelectorAll('[data-grid-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.gridAct);
        if (!act) return;
        act.run();
        s.actionCooldowns['grid_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `POWER MINISTRY: ${act.title} synchronized with National Grid.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderGrid(s, v, B);
      });
    });
  }

  function renderTransport(s, v, B) {
    const tr = v.transport;
    $('v80-trans-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">KAVACH SAFETY COVERAGE</span><span class="metric-val mono val-good">${Math.round(tr.kavachPct)}%</span><span class="metric-sub">Indigenous Train Protection</span></div>
      <div class="metric-box"><span class="metric-label">VANDE BHARAT FLEET</span><span class="metric-val mono">${tr.vandeFleet} Trains</span><span class="metric-sub">Semi-High-Speed Network</span></div>
      <div class="metric-box"><span class="metric-label">OPERATIONAL AIRPORTS</span><span class="metric-val mono">${tr.airports}</span><span class="metric-sub">${tr.greenfieldHubs} Mega-Hubs Live</span></div>
      <div class="metric-box"><span class="metric-label">AVIATION MRO INDEX</span><span class="metric-val mono">${Math.round(tr.mroIndex)}%</span><span class="metric-sub">65%+ Saves Monthly Forex</span></div>
    `;

    $('v80-rail-ratio').textContent = `OP RATIO: ${tr.railOpRatio.toFixed(1)}%`;
    $('v80-av-badge').textContent = `${tr.airports} AIRPORTS`;

    $('v80-rail-meters').innerHTML = `
      <div class="meter-row"><span>Kavach Anti-Collision Network</span><span class="mono">${Math.round(tr.kavachPct)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(tr.kavachPct)}%"></div></div>
      <div class="meter-row"><span>National Freight Modal Share (Target 45%)</span><span class="mono">${Math.round(tr.railFreightShare)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${clamp(tr.railFreightShare * 2, 10, 100)}%"></div></div>
    `;

    $('v80-av-meters').innerHTML = `
      <div class="meter-row"><span>Domestic Aircraft MRO &amp; Leasing Ecosystem</span><span class="mono">${Math.round(tr.mroIndex)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-saffron" style="width:${Math.round(tr.mroIndex)}%"></div></div>
      <div class="meter-row"><span>Greenfield Mega-Hubs (Jewar / Navi Mumbai / Bhogapuram)</span><span class="mono">${tr.greenfieldHubs} / 6</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round((tr.greenfieldHubs / 6) * 100)}%"></div></div>
    `;

    const railActs = [
      { id: 'r_kavach', title: 'Kavach 4.0 Trunk Route Saturation (+16%)', sub: '+16% Kavach, +4 Urban, +3 Stability · Deficit +0.16%', run: () => { tr.kavachPct = clamp(tr.kavachPct + 16, 0, 100); s.demographics.urban += 4; s.home.stability += 3; s.economy.deficit += 0.16; } },
      { id: 'r_freight',title: 'High-Density Freight & Rolling Stock Surge', sub: '+5% Freight Share, -1.8% Op Ratio, -0.2% CPI · Def +0.18%', run: () => { tr.railFreightShare = clamp(tr.railFreightShare + 5, 20, 52); tr.railOpRatio = clamp(tr.railOpRatio - 1.8, 82, 104); tr.vandeFleet += 24; s.economy.inflation -= 0.2; s.economy.deficit += 0.18; } }
    ];
    const avActs = [
      { id: 'a_hub', title: 'Commission Greenfield Mega-Airport & UDAN Strips', sub: '+1 Mega-Hub, +8 Airports, +0.14% GDP, +$6B Forex · Def +0.18%', run: () => { tr.greenfieldHubs = clamp(tr.greenfieldHubs + 1, 2, 6); tr.airports += 8; s.economy.gdpGrowth += 0.14; s.economy.forex += 6; s.economy.deficit += 0.18; } },
      { id: 'a_mro', title: 'GIFT City Aircraft Leasing & MRO GST Cut', sub: '+14% MRO Index, +$8B Forex, +4 Business · -4 PC', pc: 4, run: () => { tr.mroIndex = clamp(tr.mroIndex + 14, 20, 100); s.economy.forex += 8; s.demographics.business += 4; } }
    ];

    const bindList = (elId, list) => {
      $(elId).innerHTML = list.map((a) => {
        const cd = s.actionCooldowns['tr_' + a.id] || 0;
        return `
          <button type="button" class="diplo-btn" data-tr-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
            <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'CAPEX')}</span></span>
            <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
          </button>
        `;
      }).join('');
      $(elId).querySelectorAll('[data-tr-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = list.find((x) => x.id === btn.dataset.trAct);
          if (!act) return;
          if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
          if (act.pc) s.parliament.politicalCapital -= act.pc;
          act.run();
          s.actionCooldowns['tr_' + act.id] = 4;
          B.clampAllState();
          B.addTicker(s, `TRANSPORT COMMAND: ${act.title} approved.`);
          B.AudioEngine.success();
          B.autoSave(); B.renderAll(); renderTransport(s, v, B);
        });
      });
    };
    bindList('v80-rail-actions', railActs);
    bindList('v80-av-actions', avActs);
  }

  function renderDpi(s, v, B) {
    const avg = Math.round(v.dpi.reduce((a, d) => a + d.level, 0) / v.dpi.length);
    const matureN = v.dpi.filter((d) => d.level >= 85).length;
    $('v80-dpi-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">NATIONAL DPI 2.0 INDEX</span><span class="metric-val mono ${avg >= 78 ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${avg >= 78 ? 'Tax Formalization Bonus ACTIVE' : 'Reach 78+ for Monthly Deficit Trim'}</span></div>
      <div class="metric-box"><span class="metric-label">MATURE DIGITAL RAILS</span><span class="metric-val mono val-good">${matureN} / 6</span><span class="metric-sub">World-Leading Scale</span></div>
      <div class="metric-box"><span class="metric-label">CYBER RESILIENCE</span><span class="metric-val mono">${Math.round(s.home.cyber)}%</span><span class="metric-sub">Secures India Stack</span></div>
    `;

    $('v80-dpi-grid').innerHTML = v.dpi.map((d) => {
      const cd = s.actionCooldowns['dpi_' + d.id] || 0;
      const lvl = Math.round(d.level);
      const isMax = lvl >= 98;
      return `
        <div class="v80-dpi-card ${lvl >= 85 ? 'mature' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(d.name)}</strong>
            <span class="badge mono ${lvl >= 85 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(d.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 85 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-dpi="${d.id}" ${isMax || cd > 0 ? 'disabled' : ''}>
            ${isMax ? 'GLOBAL GOLD STANDARD ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'SCALE RAIL (+12% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v80-dpi-grid').querySelectorAll('[data-up-dpi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = v.dpi.find((x) => x.id === btn.dataset.upDpi);
        if (!d) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        d.level = clamp(d.level + 12, 20, 100);
        s.home.cyber = clamp(s.home.cyber + 2, 15, 100);
        s.diplomacy.influence = clamp(s.diplomacy.influence + 1.5, 10, 100);
        if (d.id === 'dpi_upi') s.economy.forex += 5;
        if (d.id === 'dpi_compute') { s.demographics.youth += 3; s.economy.gdpGrowth += 0.08; }
        if (d.id === 'dpi_bhash') s.demographics.rural += 3;
        s.actionCooldowns['dpi_' + d.id] = 3;
        B.clampAllState();
        B.addTicker(s, `INDIA STACK: Upgraded "${d.name}" to ${Math.round(d.level)}% national coverage.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderDpi(s, v, B);
      });
    });
  }

  function renderTour(s, v, B) {
    $('v80-tour-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OVERSEAS TOURS COMPLETED</span><span class="metric-val mono val-good">${v.toursCompleted}</span><span class="metric-sub">Air India One Circuits</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL INFLUENCE</span><span class="metric-val mono">${Math.round(s.diplomacy.influence)} / 100</span><span class="metric-sub">Diplomatic Clout</span></div>
      <div class="metric-box"><span class="metric-label">TOUR STATUS</span><span class="metric-val mono">${v.activeTour ? `${v.activeTour.monthsLeft} MO LEFT` : 'READY'}</span><span class="metric-sub">3-Month Multi-Nation Circuit</span></div>
    `;

    $('v80-tour-sel-count').textContent = `${tourPicks.size} / 3 STOPS`;
    $('v80-tour-state-badge').textContent = v.activeTour ? 'AIRBORNE' : 'STANDBY';
    $('v80-tour-state-badge').className = `badge mono ${v.activeTour ? 'badge-saffron' : 'badge-emerald'}`;

    $('v80-tour-nations').innerHTML = Object.entries(s.diplomacy.nations).map(([k, n]) => `
      <button type="button" class="clause-opt ${tourPicks.has(k) ? 'selected' : ''}" data-tour-nat="${k}" ${v.activeTour ? 'disabled' : ''}>
        <span>${tourPicks.has(k) ? '✈ ' : '○ '}${B.esc(n.name)}</span>
        <span class="badge badge-neutral mono">${n.relation >= 0 ? '+' : ''}${Math.round(n.relation)} · $${Math.round(n.trade)}B</span>
      </button>
    `).join('');

    $('v80-tour-nations').querySelectorAll('[data-tour-nat]').forEach((b) => {
      b.addEventListener('click', () => {
        const nk = b.dataset.tourNat;
        if (tourPicks.has(nk)) tourPicks.delete(nk);
        else {
          if (tourPicks.size >= 3) tourPicks.delete([...tourPicks][0]);
          tourPicks.add(nk);
        }
        renderTour(s, v, B);
      });
    });

    $('v80-tour-doctrines').innerHTML = TOUR_DOCTRINES.map((d) => `
      <button type="button" class="clause-opt ${tourDoctrine === d.id ? 'selected' : ''}" data-tour-doc="${d.id}" ${v.activeTour ? 'disabled' : ''}>
        <span>${tourDoctrine === d.id ? '◉ ' : '○ '}${B.esc(d.name)}</span>
        <span class="badge badge-neutral mono">${B.esc(d.sub)}</span>
      </button>
    `).join('');

    $('v80-tour-doctrines').querySelectorAll('[data-tour-doc]').forEach((b) => {
      b.addEventListener('click', () => {
        tourDoctrine = b.dataset.tourDoc;
        renderTour(s, v, B);
      });
    });

    const pBox = $('v80-tour-progress-box');
    if (v.activeTour) {
      const names = v.activeTour.stops.map((k) => (s.diplomacy.nations[k] ? s.diplomacy.nations[k].name : k)).join(' → ');
      const doc = TOUR_DOCTRINES.find((d) => d.id === v.activeTour.doctrineId);
      pBox.innerHTML = `<h4>Air India One Active Circuit</h4><p><strong>Route:</strong> New Delhi → ${B.esc(names)} → New Delhi<br/><strong>Doctrine:</strong> ${B.esc(doc ? doc.name : '')} · <strong>${v.activeTour.monthsLeft} month(s) remaining</strong>.</p>`;
    } else {
      const names = [...tourPicks].map((k) => (s.diplomacy.nations[k] ? s.diplomacy.nations[k].name : k)).join(' → ');
      pBox.innerHTML = `<h4>Planned Route Preview</h4><p>${tourPicks.size === 3 ? `New Delhi → <strong>${B.esc(names)}</strong> → New Delhi (3 months).` : 'Pick exactly 3 partner nations on the left to file your flight plan.'}</p>`;
    }

    const launchBtn = $('btn-launch-pm-tour');
    if (launchBtn) {
      launchBtn.disabled = Boolean(v.activeTour) || tourPicks.size !== 3;
      launchBtn.textContent = v.activeTour ? `TOUR IN PROGRESS (${v.activeTour.monthsLeft} MO LEFT)` : 'DISPATCH AIR INDIA ONE (3-MO TOUR · -10 PC)';
    }
  }

  function dockV80Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v80-grid');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'U';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV80Button();

    if ($('btn-v80-grid')) $('btn-v80-grid').addEventListener('click', () => openV80Modal('grid'));
    if ($('btn-close-v80')) $('btn-close-v80').addEventListener('click', () => $('modal-v80').classList.add('hidden'));

    document.querySelectorAll('#v80-tabs [data-v80-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV80Tab(b.dataset.v80Tab));
    });

    if ($('btn-launch-pm-tour')) {
      $('btn-launch-pm-tour').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV80State(s);
        if (v.activeTour || tourPicks.size !== 3) return;
        if (s.parliament.politicalCapital < 10) return B.showToast('Need 10 Political Capital to launch a 3-Nation State Visit Tour.', 'warn');
        s.parliament.politicalCapital -= 10;
        v.activeTour = { stops: [...tourPicks], doctrineId: tourDoctrine, monthsLeft: 3, totalMonths: 3 };
        const names = v.activeTour.stops.map((k) => s.diplomacy.nations[k].name).join(', ');
        B.addTicker(s, `AIR INDIA ONE DEPARTS: PM embarks on 3-nation diplomatic circuit (${names}).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTour(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'u') openV80Modal('grid');
      else if (ev.key === 'Escape' && $('modal-v80')) $('modal-v80').classList.add('hidden');
    });

    window.openRaisinaGrid = openV80Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV80State(B.getState());
    if ($('modal-v80') && !$('modal-v80').classList.contains('hidden')) {
      renderV80Content();
    }
  }

  window.RaisinaFeaturesV80 = { onInit, onPassiveTick, onRender };
})();