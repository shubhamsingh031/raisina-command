/* ==========================================================================
   RAISINA COMMAND v13.5 — NATIONAL WATER GRID, NUCLEAR TRIAD & BMD SHIELD,
   6G SPECTRUM / BHARATNET 3.0 & 1-CLICK PMO STRATEGY PRESETS
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 RIVER-LINKING & WATER PROJECTS ----------------- */
  const WATER_BASE = [
    { id: 'wt_ken',   name: 'Ken–Betwa River Link (Bundelkhand)',      region: 'MP / UP',        level: 52, desc: 'Irrigates 10.6 lakh hectares across drought-prone Bundelkhand with 103 MW hydro.' },
    { id: 'wt_pkc',   name: 'Parvati–Kalisindh–Chambal (PKC) Link',    region: 'RJ / MP',        level: 48, desc: 'Transfers surplus monsoon waters across eastern Rajasthan & Malwa farm belts.' },
    { id: 'wt_god',   name: 'Godavari–Krishna–Cauvery Southern Grid',  region: 'Deccan / South', level: 42, desc: 'Balances peninsular river flows, defusing inter-state water tribunal friction.' },
    { id: 'wt_jal',   name: 'Jal Jeevan & Urban Aquifer Recharge Grid',region: 'Pan-India',      level: 66, desc: 'Smart metering, wastewater recycling & groundwater recharge across 700+ districts.' }
  ];

  /* ---------------- 2. 4 NUCLEAR TRIAD & BMD PILLARS -------------------- */
  const TRIAD_BASE = [
    { id: 'tr_bmd',   name: 'BMD Phase-II Interceptor Shield (AD-1/AD-2)', role: '5,000km Anti-Ballistic', level: 62, desc: 'Two-tier exo- and endo-atmospheric missile defence shielding Delhi, Mumbai & bases.' },
    { id: 'tr_ssbn',  name: 'Arihant / S5 SSBN Continuous-at-Sea Leg',     role: 'Assured Second-Strike',  level: 68, desc: 'Nuclear-powered ballistic submarines patrolling deep IOR bastions with K-4/K-5 SLBMs.' },
    { id: 'tr_mirv',  name: 'Agni-V MIRV & HSTDV Hypersonic Glide',        role: 'Long-Range Deterrence',  level: 70, desc: 'Multiple independent reentry vehicles and Mach-6 manoeuvring glide capability.' },
    { id: 'tr_laser', name: 'DRDO DURGA-II Laser & Counter-Swarm Array',   role: 'Directed Energy Air Def',level: 54, desc: 'Low-cost kilowatt laser batteries neutralizing hostile drone swarms along LAC & IB.' }
  ];

  /* ---------------- 3. 4 TELECOM & 6G SPECTRUM PILLARS ------------------ */
  const TELECOM_BASE = [
    { id: 'tl_bnet',  name: 'BharatNet 3.0 Gram Panchayat Optical Fibre',  level: 66, desc: 'Ring-topology gigabit fibre linking 2.6 lakh villages, schools & rural health centres.' },
    { id: 'tl_6g',    name: 'Bharat 6G Alliance & Sovereign Standard IPR', level: 50, desc: 'Targets 10%+ of global 6G standard-essential patents through IITs & domestic OEMs.' },
    { id: 'tl_leo',   name: 'Sovereign LEO Satellite Broadband Fleet',     level: 52, desc: 'Direct-to-device orbital connectivity for Ladakh, Andaman, Northeast & naval ships.' },
    { id: 'tl_stack', name: 'Indigenous 5G/6G Core & C-DOT Telecom Gear',  level: 62, desc: 'Eliminates untrusted foreign telecom switches from national carrier networks.' }
  ];

  /* ---------------- 4. 4 ONE-CLICK PMO EXECUTIVE PRESETS ---------------- */
  const PMO_PRESETS = [
    {
      id: 'pre_growth', name: 'Viksit Hyper-Growth Reformer', badge: 'MAX GDP & FDI',
      desc: 'Heavy Infrastructure & Science capex, pro-investor 20% Corporate Tax, balanced 6.00% RBI rate, and growth-focused Standing Orders.',
      budget: { infra: 28, defence: 16, health: 16, agri: 16, science: 14, internal: 10 },
      policy: { corporateTax: 20, gst: 15, rbiRate: 6.00 },
      autoRules: ['auto_budget', 'auto_cpi', 'auto_coal', 'auto_niif']
    },
    {
      id: 'pre_fortress', name: 'Fortress Bharat Deterrence', badge: 'MAX SECURITY',
      desc: 'Prioritizes Tri-Service modernization, border infrastructure, counter-intel automation, and tight fiscal discipline.',
      budget: { infra: 22, defence: 26, health: 14, agri: 14, science: 12, internal: 12 },
      policy: { corporateTax: 22, gst: 16, rbiRate: 6.25 },
      autoRules: ['auto_budget', 'auto_coal', 'auto_spy', 'auto_wwr']
    },
    {
      id: 'pre_welfare', name: 'Antyodaya Price & Voter Shield', badge: 'MAX APPROVAL',
      desc: 'Maximizes Health/Education, Agriculture & Rural buffers, lower 14% GST, tight CPI vigilance, and coalition floor protection.',
      budget: { infra: 19, defence: 15, health: 24, agri: 22, science: 10, internal: 10 },
      policy: { corporateTax: 24, gst: 14, rbiRate: 6.50 },
      autoRules: ['auto_budget', 'auto_cpi', 'auto_whip', 'auto_water']
    },
    {
      id: 'pre_balanced', name: 'Balanced Viksit 2047 Consensus', badge: 'ALL-ROUNDER',
      desc: 'Steady equilibrium across capex, deterrence, welfare, and deep tech with all 5 recommended PMO Standing Orders enabled.',
      budget: { infra: 24, defence: 18, health: 18, agri: 17, science: 13, internal: 10 },
      policy: { corporateTax: 22, gst: 16, rbiRate: 6.25 },
      autoRules: ['auto_budget', 'auto_cpi', 'auto_coal', 'auto_whip', 'auto_spy']
    }
  ];

  let activeV135Tab = 'water';

  function ensureV135State(s) {
    if (!s.v135) {
      s.v135 = {
        water: WATER_BASE.map((w) => ({ ...w })),
        triad: TRIAD_BASE.map((t) => ({ ...t })),
        telecom: TELECOM_BASE.map((x) => ({ ...x })),
        auctionsHeld: 0,
        lastPreset: null
      };
    }
    return s.v135;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV135State(s);

    // 1. National Water Grid Drought Shield & Basin Stabilization
    const avgWater = v.water.reduce((a, w) => a + w.level, 0) / v.water.length;
    if (avgWater >= 76) {
      const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
      if (monsoon < 94) {
        s.economy.inflation = clamp(s.economy.inflation - 0.12, 1.2, 16.5);
        s.demographics.rural = clamp(s.demographics.rural + 0.30, 5, 95);
      } else {
        s.economy.inflation = clamp(s.economy.inflation - 0.04, 1.2, 16.5);
      }
      if (s.v45 && Array.isArray(s.v45.basins)) {
        s.v45.basins.forEach((b) => {
          b.level = clamp(b.level + 0.5, 20, 100);
          b.dispute = clamp(b.dispute - 0.4, 5, 95);
        });
      }
    }

    // 2. Nuclear Triad & BMD Shield Passive Deterrence Effect
    const avgTriad = v.triad.reduce((a, t) => a + t.level, 0) / v.triad.length;
    if (avgTriad >= 82) {
      s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 0.25, 8, 95);
      s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension - 0.25, 8, 95);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.18, 10, 100);
      s.diplomacy.autonomy = clamp(s.diplomacy.autonomy + 0.15, 10, 100);
    }

    // 3. Sovereign Telecom & 6G Productivity Dividend
    const avgTel = v.telecom.reduce((a, x) => a + x.level, 0) / v.telecom.length;
    if (avgTel >= 78) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      s.demographics.youth = clamp(s.demographics.youth + 0.20, 5, 95);
      s.home.cyber = clamp(s.home.cyber + 0.22, 15, 100);
    }
  }

  /* ------------------ APPLY 1-CLICK PMO STRATEGY PRESET ----------------- */
  function applyPreset(s, v, preset, B) {
    // 1. Safely update only budget keys that exist on s.budget and normalize sum to 100
    const keys = Object.keys(s.budget);
    keys.forEach((k) => {
      if (typeof preset.budget[k] === 'number') s.budget[k] = preset.budget[k];
    });
    const rawTotal = keys.reduce((a, k) => a + Number(s.budget[k] || 0), 0);
    if (rawTotal > 0 && rawTotal !== 100) {
      let running = 0;
      keys.forEach((k, idx) => {
        if (idx === keys.length - 1) {
          s.budget[k] = Math.max(4, 100 - running);
        } else {
          const scaled = Math.max(4, Math.round((s.budget[k] / rawTotal) * 100));
          s.budget[k] = scaled;
          running += scaled;
        }
      });
    }

    // 2. Align Tax & RBI Monetary Stance
    if (s.policy) {
      if (typeof s.policy.corporateTax === 'number') s.policy.corporateTax = preset.policy.corporateTax;
      if (typeof s.policy.gst === 'number') s.policy.gst = preset.policy.gst;
    }
    if (typeof s.rbiRate === 'number') s.rbiRate = preset.policy.rbiRate;

    // 3. Configure Matching Standing-Orders Autopilot Rules (v6.0)
    if (s.v60 && s.v60.enabledRules) {
      Object.keys(s.v60.enabledRules).forEach((rk) => { s.v60.enabledRules[rk] = false; });
      preset.autoRules.forEach((rk) => { s.v60.enabledRules[rk] = true; });
    }

    v.lastPreset = preset.name;
    B.clampAllState();
    B.addTicker(s, `PMO STRATEGY PRESET APPLIED: Cabinet realigned to "${preset.name}" (Budget balanced to 100%).`);
    B.AudioEngine.success();
    B.autoSave();
    B.renderAll();
    B.showToast(`Applied Cabinet Preset: ${preset.name}!`, 'success');
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV135Modal(tab = 'water') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV135Tab(tab);
    $('modal-v135').classList.remove('hidden');
  }

  function switchV135Tab(tab) {
    activeV135Tab = tab;
    document.querySelectorAll('#v135-tabs [data-v135-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v135Tab === tab));
    ['water', 'triad', 'telecom', 'presets'].forEach((k) => {
      const el = $(`v135-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV135Content();
  }

  function renderV135Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV135State(s);

    if (activeV135Tab === 'water') renderWater(s, v, B);
    if (activeV135Tab === 'triad') renderTriad(s, v, B);
    if (activeV135Tab === 'telecom') renderTelecom(s, v, B);
    if (activeV135Tab === 'presets') renderPresets(s, v, B);
  }

  function renderWater(s, v, B) {
    const avg = Math.round(v.water.reduce((a, w) => a + w.level, 0) / v.water.length);
    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    const avgBasin = s.v45 && Array.isArray(s.v45.basins) ? Math.round(s.v45.basins.reduce((a, b) => a + b.level, 0) / s.v45.basins.length) : 72;

    $('v135-water-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">WATER GRID COMPLETION</span><span class="metric-val mono ${avg >= 76 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 76 ? 'Drought & CPI Shield ACTIVE' : 'Reach 76%+ for Monsoon Shield'}</span></div>
      <div class="metric-box"><span class="metric-label">IMD MONSOON / BASINS</span><span class="metric-val mono">${monsoon}% LPA · ${avgBasin}%</span><span class="metric-sub">Live Reservoir Cushion</span></div>
      <div class="metric-box"><span class="metric-label">RURAL APPROVAL / CPI</span><span class="metric-val mono">${Math.round(s.demographics.rural)}% · ${s.economy.inflation.toFixed(1)}%</span><span class="metric-sub">Farm &amp; Household Security</span></div>
    `;

    $('v135-water-grid').innerHTML = v.water.map((w) => {
      const cd = s.actionCooldowns['wt_' + w.id] || 0;
      const lvl = Math.round(w.level);
      return `
        <div class="v135-card ${lvl >= 84 ? 'apex' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(w.region)}</span>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-saffron'}">${lvl}% BUILT</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(w.name)}</strong>
          <p class="small-muted">${B.esc(w.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-wt="${w.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'OPERATIONAL GRID ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'FUND CANAL & LINK (+12% / +0.16% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v135-water-grid').querySelectorAll('[data-up-wt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = v.water.find((x) => x.id === btn.dataset.upWt);
        if (!w) return;
        w.level = clamp(w.level + 12, 20, 100);
        s.economy.deficit += 0.16;
        s.demographics.rural += 3;
        s.home.disaster += 2.5;
        s.economy.inflation -= 0.14;
        if (w.id === 'wt_god' && s.v45 && Array.isArray(s.v45.basins)) {
          s.v45.basins.forEach((b) => { b.dispute = clamp(b.dispute - 6, 5, 95); });
        }
        s.actionCooldowns['wt_' + w.id] = 3;
        B.clampAllState();
        B.addTicker(s, `JAL SHAKTI MISSION: Advanced ${w.name} to ${Math.round(w.level)}% completion.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderWater(s, v, B);
      });
    });
  }

  function renderTriad(s, v, B) {
    const avg = Math.round(v.triad.reduce((a, t) => a + t.level, 0) / v.triad.length);
    const sec = Math.round(B.getSecurityIndex(s));

    $('v135-triad-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">STRATEGIC DETERRENCE</span><span class="metric-val mono ${avg >= 82 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 82 ? 'Border Cooling Shield ACTIVE' : 'Reach 82%+ for Passive Cooling'}</span></div>
      <div class="metric-box"><span class="metric-label">NAT. SECURITY INDEX</span><span class="metric-val mono val-good">${sec} / 100</span><span class="metric-sub">Indigenous Share: ${Math.round(s.defence.indigenousRatio)}%</span></div>
      <div class="metric-box"><span class="metric-label">LAC / LOC TENSION</span><span class="metric-val mono">${Math.round(s.defence.sectors.northern_border.tension)}% · ${Math.round(s.defence.sectors.western_border.tension)}%</span><span class="metric-sub">Frontier Deterrence Pulse</span></div>
    `;

    $('v135-triad-grid').innerHTML = v.triad.map((t) => {
      const cd = s.actionCooldowns['trd_' + t.id] || 0;
      const lvl = Math.round(t.level);
      return `
        <div class="v135-card ${lvl >= 85 ? 'apex' : 'shield'}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${B.esc(t.role)}</span>
            <span class="badge mono ${lvl >= 85 ? 'badge-emerald' : 'badge-saffron'}">${lvl}%</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(t.name)}</strong>
          <p class="small-muted">${B.esc(t.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 85 ? 'fill-emerald' : 'fill-saffron'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-trd="${t.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'FULL TRIAD DEPLOYED ✓' : cd > 0 ? `TESTING COOLDOWN (${cd} MO)` : 'TEST & INDUCT (+10% / +0.16% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v135-triad-grid').querySelectorAll('[data-up-trd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = v.triad.find((x) => x.id === btn.dataset.upTrd);
        if (!t) return;
        t.level = clamp(t.level + 10, 20, 100);
        s.economy.deficit += 0.16;
        s.defence.indigenousRatio += 2.5;
        s.diplomacy.autonomy += 2;
        if (t.id === 'tr_bmd' || t.id === 'tr_laser') {
          s.defence.sectors.northern_border.readiness += 3;
          s.defence.sectors.western_border.readiness += 3;
        } else if (t.id === 'tr_ssbn') {
          s.defence.sectors.indian_ocean.readiness += 4;
          s.defence.branches.navy.modernization += 3;
        } else if (t.id === 'tr_mirv') {
          s.diplomacy.influence += 3;
          s.defence.sectors.northern_border.tension -= 4;
        }
        s.actionCooldowns['trd_' + t.id] = 4;
        B.clampAllState();
        B.addTicker(s, `STRATEGIC FORCES COMMAND: Successful induction trial for ${t.name} (${Math.round(t.level)}%).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTriad(s, v, B);
      });
    });
  }

  function renderTelecom(s, v, B) {
    const avg = Math.round(v.telecom.reduce((a, x) => a + x.level, 0) / v.telecom.length);

    $('v135-tel-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">TELECOM &amp; 6G INDEX</span><span class="metric-val mono ${avg >= 78 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 78 ? 'Productivity & Cyber Bonus ACTIVE' : 'Reach 78%+ for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">SPECTRUM AUCTIONS</span><span class="metric-val mono val-good">${v.auctionsHeld}</span><span class="metric-sub">Non-Debt Treasury Receipts</span></div>
      <div class="metric-box"><span class="metric-label">CYBER / YOUTH PULSE</span><span class="metric-val mono">${Math.round(s.home.cyber)}% · ${Math.round(s.demographics.youth)}%</span><span class="metric-sub">Sovereign Network Trust</span></div>
    `;

    const aBtn = $('btn-v135-auction');
    if (aBtn) {
      const cd = s.actionCooldowns.v135_auction || 0;
      aBtn.disabled = cd > 0;
      aBtn.textContent = cd > 0 ? `NEXT SPECTRUM CYCLE (${cd} MO)` : 'HOLD 5G/6G SPECTRUM AUCTION (-0.32% DEF)';
    }

    $('v135-tel-grid').innerHTML = v.telecom.map((t) => {
      const cd = s.actionCooldowns['tl_' + t.id] || 0;
      const lvl = Math.round(t.level);
      return `
        <div class="v135-card ${lvl >= 84 ? 'apex' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(t.name)}</strong>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(t.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-tel="${t.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'GLOBAL TELECOM LEADER ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'SCALE NETWORK (+11% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v135-tel-grid').querySelectorAll('[data-up-tel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = v.telecom.find((x) => x.id === btn.dataset.upTel);
        if (!t) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        t.level = clamp(t.level + 11, 20, 100);
        s.home.cyber += 2.5;
        if (t.id === 'tl_bnet') s.demographics.rural += 3.5;
        if (t.id === 'tl_6g') { s.demographics.youth += 3; if (s.v85 && s.v85.rnd) s.v85.rnd.patentsK += 8; }
        if (t.id === 'tl_leo') s.defence.sectors.cyber_space.readiness += 4;
        if (t.id === 'tl_stack') s.economy.forex += 5;
        s.actionCooldowns['tl_' + t.id] = 3;
        B.clampAllState();
        B.addTicker(s, `DOT & BHARAT 6G: Upgraded "${t.name}" to ${Math.round(t.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTelecom(s, v, B);
      });
    });
  }

  function renderPresets(s, v, B) {
    const bTot = B.getBudgetTotal(s);
    $('v135-pre-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE BUDGET TOTAL</span><span class="metric-val mono ${bTot === 100 ? 'val-good' : 'val-warn'}">${bTot}%</span><span class="metric-sub">Auto-Balanced to 100%</span></div>
      <div class="metric-box"><span class="metric-label">CURRENT TAX / RBI</span><span class="metric-val mono">${s.policy.corporateTax}% Corp · ${s.policy.gst}% GST · ${s.rbiRate.toFixed(2)}%</span><span class="metric-sub">Live North Block Posture</span></div>
      <div class="metric-box"><span class="metric-label">LAST PRESET APPLIED</span><span class="metric-val mono" style="font-size:12.5px;">${B.esc(v.lastPreset || 'CUSTOM MANUAL')}</span><span class="metric-sub">Zero Political Cost</span></div>
    `;

    $('v135-pre-grid').innerHTML = PMO_PRESETS.map((p) => {
      const bStr = `Infra ${p.budget.infra}% · Def ${p.budget.defence}% · Health ${p.budget.health}% · Agri ${p.budget.agri}% · Sci ${p.budget.science}%`;
      const isLast = v.lastPreset === p.name;
      return `
        <div class="v135-preset-card">
          <div class="item-top-row">
            <strong style="font-size:14px;color:#f8f2e4;">${B.esc(p.name)}</strong>
            <span class="badge mono ${isLast ? 'badge-emerald' : 'badge-saffron'}">${isLast ? 'ACTIVE ✓' : B.esc(p.badge)}</span>
          </div>
          <p class="small-muted">${B.esc(p.desc)}</p>
          <span class="small-muted mono" style="font-size:10.5px;">${B.esc(bStr)}</span>
          <span class="badge badge-neutral mono" style="align-self:flex-start;">Corp ${p.policy.corporateTax}% · GST ${p.policy.gst}% · RBI ${p.policy.rbiRate.toFixed(2)}% · ${p.autoRules.length} Autopilot Rules</span>
          <button type="button" class="btn-primary" style="margin-top:auto;" data-apply-preset="${p.id}">APPLY FULL CABINET PRESET ▶</button>
        </div>
      `;
    }).join('');

    $('v135-pre-grid').querySelectorAll('[data-apply-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PMO_PRESETS.find((x) => x.id === btn.dataset.applyPreset);
        if (!preset) return;
        applyPreset(s, v, preset, B);
        renderPresets(s, v, B);
      });
    });
  }

  function dockV135Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v135-water');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = '=';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV135Button();

    if ($('btn-v135-water')) $('btn-v135-water').addEventListener('click', () => openV135Modal('water'));
    if ($('btn-close-v135')) $('btn-close-v135').addEventListener('click', () => $('modal-v135').classList.add('hidden'));

    document.querySelectorAll('#v135-tabs [data-v135-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV135Tab(b.dataset.v135Tab));
    });

    if ($('btn-v135-auction')) {
      $('btn-v135-auction').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV135State(s);
        if (s.actionCooldowns.v135_auction > 0) return;
        v.auctionsHeld += 1;
        s.economy.deficit -= 0.32;
        s.economy.forex += 8;
        s.economy.gdpGrowth += 0.08;
        s.demographics.business += 2;
        s.actionCooldowns.v135_auction = 8;
        B.clampAllState();
        B.addTicker(s, `SPECTRUM AUCTION #${v.auctionsHeld}: Telecom bids raise non-debt windfall (-0.32% Deficit, +$8B Forex)!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTelecom(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '=') openV135Modal('water');
      else if (ev.key === 'Escape' && $('modal-v135')) $('modal-v135').classList.add('hidden');
    });

    window.openRaisinaWater6G = openV135Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV135State(B.getState());
    if ($('modal-v135') && !$('modal-v135').classList.contains('hidden')) {
      renderV135Content();
    }
  }

  window.RaisinaFeaturesV135 = { onInit, onPassiveTick, onRender };
})();