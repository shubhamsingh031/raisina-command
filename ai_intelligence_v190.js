/* ==========================================================================
   RAISINA COMMAND v19.0 — MODULE #42
   1. R&AW / IB / NTRO Autonomous Intelligence AI (4 Covert Cells)
   2. National Media & Social Sentiment AI (4 Ecosystems)
   3. Black-Swan Early Warning & Pre-Emptive Risk Radar (5 Tail Risks)
   4. Unified 8-Agent AI Master Control Matrix
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 AUTONOMOUS INTELLIGENCE CELLS ------------------ */
  const INTEL_CELLS_BASE = [
    { id: 'ic_lac',   name: 'R&AW Northern Frontier & Tibet Desk',     agency: 'R&AW', coverage: 66, desc: 'Tracks PLA rail logistics, airfield deployments & border build-ups ahead of escalation.' },
    { id: 'ic_ior',   name: 'R&AW Maritime & Choke-Point Cell',        agency: 'R&AW', coverage: 64, desc: 'Monitors dual-use IOR vessels, submarine transits & Gulf shipping hazards.' },
    { id: 'ic_ib',    name: 'IB Internal Counter-Subversion Network',  agency: 'IB',   coverage: 70, desc: 'Disrupts hawala terror finance, foreign election interference & sleeper modules.' },
    { id: 'ic_ntro',  name: 'NTRO RISAT-SAR & Signals IMINT Hub',      agency: 'NTRO', coverage: 68, desc: 'All-weather radar imaging, encrypted SIGINT interception & APT attribution.' }
  ];

  /* ---------------- 2. 4 NATIONAL MEDIA & SOCIAL ECOSYSTEMS ------------- */
  const MEDIA_BASE = [
    { id: 'md_tv',     name: 'National Prime-Time Newsroom AI',  reach: 'Urban & Metro',   sentiment: 62, driver: 'Security, GDP & Headlines' },
    { id: 'md_vern',   name: 'Vernacular Regional Press AI',     reach: '22 Languages',    sentiment: 60, driver: 'Kitchen CPI, MSP & Schemes' },
    { id: 'md_social', name: 'Youth Digital & Short-Video AI',   reach: 'Gen-Z & Tech',    sentiment: 58, driver: 'Jobs, Space, AI & Sports' },
    { id: 'md_fin',    name: 'Global Financial Wire AI',         reach: 'FIIs & Ratings',  sentiment: 64, driver: 'Deficit, Reforms & Sensex' }
  ];

  let activeV190Tab = 'intel';

  function ensureV190State(s) {
    if (!s.v190) {
      s.v190 = {
        cells: INTEL_CELLS_BASE.map((c) => ({ ...c })),
        cables: [],
        media: MEDIA_BASE.map((m) => ({ ...m })),
        worldIntensity: 'realistic', // calm | realistic | dynamic
        blackSwansAverted: 0
      };
    }
    return s.v190;
  }

  function getIntensityScale(v) {
    if (v.worldIntensity === 'calm') return 0.75;
    if (v.worldIntensity === 'dynamic') return 1.35;
    return 1.0;
  }

  /* ---------------- 3. BLACK-SWAN PROBABILISTIC RISK ENGINE ------------- */
  function evaluateBlackSwans(s, v, B) {
    const e = s.economy;
    const scale = getIntensityScale(v);
    const spr = s.realismV22 ? s.realismV22.sprDays : 9;
    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    const maxTens = Math.max(s.defence.sectors.northern_border.tension, s.defence.sectors.western_border.tension);
    const maxCyb = s.v105 && Array.isArray(s.v105.cyberGrids) ? Math.max(...s.v105.cyberGrids.map((g) => g.threat)) : 26;
    const g = s.v80 && s.v80.grid ? s.v80.grid : null;
    const gridMargin = g ? (g.coalGW * 0.82 + g.nuclearGW * 0.9 + g.hydroGW * 0.62 + g.renewGW * 0.24 + g.bessGW * 0.85 - g.peakDemandGW) : 12;
    const cd = s.actionCooldowns || {};

    return [
      {
        id: 'bs_oil', name: 'Global $120 Oil & Hormuz Currency Shock', domain: 'ENERGY / FX',
        prob: Math.round(clamp((48 - spr * 2.2 - (e.forex - 520) * 0.08 + Math.max(0, e.inflation - 4.8) * 6) * scale, 5, 95)),
        detail: `SPR ${spr.toFixed(1)}d · Forex $${Math.round(e.forex)}B · CPI ${e.inflation.toFixed(1)}%`,
        fixLabel: 'Top-Up SPR + Hedge Oil (-$4B FX)',
        canFix: !(cd.v190_bs_oil > 0) && e.forex >= 280,
        fix: () => {
          s.economy.forex -= 4;
          if (s.realismV22) s.realismV22.sprDays = clamp(s.realismV22.sprDays + 5, 0, 30);
          if (s.v130 && s.v130.hedge) s.v130.hedge.oilCapMonths = Math.max(s.v130.hedge.oilCapMonths || 0, 6);
          s.actionCooldowns.v190_bs_oil = 5;
        }
      },
      {
        id: 'bs_credit', name: 'Sovereign Credit Watch & Bond Yield Spike', domain: 'FISCAL / DEBT',
        prob: Math.round(clamp((22 + Math.max(0, e.deficit - 4.8) * 18 + Math.max(0, e.debt - 82) * 2.4) * scale, 5, 95)),
        detail: `Deficit ${e.deficit.toFixed(1)}% · Debt ${e.debt.toFixed(1)}% · GDP ${e.gdpGrowth.toFixed(1)}%`,
        fixLabel: 'Fiscal Discipline Roadshow (-4 PC)',
        canFix: !(cd.v190_bs_credit > 0) && s.parliament.politicalCapital >= 4,
        fix: () => {
          s.parliament.politicalCapital -= 4;
          s.economy.deficit = clamp(s.economy.deficit - 0.30, 1.5, 13.5);
          s.economy.debt = clamp(s.economy.debt - 0.6, 55, 118);
          if (s.v110) s.v110.ratingCredibility = clamp((s.v110.ratingCredibility || 0) + 4, 0, 24);
          s.actionCooldowns.v190_bs_credit = 5;
        }
      },
      {
        id: 'bs_border', name: 'Coordinated Two-Front Grey-Zone Flare-Up', domain: 'DEFENCE / LAC',
        prob: Math.round(clamp((maxTens * 0.85 - (B.getSecurityIndex(s) - 65) * 0.65) * scale, 6, 95)),
        detail: `Peak Border Tension ${Math.round(maxTens)}% · Security ${Math.round(B.getSecurityIndex(s))}`,
        fixLabel: 'Tri-Service Deterrence Signal (-5 PC)',
        canFix: !(cd.v190_bs_border > 0) && s.parliament.politicalCapital >= 5,
        fix: () => {
          s.parliament.politicalCapital -= 5;
          s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 9, 8, 95);
          s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension - 9, 8, 95);
          s.defence.sectors.northern_border.readiness = clamp(s.defence.sectors.northern_border.readiness + 4, 15, 100);
          s.actionCooldowns.v190_bs_border = 5;
        }
      },
      {
        id: 'bs_food', name: 'Severe Monsoon Deficit & Food CPI Surge', domain: 'MONSOON / AGRI',
        prob: Math.round(clamp((28 + Math.max(0, 99 - monsoon) * 3.8 + Math.max(0, e.inflation - 5.0) * 8) * scale, 5, 95)),
        detail: `IMD Monsoon ${monsoon}% LPA · CPI ${e.inflation.toFixed(1)}%`,
        fixLabel: 'Release FCI Buffer & Irrigation (+0.14% DEF)',
        canFix: !(cd.v190_bs_food > 0),
        fix: () => {
          s.economy.deficit += 0.14;
          s.economy.inflation = clamp(s.economy.inflation - 0.55, 1.2, 16.5);
          s.demographics.rural = clamp(s.demographics.rural + 3, 5, 95);
          s.actionCooldowns.v190_bs_food = 5;
        }
      },
      {
        id: 'bs_cyber', name: 'Tier-1 Power SCADA / UPI Cyber Blackout', domain: 'CYBER / GRID',
        prob: Math.round(clamp((maxCyb * 0.85 - (s.home.cyber - 65) * 0.55 + Math.max(0, 10 - gridMargin) * 2.2) * scale, 5, 95)),
        detail: `Max APT Probe ${Math.round(maxCyb)}% · Cyber ${Math.round(s.home.cyber)}% · Grid Margin ${gridMargin.toFixed(1)} GW`,
        fixLabel: 'NTRO Cyber Lockdown & BESS (-4 PC)',
        canFix: !(cd.v190_bs_cyber > 0) && s.parliament.politicalCapital >= 4,
        fix: () => {
          s.parliament.politicalCapital -= 4;
          s.home.cyber = clamp(s.home.cyber + 5, 15, 100);
          if (s.v105 && Array.isArray(s.v105.cyberGrids)) s.v105.cyberGrids.forEach((x) => { x.threat = clamp(x.threat - 18, 5, 96); });
          if (s.v80 && s.v80.grid) s.v80.grid.bessGW += 6;
          s.actionCooldowns.v190_bs_cyber = 5;
        }
      }
    ];
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV190State(s);
    const isAiPm = Boolean(s.v160 && s.v160.mode === 'auto');

    // 1. R&AW / IB / NTRO Passive Intel Generation & Covert Counter-Ops
    const avgCov = v.cells.reduce((a, c) => a + c.coverage, 0) / v.cells.length;
    if (avgCov >= 78) {
      if (s.opsV13) s.opsV13.intelPoints = clamp(s.opsV13.intelPoints + 2.0, 0, 100);
      s.home.stability = clamp(s.home.stability + 0.25, 10, 100);
      s.home.cyber = clamp(s.home.cyber + 0.22, 15, 100);
      if (s.v170 && Array.isArray(s.v170.rivals)) {
        s.v170.rivals.forEach((r) => { r.pressure = Math.round(clamp(r.pressure - 0.6, 10, 92)); });
      }
    }

    // Quarterly JIC Intelligence Cable (Zero Popups)
    if (s.month >= 2 && s.month % 3 === 1) {
      const topThreat = evaluateBlackSwans(s, v, B).sort((a, b) => b.prob - a.prob)[0];
      const dateStr = B.formatDate(s.month);
      if (topThreat) {
        let msg = `JIC Early Warning: "${topThreat.name}" probability tracked at ${topThreat.prob}% (${topThreat.detail}).`;
        if (isAiPm && topThreat.prob >= 56 && topThreat.canFix) {
          topThreat.fix();
          v.blackSwansAverted += 1;
          msg += ' AI PM authorized pre-emptive inoculation automatically!';
        }
        v.cables.unshift({ date: dateStr, sev: topThreat.prob >= 55 ? 'warn' : 'good', title: topThreat.domain, msg });
        if (v.cables.length > 25) v.cables.pop();
      }
    }

    // 2. National Media & Social Sentiment AI Dynamics
    const oppUnity = s.v180 ? s.v180.oppUnity : 54;
    const sec = B.getSecurityIndex(s);
    const targets = {
      md_tv:     clamp(52 + (sec - 65) * 0.5 + (s.economy.gdpGrowth - 6.0) * 5 - (oppUnity - 55) * 0.25, 22, 96),
      md_vern:   clamp(68 - Math.max(0, s.economy.inflation - 4.4) * 9 + (s.demographics.rural - 55) * 0.45, 22, 96),
      md_social: clamp(54 + (s.demographics.youth - 55) * 0.55 - Math.max(0, s.economy.unemployment - 5.5) * 5 + (s.diplomacy.influence - 65) * 0.25, 22, 96),
      md_fin:    clamp(56 + (s.economy.gdpGrowth - 6.0) * 6 - Math.max(0, s.economy.deficit - 4.8) * 7 + (s.economy.forex - 550) * 0.04, 22, 96)
    };
    v.media.forEach((m) => {
      const tgt = targets[m.id] || 60;
      m.sentiment = Math.round(clamp(m.sentiment + (tgt - m.sentiment) * 0.22 + B.rnd(-1.4, 1.4), 20, 98));
    });

    const avgMed = v.media.reduce((a, m) => a + m.sentiment, 0) / v.media.length;
    if (avgMed >= 70) {
      s.demographics.urban = clamp(s.demographics.urban + 0.18, 5, 95);
      s.demographics.youth = clamp(s.demographics.youth + 0.18, 5, 95);
      if (s.v180) s.v180.oppUnity = Math.round(clamp(s.v180.oppUnity - 0.5, 22, 94));
    } else if (avgMed < 45) {
      s.demographics.urban = clamp(s.demographics.urban - 0.25, 5, 95);
      if (s.v180) s.v180.oppUnity = Math.round(clamp(s.v180.oppUnity + 0.6, 22, 94));
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV190Modal(tab = 'intel') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV190Tab(tab);
    $('modal-v190').classList.remove('hidden');
  }

  function switchV190Tab(tab) {
    activeV190Tab = tab;
    document.querySelectorAll('#v190-tabs [data-v190-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v190Tab === tab));
    ['intel', 'media', 'radar', 'matrix'].forEach((k) => {
      const el = $(`v190-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV190Content();
  }

  function renderV190Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV190State(s);

    if (activeV190Tab === 'intel') renderIntel(s, v, B);
    if (activeV190Tab === 'media') renderMedia(s, v, B);
    if (activeV190Tab === 'radar') renderRadar(s, v, B);
    if (activeV190Tab === 'matrix') renderMatrix(s, v, B);
  }

  function renderIntel(s, v, B) {
    const avg = Math.round(v.cells.reduce((a, c) => a + c.coverage, 0) / v.cells.length);
    const intelPts = s.opsV13 ? Math.round(s.opsV13.intelPoints) : 50;

    $('v190-intel-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG INTEL COVERAGE</span><span class="metric-val mono ${avg >= 78 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 78 ? '+2 Intel/mo & Rival Cooling ACTIVE' : 'Reach 78%+ for Passive Shield'}</span></div>
      <div class="metric-box"><span class="metric-label">JIC INTEL POINTS</span><span class="metric-val mono val-good">${intelPts} / 100</span><span class="metric-sub">Covert Ops Reserve</span></div>
      <div class="metric-box"><span class="metric-label">BLACK SWANS AVERTED</span><span class="metric-val mono val-good">${v.blackSwansAverted}</span><span class="metric-sub">Pre-Emptive Inoculations</span></div>
    `;

    $('v190-cells-grid').innerHTML = v.cells.map((c) => {
      const cd = s.actionCooldowns['ic_' + c.id] || 0;
      const cov = Math.round(c.coverage);
      return `
        <div class="v190-card ${cov >= 84 ? 'elite' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(c.agency)}</span>
            <span class="badge mono ${cov >= 84 ? 'badge-emerald' : 'badge-saffron'}">${cov}% COVERAGE</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(c.name)}</strong>
          <p class="small-muted">${B.esc(c.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${cov >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${cov}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-ic="${c.id}" ${cov >= 98 || cd > 0 ? 'disabled' : ''}>
            ${cov >= 98 ? 'APEX NETWORK ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'EXPAND ASSETS (+10% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v190-cells-grid').querySelectorAll('[data-up-ic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = v.cells.find((x) => x.id === btn.dataset.upIc);
        if (!c) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        c.coverage = clamp(c.coverage + 10, 25, 100);
        if (s.opsV13) s.opsV13.intelPoints = clamp(s.opsV13.intelPoints + 8, 0, 100);
        if (c.id === 'ic_lac') s.defence.sectors.northern_border.readiness += 3;
        if (c.id === 'ic_ior') s.defence.sectors.indian_ocean.readiness += 3;
        if (c.id === 'ic_ib') s.home.stability += 3;
        if (c.id === 'ic_ntro') s.home.cyber += 4;
        s.actionCooldowns['ic_' + c.id] = 3;
        B.clampAllState();
        B.addTicker(s, `JIC DIRECTIVE: Expanded ${c.name} to ${Math.round(c.coverage)}% operational coverage.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderIntel(s, v, B);
      });
    });

    $('v190-intel-count').textContent = `${v.cables.length} CABLES`;
    $('v190-intel-log').innerHTML = v.cables.length
      ? v.cables.map((c) => `
          <div class="alert-item ${c.sev === 'warn' ? 'sev-warn' : 'sev-good'}">
            <div class="item-top-row"><span class="item-title">[${B.esc(c.title)}]</span><span class="item-meta mono">${B.esc(c.date)}</span></div>
            <span class="item-body mono">${B.esc(c.msg)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">JIC encrypted feed active — autonomous early-warning cables log here every quarter.</span></div>';
  }

  function renderMedia(s, v, B) {
    const avg = Math.round(v.media.reduce((a, m) => a + m.sentiment, 0) / v.media.length);
    const tone = avg >= 70 ? 'FAVOURABLE ✓' : avg >= 48 ? 'MIXED' : 'CRITICAL';

    $('v190-med-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">COMPOSITE MEDIA PULSE</span><span class="metric-val mono ${avg >= 70 ? 'val-good' : avg < 45 ? 'val-danger' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${tone}</span></div>
      <div class="metric-box"><span class="metric-label">PUBLIC APPROVAL</span><span class="metric-val mono">${B.getApproval(s).toFixed(1)}%</span><span class="metric-sub">Media Amplifies Trends</span></div>
      <div class="metric-box"><span class="metric-label">OPPOSITION UNITY</span><span class="metric-val mono">${s.v180 ? s.v180.oppUnity : 54}%</span><span class="metric-sub">Cooled Above 70% Pulse</span></div>
    `;

    $('v190-med-grid').innerHTML = v.media.map((m) => `
      <div class="v190-card ${m.sentiment >= 72 ? 'elite' : m.sentiment < 45 ? 'risk-high' : ''}">
        <div class="item-top-row">
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(m.name)}</strong>
          <span class="badge mono ${m.sentiment >= 70 ? 'badge-emerald' : m.sentiment < 45 ? 'badge-crimson' : 'badge-saffron'}">${m.sentiment}%</span>
        </div>
        <div class="small-muted mono" style="font-size:10.5px;">Reach: ${B.esc(m.reach)} · Key Driver: ${B.esc(m.driver)}</div>
        <div class="progress-track"><div class="progress-fill ${m.sentiment >= 70 ? 'fill-emerald' : m.sentiment < 45 ? 'fill-crimson' : 'fill-saffron'}" style="width:${m.sentiment}%"></div></div>
      </div>
    `).join('');

    const acts = [
      { id: 'm_mkb',  title: 'PM National Radio & Townhall Address', sub: '+10 Vernacular & TV Sentiment, +3 Rural, +3 Urban · -4 PC', pc: 4, run: () => { v.media[0].sentiment = Math.round(clamp(v.media[0].sentiment + 10, 20, 98)); v.media[1].sentiment = Math.round(clamp(v.media[1].sentiment + 10, 20, 98)); s.demographics.rural += 3; s.demographics.urban += 3; } },
      { id: 'm_digi', title: 'Youth Creator & Viksit 2047 Digital Showcase', sub: '+14 Youth Digital Sentiment, +4 Youth, -4% Opp Unity · -4 PC', pc: 4, run: () => { v.media[2].sentiment = Math.round(clamp(v.media[2].sentiment + 14, 20, 98)); s.demographics.youth += 4; if (s.v180) s.v180.oppUnity = Math.round(clamp(s.v180.oppUnity - 4, 22, 94)); } },
      { id: 'm_wire', title: 'Global Financial Wire Macro Op-Ed & Investor Call', sub: '+12 Financial Wire, +6 FII Sentiment, +$5B Forex · -4 PC', pc: 4, run: () => { v.media[3].sentiment = Math.round(clamp(v.media[3].sentiment + 12, 20, 98)); s.economy.forex += 5; if (s.v185 && s.v185.market) s.v185.market.fiiSentiment = Math.round(clamp(s.v185.market.fiiSentiment + 6, 18, 98)); } }
    ];

    $('v190-med-actions').innerHTML = acts.map((a) => {
      const cd = s.actionCooldowns['v190m_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-med-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : `-${a.pc} PC`}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v190-med-actions').querySelectorAll('[data-med-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = acts.find((x) => x.id === btn.dataset.medAct);
        if (!act) return;
        if (s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['v190m_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `PMO COMMUNICATIONS: Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderMedia(s, v, B);
      });
    });
  }

  function renderRadar(s, v, B) {
    const risks = evaluateBlackSwans(s, v, B).sort((a, b) => b.prob - a.prob);
    const highN = risks.filter((r) => r.prob >= 55).length;
    const peak = risks[0];

    $('v190-rad-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">PEAK BLACK-SWAN RISK</span><span class="metric-val mono ${peak.prob >= 55 ? 'val-danger' : peak.prob >= 35 ? 'val-warn' : 'val-good'}">${peak.prob}%</span><span class="metric-sub">${B.esc(peak.domain)}</span></div>
      <div class="metric-box"><span class="metric-label">ELEVATED THREATS (&ge;55%)</span><span class="metric-val mono ${highN > 0 ? 'val-danger' : 'val-good'}">${highN} / 5</span><span class="metric-sub">Live 42-Module Risk Scan</span></div>
      <div class="metric-box"><span class="metric-label">INOCULATIONS COMPLETED</span><span class="metric-val mono val-good">${v.blackSwansAverted}</span><span class="metric-sub">Pre-Emptive Shields</span></div>
    `;

    $('v190-rad-grid').innerHTML = risks.map((r) => {
      const cls = r.prob >= 55 ? 'risk-high' : r.prob >= 35 ? 'risk-mid' : '';
      return `
        <div class="v190-radar-row ${cls}">
          <div style="flex:1;min-width:260px;">
            <div class="item-top-row" style="justify-content:flex-start;gap:8px;">
              <span class="badge mono ${r.prob >= 55 ? 'badge-crimson' : r.prob >= 35 ? 'badge-saffron' : 'badge-emerald'}">${r.prob}% RISK</span>
              <span class="badge badge-blue mono">${B.esc(r.domain)}</span>
              <strong style="font-size:13px;color:#f8f2e4;">${B.esc(r.name)}</strong>
            </div>
            <div class="small-muted mono" style="margin-top:3px;">Live Telemetry: ${B.esc(r.detail)}</div>
          </div>
          <button type="button" class="btn-secondary" data-inoc="${r.id}" ${r.canFix ? '' : 'disabled'}>
            ${r.canFix ? B.esc(r.fixLabel) : 'SHIELDED / COOLDOWN'}
          </button>
        </div>
      `;
    }).join('');

    $('v190-rad-grid').querySelectorAll('[data-inoc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = risks.find((x) => x.id === btn.dataset.inoc);
        if (!r || !r.canFix) return;
        r.fix();
        v.blackSwansAverted += 1;
        B.clampAllState();
        B.addTicker(s, `BLACK-SWAN SHIELD: Inoculated "${r.name}" pre-emptively!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderRadar(s, v, B);
      });
    });
  }

  function renderMatrix(s, v, B) {
    const aiMode = s.v160 ? s.v160.mode.toUpperCase() : 'OFF';
    const aiPersona = s.v160 ? s.v160.persona.toUpperCase() : 'CHANAKYA';

    document.querySelectorAll('#v190-intensity-group [data-ai-int]').forEach((b) => {
      b.classList.toggle('active', b.dataset.aiInt === v.worldIntensity);
    });

    $('v190-mat-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE AI ECOSYSTEM</span><span class="metric-val mono val-good">8 AI LAYERS</span><span class="metric-sub">42 Verified Modules Online</span></div>
      <div class="metric-box"><span class="metric-label">AUTONOMOUS PM STATE</span><span class="metric-val mono ${aiMode === 'AUTO' ? 'val-good' : 'val-warn'}">${aiMode} · ${aiPersona}</span><span class="metric-sub">Directives: ${s.v160 ? s.v160.decisionsTaken : 0}</span></div>
      <div class="metric-box"><span class="metric-label">WORLD AI INTENSITY</span><span class="metric-val mono">${v.worldIntensity.toUpperCase()}</span><span class="metric-sub">Scale: ${getIntensityScale(v).toFixed(2)}x</span></div>
    `;

    const agents = [
      { name: '1. Autonomous AI Prime Minister', mod: 'v16.0', status: aiMode, detail: `Archetype: ${aiPersona} · ${s.v160 ? s.v160.decisionsTaken : 0} directives`, go: () => $('btn-v160-aipm')?.click() },
      { name: '2. 4-Minister AI Cabinet Council', mod: 'v16.5', status: 'ONLINE', detail: `NL Orders & Live Ribbon · ${s.v165 ? s.v165.motionsApproved : 0} motions`, go: () => $('btn-v165-council')?.click() },
      { name: '3. Rival Foreign Leaders AI (4)', mod: 'v17.0', status: 'ACTIVE', detail: `${s.v170 ? s.v170.wire.length : 0} diplomatic/grey-zone intercepts`, go: () => $('btn-v170-worldai')?.click() },
      { name: '4. Self-Learning Horizon Engine', mod: 'v17.0', status: s.v170 && s.v170.selfLearningEnabled ? 'LEARNING' : 'PAUSED', detail: `Phases completed: ${s.v170 ? s.v170.completedPhases.length : 0}`, go: () => $('btn-v170-worldai')?.click() },
      { name: '5. Opposition Leader & Floor AI', mod: 'v18.0', status: s.v180 ? s.v180.posture : 'ACTIVE', detail: `Opp Unity ${s.v180 ? s.v180.oppUnity : 54}% · Prod ${s.v180 ? s.v180.sessionProductivity : 78}%`, go: () => $('btn-v180-oppai')?.click() },
      { name: '6. 6-Zone Federal Chief Ministers AI', mod: 'v18.5', status: 'ACTIVE', detail: `${s.v185 ? s.v185.cmLog.length : 0} state council dispatches`, go: () => $('btn-v185-fedai')?.click() },
      { name: '7. Dalal Street FII/DII Sentiment AI', mod: 'v18.5', status: s.v185 ? s.v185.market.regime : 'BULLISH', detail: `FII ${s.v185 ? s.v185.market.fiiSentiment : 66}% · DII ${s.v185 ? s.v185.market.diiSentiment : 74}%`, go: () => $('btn-v185-fedai')?.click() },
      { name: '8. R&AW / IB Intel & Media Pulse AI', mod: 'v19.0', status: 'ONLINE', detail: `${v.blackSwansAverted} black swans averted · ${v.cables.length} JIC cables`, go: () => switchV190Tab('intel') }
    ];

    const grid = $('v190-mat-grid');
    grid.innerHTML = '';
    agents.forEach((a) => {
      const card = document.createElement('div');
      card.className = 'v190-agent-tile';
      card.innerHTML = `
        <div class="item-top-row">
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(a.name)}</strong>
          <span class="badge badge-emerald mono">${B.esc(a.status)}</span>
        </div>
        <span class="small-muted mono" style="font-size:11px;">Module ${B.esc(a.mod)} · ${B.esc(a.detail)}</span>
      `;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-ghost';
      btn.style.alignSelf = 'flex-start';
      btn.textContent = 'OPEN CONSOLE ▶';
      btn.addEventListener('click', () => {
        if (a.mod !== 'v19.0') $('modal-v190').classList.add('hidden');
        a.go();
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function dockV190Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v190-intelai');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'F4';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV190Button();

    if ($('btn-v190-intelai')) $('btn-v190-intelai').addEventListener('click', () => openV190Modal('intel'));
    if ($('btn-close-v190')) $('btn-close-v190').addEventListener('click', () => $('modal-v190').classList.add('hidden'));

    document.querySelectorAll('#v190-tabs [data-v190-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV190Tab(b.dataset.v190Tab));
    });

    document.querySelectorAll('#v190-intensity-group [data-ai-int]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = B.getState(); const v = ensureV190State(s);
        v.worldIntensity = b.dataset.aiInt;
        B.AudioEngine.click(); B.autoSave(); renderMatrix(s, v, B);
      });
    });

    if ($('btn-v190-full-spectate')) {
      $('btn-v190-full-spectate').addEventListener('click', () => {
        if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('auto');
        $('modal-v190').classList.add('hidden');
        B.AudioEngine.success();
        B.showToast('Full 8-Agent Multi-AI Simulation engaged at 4x Blitz!', 'success');
        if (window.RaisinaPolishV55 && window.RaisinaPolishV55.startBlitz) window.RaisinaPolishV55.startBlitz();
        else B.setSpeed(2);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F4') { ev.preventDefault(); openV190Modal('intel'); }
      else if (ev.key === 'Escape' && $('modal-v190')) $('modal-v190').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV190State(B.getState());
    if ($('modal-v190') && !$('modal-v190').classList.contains('hidden')) {
      renderV190Content();
    }
  }

  window.RaisinaAIIntelV190 = { onInit, onPassiveTick, onRender };
})();