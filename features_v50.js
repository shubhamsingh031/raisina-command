/* ==========================================================================
   RAISINA COMMAND v5.0 — GLOBAL GOVERNANCE, SUPPLY CHAINS, NIIF,
   NDMA HADR COMMAND & OPPOSITION SHADOW CABINET
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ---------------- 1. MULTILATERAL SUMMIT RESOLUTIONS ------------------ */
  const RESOLUTIONS = [
    {
      id: 'res_unsc', forum: 'UN GENERAL ASSEMBLY', name: 'UNSC Permanent Seat & Veto Reform Text', pc: 14,
      backers: ['us', 'russia', 'eu', 'japan'],
      desc: 'Coalition text backing India’s permanent membership on a reformed UN Security Council.',
      tags: ['+14 Influence', '+8 Autonomy', '+6 Urban'],
      onPass: (s) => { s.diplomacy.influence += 14; s.diplomacy.autonomy += 8; s.demographics.urban += 6; }
    },
    {
      id: 'res_dpi', forum: 'G20 DIGITAL COMPACT', name: 'Global DPI & Open UPI Architecture Standard', pc: 9,
      backers: ['eu', 'japan', 'asean', 'gulf'],
      desc: 'Adopts India Stack and instant cross-border payments as the G20 benchmark for emerging economies.',
      tags: ['+$18B Forex', '+8 Influence', '+5 Youth'],
      onPass: (s) => { s.economy.forex += 18; s.diplomacy.influence += 8; s.demographics.youth += 5; }
    },
    {
      id: 'res_quad', forum: 'QUAD INDO-PACIFIC', name: 'Indo-Pacific Maritime Domain & Cable Charter', pc: 10,
      backers: ['us', 'japan', 'asean'],
      desc: 'Establishes joint subsea cable protection and real-time maritime satellite sharing across the IOR.',
      tags: ['+10 IOR Ready', '+6 Navy Mod', 'China -6'],
      onPass: (s) => { s.defence.sectors.indian_ocean.readiness += 10; s.defence.branches.navy.modernization += 6; s.diplomacy.nations.china.relation -= 6; }
    },
    {
      id: 'res_brics', forum: 'BRICS+ FINANCE', name: 'Bilateral Local-Currency Trade Settlement Rail', pc: 10,
      backers: ['russia', 'gulf', 'south_asia'],
      desc: 'Expands Rupee trade clearing across Eurasian and Gulf energy suppliers without dollar sanctions risk.',
      tags: ['+9 Autonomy', '+$14B Forex', '-0.25% CPI'],
      onPass: (s) => { s.diplomacy.autonomy += 9; s.economy.forex += 14; s.modifiers.inflation -= 0.25; }
    },
    {
      id: 'res_climate', forum: 'COP CLIMATE SUMMIT', name: '$300B Global South Concessional Green Fund', pc: 11,
      backers: ['eu', 'japan', 'south_asia', 'asean'],
      desc: 'Secures low-interest green transition financing for Indian solar, storage, and green-steel mills.',
      tags: ['+$20B Forex', '-0.3% Deficit', '+6 Influence'],
      onPass: (s) => { s.economy.forex += 20; s.economy.deficit -= 0.3; s.diplomacy.influence += 6; }
    },
    {
      id: 'res_minerals', forum: 'CRITICAL MINERALS FORUM', name: 'Trusted Critical Minerals & Refining Pact', pc: 10,
      backers: ['us', 'japan', 'eu', 'asean'],
      desc: 'Locks resilient lithium, cobalt, and gallium supply chains for Indian EV and semiconductor fabs.',
      tags: ['+0.3% GDP', '+6 Business', '-12% Mineral Dep'],
      onPass: (s) => {
        s.modifiers.gdpGrowth += 0.3; s.demographics.business += 6;
        if (s.v50) {
          const item = s.v50.supply.find((x) => x.id === 'sup_lithium');
          if (item) item.importDep = clamp(item.importDep - 12, 10, 95);
        }
      }
    }
  ];

  /* ---------------- 2. 5-COMMODITY SUPPLY CHAIN MATRIX ------------------ */
  const SUPPLY_BASE = [
    { id: 'sup_crude',   name: 'Crude Oil & LNG',          importDep: 85, target: 55, note: 'Drives CPI inflation & CAD during Gulf shocks.', bonusGiven: false },
    { id: 'sup_wafers',  name: 'Semiconductor Wafers',     importDep: 88, target: 35, note: 'Critical for EVs, telecom, AI & defence radars.', bonusGiven: false },
    { id: 'sup_lithium', name: 'Lithium & Rare Earths',    importDep: 82, target: 35, note: 'Essential for battery cells and missile seekers.', bonusGiven: false },
    { id: 'sup_apis',    name: 'Active Pharma (APIs)',     importDep: 66, target: 35, note: 'Backbone of India’s global generic medicine exports.', bonusGiven: false },
    { id: 'sup_avionics',name: 'Defence Jet & Avionics',   importDep: 54, target: 30, note: 'Determines wartime spares sovereignty.', bonusGiven: false }
  ];

  /* ---------------- 3. NIIF SOVEREIGN WEALTH PORTFOLIOS ----------------- */
  const NIIF_ASSETS = [
    { id: 'niif_tech', name: 'Domestic Deep-Tech & AI Equity',    costForex: 8,  yieldPct: 0.95, desc: 'Co-invests in Indian fabs, robotics & space startups; boosts GDP & returns.' },
    { id: 'niif_mine', name: 'Overseas Lithium & Mineral Stakes', costForex: 10, yieldPct: 0.85, desc: 'Acquires mining equity in Africa, Australia & South America.' },
    { id: 'niif_port', name: 'Global Port & Rail Concessions',    costForex: 12, yieldPct: 0.90, desc: 'Funds strategic overseas terminals along IMEC and Indian Ocean lanes.' },
    { id: 'niif_gold', name: 'RBI Sovereign Gold Bullion Vault',  costForex: 8,  yieldPct: 0.55, desc: 'Zero-risk sovereign reserve anchor protecting Rupee stability.' }
  ];

  /* ---------------- 4. NDMA & HADR RAPID RESPONSE WINGS ----------------- */
  const NDMA_WINGS_BASE = [
    { id: 'ndma_rescue', name: 'NDRF Heavy Urban & Flood Rescue', level: 68, desc: '16 specialized battalions for cyclones, quakes & landslides.' },
    { id: 'ndma_air',    name: 'IAF Heavy Disaster Airlift Wing', level: 72, desc: 'C-17 & Chinook rapid relief sorties across Himalayan & coastal zones.' },
    { id: 'ndma_navy',   name: 'Indian Navy HADR Hospital Ships', level: 74, desc: 'First-responder humanitarian fleet across the Indian Ocean Region.' },
    { id: 'ndma_sat',    name: 'ISRO Cyclone & Flood Early Radar',level: 70, desc: '7-day AI weather forecasting slashing casualties and crop loss.' }
  ];

  /* ---------------- 5. OPPOSITION SHADOW CABINET ------------------------ */
  const SHADOW_ROLES = [
    { id: 'sh_pm',  role: 'Shadow Prime Minister',    name: 'Vikramaditya Sen',   focus: 'Cost of Living & Jobs',      threat: 38, rebutted: false },
    { id: 'sh_fm',  role: 'Shadow Finance Minister',  name: 'Dr. Kavitha Rao',    focus: 'GST, Deficit & MSMEs',       threat: 36, rebutted: false },
    { id: 'sh_def', role: 'Shadow Defence Spokesperson', name: 'Col. (Retd.) R. Gill', focus: 'LAC Transparency & Arms', threat: 30, rebutted: false },
    { id: 'sh_fed', role: 'Shadow Federalism Lead',   name: 'S. Karthikeyan',     focus: 'State Devolution & Courts',  threat: 34, rebutted: false }
  ];

  let activeV50Tab = 'summits';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV50State(s) {
    if (!s.v50) {
      s.v50 = {
        passedResolutions: [],
        supply: SUPPLY_BASE.map((x) => ({ ...x })),
        niif: { niif_tech: 10, niif_mine: 6, niif_port: 6, niif_gold: 18, totalDividends: 0 },
        ndma: NDMA_WINGS_BASE.map((x) => ({ ...x })),
        shadow: SHADOW_ROLES.map((x) => ({ ...x }))
      };
    }
    return s.v50;
  }

  function getResolutionOdds(s, res) {
    const avgBacker = res.backers.reduce((a, k) => a + (s.diplomacy.nations[k] ? s.diplomacy.nations[k].relation : 20), 0) / res.backers.length;
    return Math.round(clamp(34 + avgBacker * 0.55 + (s.diplomacy.influence - 55) * 0.55 + (s.diplomacy.autonomy - 65) * 0.25, 14, 96));
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV50State(s);

    // 1. NIIF Sovereign Wealth Fund Monthly Compounding Dividend
    let monthlyDivB = 0;
    NIIF_ASSETS.forEach((a) => {
      const invested = v.niif[a.id] || 0;
      monthlyDivB += invested * (a.yieldPct / 100);
    });
    if (monthlyDivB > 0) {
      s.economy.forex = clamp(s.economy.forex + monthlyDivB, 140, 1400);
      s.economy.deficit = clamp(s.economy.deficit - Math.min(0.18, monthlyDivB * 0.04), 1.5, 13.5);
      v.niif.totalDividends = Number((v.niif.totalDividends + monthlyDivB).toFixed(2));
    }

    // 2. Supply Chain Resilience Check
    v.supply.forEach((item) => {
      if (!item.bonusGiven && item.importDep <= item.target) {
        item.bonusGiven = true;
        s.diplomacy.autonomy = clamp(s.diplomacy.autonomy + 5, 15, 100);
        s.economy.forex = clamp(s.economy.forex + 12, 140, 1400);
        B.addTicker(s, `ATMANIRBHAR MILESTONE: India achieves supply-chain sovereignty in ${item.name}!`);
        B.AudioEngine.success();
        B.showToast(`Supply Sovereignty Achieved: ${item.name} (+$12B Forex, +5 Autonomy)!`, 'success');
      }
    });

    // 3. NDMA Avg Readiness feeds into core Disaster Prep
    const avgNdma = v.ndma.reduce((a, w) => a + w.level, 0) / v.ndma.length;
    if (avgNdma >= 78) s.home.disaster = clamp(s.home.disaster + 0.35, 15, 100);

    // 4. Shadow Cabinet Pressure Scaling
    v.shadow.forEach((sh) => {
      if (sh.rebutted) {
        sh.threat = clamp(sh.threat - 2, 10, 95);
        if (sh.threat <= 20) sh.rebutted = false;
        return;
      }
      let drift = 0.4;
      if (sh.id === 'sh_pm' && (s.economy.inflation > 5.8 || s.economy.unemployment > 7.8)) drift += 2.2;
      if (sh.id === 'sh_fm' && s.economy.deficit > 5.8) drift += 2.0;
      if (sh.id === 'sh_def' && s.defence.sectors.northern_border.tension > 45) drift += 2.0;
      if (sh.id === 'sh_fed' && s.parliament.coalitionStability < 62) drift += 2.1;
      sh.threat = clamp(sh.threat + drift, 12, 95);
    });

    const avgShadow = v.shadow.reduce((a, x) => a + x.threat, 0) / v.shadow.length;
    if (avgShadow >= 65 && s.opsV13) {
      s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum + 1.1, 8, 95);
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV50Modal(tab = 'summits') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV50Tab(tab);
    $('modal-v50').classList.remove('hidden');
  }

  function switchV50Tab(tab) {
    activeV50Tab = tab;
    document.querySelectorAll('#v50-tabs [data-v50-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v50Tab === tab));
    ['summits', 'supply', 'niif', 'ndma', 'shadow'].forEach((k) => {
      const el = $(`v50-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV50Content();
  }

  function renderV50Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV50State(s);

    if (activeV50Tab === 'summits') renderSummits(s, v, B);
    if (activeV50Tab === 'supply') renderSupply(s, v, B);
    if (activeV50Tab === 'niif') renderNiif(s, v, B);
    if (activeV50Tab === 'ndma') renderNdma(s, v, B);
    if (activeV50Tab === 'shadow') renderShadow(s, v, B);
  }

  function renderSummits(s, v, B) {
    $('v50-summits-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">RESOLUTIONS PASSED</span><span class="metric-val mono val-good">${v.passedResolutions.length} / ${RESOLUTIONS.length}</span><span class="metric-sub">Global Rule-Maker</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL INFLUENCE</span><span class="metric-val mono">${Math.round(s.diplomacy.influence)} / 100</span><span class="metric-sub">Lifts Summit Odds</span></div>
      <div class="metric-box"><span class="metric-label">STRATEGIC AUTONOMY</span><span class="metric-val mono">${Math.round(s.diplomacy.autonomy)} / 100</span><span class="metric-sub">Multipolar Leverage</span></div>
    `;

    $('v50-resolutions-grid').innerHTML = RESOLUTIONS.map((res) => {
      const done = v.passedResolutions.includes(res.id);
      const odds = getResolutionOdds(s, res);
      return `
        <div class="v50-card ${done ? 'passed' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(res.forum)}</span>
            <span class="badge mono ${done ? 'badge-emerald' : odds >= 65 ? 'badge-emerald' : 'badge-saffron'}">${done ? 'ADOPTED' : `${odds}% PASS ODDS`}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(res.name)}</strong>
          <p class="small-muted">${B.esc(res.desc)}</p>
          <div class="action-card-tags">${res.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" style="margin-top:auto;" data-table-res="${res.id}" ${done ? 'disabled' : ''}>
            ${done ? 'GLOBAL CHARTER ACTIVE' : `TABLE RESOLUTION (-${res.pc} PC)`}
          </button>
        </div>
      `;
    }).join('');

    $('v50-resolutions-grid').querySelectorAll('[data-table-res]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = RESOLUTIONS.find((x) => x.id === btn.dataset.tableRes);
        if (!res || v.passedResolutions.includes(res.id)) return;
        if (s.parliament.politicalCapital < res.pc) return B.showToast(`Need ${res.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= res.pc;
        const odds = getResolutionOdds(s, res) / 100;
        if (Math.random() <= odds) {
          v.passedResolutions.push(res.id);
          res.onPass(s);
          B.clampAllState();
          B.addTicker(s, `GLOBAL DIPLOMATIC TRIUMPH: "${res.name}" adopted at ${res.forum}!`);
          B.addMilestone(s, `Passed Global Resolution: ${res.name} (${res.forum}).`);
          B.AudioEngine.success();
          B.showToast(`Resolution Adopted: ${res.name}!`, 'success');
        } else {
          B.AudioEngine.crisis();
          B.showToast(`Resolution blocked in ${res.forum}—improve ties with key backers first!`, 'danger');
        }
        B.autoSave(); B.renderAll(); renderSummits(s, v, B);
      });
    });
  }

  function renderSupply(s, v, B) {
    const avgDep = Math.round(v.supply.reduce((a, x) => a + x.importDep, 0) / v.supply.length);
    const sovCount = v.supply.filter((x) => x.importDep <= x.target).length;
    $('v50-supply-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG IMPORT DEPENDENCY</span><span class="metric-val mono ${avgDep <= 45 ? 'val-good' : 'val-warn'}">${avgDep}%</span><span class="metric-sub">Lower = More Sovereign</span></div>
      <div class="metric-box"><span class="metric-label">SOVEREIGN SECTORS</span><span class="metric-val mono val-good">${sovCount} / 5</span><span class="metric-sub">Target Met</span></div>
      <div class="metric-box"><span class="metric-label">FOREX CUSHION</span><span class="metric-val mono">$${Math.round(s.economy.forex)}B</span><span class="metric-sub">External Buffer</span></div>
    `;

    $('v50-supply-grid').innerHTML = v.supply.map((item) => {
      const cd = s.actionCooldowns['sup_' + item.id] || 0;
      const dep = Math.round(item.importDep);
      const met = dep <= item.target;
      return `
        <div class="v50-card ${met ? 'passed' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(item.name)}</strong>
            <span class="badge mono ${met ? 'badge-emerald' : dep >= 75 ? 'badge-crimson' : 'badge-saffron'}">${dep}% IMPORT</span>
          </div>
          <span class="small-muted">${B.esc(item.note)} (Target &le; ${item.target}%)</span>
          <div class="progress-track"><div class="progress-fill ${met ? 'fill-emerald' : dep >= 75 ? 'fill-crimson' : 'fill-saffron'}" style="width:${dep}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-sup-act="${item.id}:sub" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'DOMESTIC SUB (-10%)'}</button>
            <button type="button" class="btn-ghost" data-sup-act="${item.id}:friend" ${cd > 0 ? 'disabled' : ''}>FRIEND-SHORE (-6%)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v50-supply-grid').querySelectorAll('[data-sup-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [sid, kind] = btn.dataset.supAct.split(':');
        const item = v.supply.find((x) => x.id === sid);
        if (!item) return;
        if (kind === 'sub') {
          s.economy.deficit += 0.22;
          item.importDep = clamp(item.importDep - 10, 10, 95);
          s.economy.gdpGrowth += 0.1;
          B.AudioEngine.success();
          B.showToast(`Domestic Substitution cut ${item.name} import reliance by -10%!`, 'success');
        } else {
          if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 4;
          item.importDep = clamp(item.importDep - 6, 10, 95);
          s.diplomacy.autonomy += 2;
          B.AudioEngine.memo();
          B.showToast(`Friend-Shoring deal diversified ${item.name} supply (-6% risk).`, 'info');
        }
        s.actionCooldowns['sup_' + sid] = 4;
        B.clampAllState(); B.renderAll(); renderSupply(s, v, B);
      });
    });
  }

  function renderNiif(s, v, B) {
    const aum = NIIF_ASSETS.reduce((a, x) => a + (v.niif[x.id] || 0), 0);
    const moYield = NIIF_ASSETS.reduce((a, x) => a + (v.niif[x.id] || 0) * (x.yieldPct / 100), 0);
    $('v50-niif-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">NIIF TOTAL AUM</span><span class="metric-val mono val-good">$${aum}B</span><span class="metric-sub">Sovereign Wealth Capital</span></div>
      <div class="metric-box"><span class="metric-label">MONTHLY DIVIDEND</span><span class="metric-val mono val-good">+$${moYield.toFixed(2)}B / mo</span><span class="metric-sub">Auto-Flows to Forex &amp; Deficit</span></div>
      <div class="metric-box"><span class="metric-label">CUMULATIVE RETURNS</span><span class="metric-val mono">$${v.niif.totalDividends.toFixed(1)}B</span><span class="metric-sub">Earned Since May 2026</span></div>
    `;

    $('v50-niif-grid').innerHTML = NIIF_ASSETS.map((a) => {
      const held = v.niif[a.id] || 0;
      const mo = (held * a.yieldPct / 100).toFixed(2);
      return `
        <div class="v50-card">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(a.name)}</strong>
            <span class="badge badge-emerald mono">$${held}B HELD</span>
          </div>
          <p class="small-muted">${B.esc(a.desc)}</p>
          <div class="meter-row"><span>Monthly Return (${a.yieldPct}%/mo)</span><span class="mono">+$${mo}B / mo</span></div>
          <button type="button" class="btn-primary" data-niif-buy="${a.id}" ${s.economy.forex < a.costForex + 240 ? 'disabled' : ''}>
            ALLOCATE +$${a.costForex}B FROM FOREX
          </button>
        </div>
      `;
    }).join('');

    $('v50-niif-grid').querySelectorAll('[data-niif-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = NIIF_ASSETS.find((x) => x.id === btn.dataset.niifBuy);
        if (!a) return;
        if (s.economy.forex < a.costForex + 240) return B.showToast('Keep at least $240B core Forex before investing in NIIF.', 'warn');
        s.economy.forex -= a.costForex;
        v.niif[a.id] = (v.niif[a.id] || 0) + a.costForex;
        if (a.id === 'niif_tech') s.economy.gdpGrowth += 0.08;
        if (a.id === 'niif_gold') s.economy.rupee = clamp(s.economy.rupee - 0.3, 70, 120);
        B.AudioEngine.success();
        B.showToast(`Allocated $${a.costForex}B into ${a.name}!`, 'success');
        B.clampAllState(); B.renderAll(); renderNiif(s, v, B);
      });
    });
  }

  function renderNdma(s, v, B) {
    const avg = Math.round(v.ndma.reduce((a, w) => a + w.level, 0) / v.ndma.length);
    $('v50-ndma-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG HADR READINESS</span><span class="metric-val mono val-good">${avg}%</span><span class="metric-sub">4 Rapid Response Wings</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL DISASTER PREP</span><span class="metric-val mono">${Math.round(s.home.disaster)}%</span><span class="metric-sub">Core Resilience Score</span></div>
    `;

    $('v50-ndma-grid').innerHTML = v.ndma.map((w) => {
      const cd = s.actionCooldowns['ndma_' + w.id] || 0;
      return `
        <div class="v50-card">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(w.name)}</strong>
            <span class="badge badge-blue mono">${Math.round(w.level)}%</span>
          </div>
          <p class="small-muted">${B.esc(w.desc)}</p>
          <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(w.level)}%"></div></div>
          <button type="button" class="btn-secondary" data-up-ndma="${w.id}" ${cd > 0 || w.level >= 98 ? 'disabled' : ''}>
            ${cd > 0 ? `COOLDOWN (${cd} MO)` : 'UPGRADE WING (+9% / +0.14% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v50-ndma-grid').querySelectorAll('[data-up-ndma]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = v.ndma.find((x) => x.id === btn.dataset.upNdma);
        if (!w) return;
        w.level = clamp(w.level + 9, 20, 100);
        s.home.disaster = clamp(s.home.disaster + 4, 15, 100);
        s.economy.deficit += 0.14;
        s.actionCooldowns['ndma_' + w.id] = 4;
        B.AudioEngine.click();
        B.showToast(`Upgraded ${w.name} to ${Math.round(w.level)}%!`, 'success');
        B.clampAllState(); B.renderAll(); renderNdma(s, v, B);
      });
    });
  }

  function renderShadow(s, v, B) {
    const avgThreat = Math.round(v.shadow.reduce((a, x) => a + x.threat, 0) / v.shadow.length);
    $('v50-shadow-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">SHADOW CABINET PRESSURE</span><span class="metric-val mono ${avgThreat >= 60 ? 'val-danger' : 'val-warn'}">${avgThreat}%</span><span class="metric-sub">Feeds Opposition Momentum</span></div>
      <div class="metric-box"><span class="metric-label">YOUR POLITICAL CAPITAL</span><span class="metric-val mono">${Math.round(s.parliament.politicalCapital)} / 100</span><span class="metric-sub">Used for Rebuttals</span></div>
    `;

    $('v50-shadow-grid').innerHTML = v.shadow.map((sh) => `
      <div class="v50-card ${sh.rebutted ? 'shadow-rebutted' : sh.threat >= 60 ? 'shadow-hot' : ''}">
        <div class="item-top-row">
          <div>
            <span class="minister-portfolio">${B.esc(sh.role)}</span>
            <div style="font-size:14px;font-weight:800;color:#f8f2e4;">${B.esc(sh.name)}</div>
          </div>
          <span class="badge mono ${sh.rebutted ? 'badge-emerald' : sh.threat >= 60 ? 'badge-crimson' : 'badge-saffron'}">${sh.rebutted ? 'NEUTRALIZED' : `${Math.round(sh.threat)}% THREAT`}</span>
        </div>
        <span class="small-muted">Counter-Manifesto Focus: <strong>${B.esc(sh.focus)}</strong></span>
        <div class="progress-track"><div class="progress-fill ${sh.rebutted ? 'fill-emerald' : 'fill-crimson'}" style="width:${Math.round(sh.threat)}%"></div></div>
        <button type="button" class="btn-secondary" data-rebut-sh="${sh.id}" ${sh.rebutted ? 'disabled' : ''}>
          ${sh.rebutted ? 'REBUTTAL ACTIVE' : 'LAUNCH POLICY REBUTTAL (-5 PC)'}
        </button>
      </div>
    `).join('');

    $('v50-shadow-grid').querySelectorAll('[data-rebut-sh]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sh = v.shadow.find((x) => x.id === btn.dataset.rebutSh);
        if (!sh) return;
        if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 5;
        sh.threat = clamp(sh.threat - 30, 12, 95);
        sh.rebutted = true;
        if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 7, 8, 95);
        B.AudioEngine.memo();
        B.showToast(`Policy Rebuttal blunted ${sh.name} (-30% Threat, -7% Opp Momentum)!`, 'success');
        B.clampAllState(); B.renderAll(); renderShadow(s, v, B);
      });
    });
  }

  /* ------------------------- INIT & EVENT BINDING ----------------------- */
  function onInit() {
    const B = window.RaisinaBridge;
    if ($('btn-v50-global')) $('btn-v50-global').addEventListener('click', () => openV50Modal('summits'));
    if ($('btn-close-v50')) $('btn-close-v50').addEventListener('click', () => $('modal-v50').classList.add('hidden'));

    document.querySelectorAll('#v50-tabs [data-v50-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV50Tab(b.dataset.v50Tab));
    });

    if ($('btn-ndma-hadr')) {
      $('btn-ndma-hadr').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV50State(s);
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        if (s.actionCooldowns.ndma_hadr) return B.showToast(`HADR Mission cooldown: ${s.actionCooldowns.ndma_hadr} mo.`, 'warn');
        s.parliament.politicalCapital -= 4;
        s.diplomacy.influence += 4;
        s.diplomacy.nations.south_asia.relation += 8;
        s.diplomacy.nations.asean.relation += 5;
        s.actionCooldowns.ndma_hadr = 5;
        B.addTicker(s, 'OPERATION DOST-II: Indian Navy & NDRF execute rapid regional HADR relief across IOR!');
        B.AudioEngine.success();
        B.showToast('Regional HADR Mission boosted South Asia (+8), ASEAN (+5) & Influence (+4)!', 'success');
        B.clampAllState(); B.renderAll(); renderNdma(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'v') openV50Modal('summits');
      else if (ev.key === 'Escape' && $('modal-v50')) $('modal-v50').classList.add('hidden');
    });

    window.openRaisinaGlobal = openV50Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV50State(B.getState());
    if ($('modal-v50') && !$('modal-v50').classList.contains('hidden')) {
      renderV50Content();
    }
  }

  window.RaisinaFeaturesV50 = { onInit, onPassiveTick, onRender, openV50Modal };
})();