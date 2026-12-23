/* ==========================================================================
   RAISINA COMMAND v8.5 — ANRF R&D & BRAIN-GAIN, 35M GLOBAL DIASPORA HUBS,
   CARBON CREDIT TRADING SCHEME (CCTS) & MASTER ALL-SYSTEMS DIRECTORY
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 5 GLOBAL DIASPORA CORRIDORS ---------------------- */
  const DIASPORA_BASE = [
    { id: 'dia_gulf', name: 'Gulf Cooperation Council',   popM: 9.2, clout: 74, remitB: 48, nation: 'gulf',       note: 'Largest remittance anchor; healthcare, energy & construction.' },
    { id: 'dia_us',   name: 'North America (US & Canada)',popM: 5.6, clout: 80, remitB: 34, nation: 'us',         note: 'Silicon Valley CEOs, AI researchers, doctors & capital lobbying.' },
    { id: 'dia_eu',   name: 'United Kingdom & Europe',    popM: 2.9, clout: 72, remitB: 18, nation: 'eu',         note: 'City of London finance, pharma R&D & parliamentary caucuses.' },
    { id: 'dia_apac', name: 'ASEAN, Australia & Japan',   popM: 4.3, clout: 68, remitB: 16, nation: 'asean',      note: 'Indo-Pacific trade, universities & maritime connectivity.' },
    { id: 'dia_afr',  name: 'Africa & Global South',      popM: 3.2, clout: 66, remitB: 12, nation: 'south_asia', note: 'Industrial groups, pharma distribution & Global South diplomacy.' }
  ];

  /* ---------------- 2. MASTER ALL-SYSTEMS DIRECTORY --------------------- */
  const MASTER_DIRECTORY = [
    { group: 'STRATEGY',   key: 'Y', label: '🎯 Viksit Bharat 2047 Masterplan', desc: '5-Tier Ladder, Defence Exports, 6 Corridors & Era Timeline', open: () => $('btn-v70-masterplan')?.click() },
    { group: 'INBOX',      key: 'I', label: '📥 PM Decision Inbox (Zero-Popup)',desc: 'Silent Cabinet briefings you resolve on your own schedule',   open: () => $('btn-v65-inbox')?.click() },
    { group: 'AUTOMATION', key: 'P', label: '🤖 PMO Standing-Orders Autopilot', desc: '8 automated cabinet directives ideal for 2x / 4x Blitz',      open: () => $('btn-v60-auto')?.click() },
    { group: 'REFORMS',    key: 'K', label: '⚖️ Constitutional Reforms & Census',desc: 'Amendments, Census 2027, Tax Act 2025, Blue Economy & MSMEs',open: () => $('btn-v75-reforms')?.click() },
    { group: 'INFRA & AI', key: 'U', label: '⚡ Power Grid, Rail, DPI & Tours',  desc: 'National GW Grid, Railways/Aviation, DPI 2.0 & Air India One',open: () => $('btn-v80-grid')?.click() },
    { group: 'OPS HUB',    key: 'X', label: '⚡ Chanakya AI, ISRO & Courts',     desc: 'Diagnostic Co-Pilot, Live Rocket Launches, PPP & Supreme Ct',open: () => $('btn-v45-hub')?.click() },
    { group: 'COMMAND',    key: 'G', label: '★ Theatre OrBat, Treaties & Bills',desc: '12 Military Units, Treaty Table, Custom Bills, RBI & Press',  open: () => $('btn-v35-suite')?.click() },
    { group: 'WAR ROOM',   key: 'W', label: '⚔ Tactical Wargame & Scenarios',   desc: '5-Sector Conflict, 8 Sensex Sectors, Spy Cells & Scenarios',  open: () => $('btn-v40-warroom')?.click() },
    { group: 'GLOBAL',     key: 'V', label: '🌐 UNSC Summits, NIIF & Shadow',   desc: 'Multilateral Resolutions, Supply Chains, Wealth Fund & NDMA', open: () => $('btn-v50-global')?.click() },
    { group: 'REALISM',    key: 'R', label: '🇮🇳 Bharat Realpolitik Desk',       desc: 'IMD Monsoon, FCI Buffer, Thermal Coal, SPR, BRO & NCA Triad', open: () => $('btn-realism-desk')?.click() },
    { group: 'FEDERAL',    key: 'B', label: '🗺️ 36-State Federal Atlas',        desc: 'All 28 States + 8 UTs (543 seats) & Extended Diplomacy',      open: () => $('btn-atlas-open')?.click() },
    { group: 'RESEARCH',   key: 'T', label: '🔬 24-Program Strategic Tech Tree',desc: 'Project Kusha, AMCA, Semicon 2.0, Chandrayaan-4 & Vadhavan',  open: () => $('btn-tech-open')?.click() },
    { group: 'ELECTORAL',  key: 'C', label: '🗳️ 543 Seats & 100 Schemes',       desc: 'Individual Lok Sabha battlegrounds & 100 national schemes',   open: () => $('btn-seats543-open')?.click() },
    { group: 'URBAN',      key: 'L', label: '🏙️ 8 Megacities & World Watch',    desc: 'Delhi/Mumbai/Bengaluru AQI & Transit + 6 World Flashpoints',  open: () => $('btn-v65-metros')?.click() },
    { group: 'MEDIA',      key: 'N', label: '📰 The Raisina Chronicle Press',   desc: 'Dynamic multi-column national newspaper & .txt export',       open: () => $('btn-v60-news')?.click() },
    { group: 'TELEMETRY',  key: 'A', label: '📊 Executive Analytics & Forecast',desc: 'Live S–F Grade Forecast, 36-Mo Charts & 60-Mo Stress Sim',    open: () => $('btn-analytics')?.click() },
    { group: 'ENGINE',     key: 'E', label: '⚙️ Engine Lab & 500-Run Monte Carlo',desc: 'Web Worker 500-Timeline Simulator, FPS & 120-Mo Benchmark', open: () => $('btn-engine-diag')?.click() },
    { group: 'AUDIO',      key: 'M', label: '♫ War Room Lossless Soundtrack',   desc: '6-Track 44.1kHz Stereo Adaptive War Room Music Player',       open: () => $('btn-ost-toggle')?.click() }
  ];

  let activeV85Tab = 'rnd';

  function ensureV85State(s) {
    if (!s.v85) {
      s.v85 = {
        rnd: {
          rdPctGdp: 0.68,
          patentsK: 92,
          topUnis: 2,
          brainGain: 42
        },
        diaspora: DIASPORA_BASE.map((d) => ({ ...d })),
        carbon: {
          intensityDropPct: 34.0,
          creditPriceRs: 1450,
          creditsMT: 18.0,
          forestSinkPct: 24.8,
          ndcAchieved: false,
          totalSoldMT: 0
        }
      };
    }
    return s.v85;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV85State(s);

    // 1. ANRF R&D & Reverse Brain-Gain
    const r = v.rnd;
    const sciPush = (s.budget.science - 10) * 0.008;
    r.rdPctGdp = Number(clamp(r.rdPctGdp + sciPush, 0.50, 2.80).toFixed(2));
    r.patentsK = Math.round(clamp(r.patentsK + 0.6 + (r.rdPctGdp - 0.65) * 2.4, 70, 500));
    r.brainGain = clamp(r.brainGain + (r.rdPctGdp - 0.72) * 0.45 + (s.economy.gdpGrowth - 6.5) * 0.15, 20, 99);

    if (r.brainGain >= 65) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.05, -1.5, 11.5);
      s.home.cyber = clamp(s.home.cyber + 0.25, 15, 100);
      s.demographics.youth = clamp(s.demographics.youth + 0.2, 5, 95);
    }

    // 2. 35M Global Diaspora Dividend
    const avgClout = v.diaspora.reduce((a, d) => a + d.clout, 0) / v.diaspora.length;
    if (avgClout >= 78) {
      s.economy.forex = clamp(s.economy.forex + 1.2, 140, 1400);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.18, 10, 100);
    }

    // 3. Carbon Credit Trading Scheme (CCTS) Monthly Accrual
    const c = v.carbon;
    const cleanPct = s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
    const monthlyCredits = clamp(0.8 + (cleanPct - 42) * 0.06 + (c.forestSinkPct - 24) * 0.14, 0.4, 5.0);
    c.creditsMT = Number(clamp(c.creditsMT + monthlyCredits, 0, 180).toFixed(1));
    c.intensityDropPct = Number(clamp(c.intensityDropPct + (cleanPct - 44) * 0.015 + (c.forestSinkPct - 24.8) * 0.01, 28, 72).toFixed(1));

    if (!c.ndcAchieved && c.intensityDropPct >= 45.0) {
      c.ndcAchieved = true;
      s.diplomacy.influence = clamp(s.diplomacy.influence + 6, 10, 100);
      s.economy.forex = clamp(s.economy.forex + 12, 140, 1400);
      B.addTicker(s, 'CLIMATE LEADERSHIP: India beats 45% Carbon Intensity NDC Target ahead of schedule (+$12B Forex, +6 Influence)!');
      B.addMilestone(s, 'Achieved 45% Carbon Intensity NDC Target via CCTS & Clean Grid.');
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV85Modal(tab = 'rnd') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV85Tab(tab);
    $('modal-v85').classList.remove('hidden');
  }

  function switchV85Tab(tab) {
    activeV85Tab = tab;
    document.querySelectorAll('#v85-tabs [data-v85-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v85Tab === tab));
    ['rnd', 'diaspora', 'carbon', 'directory'].forEach((k) => {
      const el = $(`v85-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV85Content();
  }

  function renderV85Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV85State(s);

    if (activeV85Tab === 'rnd') renderRnd(s, v, B);
    if (activeV85Tab === 'diaspora') renderDiaspora(s, v, B);
    if (activeV85Tab === 'carbon') renderCarbon(s, v, B);
    if (activeV85Tab === 'directory') renderDirectory(B);
  }

  function renderRnd(s, v, B) {
    const r = v.rnd;
    $('v85-rnd-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">R&amp;D SPEND (% OF GDP)</span><span class="metric-val mono ${r.rdPctGdp >= 1.2 ? 'val-good' : 'val-warn'}">${r.rdPctGdp.toFixed(2)}%</span><span class="metric-sub">2035 Target: 2.00% GDP</span></div>
      <div class="metric-box"><span class="metric-label">ANNUAL PATENTS FILED</span><span class="metric-val mono val-good">${r.patentsK}K / yr</span><span class="metric-sub">Deep-Tech IP Velocity</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL TOP-200 UNIS</span><span class="metric-val mono">${r.topUnis}</span><span class="metric-sub">IIT / IISc / AIIMS Hubs</span></div>
      <div class="metric-box"><span class="metric-label">REVERSE BRAIN-GAIN</span><span class="metric-val mono ${r.brainGain >= 65 ? 'val-good' : 'val-warn'}">${Math.round(r.brainGain)}%</span><span class="metric-sub">${r.brainGain >= 65 ? 'Bonus ACTIVE (+GDP/Cyber)' : '65%+ Unlocks Dividend'}</span></div>
    `;

    const bg = $('v85-braingain-badge');
    bg.textContent = r.brainGain >= 65 ? `NET BRAIN GAIN (${Math.round(r.brainGain)}%)` : `BRAIN GAIN: ${Math.round(r.brainGain)}%`;
    bg.className = `badge mono ${r.brainGain >= 65 ? 'badge-emerald' : 'badge-saffron'}`;

    $('v85-rnd-meters').innerHTML = `
      <div class="meter-row"><span>R&amp;D Intensity (Target 2.00% GDP)</span><span class="mono">${r.rdPctGdp.toFixed(2)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${clamp((r.rdPctGdp / 2.0) * 100, 10, 100)}%"></div></div>
      <div class="meter-row"><span>Global Scientist &amp; Founder Retention</span><span class="mono">${Math.round(r.brainGain)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${r.brainGain >= 65 ? 'fill-emerald' : 'fill-saffron'}" style="width:${Math.round(r.brainGain)}%"></div></div>
    `;

    const actions = [
      { id: 'anrf_grant', title: 'Anusandhan NRF Private-Matching Grant', sub: '+0.16% R&D/GDP, +7 Brain Gain, +12K Patents · Def +0.18%', run: () => { r.rdPctGdp = Number(clamp(r.rdPctGdp + 0.16, 0.5, 2.8).toFixed(2)); r.brainGain = clamp(r.brainGain + 7, 20, 99); r.patentsK += 12; s.economy.deficit += 0.18; } },
      { id: 'iit_global', title: 'Global IIT Overseas & AIIMS Research Campuses', sub: '+2 Top-200 Unis, +5 Influence, +4 Youth · -5 PC', pc: 5, run: () => { r.topUnis = clamp(r.topUnis + 2, 2, 24); s.diplomacy.influence += 5; s.demographics.youth += 4; } },
      { id: 'oci_fellow', title: 'OCI Deep-Tech Return Fellowship (VAIBHAV)', sub: '+10 Brain Gain, +5 Cyber, +$6B Forex · -4 PC', pc: 4, run: () => { r.brainGain = clamp(r.brainGain + 10, 20, 99); s.home.cyber += 5; s.economy.forex += 6; } },
      { id: 'patent_ipo', title: 'Deep-Tech Patent Fast-Track & Startup IPO Desk', sub: '+18K Patents, +5 Business, +0.10% GDP · -4 PC', pc: 4, run: () => { r.patentsK += 18; s.demographics.business += 5; s.economy.gdpGrowth += 0.10; } }
    ];

    $('v85-rnd-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['rnd_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-rnd-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'CAPEX')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v85-rnd-actions').querySelectorAll('[data-rnd-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.rndAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['rnd_' + act.id] = 4;
        B.clampAllState();
        B.addTicker(s, `ANUSANDHAN NRF: Launched "${act.title}" — Indian R&D intensity now ${r.rdPctGdp.toFixed(2)}% of GDP.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderRnd(s, v, B);
      });
    });
  }

  function renderDiaspora(s, v, B) {
    const totalPop = v.diaspora.reduce((a, d) => a + d.popM, 0).toFixed(1);
    const totalRem = Math.round(v.diaspora.reduce((a, d) => a + d.remitB, 0));
    const avgClout = Math.round(v.diaspora.reduce((a, d) => a + d.clout, 0) / v.diaspora.length);

    $('v85-dia-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OVERSEAS INDIAN BASE</span><span class="metric-val mono">${totalPop}M+</span><span class="metric-sub">5 Strategic Corridors</span></div>
      <div class="metric-box"><span class="metric-label">EST. ANNUAL REMITTANCES</span><span class="metric-val mono val-good">$${totalRem}B / yr</span><span class="metric-sub">World #1 Forex Anchor</span></div>
      <div class="metric-box"><span class="metric-label">AVG DIASPORA CLOUT</span><span class="metric-val mono ${avgClout >= 78 ? 'val-good' : 'val-warn'}">${avgClout} / 100</span><span class="metric-sub">${avgClout >= 78 ? '+$1.2B/mo & +Influence ACTIVE' : 'Reach 78+ for Monthly Bonus'}</span></div>
    `;

    $('v85-dia-grid').innerHTML = v.diaspora.map((d) => {
      const cd = s.actionCooldowns['dia_' + d.id] || 0;
      const cl = Math.round(d.clout);
      return `
        <div class="v85-dia-card">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(d.name)}</strong>
            <span class="badge badge-emerald mono">${d.popM}M · $${d.remitB}B</span>
          </div>
          <p class="small-muted">${B.esc(d.note)}</p>
          <div class="meter-row"><span>Diaspora Influence &amp; Mobilization</span><span class="mono">${cl}%</span></div>
          <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${cl}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-dia-act="${d.id}:summit" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'PRAVASI SUMMIT (-4 PC)'}</button>
            <button type="button" class="btn-ghost" data-dia-act="${d.id}:shield" ${cd > 0 ? 'disabled' : ''}>CONSULAR SHIELD</button>
          </div>
        </div>
      `;
    }).join('');

    $('v85-dia-grid').querySelectorAll('[data-dia-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [did, kind] = btn.dataset.diaAct.split(':');
        const d = v.diaspora.find((x) => x.id === did);
        if (!d) return;
        if (kind === 'summit') {
          if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 4;
          d.clout = clamp(d.clout + 10, 20, 100);
          d.remitB = Math.round(clamp(d.remitB + 4, 5, 120));
          s.economy.forex += 6;
          if (s.diplomacy.nations[d.nation]) s.diplomacy.nations[d.nation].relation += 5;
        } else {
          d.clout = clamp(d.clout + 8, 20, 100);
          s.economy.deficit += 0.1;
          s.demographics.urban += 2; s.demographics.rural += 2;
          s.diplomacy.influence += 2;
        }
        s.actionCooldowns['dia_' + did] = 4;
        B.clampAllState();
        B.addTicker(s, `PRAVASI BHARATIYA: Strengthened Indian diaspora network in ${d.name}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderDiaspora(s, v, B);
      });
    });
  }

  function renderCarbon(s, v, B) {
    const c = v.carbon;
    $('v85-co2-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CARBON INTENSITY DROP</span><span class="metric-val mono ${c.intensityDropPct >= 45 ? 'val-good' : 'val-warn'}">${c.intensityDropPct.toFixed(1)}%</span><span class="metric-sub">2030 NDC Target: 45.0%</span></div>
      <div class="metric-box"><span class="metric-label">BANKED CARBON CREDITS</span><span class="metric-val mono val-good">${c.creditsMT.toFixed(1)} MT</span><span class="metric-sub">Ready for Export Auction</span></div>
      <div class="metric-box"><span class="metric-label">FOREST &amp; MANGROVE COVER</span><span class="metric-val mono">${c.forestSinkPct.toFixed(1)}%</span><span class="metric-sub">National Target: 33.0%</span></div>
      <div class="metric-box"><span class="metric-label">CREDITS AUCTIONED</span><span class="metric-val mono">${c.totalSoldMT} MT</span><span class="metric-sub">CCTS Price: ₹${c.creditPriceRs}/t</span></div>
    `;

    $('v85-ndc-badge').textContent = c.ndcAchieved ? 'NDC 45% ACHIEVED ✓' : `NDC: ${c.intensityDropPct.toFixed(1)}% / 45%`;
    $('v85-ndc-badge').className = `badge mono ${c.ndcAchieved ? 'badge-emerald' : 'badge-blue'}`;
    $('v85-co2-price-badge').textContent = `₹${c.creditPriceRs.toLocaleString('en-IN')} / TONNE`;

    $('v85-co2-meters').innerHTML = `
      <div class="meter-row"><span>GDP Carbon Intensity Reduction (Target 45%)</span><span class="mono">${c.intensityDropPct.toFixed(1)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${clamp((c.intensityDropPct / 45) * 100, 10, 100)}%"></div></div>
      <div class="meter-row"><span>National Forest &amp; Mangrove Carbon Sink (Target 33%)</span><span class="mono">${c.forestSinkPct.toFixed(1)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${clamp((c.forestSinkPct / 33) * 100, 10, 100)}%"></div></div>
    `;

    const actions = [
      { id: 'c_auction', title: 'Auction 10 MT Carbon Credits to EU & Japan', sub: '-10 MT Credits -> +$8B Forex, +4 EU/Japan Rel', disabled: c.creditsMT < 10, run: () => { c.creditsMT = Number(clamp(c.creditsMT - 10, 0, 180).toFixed(1)); c.totalSoldMT += 10; s.economy.forex += 8; s.diplomacy.nations.eu.relation += 4; s.diplomacy.nations.japan.relation += 4; } },
      { id: 'c_forest',  title: 'MISHTI Mangrove & Aravalli Green Wall Drive', sub: '+1.6% Forest Cover, +6 MT Credits, +3 Disaster · Def +0.14%', run: () => { c.forestSinkPct = Number(clamp(c.forestSinkPct + 1.6, 20, 42).toFixed(1)); c.creditsMT += 6; s.home.disaster += 3; s.economy.deficit += 0.14; } },
      { id: 'c_steel',   title: 'Green Steel & Cement Carbon Intensity Mandate', sub: '+3.0% Intensity Drop, +8 MT Credits, +3 Influence, -2 Biz', run: () => { c.intensityDropPct = Number(clamp(c.intensityDropPct + 3.0, 28, 72).toFixed(1)); c.creditsMT += 8; s.diplomacy.influence += 3; s.demographics.business -= 2; } },
      { id: 'c_market',  title: 'Expand Rooftop Solar & EV Carbon Offset Trading', sub: '+2.0% Intensity Drop, +₹220 Credit Price, +3 Urban · -4 PC', pc: 4, run: () => { c.intensityDropPct = Number(clamp(c.intensityDropPct + 2.0, 28, 72).toFixed(1)); c.creditPriceRs = clamp(c.creditPriceRs + 220, 900, 4500); s.demographics.urban += 3; } }
    ];

    $('v85-co2-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['co2_' + a.id] || 0;
      const dis = cd > 0 || a.disabled;
      return `
        <button type="button" class="diplo-btn" data-co2-act="${a.id}" ${dis ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : a.disabled ? 'NEED 10 MT' : (a.pc ? `-${a.pc} PC` : 'CCTS')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v85-co2-actions').querySelectorAll('[data-co2-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.co2Act);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['co2_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `CARBON EXCHANGE (CCTS): Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCarbon(s, v, B);
      });
    });
  }

  function renderDirectory(B) {
    const el = $('v85-dir-grid');
    if (!el) return;
    el.innerHTML = MASTER_DIRECTORY.map((item, i) => `
      <button type="button" class="v85-dir-btn" data-dir-idx="${i}">
        <div class="item-top-row">
          <span class="badge badge-neutral mono">${B.esc(item.group)}</span>
          <span class="kbd">${B.esc(item.key)}</span>
        </div>
        <strong style="font-size:12.5px;">${B.esc(item.label)}</strong>
        <span class="small-muted">${B.esc(item.desc)}</span>
      </button>
    `).join('');

    el.querySelectorAll('[data-dir-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = MASTER_DIRECTORY[Number(btn.dataset.dirIdx)];
        $('modal-v85').classList.add('hidden');
        if (item && item.open) item.open();
      });
    });
  }

  function dockV85Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v85-rnd');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'O';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    dockV85Button();

    if ($('btn-v85-rnd')) $('btn-v85-rnd').addEventListener('click', () => openV85Modal('rnd'));
    if ($('btn-close-v85')) $('btn-close-v85').addEventListener('click', () => $('modal-v85').classList.add('hidden'));

    document.querySelectorAll('#v85-tabs [data-v85-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV85Tab(b.dataset.v85Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'o') openV85Modal('rnd');
      else if (ev.key === 'Escape' && $('modal-v85')) $('modal-v85').classList.add('hidden');
    });

    window.openRaisinaRnD = openV85Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV85State(B.getState());
    if ($('modal-v85') && !$('modal-v85').classList.contains('hidden')) {
      renderV85Content();
    }
  }

  window.RaisinaFeaturesV85 = { onInit, onPassiveTick, onRender };
})();