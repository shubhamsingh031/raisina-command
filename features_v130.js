/* ==========================================================================
   RAISINA COMMAND v13.0 — INDO-PACIFIC LOGISTICS BASES, WORKFORCE 2047,
   RBI GOLD / VOSTRO / CBDC HEDGING & EXECUTIVE DOCK CUSTOMIZER
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const DOCK_PREFS_KEY = 'raisina_dock_prefs_v130';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 6 INDO-PACIFIC OVERSEAS BASES -------------------- */
  const BASES_BASE = [
    { id: 'bs_chabahar', name: 'Chabahar Shahid Beheshti Terminal', host: 'Iran / INSTC Gateway',     chokepoint: 'Strait of Hormuz',    readiness: 58, hostRel: 66, nationKey: 'gulf',       worldId: 'wf_hormuz', desc: '10-year India Ports Global terminal bypassing western blockades into Central Asia.' },
    { id: 'bs_agalega',  name: 'Agaléga Airfield & Deep-Water Jetty', host: 'Mauritius (SW IOR)',     chokepoint: 'Mozambique Channel',  readiness: 68, hostRel: 76, nationKey: 'south_asia', worldId: 'wf_redsea', desc: '3,000m P-8I maritime patrol runway anchoring western Indian Ocean surveillance.' },
    { id: 'bs_duqm',     name: 'Port of Duqm Logistics & Dry-Dock',  host: 'Oman (Arabian Sea)',     chokepoint: 'Red Sea & Hormuz',    readiness: 66, hostRel: 74, nationKey: 'gulf',       worldId: 'wf_redsea', desc: 'Strategic naval turnaround & repair hub overlooking Gulf energy shipping lanes.' },
    { id: 'bs_sabang',   name: 'Sabang Port Strategic Access',       host: 'Indonesia (Aceh)',       chokepoint: 'Malacca Strait Gate', readiness: 54, hostRel: 68, nationKey: 'asean',      worldId: 'wf_scs',    desc: 'Deep-draft logistics node 90 nautical miles from Great Nicobar guarding Malacca.' },
    { id: 'bs_colombo',  name: 'Colombo West Container Terminal',    host: 'Sri Lanka (Palk Rim)',   chokepoint: 'Central IOR Trunk',   readiness: 62, hostRel: 64, nationKey: 'south_asia', worldId: 'wf_saarc',  desc: 'Indian-backed deep transshipment terminal securing southern maritime trade.' },
    { id: 'bs_radars',   name: 'IOR Coastal Radar & Hydrography Arc',host: 'Seychelles / Islands',   chokepoint: 'Nine Degree Channel', readiness: 64, hostRel: 70, nationKey: 'asean',      worldId: 'wf_scs',    desc: 'Real-time white-shipping radar chain linked directly to Gurugram IFC-IOR.' }
  ];

  const DEFAULT_PINNED = ['btn-v130-indopac', 'btn-v120-studio', 'btn-v100-apex', 'btn-v65-inbox', 'btn-v60-auto', 'btn-v40-warroom', 'btn-v35-suite', 'btn-realism-desk', 'btn-cmd-palette'];

  let activeV130Tab = 'bases';

  function loadDockPrefs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(DOCK_PREFS_KEY) || 'null');
      if (parsed && Array.isArray(parsed.pinned)) return parsed;
    } catch {}
    return { pinned: [...DEFAULT_PINNED], mode: 'all' };
  }

  function saveDockPrefs(prefs) {
    try { localStorage.setItem(DOCK_PREFS_KEY, JSON.stringify(prefs)); } catch {}
  }

  function applyDockPrefs() {
    const slots = $('exec-dock-slots');
    if (!slots) return;
    const prefs = loadDockPrefs();
    const pinSet = new Set(prefs.pinned);
    const alwaysKeep = new Set(['btn-v130-indopac', 'btn-cmd-palette']);
    const buttons = Array.from(slots.querySelectorAll(':scope > button'));

    // Reorder: pinned buttons move cleanly to the front in user pin order
    const pinnedBtns = [];
    const otherBtns = [];
    buttons.forEach((btn) => {
      const isPin = pinSet.has(btn.id);
      btn.classList.toggle('dock-pinned', isPin);
      const hide = prefs.mode === 'pinned' && !isPin && !alwaysKeep.has(btn.id);
      btn.classList.toggle('dock-hidden-slot', hide);
      if (isPin) pinnedBtns.push(btn);
      else otherBtns.push(btn);
    });

    pinnedBtns.sort((a, b) => prefs.pinned.indexOf(a.id) - prefs.pinned.indexOf(b.id));
    [...pinnedBtns, ...otherBtns].forEach((b) => slots.appendChild(b));
  }

  function ensureV130State(s) {
    if (!s.v130) {
      s.v130 = {
        bases: BASES_BASE.map((b) => ({ ...b })),
        talent: {
          flnPct: 62.0,    // Foundational Literacy & Numeracy %
          itiPct: 54.0,    // Modernized Vocational & Factory Skilling %
          gerPct: 29.5,    // Higher Education Gross Enrolment Ratio (Target 50%)
          flfprPct: 38.5   // Female Labour Force Participation Rate (Target 55%)
        },
        hedge: {
          goldTonnes: 880,   // RBI Physical Gold Reserve (Tonnes)
          vostroNations: 24, // Countries settling trade in INR Vostro
          cbdcPct: 18.0,     // Programmable e-Rupee CBDC Welfare/B2B adoption %
          oilCapMonths: 0,   // Active months remaining on sovereign Brent hedge
          oilCapPrice: 78
        }
      };
    }
    return s.v130;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV130State(s);

    // 1. Indo-Pacific Overseas Bases Strategic Dividend
    const avgBase = v.bases.reduce((a, b) => a + b.readiness, 0) / v.bases.length;
    if (avgBase >= 76) {
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
      s.defence.sectors.indian_ocean.readiness = clamp(s.defence.sectors.indian_ocean.readiness + 0.25, 15, 100);
      s.defence.sectors.indian_ocean.tension = clamp(s.defence.sectors.indian_ocean.tension - 0.20, 8, 95);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.15, 10, 100);
      if (s.v65 && Array.isArray(s.v65.world)) {
        s.v65.world.forEach((w) => {
          if (w.id === 'wf_hormuz' || w.id === 'wf_redsea') w.tension = Math.round(clamp(w.tension - 0.6, 12, 92));
        });
      }
    }

    // 2. Demographic Dividend & Workforce 2047 Dynamics
    const t = v.talent;
    const edPush = (s.budget.health - 17) * 0.04 + (s.budget.science - 10) * 0.04;
    t.flnPct = Number(clamp(t.flnPct + Math.max(0.05, edPush * 0.6), 40, 99).toFixed(1));
    t.itiPct = Number(clamp(t.itiPct + Math.max(0.05, edPush * 0.5), 35, 99).toFixed(1));
    t.gerPct = Number(clamp(t.gerPct + Math.max(0.04, edPush * 0.35), 24, 65).toFixed(1));
    t.flfprPct = Number(clamp(t.flfprPct + Math.max(0.04, (s.home.stability - 65) * 0.008 + edPush * 0.3), 30, 68).toFixed(1));

    if (t.flfprPct >= 46 && t.gerPct >= 38) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.06, -1.5, 11.5);
      s.economy.unemployment = clamp(s.economy.unemployment - 0.05, 3.0, 16.0);
      s.demographics.youth = clamp(s.demographics.youth + 0.20, 5, 95);
    }

    // 3. RBI Sovereign Gold, Vostro & CBDC Hedging Effects
    const h = v.hedge;
    if (h.goldTonnes >= 1100) {
      s.economy.rupee = clamp(s.economy.rupee - 0.08, 70, 120);
      s.economy.forex = clamp(s.economy.forex + 0.6, 140, 1400);
    }
    if (h.vostroNations >= 35) {
      s.diplomacy.autonomy = clamp(s.diplomacy.autonomy + 0.20, 10, 100);
      s.economy.forex = clamp(s.economy.forex + 0.7, 140, 1400);
    }
    if (h.cbdcPct >= 50) {
      s.economy.deficit = clamp(s.economy.deficit - 0.03, 1.5, 13.5);
    }
    if (h.oilCapMonths > 0) {
      h.oilCapMonths -= 1;
      const brent = s.v14 ? s.v14.brent : 78;
      if (brent > h.oilCapPrice) {
        s.economy.inflation = clamp(s.economy.inflation - 0.14, 1.2, 16.5);
        s.economy.forex = clamp(s.economy.forex + 1.0, 140, 1400);
      }
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV130Modal(tab = 'bases') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV130Tab(tab);
    $('modal-v130').classList.remove('hidden');
  }

  function switchV130Tab(tab) {
    activeV130Tab = tab;
    document.querySelectorAll('#v130-tabs [data-v130-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v130Tab === tab));
    ['bases', 'talent', 'hedge', 'dock'].forEach((k) => {
      const el = $(`v130-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV130Content();
  }

  function renderV130Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV130State(s);

    if (activeV130Tab === 'bases') renderBases(s, v, B);
    if (activeV130Tab === 'talent') renderTalent(s, v, B);
    if (activeV130Tab === 'hedge') renderHedge(s, v, B);
    if (activeV130Tab === 'dock') renderDockCustomizer(B);
  }

  function renderBases(s, v, B) {
    const avgR = Math.round(v.bases.reduce((a, b) => a + b.readiness, 0) / v.bases.length);
    const apexN = v.bases.filter((b) => b.readiness >= 84).length;

    $('v130-bases-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OVERSEAS BASE READINESS</span><span class="metric-val mono ${avgR >= 76 ? 'val-good' : 'val-warn'}">${avgR}%</span><span class="metric-sub">${avgR >= 76 ? 'IOR & Hormuz Shield ACTIVE' : 'Reach 76%+ for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">APEX LOGISTICS HUBS</span><span class="metric-val mono val-good">${apexN} / 6</span><span class="metric-sub">84%+ Operational Standard</span></div>
      <div class="metric-box"><span class="metric-label">IOR READY / TENSION</span><span class="metric-val mono">${Math.round(s.defence.sectors.indian_ocean.readiness)}% / ${Math.round(s.defence.sectors.indian_ocean.tension)}%</span><span class="metric-sub">Blue-Water Theatre</span></div>
    `;

    $('v130-bases-grid').innerHTML = v.bases.map((b) => {
      const cd = s.actionCooldowns['bs_' + b.id] || 0;
      const r = Math.round(b.readiness);
      return `
        <div class="v130-base-card ${r >= 84 ? 'apex' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(b.chokepoint)}</span>
            <span class="badge mono ${r >= 84 ? 'badge-emerald' : 'badge-saffron'}">${r}% READY</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(b.name)}</strong>
          <span class="small-muted mono" style="font-size:10.5px;">Host: ${B.esc(b.host)} · Goodwill ${Math.round(b.hostRel)}%</span>
          <p class="small-muted">${B.esc(b.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${r >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${r}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-base-act="${b.id}:upgrade" ${cd > 0 || r >= 98 ? 'disabled' : ''}>${r >= 98 ? 'MAXED ✓' : cd > 0 ? `${cd}M` : 'UPGRADE BERTH (+11%)'}</button>
            <button type="button" class="btn-ghost" data-base-act="${b.id}:pact" ${cd > 0 ? 'disabled' : ''}>HOST GOODWILL (-3 PC)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v130-bases-grid').querySelectorAll('[data-base-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [bid, kind] = btn.dataset.baseAct.split(':');
        const b = v.bases.find((x) => x.id === bid);
        if (!b) return;
        if (kind === 'upgrade') {
          b.readiness = clamp(b.readiness + 11, 20, 100);
          s.economy.forex -= 3;
          s.defence.sectors.indian_ocean.readiness += 3;
          s.diplomacy.influence += 2;
          if (s.v65 && Array.isArray(s.v65.world)) {
            const wf = s.v65.world.find((w) => w.id === b.worldId);
            if (wf) wf.tension = Math.round(clamp(wf.tension - 6, 12, 92));
          }
        } else {
          if (s.parliament.politicalCapital < 3) return B.showToast('Need 3 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 3;
          b.hostRel = clamp(b.hostRel + 10, 20, 100);
          b.readiness = clamp(b.readiness + 4, 20, 100);
          if (s.diplomacy.nations[b.nationKey]) s.diplomacy.nations[b.nationKey].relation += 4;
          s.diplomacy.autonomy += 2;
        }
        s.actionCooldowns['bs_' + bid] = 4;
        B.clampAllState();
        B.addTicker(s, `INDO-PACIFIC COMMAND: Strengthened ${b.name} (${Math.round(b.readiness)}% readiness).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBases(s, v, B);
      });
    });
  }

  function renderTalent(s, v, B) {
    const t = v.talent;
    const surgeOn = t.flfprPct >= 46 && t.gerPct >= 38;
    $('v130-tal-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">FEMALE LABOUR (FLFPR)</span><span class="metric-val mono ${t.flfprPct >= 46 ? 'val-good' : 'val-warn'}">${t.flfprPct.toFixed(1)}%</span><span class="metric-sub">2047 Target: 55.0%+</span></div>
      <div class="metric-box"><span class="metric-label">HIGHER ED GER (NEP)</span><span class="metric-val mono ${t.gerPct >= 38 ? 'val-good' : 'val-warn'}">${t.gerPct.toFixed(1)}%</span><span class="metric-sub">NEP Target: 50.0%</span></div>
      <div class="metric-box"><span class="metric-label">FLN &amp; ITI SKILLING</span><span class="metric-val mono">${Math.round(t.flnPct)}% · ${Math.round(t.itiPct)}%</span><span class="metric-sub">Foundational &amp; Factory Talent</span></div>
      <div class="metric-box"><span class="metric-label">UNEMPLOYMENT RATE</span><span class="metric-val mono val-good">${s.economy.unemployment.toFixed(1)}%</span><span class="metric-sub">${surgeOn ? 'Dividend Surge ACTIVE' : 'Unlock at 46% FLFPR & 38% GER'}</span></div>
    `;

    const db = $('v130-div-badge');
    db.textContent = surgeOn ? 'DIVIDEND SURGE ACTIVE ✓' : 'DIVIDEND: BUILDING';
    db.className = `badge mono ${surgeOn ? 'badge-emerald' : 'badge-saffron'}`;

    const row = (lbl, val, max, fill) => `
      <div class="meter-row"><span>${lbl}</span><span class="mono">${val.toFixed(1)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${fill}" style="width:${clamp((val / max) * 100, 8, 100)}%"></div></div>
    `;
    $('v130-tal-meters').innerHTML = [
      row('Foundational Literacy & Numeracy (NIPUN)', t.flnPct, 100, 'fill-blue'),
      row('Modernized ITIs & Semiconductor Technicians', t.itiPct, 100, 'fill-saffron'),
      row('Higher Education GER (NEP 2020 Target 50%)', t.gerPct, 55, 'fill-emerald'),
      row('Female Workforce Participation (FLFPR Target 55%)', t.flfprPct, 60, 'fill-emerald')
    ].join('');

    const actions = [
      { id: 't_flfpr', title: 'Working Women Hostels, Crèches & Safe Transit', sub: '+4.5% FLFPR, +4 Urban, +3 Rural, -0.3% Unemp · Def +0.16%', run: () => { t.flfprPct = Number(clamp(t.flfprPct + 4.5, 30, 68).toFixed(1)); s.demographics.urban += 4; s.demographics.rural += 3; s.economy.unemployment -= 0.3; s.economy.deficit += 0.16; } },
      { id: 't_ger',   title: 'NEP Multidisciplinary Universities & Online Credits', sub: '+3.8% GER, +5 Youth, +0.10% GDP · Def +0.15%', run: () => { t.gerPct = Number(clamp(t.gerPct + 3.8, 24, 65).toFixed(1)); s.demographics.youth += 5; s.economy.gdpGrowth += 0.10; s.economy.deficit += 0.15; } },
      { id: 't_iti',   title: 'Upgrade 1,000 Hub-and-Spoke Smart ITIs (Industry 4.0)', sub: '+9% ITI Skilling, +4 Business, -0.35% Unemp · Def +0.14%', run: () => { t.itiPct = Number(clamp(t.itiPct + 9, 35, 99).toFixed(1)); s.demographics.business += 4; s.economy.unemployment -= 0.35; s.economy.deficit += 0.14; } },
      { id: 't_fln',   title: 'AI Multilingual Tutor Tablets for Rural Schools', sub: '+8% FLN, +4 Rural, +3 Youth · -4 PC', pc: 4, run: () => { t.flnPct = Number(clamp(t.flnPct + 8, 40, 99).toFixed(1)); s.demographics.rural += 4; s.demographics.youth += 3; } }
    ];

    $('v130-tal-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['tal_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-tal-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'CAPEX')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v130-tal-actions').querySelectorAll('[data-tal-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.talAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['tal_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `WORKFORCE 2047: Launched "${act.title}" — FLFPR now ${t.flfprPct.toFixed(1)}%, GER ${t.gerPct.toFixed(1)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTalent(s, v, B);
      });
    });
  }

  function renderHedge(s, v, B) {
    const h = v.hedge;
    const brent = s.v14 ? s.v14.brent : 78;

    $('v130-hdg-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">RBI PHYSICAL GOLD</span><span class="metric-val mono ${h.goldTonnes >= 1100 ? 'val-good' : 'val-warn'}">${h.goldTonnes} Tonnes</span><span class="metric-sub">${h.goldTonnes >= 1100 ? 'Rupee Anchor ACTIVE' : 'Reach 1,100T for INR Shield'}</span></div>
      <div class="metric-box"><span class="metric-label">RUPEE-VOSTRO CORRIDORS</span><span class="metric-val mono ${h.vostroNations >= 35 ? 'val-good' : 'val-warn'}">${h.vostroNations} Nations</span><span class="metric-sub">35+ Unlocks Autonomy Bonus</span></div>
      <div class="metric-box"><span class="metric-label">e-RUPEE (CBDC) SCALE</span><span class="metric-val mono ${h.cbdcPct >= 50 ? 'val-good' : 'val-warn'}">${Math.round(h.cbdcPct)}%</span><span class="metric-sub">50%+ Trims Monthly Deficit</span></div>
      <div class="metric-box"><span class="metric-label">BRENT OIL HEDGE</span><span class="metric-val mono">${h.oilCapMonths > 0 ? `${h.oilCapMonths}m @ $${h.oilCapPrice}` : `SPOT $${brent}`}</span><span class="metric-sub">Protects CPI from Shocks</span></div>
    `;

    const cb = $('v130-collar-badge');
    cb.textContent = h.oilCapMonths > 0 ? `OIL CAP $${h.oilCapPrice} (${h.oilCapMonths}M)` : 'OIL HEDGE: INACTIVE';
    cb.className = `badge mono ${h.oilCapMonths > 0 ? 'badge-emerald' : 'badge-blue'}`;

    $('v130-hdg-meters').innerHTML = `
      <div class="meter-row"><span>RBI Sovereign Gold Vault (Target 1,500 T)</span><span class="mono">${h.goldTonnes} T</span></div>
      <div class="progress-track"><div class="progress-fill fill-saffron" style="width:${clamp((h.goldTonnes / 1500) * 100, 10, 100)}%"></div></div>
      <div class="meter-row"><span>Rupee-Vostro Global Partners (Target 50)</span><span class="mono">${h.vostroNations} / 50</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${clamp((h.vostroNations / 50) * 100, 10, 100)}%"></div></div>
      <div class="meter-row"><span>Programmable e-Rupee CBDC Adoption</span><span class="mono">${Math.round(h.cbdcPct)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(h.cbdcPct)}%"></div></div>
    `;

    const actions = [
      { id: 'h_gold',   title: 'Accumulate +85 Tonnes RBI Domestic Gold Vault', sub: '+85 T Gold, -₹0.45 INR/USD, +2 Autonomy · -$6B Forex', disabled: s.economy.forex < 260, run: () => { h.goldTonnes = clamp(h.goldTonnes + 85, 800, 1800); s.economy.forex -= 6; s.economy.rupee = clamp(s.economy.rupee - 0.45, 70, 120); s.diplomacy.autonomy += 2; } },
      { id: 'h_vostro', title: 'Sign +5 Bilateral Rupee-Vostro Settlement Banks', sub: '+5 Vostro Nations, +$6B Forex, +3 Autonomy · -4 PC', pc: 4, run: () => { h.vostroNations = clamp(h.vostroNations + 5, 18, 60); s.economy.forex += 6; s.diplomacy.autonomy += 3; } },
      { id: 'h_cbdc',   title: 'Roll Out Programmable e-Rupee Subsidy Wallets', sub: '+14% CBDC, -0.18% Deficit, +3 Cyber · -4 PC', pc: 4, run: () => { h.cbdcPct = clamp(h.cbdcPct + 14, 10, 100); s.economy.deficit -= 0.18; s.home.cyber += 3; } },
      { id: 'h_collar', title: 'Lock 6-Month Sovereign Brent Crude Collar Hedge', sub: `Caps effective Brent at $${Math.max(68, brent - 2)} for 6 mo · -$3B Forex`, disabled: h.oilCapMonths > 0 || s.economy.forex < 240, run: () => { h.oilCapMonths = 6; h.oilCapPrice = Math.max(68, brent - 2); s.economy.forex -= 3; } }
    ];

    $('v130-hdg-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['hdg_' + a.id] || 0;
      const dis = cd > 0 || a.disabled;
      return `
        <button type="button" class="diplo-btn" data-hdg-act="${a.id}" ${dis ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : a.disabled ? 'UNAVAILABLE' : (a.pc ? `-${a.pc} PC` : 'FX')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v130-hdg-actions').querySelectorAll('[data-hdg-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.hdgAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['hdg_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `MINT ROAD HEDGING: Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderHedge(s, v, B);
      });
    });
  }

  function renderDockCustomizer(B) {
    const slots = $('exec-dock-slots');
    const grid = $('v130-dock-grid');
    if (!slots || !grid) return;

    const prefs = loadDockPrefs();
    const pinSet = new Set(prefs.pinned);

    document.querySelectorAll('#v130-dock-mode [data-dock-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.dockMode === prefs.mode);
    });

    const buttons = Array.from(slots.querySelectorAll(':scope > button'));
    grid.innerHTML = buttons.map((btn) => {
      const isPin = pinSet.has(btn.id);
      const rawLabel = (btn.textContent || btn.id).replace(/\s+/g, ' ').trim();
      return `
        <button type="button" class="v130-dock-item ${isPin ? 'pinned' : ''}" data-pin-id="${B.esc(btn.id)}">
          <span>${B.esc(rawLabel)}</span>
          <span class="badge mono ${isPin ? 'badge-saffron' : 'badge-neutral'}">${isPin ? '★ PINNED' : 'PIN'}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-pin-id]').forEach((item) => {
      item.addEventListener('click', () => {
        const id = item.dataset.pinId;
        const p = loadDockPrefs();
        if (p.pinned.includes(id)) p.pinned = p.pinned.filter((x) => x !== id);
        else p.pinned.push(id);
        saveDockPrefs(p);
        applyDockPrefs();
        B.AudioEngine.click();
        renderDockCustomizer(B);
      });
    });
  }

  function dockV130Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v130-indopac');
    if (!slots || !btn) return;
    if (btn.parentElement !== slots) {
      if (!btn.querySelector('.dock-key-hint')) {
        const badge = document.createElement('span');
        badge.className = 'dock-key-hint mono';
        badge.textContent = ';';
        btn.appendChild(badge);
      }
      slots.insertBefore(btn, slots.firstChild);
    }
    applyDockPrefs();
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV130Button();
    // Re-apply pins slightly after all modules finish docking their buttons
    setTimeout(applyDockPrefs, 60);

    if ($('btn-v130-indopac')) $('btn-v130-indopac').addEventListener('click', () => openV130Modal('bases'));
    if ($('btn-close-v130')) $('btn-close-v130').addEventListener('click', () => $('modal-v130').classList.add('hidden'));

    document.querySelectorAll('#v130-tabs [data-v130-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV130Tab(b.dataset.v130Tab));
    });

    document.querySelectorAll('#v130-dock-mode [data-dock-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = loadDockPrefs();
        p.mode = b.dataset.dockMode;
        saveDockPrefs(p);
        applyDockPrefs();
        if (B) B.AudioEngine.click();
        renderDockCustomizer(B);
      });
    });

    if ($('btn-v130-dock-reset')) {
      $('btn-v130-dock-reset').addEventListener('click', () => {
        saveDockPrefs({ pinned: [...DEFAULT_PINNED], mode: 'all' });
        applyDockPrefs();
        if (B) B.AudioEngine.click();
        renderDockCustomizer(B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === ';') openV130Modal('bases');
      else if (ev.key === 'Escape' && $('modal-v130')) $('modal-v130').classList.add('hidden');
    });

    window.openRaisinaIndoPac = openV130Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV130State(B.getState());
    if ($('modal-v130') && !$('modal-v130').classList.contains('hidden')) {
      renderV130Content();
    }
  }

  window.RaisinaFeaturesV130 = { onInit, onPassiveTick, onRender };
})();