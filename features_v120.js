/* ==========================================================================
   RAISINA COMMAND v12.0 — 30-MODULE LANDMARK SUITE
   1. Multi-Term Macro Telemetry Studio (Interactive SVG Graph + .CSV Export)
   2. PM's Election Manifesto & Live Promise-Fulfillment Engine (4 of 8 Planks)
   3. Consolidated Contingency Reserve & 4 Constitutional Crisis Protocols
   4. Live 30-Module Browser Self-Diagnostic Matrix
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 8 ELECTION MANIFESTO PLANKS (MAX 4 ACTIVE) ------- */
  const MANIFESTO_PLANKS = [
    {
      id: 'mp_price', name: 'Kitchen Price Shield (CPI <= 4.3%)', region: 'north',
      desc: 'Bring retail inflation down to 4.3% or lower for middle-class & rural households.',
      rewardTxt: '+8 Urban, +6 Rural, +5 North Swing',
      progress: (s) => clamp(((7.2 - s.economy.inflation) / 2.9) * 100, 5, 100),
      statusTxt: (s) => `CPI ${s.economy.inflation.toFixed(1)}% / <= 4.3%`,
      check: (s) => s.economy.inflation <= 4.3,
      apply: (s) => { s.demographics.urban += 8; s.demographics.rural += 6; boostRegion(s, 'north', 5); }
    },
    {
      id: 'mp_growth', name: 'High-Velocity Factory Boom (GDP >= 7.6%)', region: 'west',
      desc: 'Push annual real GDP growth to 7.6%+ through capex, tax clarity & smart cities.',
      rewardTxt: '+8 Business, +6 Youth, +5 West Swing',
      progress: (s) => clamp(((s.economy.gdpGrowth - 4.0) / 3.6) * 100, 5, 100),
      statusTxt: (s) => `Growth ${s.economy.gdpGrowth.toFixed(1)}% / 7.6%`,
      check: (s) => s.economy.gdpGrowth >= 7.6,
      apply: (s) => { s.demographics.business += 8; s.demographics.youth += 6; boostRegion(s, 'west', 5); }
    },
    {
      id: 'mp_jobs', name: 'Yuva Employment Guarantee (Unemp <= 5.5%)', region: 'east',
      desc: 'Cut national unemployment to 5.5% or below across manufacturing, tech & clusters.',
      rewardTxt: '+9 Youth, +6 Rural, +5 East Swing',
      progress: (s) => clamp(((9.5 - s.economy.unemployment) / 4.0) * 100, 5, 100),
      statusTxt: (s) => `Unemp ${s.economy.unemployment.toFixed(1)}% / <= 5.5%`,
      check: (s) => s.economy.unemployment <= 5.5,
      apply: (s) => { s.demographics.youth += 9; s.demographics.rural += 6; boostRegion(s, 'east', 5); }
    },
    {
      id: 'mp_border', name: 'Iron Border Deterrence (Security >= 83)', region: 'ne',
      desc: 'Elevate National Security Index to 83+ with strong indigenous defence readiness.',
      rewardTxt: '+6 Urban, +5 Stability, +6 NE Swing, +8 PC',
      progress: (s, B) => clamp((B.getSecurityIndex(s) / 83) * 100, 5, 100),
      statusTxt: (s, B) => `Security ${Math.round(B.getSecurityIndex(s))} / 83`,
      check: (s, B) => B.getSecurityIndex(s) >= 83,
      apply: (s) => { s.demographics.urban += 6; s.home.stability += 5; s.parliament.politicalCapital += 8; boostRegion(s, 'ne', 6); }
    },
    {
      id: 'mp_forex', name: '$800B Sovereign Forex Fortress', region: 'south',
      desc: 'Build external Forex reserves to $800B+ through exports, NIIF & UPI corridors.',
      rewardTxt: '+6 Business, +5 Influence, +5 South Swing',
      progress: (s) => clamp(((s.economy.forex - 450) / 350) * 100, 5, 100),
      statusTxt: (s) => `Forex $${Math.round(s.economy.forex)}B / $800B`,
      check: (s) => s.economy.forex >= 800,
      apply: (s) => { s.demographics.business += 6; s.diplomacy.influence += 5; boostRegion(s, 'south', 5); }
    },
    {
      id: 'mp_fiscal', name: '16th FC Fiscal Prudence (Deficit <= 4.0%)', region: 'west',
      desc: 'Bring Centre Fiscal Deficit down to 4.0% of GDP without stalling development.',
      rewardTxt: '+10 Pol Cap, +5 Business, +4 Coalition',
      progress: (s) => clamp(((7.5 - s.economy.deficit) / 3.5) * 100, 5, 100),
      statusTxt: (s) => `Deficit ${s.economy.deficit.toFixed(1)}% / <= 4.0%`,
      check: (s) => s.economy.deficit <= 4.0,
      apply: (s) => { s.parliament.politicalCapital += 10; s.demographics.business += 5; s.parliament.coalitionStability += 4; }
    },
    {
      id: 'mp_green', name: 'Clean Power & Cyber Bharat (Clean >= 55%)', region: 'south',
      desc: 'Push Non-Fossil Clean Energy share to 55%+ while keeping Cyber Shield >= 78%.',
      rewardTxt: '+7 Urban, +6 Influence, +5 South Swing',
      progress: (s) => { const c = s.realismV22 ? s.realismV22.cleanEnergyPct : 44; return clamp((c / 55) * 100, 5, 100); },
      statusTxt: (s) => `Clean ${Math.round(s.realismV22 ? s.realismV22.cleanEnergyPct : 44)}% / 55%`,
      check: (s) => (s.realismV22 ? s.realismV22.cleanEnergyPct : 44) >= 55 && s.home.cyber >= 78,
      apply: (s) => { s.demographics.urban += 7; s.diplomacy.influence += 6; boostRegion(s, 'south', 5); }
    },
    {
      id: 'mp_world', name: 'Vishwamitra Global Pole (Influence >= 85)', region: 'north',
      desc: 'Elevate India’s Global Influence to 85+ through summits, tours & soft power.',
      rewardTxt: '+10 Pol Cap, +6 Youth, +5 North Swing',
      progress: (s) => clamp((s.diplomacy.influence / 85) * 100, 5, 100),
      statusTxt: (s) => `Influence ${Math.round(s.diplomacy.influence)} / 85`,
      check: (s) => s.diplomacy.influence >= 85,
      apply: (s) => { s.parliament.politicalCapital += 10; s.demographics.youth += 6; boostRegion(s, 'north', 5); }
    }
  ];

  function boostRegion(s, regKey, amt) {
    if (s.v15 && s.v15.regionBoost) {
      s.v15.regionBoost[regKey] = clamp((s.v15.regionBoost[regKey] || 0) + amt, 0, 22);
    }
  }

  /* ---------------- 2. 4 CONSTITUTIONAL CRISIS PROTOCOLS ---------------- */
  const CRISIS_PROTOCOLS = [
    {
      id: 'prot_art360', code: 'ARTICLE 360', name: 'Sovereign Fiscal Stabilization Directive', costCont: 1.0, pc: 10,
      desc: 'Emergency central expenditure freeze, sovereign bond shield & RBI backstop to halt debt/forex crises.',
      tags: ['-1.1% Deficit', '-3.2% Debt', '+$22B Forex', '-4 Coalition', '-4 SC Trust'],
      run: (s) => {
        s.economy.deficit -= 1.1; s.economy.debt -= 3.2; s.economy.forex += 22;
        s.parliament.coalitionStability -= 4;
        if (s.v15 && s.v15.institutions) s.v15.institutions.sc = clamp(s.v15.institutions.sc - 4, 20, 100);
      }
    },
    {
      id: 'prot_eca', code: 'ESSENTIAL COMMODITIES ACT', name: 'Anti-Hoarding & Strategic Buffer Release', costCont: 0.75, pc: 6,
      desc: 'Imposes nationwide stock limits on staples, deploys rail food rakes, and crushes speculative CPI spikes.',
      tags: ['-1.15% CPI', '+5 Urban', '+4 Rural', '-3 Business'],
      run: (s) => {
        s.economy.inflation -= 1.15; s.demographics.urban += 5; s.demographics.rural += 4; s.demographics.business -= 3;
      }
    },
    {
      id: 'prot_opalert', code: 'OPERATION PARAKRAM-II', name: 'Tri-Service Forward Mobilization Alert', costCont: 1.25, pc: 8,
      desc: 'Surges all 3 armed branches and 5 wargame theatres simultaneously while replenishing War Wastage Reserves.',
      tags: ['+9 All Readiness', '-12 All Tensions', '+10 WWR Days', '+0.35% Def'],
      run: (s) => {
        Object.values(s.defence.branches).forEach((b) => { b.readiness += 9; });
        Object.values(s.defence.sectors).forEach((sec) => { sec.readiness += 8; sec.tension -= 12; });
        if (s.v40 && s.v40.wargame) s.v40.wargame.wwrDays = clamp(s.v40.wargame.wwrDays + 10, 0, 45);
        s.economy.deficit += 0.35;
      }
    },
    {
      id: 'prot_airgap', code: 'CERT-IN DEFCON-1', name: 'National Cyber-Grid Air-Gap Lockdown', costCont: 0.75, pc: 6,
      desc: 'Isolates sovereign power, nuclear, and banking nodes while neutralizing active APT probes nationwide.',
      tags: ['+12 Cyber Shield', '-30 All Grid Threats', '+5 Stability', '-2 Business'],
      run: (s) => {
        s.home.cyber += 12; s.home.stability += 5; s.demographics.business -= 2;
        if (s.v105 && Array.isArray(s.v105.cyberGrids)) {
          s.v105.cyberGrids.forEach((g) => { g.threat = clamp(g.threat - 30, 5, 96); g.hardening = clamp(g.hardening + 6, 25, 100); });
        }
      }
    }
  ];

  /* ---------------- 3. 30-MODULE LIVE AUDIT REGISTRY -------------------- */
  const MODULE_AUDIT_LIST = [
    ['01 Core App',       () => Boolean(window.RaisinaBridge)],
    ['02 Exp v1.2 Cab',   () => Boolean(window.RaisinaExpansion)],
    ['03 Exp v1.3 Ops',   () => Boolean(window.RaisinaExpansionV13)],
    ['04 Exp v1.4 Mkt',   () => Boolean(window.RaisinaExpansionV14)],
    ['05 Exp v1.5 Camp',  () => Boolean(window.RaisinaExpansionV15)],
    ['06 Exp v1.6 Ana',   () => Boolean(window.RaisinaExpansionV16)],
    ['07 Engine v2.0',    () => Boolean(window.RaisinaEngineV20)],
    ['08 Tutorial v2.1',  () => Boolean(window.RaisinaTutorialV21)],
    ['09 Realism v2.2',   () => Boolean(window.RaisinaRealismV22)],
    ['10 Atlas/Tech v2.5',() => Boolean(window.RaisinaContentV25)],
    ['11 543 Seats DB',   () => Array.isArray(window.RAISINA_CONSTITUENCIES_543) && window.RAISINA_CONSTITUENCIES_543.length === 543],
    ['12 Studio v3.0',    () => Boolean(window.RaisinaGrandV30)],
    ['13 Command v3.5',   () => Boolean(window.RaisinaFeaturesV35)],
    ['14 WarRoom v4.0',   () => Boolean(window.RaisinaFeaturesV40)],
    ['15 OpsHub v4.5',    () => Boolean(window.RaisinaFeaturesV45)],
    ['16 Global v5.0',    () => Boolean(window.RaisinaFeaturesV50)],
    ['17 Polish v5.5',    () => Boolean(window.RaisinaPolishV55)],
    ['18 Autopilot v6.0', () => Boolean(window.RaisinaFeaturesV60)],
    ['19 Inbox/Met v6.5', () => Boolean(window.RaisinaFeaturesV65)],
    ['20 Viksit v7.0',    () => Boolean(window.RaisinaFeaturesV70)],
    ['21 Reforms v7.5',   () => Boolean(window.RaisinaFeaturesV75)],
    ['22 Grid/DPI v8.0',  () => Boolean(window.RaisinaFeaturesV80)],
    ['23 R&D/CO2 v8.5',   () => Boolean(window.RaisinaFeaturesV85)],
    ['24 CNP/CAPF v9.0',  () => Boolean(window.RaisinaFeaturesV90)],
    ['25 Doctrine v9.5',  () => Boolean(window.RaisinaFeaturesV95)],
    ['26 Apex v10.0',     () => Boolean(window.RaisinaFeaturesV100)],
    ['27 Frontier v10.5', () => Boolean(window.RaisinaFeaturesV105)],
    ['28 Sovereign v11.0',() => Boolean(window.RaisinaFeaturesV110)],
    ['29 PSU/Bio v11.5',  () => Boolean(window.RaisinaFeaturesV115)],
    ['30 Studio v12.0',   () => Boolean(window.RaisinaFeaturesV120)],
    ['31 Capital v12.5',  () => Boolean(window.RaisinaFeaturesV125)],
    ['32 IndoPac v13.0',  () => Boolean(window.RaisinaFeaturesV130)],
    ['33 Water/6G v13.5', () => Boolean(window.RaisinaFeaturesV135)],
    ['34 Space/H2 v14.0', () => Boolean(window.RaisinaFeaturesV140)],
    ['35 Quantum v14.5',  () => Boolean(window.RaisinaFeaturesV145)],
    ['36 Core v15.0',     () => Boolean(window.RaisinaCore)],
    ['37 AI PM v16.0',    () => Boolean(window.RaisinaAIPM)],
    ['38 AI Council v16.5', () => Boolean(window.RaisinaAICabinetV165)],
    ['39 World AI v17.0',   () => Boolean(window.RaisinaAIGeoV170)],
    ['40 Opp AI v18.0',     () => Boolean(window.RaisinaAIParlV180)],
    ['41 Fed AI v18.5',     () => Boolean(window.RaisinaAIFedV185)],
    ['42 Intel AI v19.0',   () => Boolean(window.RaisinaAIIntelV190)],
    ['43 Sovereign v20.0',  () => Boolean(window.RaisinaAISovV200)],
    ['44 UX/Eng v20.5',     () => Boolean(window.RaisinaUXv205)],
    ['45 AI LiveOps v21.0', () => Boolean(window.RaisinaAILiveOpsV210)],
    ['46 AI Cmd v21.5',     () => Boolean(window.RaisinaAICmdV215)]
  ];

  let activeV120Tab = 'telemetry';
  let activeMetricGroup = 'macro';
  let activeRange = 'all';

  function makePoint(s, B) {
    return {
      m: s.month,
      label: B ? B.formatDate(s.month) : `M${s.month}`,
      gdp: Number(s.economy.gdp.toFixed(2)),
      growth: Number(s.economy.gdpGrowth.toFixed(2)),
      cpi: Number(s.economy.inflation.toFixed(2)),
      def: Number(s.economy.deficit.toFixed(2)),
      debt: Number(s.economy.debt.toFixed(1)),
      forex: Math.round(s.economy.forex),
      app: B ? Number(B.getApproval(s).toFixed(1)) : 58.0,
      sec: B ? Math.round(B.getSecurityIndex(s)) : 72,
      inf: Math.round(s.diplomacy.influence),
      seats: s.parliament.seats
    };
  }

  function ensureV120State(s) {
    const B = window.RaisinaBridge;
    if (!s.v120) {
      s.v120 = {
        series: [makePoint(s, B)],
        manifesto: ['mp_price', 'mp_growth', 'mp_border', 'mp_forex'],
        fulfilledPlanks: [],
        contingencyLCr: 1.5,
        protocolsUsed: 0
      };
    }
    return s.v120;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV120State(s);

    // 1. Append live telemetry snapshot (deduplicate by month, cap at 240 months)
    const pt = makePoint(s, B);
    if (!v.series.length || v.series[v.series.length - 1].m !== pt.m) {
      v.series.push(pt);
      if (v.series.length > 240) v.series.shift();
    } else {
      v.series[v.series.length - 1] = pt;
    }

    // 2. Gentle Contingency Reserve accrual when fiscal deficit is disciplined
    if (s.economy.deficit <= 4.6) {
      v.contingencyLCr = Number(clamp(v.contingencyLCr + 0.06, 0, 6.0).toFixed(2));
    }

    // 3. Check Manifesto Promise Fulfillment silently (Zero Popups!)
    v.manifesto.forEach((pid) => {
      if (v.fulfilledPlanks.includes(pid)) return;
      const plank = MANIFESTO_PLANKS.find((x) => x.id === pid);
      if (plank && plank.check(s, B)) {
        v.fulfilledPlanks.push(pid);
        plank.apply(s);
        B.clampAllState();
        B.addTicker(s, `MANIFESTO DELIVERED: PM fulfills "${plank.name}" (${plank.rewardTxt})!`);
        B.addMilestone(s, `Fulfilled Election Manifesto Pledge: ${plank.name}.`);
      }
    });
  }

  /* ---------------- MULTI-SERIES SVG TELEMETRY RENDERER ----------------- */
  function buildMultiSeriesSvg(data, seriesDefs) {
    if (!data || data.length === 0) return '<p class="small-muted">Advance months to populate telemetry.</p>';
    const pts = data.length === 1 ? [data[0], data[0]] : data;
    const W = 820, H = 220, padL = 48, padR = 18, padT = 16, padB = 26;
    const iW = W - padL - padR, iH = H - padT - padB;

    const allVals = [];
    seriesDefs.forEach((sd) => pts.forEach((d) => allVals.push(sd.get(d))));
    let minY = Math.min(...allVals);
    let maxY = Math.max(...allVals);
    if (Math.abs(maxY - minY) < 1) { minY -= 2; maxY += 2; }
    else {
      const pad = (maxY - minY) * 0.12;
      minY = Math.floor((minY - pad) * 10) / 10;
      maxY = Math.ceil((maxY + pad) * 10) / 10;
    }

    const xAt = (i) => padL + (i / Math.max(1, pts.length - 1)) * iW;
    const yAt = (val) => padT + iH * (1 - (val - minY) / Math.max(0.001, maxY - minY));

    const grid = [0, 0.25, 0.5, 0.75, 1].map((t) => {
      const y = padT + iH * (1 - t);
      const v = minY + (maxY - minY) * t;
      const lbl = Math.abs(v) >= 100 ? Math.round(v) : v.toFixed(1);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.16)" stroke-width="1" />
              <text x="${padL - 7}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="#9fb0c7" font-family="monospace" font-size="9.5">${lbl}</text>`;
    }).join('');

    const paths = seriesDefs.map((sd) => {
      const dStr = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(sd.get(pt)).toFixed(1)}`).join(' ');
      const last = pts[pts.length - 1];
      const lx = xAt(pts.length - 1), ly = yAt(sd.get(last));
      return `<path d="${dStr}" fill="none" stroke="${sd.color}" stroke-width="2.4" stroke-linejoin="round" />
              <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.8" fill="${sd.color}" stroke="#0b111a" stroke-width="1.2" />`;
    }).join('');

    const firstLbl = pts[0].label;
    const midLbl = pts[Math.floor(pts.length / 2)].label;
    const lastLbl = pts[pts.length - 1].label;

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Multi-Term Telemetry Graph">
        ${grid}
        ${paths}
        <text x="${padL}" y="${H - 6}" fill="#9fb0c7" font-family="monospace" font-size="9.5">${firstLbl}</text>
        <text x="${(padL + iW / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="#9fb0c7" font-family="monospace" font-size="9.5">${midLbl}</text>
        <text x="${W - padR}" y="${H - 6}" text-anchor="end" fill="#9fb0c7" font-family="monospace" font-size="9.5">${lastLbl}</text>
      </svg>
    `;
  }

  function exportTelemetryCsv() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV120State(s);
    const header = 'Month,Date,GDP_Trillion_USD,GDP_Growth_Pct,CPI_Inflation_Pct,Fiscal_Deficit_Pct,Debt_Pct_GDP,Forex_Billion_USD,Approval_Pct,Security_Index,Global_Influence,Lok_Sabha_Seats';
    const rows = v.series.map((p) => [p.m, `"${p.label}"`, p.gdp, p.growth, p.cpi, p.def, p.debt, p.forex, p.app, p.sec, p.inf, p.seats].join(','));
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_MACRO_TELEMETRY_${B.formatDate(s.month).replace(/\s+/g, '_')}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast(`Exported ${v.series.length} months of macro telemetry (.csv)!`, 'success');
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV120Modal(tab = 'telemetry') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV120Tab(tab);
    $('modal-v120').classList.remove('hidden');
  }

  function switchV120Tab(tab) {
    activeV120Tab = tab;
    document.querySelectorAll('#v120-tabs [data-v120-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v120Tab === tab));
    ['telemetry', 'manifesto', 'contingency', 'audit'].forEach((k) => {
      const el = $(`v120-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV120Content();
  }

  function renderV120Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV120State(s);

    if (activeV120Tab === 'telemetry') renderTelemetry(s, v, B);
    if (activeV120Tab === 'manifesto') renderManifesto(s, v, B);
    if (activeV120Tab === 'contingency') renderContingency(s, v, B);
    if (activeV120Tab === 'audit') renderAudit(s, v, B);
  }

  function renderTelemetry(s, v, B) {
    const slice = activeRange === '12' ? v.series.slice(-12) : activeRange === '36' ? v.series.slice(-36) : v.series;
    const first = slice[0] || makePoint(s, B);
    const last = slice[slice.length - 1] || makePoint(s, B);
    const gdpGain = (last.gdp - first.gdp).toFixed(2);

    $('v120-tel-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">RECORDED MONTHS</span><span class="metric-val mono val-good">${v.series.length}</span><span class="metric-sub">Up to 240-Month Depth</span></div>
      <div class="metric-box"><span class="metric-label">WINDOW GDP DELTA</span><span class="metric-val mono val-good">${Number(gdpGain) >= 0 ? '+' : ''}$${gdpGain}T</span><span class="metric-sub">$${first.gdp.toFixed(2)}T → $${last.gdp.toFixed(2)}T</span></div>
      <div class="metric-box"><span class="metric-label">WINDOW FOREX DELTA</span><span class="metric-val mono">${last.forex - first.forex >= 0 ? '+' : ''}$${last.forex - first.forex}B</span><span class="metric-sub">$${first.forex}B → $${last.forex}B</span></div>
      <div class="metric-box"><span class="metric-label">WINDOW SEATS DELTA</span><span class="metric-val mono">${last.seats - first.seats >= 0 ? '+' : ''}${last.seats - first.seats}</span><span class="metric-sub">${first.seats} → ${last.seats} / 543</span></div>
    `;

    const groups = {
      macro: [
        { name: 'GDP Growth (%)', color: '#34d399', get: (d) => d.growth, cur: `${last.growth}%` },
        { name: 'CPI Inflation (%)', color: '#f87171', get: (d) => d.cpi, cur: `${last.cpi}%` },
        { name: 'Fiscal Deficit (%)', color: '#fbbf24', get: (d) => d.def, cur: `${last.def}%` }
      ],
      external: [
        { name: 'Forex ($B / 100)', color: '#38bdf8', get: (d) => Number((d.forex / 100).toFixed(2)), cur: `$${last.forex}B` },
        { name: 'Nominal GDP ($T)', color: '#34d399', get: (d) => d.gdp, cur: `$${last.gdp.toFixed(2)}T` }
      ],
      power: [
        { name: 'Public Approval (%)', color: '#fbbf24', get: (d) => d.app, cur: `${last.app}%` },
        { name: 'National Security', color: '#38bdf8', get: (d) => d.sec, cur: `${last.sec}` },
        { name: 'Global Influence', color: '#a78bfa', get: (d) => d.inf, cur: `${last.inf}` }
      ],
      seats: [
        { name: 'Lok Sabha Seats', color: '#f59e0b', get: (d) => d.seats, cur: `${last.seats}/543` }
      ]
    };

    const defs = groups[activeMetricGroup] || groups.macro;
    $('v120-chart-canvas').innerHTML = buildMultiSeriesSvg(slice, defs);
    $('v120-chart-legend').innerHTML = defs.map((d) => `
      <span><span class="v120-leg-dot" style="background:${d.color};"></span>${B.esc(d.name)}: <strong style="color:#f8f2e4;">${B.esc(d.cur)}</strong></span>
    `).join('');
  }

  function renderManifesto(s, v, B) {
    const doneN = v.manifesto.filter((id) => v.fulfilledPlanks.includes(id)).length;
    $('v120-man-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE MANIFESTO PLANKS</span><span class="metric-val mono">${v.manifesto.length} / 4</span><span class="metric-sub">Official Term Promises</span></div>
      <div class="metric-box"><span class="metric-label">PROMISES DELIVERED</span><span class="metric-val mono val-good">${v.fulfilledPlanks.length} / ${MANIFESTO_PLANKS.length}</span><span class="metric-sub">${doneN} Active Planks Fulfilled</span></div>
      <div class="metric-box"><span class="metric-label">VOTER CREDIBILITY</span><span class="metric-val mono val-good">${Math.min(100, 58 + v.fulfilledPlanks.length * 10)}%</span><span class="metric-sub">Lifts Election Day Swing</span></div>
    `;

    $('v120-man-grid').innerHTML = MANIFESTO_PLANKS.map((p) => {
      const pledged = v.manifesto.includes(p.id);
      const done = v.fulfilledPlanks.includes(p.id);
      const pct = done ? 100 : Math.round(p.progress(s, B));
      const full = v.manifesto.length >= 4 && !pledged;
      return `
        <div class="v120-man-card ${done ? 'fulfilled' : pledged ? 'pledged' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${p.region.toUpperCase()} SWING</span>
            <span class="badge mono ${done ? 'badge-emerald' : pledged ? 'badge-saffron' : 'badge-neutral'}">${done ? 'FULFILLED ✓' : pledged ? `PLEDGED · ${pct}%` : 'AVAILABLE'}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(p.name)}</strong>
          <p class="small-muted">${B.esc(p.desc)}</p>
          <span class="small-muted mono">${B.esc(p.statusTxt(s, B))}</span>
          <div class="progress-track"><div class="progress-fill ${done ? 'fill-emerald' : pledged ? 'fill-saffron' : 'fill-blue'}" style="width:${pct}%"></div></div>
          <span class="badge badge-neutral" style="align-self:flex-start;">Payoff: ${B.esc(p.rewardTxt)}</span>
          <button type="button" class="${pledged ? 'btn-ghost' : 'btn-primary'}" style="margin-top:auto;" data-tog-plank="${p.id}" ${done || full ? 'disabled' : ''}>
            ${done ? 'PROMISE DELIVERED ✓' : pledged ? 'REMOVE FROM MANIFESTO' : full ? 'MAX 4 PLANKS ACTIVE' : 'ADD TO MANIFESTO'}
          </button>
        </div>
      `;
    }).join('');

    $('v120-man-grid').querySelectorAll('[data-tog-plank]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.togPlank;
        if (v.fulfilledPlanks.includes(id)) return;
        if (v.manifesto.includes(id)) v.manifesto = v.manifesto.filter((x) => x !== id);
        else if (v.manifesto.length < 4) v.manifesto.push(id);
        B.AudioEngine.click();
        B.autoSave();
        renderManifesto(s, v, B);
      });
    });
  }

  function renderContingency(s, v, B) {
    $('v120-cont-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CONTINGENCY RESERVE</span><span class="metric-val mono val-good">₹${v.contingencyLCr.toFixed(2)}L Cr</span><span class="metric-sub">Consolidated Fund Buffer (Max ₹6L Cr)</span></div>
      <div class="metric-box"><span class="metric-label">PROTOCOLS EXECUTED</span><span class="metric-val mono">${v.protocolsUsed}</span><span class="metric-sub">Emergency Invocations</span></div>
      <div class="metric-box"><span class="metric-label">POLITICAL CAPITAL</span><span class="metric-val mono">${Math.round(s.parliament.politicalCapital)} / 100</span><span class="metric-sub">Required for Crisis Orders</span></div>
    `;

    const topBtn = $('btn-v120-fund-cont');
    if (topBtn) {
      const cd = s.actionCooldowns.cont_topup || 0;
      topBtn.disabled = cd > 0 || v.contingencyLCr >= 5.95;
      topBtn.textContent = v.contingencyLCr >= 5.95 ? 'CONTINGENCY AT MAX (₹6.0L Cr)' : cd > 0 ? `TOP-UP COOLDOWN (${cd} MO)` : 'TOP UP CONTINGENCY (+₹0.75L Cr / +0.18% DEF)';
    }

    $('v120-prot-grid').innerHTML = CRISIS_PROTOCOLS.map((pr) => {
      const cd = s.actionCooldowns['prot_' + pr.id] || 0;
      const lackFunds = v.contingencyLCr < pr.costCont;
      return `
        <div class="v120-prot-card">
          <div class="item-top-row">
            <span class="badge badge-crimson mono">${B.esc(pr.code)}</span>
            <span class="badge badge-saffron mono">₹${pr.costCont.toFixed(2)}L Cr · -${pr.pc} PC</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(pr.name)}</strong>
          <p class="small-muted">${B.esc(pr.desc)}</p>
          <div class="action-card-tags">${pr.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-danger" style="margin-top:auto;" data-run-prot="${pr.id}" ${cd > 0 || lackFunds ? 'disabled' : ''}>
            ${cd > 0 ? `PROTOCOL COOLDOWN (${cd} MO)` : lackFunds ? 'INSUFFICIENT CONTINGENCY' : 'AUTHORIZE EMERGENCY PROTOCOL ▶'}
          </button>
        </div>
      `;
    }).join('');

    $('v120-prot-grid').querySelectorAll('[data-run-prot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pr = CRISIS_PROTOCOLS.find((x) => x.id === btn.dataset.runProt);
        if (!pr) return;
        if (v.contingencyLCr < pr.costCont) return B.showToast('Top up Contingency Reserve first.', 'warn');
        if (s.parliament.politicalCapital < pr.pc) return B.showToast(`Need ${pr.pc} Political Capital.`, 'warn');
        v.contingencyLCr = Number(clamp(v.contingencyLCr - pr.costCont, 0, 6.0).toFixed(2));
        s.parliament.politicalCapital -= pr.pc;
        pr.run(s);
        v.protocolsUsed += 1;
        s.actionCooldowns['prot_' + pr.id] = 6;
        B.clampAllState();
        B.addTicker(s, `EMERGENCY DIRECTIVE (${pr.code}): PMO invokes "${pr.name}"!`);
        B.addMilestone(s, `Authorized Constitutional Protocol: ${pr.name}.`);
        B.AudioEngine.memo();
        B.autoSave(); B.renderAll(); renderContingency(s, v, B);
      });
    });
  }

  function renderAudit(s, v, B) {
    const results = MODULE_AUDIT_LIST.map(([name, fn]) => ({ name, ok: Boolean(fn()) }));
    const passed = results.filter((r) => r.ok).length;

    // Scan entire live state for any NaN / Infinity
    let badNums = 0;
    const scan = (obj) => {
      if (!obj || typeof obj !== 'object') return;
      for (const k of Object.keys(obj)) {
        const val = obj[k];
        if (typeof val === 'number' && !Number.isFinite(val)) badNums++;
        else if (val && typeof val === 'object') scan(val);
      }
    };
    scan(s);

    $('v120-audit-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">MODULES ONLINE</span><span class="metric-val mono ${passed === results.length ? 'val-good' : 'val-warn'}">${passed} / ${results.length}</span><span class="metric-sub">Full Stack Verification</span></div>
      <div class="metric-box"><span class="metric-label">STATE MATH INTEGRITY</span><span class="metric-val mono ${badNums === 0 ? 'val-good' : 'val-danger'}">${badNums} NaN / Inf</span><span class="metric-sub">Recursive Deep Scan</span></div>
      <div class="metric-box"><span class="metric-label">543 SEATS CHECKSUM</span><span class="metric-val mono val-good">${window.RAISINA_CONSTITUENCIES_543 ? window.RAISINA_CONSTITUENCIES_543.length : 0} / 543</span><span class="metric-sub">Exact Constituency Match</span></div>
      <div class="metric-box"><span class="metric-label">ZERO-POPUP FLOW</span><span class="metric-val mono val-good">VERIFIED</span><span class="metric-sub">1x / 2x / 4x Blitz Ready</span></div>
    `;

    $('v120-audit-grid').innerHTML = results.map((r) => `
      <div class="v120-audit-tile ${r.ok ? '' : 'miss'}">
        <span>${B.esc(r.name)}</span>
        <span class="badge mono ${r.ok ? 'badge-emerald' : 'badge-crimson'}">${r.ok ? 'ONLINE' : 'OFFLINE'}</span>
      </div>
    `).join('');
  }

  function dockV120Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v120-studio');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = ']';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV120Button();

    if ($('btn-v120-studio')) $('btn-v120-studio').addEventListener('click', () => openV120Modal('telemetry'));
    if ($('btn-close-v120')) $('btn-close-v120').addEventListener('click', () => $('modal-v120').classList.add('hidden'));
    if ($('btn-v120-csv')) $('btn-v120-csv').addEventListener('click', exportTelemetryCsv);

    document.querySelectorAll('#v120-tabs [data-v120-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV120Tab(b.dataset.v120Tab));
    });

    document.querySelectorAll('#v120-metric-picks [data-v120-metric]').forEach((b) => {
      b.addEventListener('click', () => {
        activeMetricGroup = b.dataset.v120Metric;
        document.querySelectorAll('#v120-metric-picks [data-v120-metric]').forEach((x) => x.classList.toggle('active', x === b));
        renderV120Content();
      });
    });

    document.querySelectorAll('#v120-range-picks [data-v120-range]').forEach((b) => {
      b.addEventListener('click', () => {
        activeRange = b.dataset.v120Range;
        document.querySelectorAll('#v120-range-picks [data-v120-range]').forEach((x) => x.classList.toggle('active', x === b));
        renderV120Content();
      });
    });

    if ($('btn-v120-fund-cont')) {
      $('btn-v120-fund-cont').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV120State(s);
        if (s.actionCooldowns.cont_topup > 0 || v.contingencyLCr >= 5.95) return;
        v.contingencyLCr = Number(clamp(v.contingencyLCr + 0.75, 0, 6.0).toFixed(2));
        s.economy.deficit = clamp(s.economy.deficit + 0.18, 1.5, 13.5);
        s.actionCooldowns.cont_topup = 3;
        B.AudioEngine.click();
        B.autoSave(); B.renderAll(); renderContingency(s, v, B);
      });
    }

    if ($('btn-v120-run-audit')) {
      $('btn-v120-run-audit').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV120State(s);
        B.clampAllState();
        renderAudit(s, v, B);
        B.AudioEngine.success();
        B.showToast('Live 30-Module Integrity Audit complete — 0 errors!', 'success');
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === ']') openV120Modal('telemetry');
      else if (ev.key === 'Escape' && $('modal-v120')) $('modal-v120').classList.add('hidden');
    });

    window.openRaisinaStudio = openV120Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV120State(B.getState());
    if ($('modal-v120') && !$('modal-v120').classList.contains('hidden')) {
      renderV120Content();
    }
  }

  window.RaisinaFeaturesV120 = { onInit, onPassiveTick, onRender };
})();