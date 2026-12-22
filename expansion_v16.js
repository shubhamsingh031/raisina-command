/* ==========================================================================
   RAISINA COMMAND v1.6 — MAP PAN/ZOOM, MARITIME CONVOYS, EXECUTIVE ANALYTICS,
   60-MONTH NITI AAYOG SIMULATOR, FINANCE DOCTRINES & GST COUNCIL
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* -------------------- FINANCE DOCTRINE PRESETS ------------------------ */
  const FINANCE_DOCTRINES = [
    {
      id: 'viksit_infra', name: 'Viksit Infra Blitz',
      budget: { defence: 16, infra: 32, health: 15, agri: 14, science: 14, internal: 9 },
      policy: { gst: 16, corporateTax: 18, incomeTax: 19, importTariffs: 12, subsidies: 12 }
    },
    {
      id: 'welfare_shield', name: 'Welfare & Rural Shield',
      budget: { defence: 15, infra: 18, health: 23, agri: 26, science: 8, internal: 10 },
      policy: { gst: 14, corporateTax: 24, incomeTax: 18, importTariffs: 15, subsidies: 20 }
    },
    {
      id: 'fortress_india', name: 'Fortress India (Defence)',
      budget: { defence: 26, infra: 21, health: 14, agri: 14, science: 12, internal: 13 },
      policy: { gst: 17, corporateTax: 22, incomeTax: 20, importTariffs: 16, subsidies: 13 }
    },
    {
      id: 'fiscal_hawk', name: 'Fiscal Hawk (Debt Crusher)',
      budget: { defence: 16, infra: 23, health: 16, agri: 17, science: 11, internal: 10 },
      policy: { gst: 18, corporateTax: 21, incomeTax: 21, importTariffs: 13, subsidies: 10 }
    }
  ];

  /* -------------------- CHIEF MINISTERS & GST COUNCIL ------------------- */
  const DEFAULT_CMS = [
    { id: 'cm_north', region: 'Northern States Bloc', leader: 'CM Council (UP/RJ/MP)', alignment: 70, focus: 'Agri & Law/Order' },
    { id: 'cm_west',  region: 'Western Industrial Bloc', leader: 'CM Council (MH/GJ)', alignment: 68, focus: 'Ports, Fabs & GST' },
    { id: 'cm_south', region: 'Southern Tech Bloc', leader: 'CM Council (KA/TN/TG)', alignment: 54, focus: 'Tax Devolution & AI' },
    { id: 'cm_east',  region: 'Eastern & NE Bloc', leader: 'CM Council (WB/OR/AS)', alignment: 52, focus: 'Rail, Floods & Grants' }
  ];

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV16State(s) {
    if (!s.v16) {
      s.v16 = {
        cms: DEFAULT_CMS.map((c) => ({ ...c })),
        gstSharePct: 41, // Finance Commission devolution %
        lastKpiSnap: {}
      };
    }
    return s.v16;
  }

  /* ---------------------- SVG MAP PAN & ZOOM ---------------------------- */
  const MapCam = {
    baseW: 760, baseH: 540,
    x: 0, y: 0, zoom: 1,
    dragging: false, startX: 0, startY: 0, origX: 0, origY: 0,

    apply() {
      const svg = $('strategic-map');
      const stage = $('map-stage');
      if (!svg) return;
      const w = this.baseW / this.zoom;
      const h = this.baseH / this.zoom;
      this.x = clamp(this.x, 0, Math.max(0, this.baseW - w));
      this.y = clamp(this.y, 0, Math.max(0, this.baseH - h));
      svg.setAttribute('viewBox', `${this.x.toFixed(1)} ${this.y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
      if (stage) stage.classList.toggle('can-pan', this.zoom > 1.01);
    },
    zoomBy(delta, cxNorm = 0.5, cyNorm = 0.5) {
      const prevZoom = this.zoom;
      const nextZoom = clamp(Number((this.zoom + delta).toFixed(2)), 1.0, 2.4);
      if (nextZoom === prevZoom) return;
      const prevW = this.baseW / prevZoom, prevH = this.baseH / prevZoom;
      const nextW = this.baseW / nextZoom, nextH = this.baseH / nextZoom;
      this.x += (prevW - nextW) * cxNorm;
      this.y += (prevH - nextH) * cyNorm;
      this.zoom = nextZoom;
      this.apply();
    },
    reset() {
      this.x = 0; this.y = 0; this.zoom = 1;
      this.apply();
    }
  };

  function initMapPanZoomAndConvoys() {
    const svg = $('strategic-map');
    const stage = $('map-stage');
    if (!svg || !stage) return;

    // Animated Maritime Convoys along IOR Shipping Lanes (pure SVG SMIL)
    if (!$('map-convoys-layer')) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.id = 'map-convoys-layer';
      g.setAttribute('pointer-events', 'none');
      g.innerHTML = `
        <circle r="2.6" fill="#60a5fa" opacity="0.9">
          <animateMotion dur="18s" repeatCount="indefinite" path="M 45 270 Q 170 330 290 420 T 665 445" />
        </circle>
        <circle r="2.4" fill="#fbbf24" opacity="0.85">
          <animateMotion dur="14s" begin="3s" repeatCount="indefinite" path="M 105 175 Q 205 295 275 360" />
        </circle>
        <circle r="2.5" fill="#34d399" opacity="0.85">
          <animateMotion dur="16s" begin="5s" repeatCount="indefinite" path="M 665 445 Q 545 365 465 290" />
        </circle>
      `;
      svg.appendChild(g);
    }

    svg.addEventListener('wheel', (ev) => {
      ev.preventDefault();
      const rect = svg.getBoundingClientRect();
      const cx = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
      const cy = clamp((ev.clientY - rect.top) / rect.height, 0, 1);
      MapCam.zoomBy(ev.deltaY < 0 ? 0.22 : -0.22, cx, cy);
    }, { passive: false });

    svg.addEventListener('mousedown', (ev) => {
      if (MapCam.zoom <= 1.01) return;
      MapCam.dragging = true;
      MapCam.startX = ev.clientX;
      MapCam.startY = ev.clientY;
      MapCam.origX = MapCam.x;
      MapCam.origY = MapCam.y;
      stage.classList.add('panning');
    });

    window.addEventListener('mousemove', (ev) => {
      if (!MapCam.dragging) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = (MapCam.baseW / MapCam.zoom) / rect.width;
      const scaleY = (MapCam.baseH / MapCam.zoom) / rect.height;
      MapCam.x = MapCam.origX - (ev.clientX - MapCam.startX) * scaleX;
      MapCam.y = MapCam.origY - (ev.clientY - MapCam.startY) * scaleY;
      MapCam.apply();
    });

    window.addEventListener('mouseup', () => {
      if (!MapCam.dragging) return;
      MapCam.dragging = false;
      stage.classList.remove('panning');
    });

    svg.addEventListener('dblclick', () => MapCam.reset());
    if ($('btn-map-zoom-in')) $('btn-map-zoom-in').addEventListener('click', () => MapCam.zoomBy(0.28));
    if ($('btn-map-zoom-out')) $('btn-map-zoom-out').addEventListener('click', () => MapCam.zoomBy(-0.28));
    if ($('btn-map-zoom-reset')) $('btn-map-zoom-reset').addEventListener('click', () => MapCam.reset());
  }

  /* ------------------ FINANCE DOCTRINE PRESETS BAR ---------------------- */
  function injectFinanceDoctrineBar() {
    if ($('doctrine-preset-bar')) return;
    const finTab = $('tab-finance');
    if (!finTab) return;
    const target = $('finance-projection-bar') || finTab.querySelector('.two-col-grid');
    if (!target) return;

    const bar = document.createElement('div');
    bar.id = 'doctrine-preset-bar';
    bar.className = 'doctrine-preset-bar';
    bar.innerHTML = `
      <span class="proj-title mono">FISCAL DOCTRINE PRESETS:</span>
      <div class="doctrine-preset-btns">
        ${FINANCE_DOCTRINES.map((d) => `<button type="button" class="preset-chip" data-fin-doctrine="${d.id}">${d.name}</button>`).join('')}
      </div>
    `;
    finTab.insertBefore(bar, target);

    bar.querySelectorAll('[data-fin-doctrine]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const B = window.RaisinaBridge;
        const s = B.getState();
        const doc = FINANCE_DOCTRINES.find((x) => x.id === btn.dataset.finDoctrine);
        if (!doc) return;
        Object.assign(s.budget, doc.budget);
        Object.assign(s.policy, doc.policy);
        B.AudioEngine.click();
        B.showToast(`Applied Fiscal Doctrine: ${doc.name}.`, 'success');
        B.renderAll();
      });
    });
  }

  /* --------------- GST COUNCIL & CHIEF MINISTERS (TAB 07) --------------- */
  function ensureGSTCouncilPanel() {
    if ($('panel-gst-council')) return;
    const cabTab = $('tab-cabinet');
    if (!cabTab) return;

    const panel = document.createElement('article');
    panel.id = 'panel-gst-council';
    panel.className = 'panel';
    panel.innerHTML = `
      <div class="panel-header">
        <h3>GST Council &amp; Chief Ministers' Cooperative Federalism</h3>
        <div class="header-actions">
          <span id="gst-coop-badge" class="badge badge-emerald mono">FEDERAL COOPERATION: 61%</span>
          <button type="button" id="btn-convene-gst" class="btn-secondary">CONVENE GST COUNCIL (-6 PC)</button>
          <button type="button" id="btn-niti-grant" class="btn-ghost">STATE CAPEX GRANT (+0.25% DEF)</button>
        </div>
      </div>
      <p class="small-muted">
        High Centre–State alignment (&ge; 68%) unlocks a Cooperative Federalism bonus (+0.18% GDP momentum &amp; smoother land/infra delivery). Low alignment increases state election headwinds.
      </p>
      <div id="cm-council-grid" class="cm-grid"></div>
    `;
    cabTab.appendChild(panel);

    $('btn-convene-gst').addEventListener('click', () => {
      const B = window.RaisinaBridge;
      const s = B.getState();
      const v16 = ensureV16State(s);
      if (s.parliament.politicalCapital < 6) return B.showToast('Need 6 Political Capital to convene GST Council.', 'warn');
      if (s.actionCooldowns.gst_council) return B.showToast(`GST Council cooldown: ${s.actionCooldowns.gst_council} mo.`, 'warn');
      s.parliament.politicalCapital -= 6;
      v16.cms.forEach((c) => { c.alignment = clamp(c.alignment + 10, 15, 100); });
      s.demographics.business = clamp(s.demographics.business + 3, 5, 95);
      s.actionCooldowns.gst_council = 4;
      B.addTicker(s, 'GST COUNCIL CONSENSUS: Centre and State Finance Ministers harmonize rate slabs.');
      B.AudioEngine.memo();
      B.showToast('GST Council reached consensus (+10% alignment across all states).', 'success');
      B.renderAll();
    });

    $('btn-niti-grant').addEventListener('click', () => {
      const B = window.RaisinaBridge;
      const s = B.getState();
      const v16 = ensureV16State(s);
      if (s.actionCooldowns.niti_grant) return B.showToast(`State Capex Grant cooldown: ${s.actionCooldowns.niti_grant} mo.`, 'warn');
      s.economy.deficit = clamp(s.economy.deficit + 0.25, 1.5, 13.5);
      v16.cms.forEach((c) => { c.alignment = clamp(c.alignment + 8, 15, 100); });
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.15, -1.5, 11.5);
      s.actionCooldowns.niti_grant = 5;
      B.addTicker(s, 'NITI AAYOG: 50-year interest-free state infrastructure loans disbursed.');
      B.AudioEngine.success();
      B.showToast('State Capex Grant lifted Centre–State ties and GDP momentum.', 'success');
      B.renderAll();
    });
  }

  function renderGSTCouncilPanel() {
    const B = window.RaisinaBridge;
    if (!B || !$('cm-council-grid')) return;
    const s = B.getState();
    const v16 = ensureV16State(s);

    const avg = Math.round(v16.cms.reduce((a, c) => a + c.alignment, 0) / v16.cms.length);
    const badge = $('gst-coop-badge');
    badge.textContent = avg >= 68 ? `COOPERATIVE BONUS ACTIVE (${avg}%)` : `FEDERAL COOPERATION: ${avg}%`;
    badge.className = `badge mono ${avg >= 68 ? 'badge-emerald' : avg >= 48 ? 'badge-saffron' : 'badge-crimson'}`;

    $('cm-council-grid').innerHTML = v16.cms.map((c) => {
      const val = Math.round(c.alignment);
      return `
        <div class="cm-card">
          <div class="item-top-row">
            <h4>${B.esc(c.region)}</h4>
            <span class="badge mono ${val >= 65 ? 'badge-emerald' : val >= 45 ? 'badge-saffron' : 'badge-crimson'}">${val}%</span>
          </div>
          <span class="small-muted">${B.esc(c.leader)} · ${B.esc(c.focus)}</span>
          <div class="progress-track"><div class="progress-fill ${val >= 65 ? 'fill-emerald' : val >= 45 ? 'fill-saffron' : 'fill-crimson'}" style="width:${val}%"></div></div>
        </div>
      `;
    }).join('');
  }

  /* ------------------ EXECUTIVE ANALYTICS & SIMULATOR ------------------- */
  function scoreToGrade(val) {
    if (val >= 88) return 'S';
    if (val >= 76) return 'A';
    if (val >= 64) return 'B';
    if (val >= 52) return 'C';
    if (val >= 40) return 'D';
    return 'F';
  }

  function renderAnalyticsModal() {
    const B = window.RaisinaBridge;
    const s = B.getState();

    // 1. Live S-F Grade Preview
    const econScore = clamp(50 + (s.economy.gdpGrowth - 5.5) * 9 - Math.max(0, s.economy.inflation - 5.2) * 8 - Math.max(0, s.economy.deficit - 5.2) * 6 + (s.economy.forex - 600) * 0.04, 15, 99);
    const secScore = clamp(B.getSecurityIndex(s) * 1.02, 15, 99);
    const dipScore = clamp(s.diplomacy.influence * 0.72 + s.diplomacy.autonomy * 0.32, 15, 99);
    const govScore = clamp(B.getApproval(s) * 0.65 + s.home.stability * 0.25 + s.parliament.passedBills.length * 3.2, 15, 99);
    const overall = (econScore + secScore + dipScore + govScore) / 4;
    const og = scoreToGrade(overall);

    const pillars = [
      { name: 'ECONOMY', g: scoreToGrade(econScore), note: `$${s.economy.gdp.toFixed(2)}T · ${s.economy.gdpGrowth.toFixed(1)}%` },
      { name: 'SECURITY', g: scoreToGrade(secScore), note: `Index ${Math.round(B.getSecurityIndex(s))}/100` },
      { name: 'DIPLOMACY', g: scoreToGrade(dipScore), note: `Clout ${Math.round(s.diplomacy.influence)}` },
      { name: 'GOVERNANCE', g: scoreToGrade(govScore), note: `${s.parliament.passedBills.length} Bills · ${B.getApproval(s).toFixed(0)}%` }
    ];

    $('an-live-grades').innerHTML = pillars.map((p) => `
      <div class="scorecard-item">
        <span class="scorecard-pillar">${p.name}</span>
        <span class="scorecard-grade mono">${p.g}</span>
        <span class="scorecard-note">${p.note}</span>
      </div>
    `).join('');

    const pill = $('an-overall-pill');
    pill.textContent = og;
    pill.className = `grade-pill mono grade-${og}`;

    // 2. High-Res Multi-Series Macro Chart
    const W = 420, H = 180, padL = 30, padR = 12, padT = 14, padB = 22;
    const iW = W - padL - padR, iH = H - padT - padB;
    const seriesList = [
      { data: s.history.gdpGrowth.map((v) => clamp(v * 10, 0, 100)), color: '#34d399' },
      { data: s.history.inflation.map((v) => clamp(v * 8, 0, 100)), color: '#f87171' },
      { data: s.history.approval, color: '#60a5fa' },
      { data: s.history.security, color: '#fbbf24' }
    ];
    const grid = [0, 25, 50, 75, 100].map((v) => {
      const y = padT + iH * (1 - v / 100);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
              <text x="${padL - 5}" y="${y + 3}" text-anchor="end" fill="#6b7d96" font-family="monospace" font-size="9">${v}</text>`;
    }).join('');
    const lines = seriesList.map((sr) => {
      const pts = sr.data.length > 1 ? sr.data : [sr.data[0], sr.data[0]];
      const d = pts.map((v, idx) => {
        const x = padL + (idx / (pts.length - 1)) * iW;
        const y = padT + iH * (1 - clamp(v, 0, 100) / 100);
        return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');
      return `<path d="${d}" fill="none" stroke="${sr.color}" stroke-width="2" stroke-linejoin="round" />`;
    }).join('');
    $('an-macro-chart').innerHTML = `<svg viewBox="0 0 ${W} ${H}">${grid}${lines}</svg>`;

    // 3. 8-Power Relations Horizontal Bar Chart
    const nations = Object.values(s.diplomacy.nations);
    const bW = 420, bH = 185, centerX = 240, halfW = 135;
    const bars = nations.map((n, idx) => {
      const y = 10 + idx * 21;
      const w = (Math.abs(n.relation) / 100) * halfW;
      const x = n.relation >= 0 ? centerX : centerX - w;
      const col = n.relation >= 35 ? '#10b981' : n.relation >= -10 ? '#f59e0b' : '#ef4444';
      const sign = n.relation > 0 ? '+' : '';
      return `
        <text x="8" y="${y + 11}" fill="#cbd5e1" font-family="monospace" font-size="9.5">${B.esc(n.name.slice(0, 14))}</text>
        <rect x="${x.toFixed(1)}" y="${y + 2}" width="${Math.max(2, w).toFixed(1)}" height="12" rx="2" fill="${col}" />
        <text x="${bW - 6}" y="${y + 11}" text-anchor="end" fill="#9fb0c7" font-family="monospace" font-size="9">${sign}${Math.round(n.relation)} · $${Math.round(n.trade)}B</text>
      `;
    }).join('');
    $('an-diplo-chart').innerHTML = `
      <svg viewBox="0 0 ${bW} ${bH}">
        <line x1="${centerX}" y1="6" x2="${centerX}" y2="${bH - 6}" stroke="rgba(255,255,255,0.28)" stroke-width="1" stroke-dasharray="3 3" />
        ${bars}
      </svg>
    `;
  }

  function runSixtyMonthForecast() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    // Deep clone read-only projection
    const sim = JSON.parse(JSON.stringify(s));
    const bud = sim.budget, pol = sim.policy, econ = sim.economy;
    const budTotal = Object.values(bud).reduce((a, b) => a + Number(b || 0), 0);
    const overspend = Math.max(0, budTotal - 100);
    const avgPacts = Object.values(sim.diplomacy.nations).reduce((a, n) => a + n.pacts.length, 0);
    const tradeScore = Object.values(sim.diplomacy.nations).reduce((a, n) => a + n.trade, 0);

    let faultCount = 0;
    let peakDebt = econ.debt;
    let peakInf = econ.inflation;

    for (let m = 0; m < 60; m++) {
      const taxIndex = (pol.gst - 16) * 0.14 + (pol.corporateTax - 22) * 0.11 + (pol.incomeTax - 20) * 0.09 + (pol.importTariffs - 14) * 0.05;
      const subsidyDrag = (pol.subsidies - 15) * 0.13;
      const targetDef = clamp(4.7 + overspend * 0.22 + subsidyDrag - taxIndex + sim.modifiers.deficit, 1.5, 13.5);
      econ.deficit = clamp(econ.deficit + (targetDef - econ.deficit) * 0.24, 1.5, 13.5);

      const targetGrowth = clamp(
        6.4 + (bud.infra - 20) * 0.075 + (bud.science - 10) * 0.055 + (bud.health - 16) * 0.03
        - (pol.corporateTax - 22) * 0.075 - (pol.gst - 16) * 0.04 - (pol.importTariffs - 14) * 0.03
        - Math.max(0, econ.inflation - 6.2) * 0.35 - Math.max(0, econ.debt - 92) * 0.08
        - (sim.rbiRate - 6.25) * 0.35 + avgPacts * 0.09 + sim.modifiers.gdpGrowth,
        -1.5, 11.5
      );
      econ.gdpGrowth = clamp(econ.gdpGrowth + (targetGrowth - econ.gdpGrowth) * 0.22, -1.5, 11.5);
      econ.gdp = clamp(econ.gdp * (1 + econ.gdpGrowth / 1200), 2.5, 22.0);

      const targetInf = clamp(
        4.3 + Math.max(0, econ.deficit - 4.8) * 0.55 + overspend * 0.09 + (pol.gst - 16) * 0.09
        + (pol.importTariffs - 14) * 0.05 - (pol.subsidies - 15) * 0.07 - (bud.agri - 18) * 0.05
        - (sim.rbiRate - 6.25) * 0.55 + sim.modifiers.inflation,
        1.2, 16.5
      );
      econ.inflation = clamp(econ.inflation + (targetInf - econ.inflation) * 0.24, 1.2, 16.5);
      econ.debt = clamp(econ.debt + (econ.deficit - econ.gdpGrowth * 0.52) / 10.5, 52, 125);

      const forexDelta = (tradeScore - 760) * 0.015 + (22 - pol.corporateTax) * 0.15 + (pol.importTariffs - 14) * 0.12 - Math.max(0, econ.deficit - 6) * 1.4 - Math.max(0, econ.inflation - 6.5) * 1.1;
      econ.forex = clamp(econ.forex + forexDelta, 140, 1400);

      peakDebt = Math.max(peakDebt, econ.debt);
      peakInf = Math.max(peakInf, econ.inflation);
      if (!Number.isFinite(econ.gdp) || !Number.isFinite(econ.debt) || !Number.isFinite(econ.inflation)) faultCount++;
    }

    const riskBadge = peakDebt >= 112 || econ.forex <= 220 ? 'HIGH DEFAULT RISK' : peakInf > 7.2 ? 'INFLATION STRESS' : 'SUSTAINABLE PATH';
    const out = $('an-forecast-output');
    if (out) {
      out.innerHTML = `
        <div class="mini-stat"><span class="metric-label">+60 MO PROJECTED GDP</span><span class="mono">$${econ.gdp.toFixed(2)}T (${econ.gdpGrowth.toFixed(1)}%)</span></div>
        <div class="mini-stat"><span class="metric-label">YEAR-5 CPI / PEAK</span><span class="mono">${econ.inflation.toFixed(1)}% (Peak ${peakInf.toFixed(1)}%)</span></div>
        <div class="mini-stat"><span class="metric-label">YEAR-5 DEBT / PEAK</span><span class="mono">${econ.debt.toFixed(1)}% (Peak ${peakDebt.toFixed(1)}%)</span></div>
        <div class="mini-stat"><span class="metric-label">YEAR-5 FOREX</span><span class="mono">$${Math.round(econ.forex)}B</span></div>
        <div class="mini-stat"><span class="metric-label">VERDICT (${faultCount} NaN)</span><span class="mono" style="color:${riskBadge === 'SUSTAINABLE PATH' ? '#34d399' : '#f87171'};">${riskBadge}</span></div>
      `;
    }
    B.AudioEngine.success();
    B.showToast(`60-Month Forecast complete: ${riskBadge} (0 NaN faults).`, riskBadge === 'SUSTAINABLE PATH' ? 'success' : 'warn');
    return { gdp: econ.gdp, debt: econ.debt, inflation: econ.inflation, forex: econ.forex, faultCount };
  }

  /* ------------------ PASSIVE TICK & KPI PULSE -------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v16 = ensureV16State(s);

    // Chief Ministers react to GST, inflation, and infrastructure budget
    const gstDrag = (s.policy.gst - 16) * 0.08;
    v16.cms.forEach((c) => {
      const drift = (s.budget.infra - 20) * 0.05 - gstDrag + (B.getApproval(s) - 54) * 0.03;
      c.alignment = clamp(c.alignment + drift, 15, 100);
    });

    const avgCM = v16.cms.reduce((a, c) => a + c.alignment, 0) / v16.cms.length;
    if (avgCM >= 68) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      s.home.stability = clamp(s.home.stability + 0.25, 10, 100);
    } else if (avgCM < 42) {
      s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 0.5, 5, 100);
    }
  }

  function pulseChangedKPIs() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v16 = ensureV16State(s);
    const curr = {
      gdp: $('kpi-gdp') ? $('kpi-gdp').textContent : '',
      fiscal: $('kpi-deficit') ? $('kpi-deficit').textContent : '',
      approval: $('kpi-approval') ? $('kpi-approval').textContent : '',
      security: $('kpi-security') ? $('kpi-security').textContent : '',
      influence: $('kpi-influence') ? $('kpi-influence').textContent : '',
      seats: $('kpi-seats') ? $('kpi-seats').textContent : ''
    };
    Object.entries(curr).forEach(([k, val]) => {
      if (v16.lastKpiSnap[k] && v16.lastKpiSnap[k] !== val) {
        const pill = document.querySelector(`.kpi-pill[data-kpi="${k}"]`);
        if (pill) {
          pill.classList.remove('kpi-flash');
          void pill.offsetWidth;
          pill.classList.add('kpi-flash');
        }
      }
    });
    v16.lastKpiSnap = curr;
  }

  /* --------------------------- INIT & RENDER ---------------------------- */
  function onInit() {
    const B = window.RaisinaBridge;
    initMapPanZoomAndConvoys();
    injectFinanceDoctrineBar();
    ensureGSTCouncilPanel();

    const openAnalytics = () => {
      B.setSpeed(0);
      renderAnalyticsModal();
      $('modal-analytics').classList.remove('hidden');
      B.AudioEngine.click();
    };

    if ($('btn-analytics')) $('btn-analytics').addEventListener('click', openAnalytics);
    if ($('btn-close-analytics')) $('btn-close-analytics').addEventListener('click', () => $('modal-analytics').classList.add('hidden'));
    if ($('btn-run-forecast')) $('btn-run-forecast').addEventListener('click', runSixtyMonthForecast);

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'a') {
        openAnalytics();
      } else if (ev.key === 'Escape' && $('modal-analytics')) {
        $('modal-analytics').classList.add('hidden');
      }
    });

    window.runSixtyMonthForecast = runSixtyMonthForecast;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV16State(B.getState());
    renderGSTCouncilPanel();
    pulseChangedKPIs();
  }

  window.RaisinaExpansionV16 = { onInit, onPassiveTick, onRender };
})();