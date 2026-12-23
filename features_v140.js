/* ==========================================================================
   RAISINA COMMAND v14.0 — BHARATIYA ANTARIKSH STATION (BAS), GREEN HYDROGEN,
   7 HIGH-SPEED BULLET RAIL CORRIDORS & CROSS-MODULE PMO QUICK-SWEEP CONSOLE
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. BAS 5 MODULES & 4 DEEP-SPACE MISSIONS ------------ */
  const BAS_MODULES = [
    { idx: 1, name: 'BAS-1 Base Core & Propulsion Module',      role: '400km LEO Anchor' },
    { idx: 2, name: 'BAS-2 Microgravity & Bio-Pharma Lab',      role: 'Orbital R&D Deck' },
    { idx: 3, name: 'BAS-3 Gaganyaan Crew Habitation Module',   role: '3–6 Vyomanauts' },
    { idx: 4, name: 'BAS-4 Universal Docking & Airlock Node',   role: 'Commercial & Partner Dock' },
    { idx: 5, name: 'BAS-5 High-Power Solar & Laser Comms Wing',role: 'Full Sovereign Station' }
  ];

  const DEEP_MISSIONS = [
    {
      id: 'mis_gagan', name: 'Gaganyaan-H1 Crewed Orbital Flight', minBas: 1, pc: 5, def: 0.14,
      sub: '4th nation in human spaceflight: +6 Youth, +6 Influence, +5 Space Ready',
      run: (s) => { s.demographics.youth += 6; s.diplomacy.influence += 6; s.defence.sectors.cyber_space.readiness += 5; }
    },
    {
      id: 'mis_cy4', name: 'Chandrayaan-4 Lunar South Pole Sample Return', minBas: 2, pc: 6, def: 0.16,
      sub: 'Robotic docking & Earth return: +5 Space Ready, +5 Influence, +10K Patents',
      run: (s) => { s.defence.sectors.cyber_space.readiness += 5; s.diplomacy.influence += 5; if (s.v85 && s.v85.rnd) s.v85.rnd.patentsK += 10; }
    },
    {
      id: 'mis_shukra', name: 'Shukrayaan-1 Venus Atmospheric Orbiter', minBas: 3, pc: 5, def: 0.14,
      sub: 'Deep-space SAR radar mapping: +5 Influence, +4 Autonomy, +4 Youth',
      run: (s) => { s.diplomacy.influence += 5; s.diplomacy.autonomy += 4; s.demographics.youth += 4; }
    },
    {
      id: 'mis_lunar40', name: 'Bharatiya Crewed Lunar Landing & Outpost', minBas: 5, pc: 10, def: 0.24,
      sub: 'Historic 2040 apex: +12 Influence, +10 Youth, +10 Space Ready, +$15B Forex',
      run: (s) => { s.diplomacy.influence += 12; s.demographics.youth += 10; s.defence.sectors.cyber_space.readiness += 10; s.economy.forex += 15; }
    }
  ];

  /* ---------------- 2. 4 NATIONAL GREEN HYDROGEN HUBS ------------------- */
  const H2_HUBS_BASE = [
    { id: 'h2_kandla', name: 'Kandla–Mundra Green Ammonia Export Hub', region: 'Gujarat',     mmt: 0.55, maxMmt: 2.4, desc: 'Export-grade green ammonia pipelines serving EU, Japan & shipping bunkers.' },
    { id: 'h2_paradip',name: 'Paradip Green Steel & Electrolyzer Park',region: 'Odisha',      mmt: 0.40, maxMmt: 2.0, desc: 'Decarbonizes eastern steel plants and manufactures gigawatt-scale electrolyzers.' },
    { id: 'h2_tuti',   name: 'Tuticorin Coastal Hydrogen & Wind Hub',  region: 'Tamil Nadu',  mmt: 0.35, maxMmt: 1.8, desc: 'Pairs offshore Gulf of Mannar wind farms with green maritime bunkering.' },
    { id: 'h2_saf',    name: 'Jamnagar–Kutch Green Aviation Fuel (SAF)',region: 'West Coast', mmt: 0.30, maxMmt: 1.8, desc: 'Produces synthetic jet fuel and green methanol, slashing crude import bills.' }
  ];

  /* ---------------- 3. 7 HIGH-SPEED BULLET RAIL CORRIDORS --------------- */
  const HSR_BASE = [
    { id: 'hsr_mah', name: 'Mumbai–Ahmedabad Bullet Rail',   km: 508, progress: 64, done: false, buff: '+0.14% GDP, +4 Urban, +4 Business', onDone: (s) => { s.modifiers.gdpGrowth += 0.14; s.demographics.urban += 4; s.demographics.business += 4; } },
    { id: 'hsr_dva', name: 'Delhi–Varanasi High-Speed Line', km: 813, progress: 22, done: false, buff: '+0.14% GDP, +5 Urban, +4 Rural',    onDone: (s) => { s.modifiers.gdpGrowth += 0.14; s.demographics.urban += 5; s.demographics.rural += 4; } },
    { id: 'hsr_dah', name: 'Delhi–Ahmedabad Western Spine',  km: 886, progress: 18, done: false, buff: '+0.15% GDP, +5 Business',           onDone: (s) => { s.modifiers.gdpGrowth += 0.15; s.demographics.business += 5; } },
    { id: 'hsr_mng', name: 'Mumbai–Nagpur Samruddhi HSR',    km: 741, progress: 20, done: false, buff: '+0.12% GDP, +4 Urban, +3 Rural',    onDone: (s) => { s.modifiers.gdpGrowth += 0.12; s.demographics.urban += 4; s.demographics.rural += 3; } },
    { id: 'hsr_mhy', name: 'Mumbai–Pune–Hyderabad Tech HSR', km: 711, progress: 24, done: false, buff: '+0.14% GDP, +5 Youth, +4 Business', onDone: (s) => { s.modifiers.gdpGrowth += 0.14; s.demographics.youth += 5; s.demographics.business += 4; } },
    { id: 'hsr_cmy', name: 'Chennai–Bengaluru–Mysuru HSR',   km: 435, progress: 28, done: false, buff: '+0.14% GDP, +5 Business, +4 Youth', onDone: (s) => { s.modifiers.gdpGrowth += 0.14; s.demographics.business += 5; s.demographics.youth += 4; } },
    { id: 'hsr_vho', name: 'Varanasi–Patna–Howrah Eastern',  km: 760, progress: 16, done: false, buff: '+0.13% GDP, +5 Rural, +4 Urban',    onDone: (s) => { s.modifiers.gdpGrowth += 0.13; s.demographics.rural += 5; s.demographics.urban += 4; } }
  ];

  let activeV140Tab = 'bas';

  function ensureV140State(s) {
    if (!s.v140) {
      s.v140 = {
        bas: {
          modulesBuilt: 1,
          completedMissions: [],
          commercialRevB: 1.8
        },
        h2: H2_HUBS_BASE.map((h) => ({ ...h })),
        electrolyzerGW: 4.5,
        hsr: HSR_BASE.map((c) => ({ id: c.id, progress: c.progress, done: c.done })),
        priorityHsrId: 'hsr_mah',
        sweepsExecuted: 0
      };
    }
    return s.v140;
  }

  /* ---------------- CROSS-MODULE PMO QUICK-SWEEP SCANNER ---------------- */
  function buildQuickSweepQueue(s, B) {
    const tasks = [];

    const bTot = B.getBudgetTotal(s);
    if (bTot > 100) {
      tasks.push({
        id: 'sw_budget', sev: 'crit', module: 'FINANCE', title: `Union Budget Overspend (${bTot}%)`,
        detail: 'Auto-normalize all Union Budget sliders back to 100% to stop unfunded CPI pressure.',
        costTxt: 'FREE',
        run: () => {
          const keys = Object.keys(s.budget);
          let running = 0;
          keys.forEach((k, i) => {
            if (i === keys.length - 1) s.budget[k] = Math.max(4, 100 - running);
            else {
              const sc = Math.max(4, Math.round((s.budget[k] / bTot) * 100));
              s.budget[k] = sc;
              running += sc;
            }
          });
        }
      });
    }

    if (s.realismV22 && s.realismV22.coalDays < 12 && !(s.actionCooldowns.coal_rakes > 0)) {
      tasks.push({
        id: 'sw_coal', sev: 'crit', module: 'REALISM v2.2', title: `Low Thermal Coal Stock (${s.realismV22.coalDays.toFixed(1)} days)`,
        detail: 'Dispatch priority Indian Railways coal rakes (+6.5 days stock).',
        costTxt: '+0.14% DEF',
        run: () => {
          s.realismV22.coalDays = clamp(s.realismV22.coalDays + 6.5, 3, 28);
          s.economy.deficit = clamp(s.economy.deficit + 0.14, 1.5, 13.5);
          s.actionCooldowns.coal_rakes = 3;
        }
      });
    }

    if (s.economy.inflation >= 5.8 && s.realismV22 && s.realismV22.fciStockMt >= 24 && !(s.actionCooldowns.fci_omss > 0)) {
      tasks.push({
        id: 'sw_cpi', sev: 'crit', module: 'INFLATION SHIELD', title: `Elevated Retail CPI (${s.economy.inflation.toFixed(1)}%)`,
        detail: 'Execute FCI Open Market Grain Sale (-4 MT stock -> -0.55% CPI).',
        costTxt: '-4 MT FCI',
        run: () => {
          s.realismV22.fciStockMt = clamp(s.realismV22.fciStockMt - 4, 10, 85);
          s.economy.inflation = clamp(s.economy.inflation - 0.55, 1.2, 16.5);
          s.actionCooldowns.fci_omss = 3;
        }
      });
    }

    if (s.parliament.coalitionStability < 62 && s.parliament.politicalCapital >= 10) {
      tasks.push({
        id: 'sw_whip', sev: 'warn', module: 'PARLIAMENT', title: `Coalition Stability Slipping (${Math.round(s.parliament.coalitionStability)}%)`,
        detail: 'Issue Sansad Coalition Whip (+12% Coalition Stability).',
        costTxt: '-10 PC',
        run: () => {
          s.parliament.politicalCapital -= 10;
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 12, 10, 100);
        }
      });
    }

    if (s.v40 && s.v40.wargame && s.v40.wargame.wwrDays < 22 && s.economy.forex >= 280) {
      tasks.push({
        id: 'sw_wwr', sev: 'warn', module: 'WAR ROOM v4.0', title: `Low War Wastage Munitions (${Math.round(s.v40.wargame.wwrDays)} days)`,
        detail: 'Restock +12 days of precision shells & missiles.',
        costTxt: '-$4B FX',
        run: () => {
          s.economy.forex -= 4;
          s.economy.deficit = clamp(s.economy.deficit + 0.22, 1.5, 13.5);
          s.v40.wargame.wwrDays = clamp(s.v40.wargame.wwrDays + 12, 0, 45);
        }
      });
    }

    if (s.v105 && Array.isArray(s.v105.cyberGrids)) {
      const hotGrid = s.v105.cyberGrids.find((g) => g.threat >= 52);
      if (hotGrid && s.parliament.politicalCapital >= 4) {
        tasks.push({
          id: 'sw_cyber', sev: 'warn', module: 'FRONTIERS v10.5', title: `Elevated Cyber Probe on ${hotGrid.name} (${Math.round(hotGrid.threat)}%)`,
          detail: 'Run CERT-In Counter-Op sweep (-24% threat across hot grid).',
          costTxt: '-4 PC',
          run: () => {
            s.parliament.politicalCapital -= 4;
            hotGrid.threat = clamp(hotGrid.threat - 24, 5, 96);
            hotGrid.hardening = clamp(hotGrid.hardening + 4, 25, 100);
            s.v105.threatsRepelled = (s.v105.threatsRepelled || 0) + 1;
          }
        });
      }
    }

    if (s.v110 && s.v110.stockpiles && s.v110.stockpiles.fertMT < 11.0 && !(s.actionCooldowns.stk_st_fert > 0)) {
      tasks.push({
        id: 'sw_fert', sev: 'warn', module: 'STOCKPILES v11.0', title: `Fertilizer Buffer Thin (${s.v110.stockpiles.fertMT.toFixed(1)} MT)`,
        detail: 'Replenish +5.5 MT Strategic Nano-Urea & DAP before sowing surge.',
        costTxt: '+0.12% DEF',
        run: () => {
          s.v110.stockpiles.fertMT = Number(clamp(s.v110.stockpiles.fertMT + 5.5, 3, 32).toFixed(1));
          s.economy.deficit += 0.12;
          s.demographics.rural += 2;
          s.actionCooldowns.stk_st_fert = 3;
        }
      });
    }

    if (s.v80 && s.v80.grid) {
      const g = s.v80.grid;
      const firm = g.coalGW * 0.82 + g.nuclearGW * 0.90 + g.hydroGW * 0.62 + g.renewGW * 0.24 + g.bessGW * 0.85;
      const margin = firm - g.peakDemandGW;
      if (margin < 8 && !(s.actionCooldowns.grid_add_bess > 0)) {
        tasks.push({
          id: 'sw_grid', sev: margin < 0 ? 'crit' : 'warn', module: 'POWER GRID v8.0', title: `Tight Power Peak Margin (${margin.toFixed(1)} GW)`,
          detail: 'Commission +12 GW Grid Battery Storage (BESS) for instant peak headroom.',
          costTxt: '+0.20% DEF',
          run: () => {
            g.bessGW += 12;
            s.economy.deficit += 0.20;
            s.actionCooldowns.grid_add_bess = 3;
          }
        });
      }
    }

    return tasks;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV140State(s);

    // 1. BAS Space Station Passive Commercial & Scientific Dividend
    v.bas.commercialRevB = Number(clamp(1.4 + v.bas.modulesBuilt * 1.15 + v.bas.completedMissions.length * 0.85, 1.4, 18.0).toFixed(1));
    if (v.bas.modulesBuilt >= 4 || v.bas.completedMissions.length >= 3) {
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
      s.defence.sectors.cyber_space.readiness = clamp(s.defence.sectors.cyber_space.readiness + 0.35, 15, 100);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.18, 10, 100);
      s.demographics.youth = clamp(s.demographics.youth + 0.20, 5, 95);
    }

    // 2. Green Hydrogen Passive Oil-Substitution Dividend
    const totalMmt = v.h2.reduce((a, h) => a + h.mmt, 0);
    if (totalMmt >= 5.0) {
      s.economy.forex = clamp(s.economy.forex + 1.2, 140, 1400);
      s.economy.inflation = clamp(s.economy.inflation - 0.06, 1.2, 16.5);
      if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 0.20, 38, 78);
    }

    // 3. Priority Bullet Rail Corridor Automatic Monthly Build Progress
    let target = v.hsr.find((c) => c.id === v.priorityHsrId && !c.done);
    if (!target) {
      target = v.hsr.find((c) => !c.done);
      if (target) v.priorityHsrId = target.id;
    }
    if (target) {
      const rate = clamp(1.3 + (s.budget.infra - 18) * 0.15, 0.7, 3.4);
      target.progress = clamp(target.progress + rate, 0, 100);
      if (target.progress >= 100) {
        target.done = true;
        const spec = HSR_BASE.find((x) => x.id === target.id);
        if (spec) {
          spec.onDone(s);
          B.clampAllState();
          B.addTicker(s, `BULLET RAIL FLAG-OFF: 320 km/h ${spec.name} (${spec.km} km) enters revenue service!`);
          B.addMilestone(s, `Inaugurated High-Speed Bullet Rail: ${spec.name}.`);
        }
      }
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV140Modal(tab = 'bas') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV140Tab(tab);
    $('modal-v140').classList.remove('hidden');
  }

  function switchV140Tab(tab) {
    activeV140Tab = tab;
    document.querySelectorAll('#v140-tabs [data-v140-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v140Tab === tab));
    ['bas', 'h2', 'hsr', 'sweep'].forEach((k) => {
      const el = $(`v140-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV140Content();
  }

  function renderV140Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV140State(s);

    if (activeV140Tab === 'bas') renderBas(s, v, B);
    if (activeV140Tab === 'h2') renderH2(s, v, B);
    if (activeV140Tab === 'hsr') renderHsr(s, v, B);
    if (activeV140Tab === 'sweep') renderSweep(s, v, B);
  }

  function renderBas(s, v, B) {
    const built = v.bas.modulesBuilt;
    const mDone = v.bas.completedMissions.length;
    const bonusOn = built >= 4 || mDone >= 3;

    $('v140-bas-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BAS ORBITAL ASSEMBLY</span><span class="metric-val mono ${built >= 4 ? 'val-good' : 'val-warn'}">${built} / 5 Modules</span><span class="metric-sub">${bonusOn ? '+$0.9B FX & +Influence ACTIVE' : 'Reach 4+ Modules for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">DEEP-SPACE FLAGSHIPS</span><span class="metric-val mono val-good">${mDone} / ${DEEP_MISSIONS.length}</span><span class="metric-sub">Gaganyaan to Lunar Outpost</span></div>
      <div class="metric-box"><span class="metric-label">ORBITAL ECONOMY REV</span><span class="metric-val mono">$${v.bas.commercialRevB.toFixed(1)}B / yr</span><span class="metric-sub">Space Ready: ${Math.round(s.defence.sectors.cyber_space.readiness)}%</span></div>
    `;

    $('v140-bas-badge').textContent = `${built} / 5 MODULES`;
    $('v140-bas-badge').className = `badge mono ${built >= 5 ? 'badge-emerald' : 'badge-saffron'}`;

    $('v140-bas-modules').innerHTML = BAS_MODULES.map((m) => {
      const ok = m.idx <= built;
      return `
        <div class="v140-mod-row ${ok ? 'built' : ''}">
          <div>
            <strong>${B.esc(m.name)}</strong>
            <div class="small-muted">${B.esc(m.role)}</div>
          </div>
          <span class="badge mono ${ok ? 'badge-emerald' : 'badge-neutral'}">${ok ? 'IN ORBIT ✓' : 'PLANNED'}</span>
        </div>
      `;
    }).join('');

    const lBtn = $('btn-v140-launch-mod');
    if (lBtn) {
      const cd = s.actionCooldowns.bas_mod || 0;
      lBtn.disabled = built >= 5 || cd > 0;
      lBtn.textContent = built >= 5 ? 'BHARATIYA ANTARIKSH STATION COMPLETE ✓' : cd > 0 ? `LVM3 LAUNCH PAD PREP (${cd} MO)` : `LAUNCH BAS-${built + 1} MODULE (+0.18% DEF · -5 PC)`;
    }

    $('v140-missions-list').innerHTML = DEEP_MISSIONS.map((m) => {
      const done = v.bas.completedMissions.includes(m.id);
      const locked = built < m.minBas;
      const cd = s.actionCooldowns.bas_mis || 0;
      return `
        <button type="button" class="diplo-btn" data-launch-mis="${m.id}" ${done || locked || cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title">
            <span>${B.esc(m.name)}</span>
            <span class="badge mono ${done ? 'badge-emerald' : locked ? 'badge-neutral' : 'badge-saffron'}">${done ? 'SUCCESS ✓' : locked ? `NEED BAS-${m.minBas}` : cd > 0 ? `${cd} MO` : `-${m.pc} PC`}</span>
          </span>
          <span class="diplo-btn-sub">${B.esc(m.sub)}</span>
        </button>
      `;
    }).join('');

    $('v140-missions-list').querySelectorAll('[data-launch-mis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = DEEP_MISSIONS.find((x) => x.id === btn.dataset.launchMis);
        if (!m || v.bas.completedMissions.includes(m.id)) return;
        if (s.parliament.politicalCapital < m.pc) return B.showToast(`Need ${m.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= m.pc;
        s.economy.deficit += m.def;
        m.run(s);
        v.bas.completedMissions.push(m.id);
        s.actionCooldowns.bas_mis = 4;
        B.clampAllState();
        B.addTicker(s, `ISRO HISTORIC TRIUMPH: "${m.name}" achieved — India cements deep-space leadership!`);
        B.addMilestone(s, `ISRO Deep-Space Milestone: ${m.name}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBas(s, v, B);
      });
    });
  }

  function renderH2(s, v, B) {
    const totalMmt = Number(v.h2.reduce((a, h) => a + h.mmt, 0).toFixed(2));
    const oilSaveB = Math.round(totalMmt * 3.8);
    const activeBonus = totalMmt >= 5.0;

    $('v140-h2-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">GREEN HYDROGEN OUTPUT</span><span class="metric-val mono ${activeBonus ? 'val-good' : 'val-warn'}">${totalMmt.toFixed(2)} MMT/yr</span><span class="metric-sub">${activeBonus ? 'Oil-Shield Bonus ACTIVE' : 'Target 5.00 MMT/yr'}</span></div>
      <div class="metric-box"><span class="metric-label">ELECTROLYZER CAPACITY</span><span class="metric-val mono">${v.electrolyzerGW.toFixed(1)} GW</span><span class="metric-sub">Domestic Stack Base</span></div>
      <div class="metric-box"><span class="metric-label">EST. CRUDE IMPORT SAVED</span><span class="metric-val mono val-good">$${oilSaveB}B / yr</span><span class="metric-sub">Clean Grid: ${Math.round(s.realismV22 ? s.realismV22.cleanEnergyPct : 44)}%</span></div>
    `;

    $('v140-h2-grid').innerHTML = v.h2.map((h) => {
      const cd = s.actionCooldowns['h2_' + h.id] || 0;
      const pct = Math.min(100, Math.round((h.mmt / h.maxMmt) * 100));
      const maxed = h.mmt >= h.maxMmt - 0.01;
      return `
        <div class="v140-card ${maxed ? 'done' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(h.region)}</span>
            <span class="badge mono ${maxed ? 'badge-emerald' : 'badge-saffron'}">${h.mmt.toFixed(2)} / ${h.maxMmt.toFixed(1)} MMT</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(h.name)}</strong>
          <p class="small-muted">${B.esc(h.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${maxed ? 'fill-emerald' : 'fill-blue'}" style="width:${pct}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-h2="${h.id}" ${maxed || cd > 0 ? 'disabled' : ''}>
            ${maxed ? 'EXPORT SUPER-HUB ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'SCALE ELECTROLYZERS (+0.35 MMT / +0.15% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v140-h2-grid').querySelectorAll('[data-up-h2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = v.h2.find((x) => x.id === btn.dataset.upH2);
        if (!h) return;
        h.mmt = Number(clamp(h.mmt + 0.35, 0.2, h.maxMmt).toFixed(2));
        v.electrolyzerGW = Number(clamp(v.electrolyzerGW + 2.5, 2, 80).toFixed(1));
        s.economy.deficit += 0.15;
        s.economy.forex += 5;
        s.economy.inflation -= 0.12;
        if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 1.8, 38, 78);
        s.actionCooldowns['h2_' + h.id] = 3;
        B.clampAllState();
        B.addTicker(s, `GREEN HYDROGEN MISSION: Expanded ${h.name} to ${h.mmt.toFixed(2)} MMT/yr.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderH2(s, v, B);
      });
    });
  }

  function renderHsr(s, v, B) {
    const doneN = v.hsr.filter((c) => c.done).length;
    const builtKm = Math.round(HSR_BASE.reduce((acc, spec) => {
      const st = v.hsr.find((x) => x.id === spec.id);
      return acc + spec.km * ((st ? st.progress : 0) / 100);
    }, 0));
    const totalKm = HSR_BASE.reduce((a, x) => a + x.km, 0);

    $('v140-hsr-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BULLET RAIL CORRIDORS</span><span class="metric-val mono val-good">${doneN} / 7 LIVE</span><span class="metric-sub">320 km/h High-Speed Network</span></div>
      <div class="metric-box"><span class="metric-label">VIADUCT &amp; TRACK BUILT</span><span class="metric-val mono">${builtKm.toLocaleString()} / ${totalKm.toLocaleString()} km</span><span class="metric-sub">Priority Line Auto-Advances</span></div>
      <div class="metric-box"><span class="metric-label">INFRA BUILD VELOCITY</span><span class="metric-val mono">${clamp(1.3 + (s.budget.infra - 18) * 0.15, 0.7, 3.4).toFixed(1)}% / mo</span><span class="metric-sub">Infra Budget: ${s.budget.infra}%</span></div>
    `;

    $('v140-hsr-grid').innerHTML = HSR_BASE.map((spec) => {
      const st = v.hsr.find((x) => x.id === spec.id);
      const pct = Math.round(st.progress);
      const isPrio = v.priorityHsrId === spec.id && !st.done;
      const cd = s.actionCooldowns['hsr_' + spec.id] || 0;
      return `
        <div class="v140-card ${st.done ? 'done' : isPrio ? 'priority' : ''}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${spec.km} KM</span>
            <span class="badge mono ${st.done ? 'badge-emerald' : isPrio ? 'badge-saffron' : 'badge-blue'}">${st.done ? 'LIVE 320 KMH ✓' : isPrio ? `PRIORITY · ${pct}%` : `${pct}%`}</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(spec.name)}</strong>
          <span class="small-muted">Reward: <strong>${B.esc(spec.buff)}</strong></span>
          <div class="progress-track"><div class="progress-fill ${st.done ? 'fill-emerald' : isPrio ? 'fill-saffron' : 'fill-blue'}" style="width:${pct}%"></div></div>
          <div class="corp-actions-row" style="margin-top:auto;">
            <button type="button" class="btn-ghost" data-prio-hsr="${spec.id}" ${st.done || isPrio ? 'disabled' : ''}>${st.done ? 'DONE' : isPrio ? '★ PRIORITY' : 'SET PRIORITY'}</button>
            <button type="button" class="btn-secondary" data-boost-hsr="${spec.id}" ${st.done || cd > 0 ? 'disabled' : ''}>${st.done ? 'LIVE ✓' : cd > 0 ? `${cd}M` : 'FAST-TRACK (+18%)'}</button>
          </div>
        </div>
      `;
    }).join('');

    $('v140-hsr-grid').querySelectorAll('[data-prio-hsr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        v.priorityHsrId = btn.dataset.prioHsr;
        B.AudioEngine.click();
        B.autoSave();
        renderHsr(s, v, B);
      });
    });

    $('v140-hsr-grid').querySelectorAll('[data-boost-hsr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spec = HSR_BASE.find((x) => x.id === btn.dataset.boostHsr);
        const st = v.hsr.find((x) => x.id === btn.dataset.boostHsr);
        if (!spec || !st || st.done) return;
        st.progress = clamp(st.progress + 18, 0, 100);
        s.economy.deficit += 0.18;
        s.actionCooldowns['hsr_' + spec.id] = 3;
        if (st.progress >= 100) {
          st.done = true;
          spec.onDone(s);
          B.addTicker(s, `BULLET RAIL FLAG-OFF: ${spec.name} (${spec.km} km) inaugurated ahead of schedule!`);
          B.addMilestone(s, `Inaugurated High-Speed Bullet Rail: ${spec.name}.`);
          B.AudioEngine.success();
        } else {
          B.AudioEngine.click();
        }
        B.clampAllState(); B.autoSave(); B.renderAll(); renderHsr(s, v, B);
      });
    });
  }

  function renderSweep(s, v, B) {
    const tasks = buildQuickSweepQueue(s, B);
    const critN = tasks.filter((t) => t.sev === 'crit').length;

    $('v140-sweep-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">DETECTED BOTTLENECKS</span><span class="metric-val mono ${tasks.length === 0 ? 'val-good' : critN > 0 ? 'val-danger' : 'val-warn'}">${tasks.length} ACTIVE</span><span class="metric-sub">${critN} Critical · ${tasks.length - critN} Advisory</span></div>
      <div class="metric-box"><span class="metric-label">SWEEPS COMPLETED</span><span class="metric-val mono val-good">${v.sweepsExecuted}</span><span class="metric-sub">Cross-Module Resolutions</span></div>
      <div class="metric-box"><span class="metric-label">SYSTEM COVERAGE</span><span class="metric-val mono val-good">34 MODULES</span><span class="metric-sub">Zero-Popup Triage Active</span></div>
    `;

    const allBtn = $('btn-v140-sweep-all');
    if (allBtn) {
      allBtn.disabled = tasks.length === 0;
      allBtn.textContent = tasks.length === 0 ? 'ALL 34 SYSTEMS NOMINAL ✓' : `EXECUTE ALL ${tasks.length} SAFE FIXES ▶`;
    }

    const list = $('v140-sweep-list');
    if (!tasks.length) {
      list.innerHTML = '<div class="alert-item sev-good"><span class="item-body">All 34 simulation modules are green! Budget, Thermal Coal, CPI, Coalition Floor, Munitions, Cyber Grids, Fertilizers, and Power Peak Margin are all within optimal parameters.</span></div>';
      return;
    }

    list.innerHTML = tasks.map((t) => `
      <div class="v140-sweep-row ${t.sev === 'crit' ? 'crit' : ''}">
        <div style="flex:1;min-width:240px;">
          <div class="item-top-row" style="justify-content:flex-start;gap:7px;">
            <span class="badge mono ${t.sev === 'crit' ? 'badge-crimson' : 'badge-saffron'}">${B.esc(t.module)}</span>
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(t.title)}</strong>
          </div>
          <p class="small-muted" style="margin-top:3px;">${B.esc(t.detail)}</p>
        </div>
        <button type="button" class="btn-primary" data-run-sweep="${t.id}">FIX (${B.esc(t.costTxt)})</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-run-sweep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const task = tasks.find((x) => x.id === btn.dataset.runSweep);
        if (!task) return;
        task.run();
        v.sweepsExecuted += 1;
        B.clampAllState();
        B.addTicker(s, `PMO QUICK-SWEEP: Resolved "${task.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderSweep(s, v, B);
      });
    });
  }

  function dockV140Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v140-orbital');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = '-';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV140Button();

    if ($('btn-v140-orbital')) $('btn-v140-orbital').addEventListener('click', () => openV140Modal('bas'));
    if ($('btn-close-v140')) $('btn-close-v140').addEventListener('click', () => $('modal-v140').classList.add('hidden'));

    document.querySelectorAll('#v140-tabs [data-v140-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV140Tab(b.dataset.v140Tab));
    });

    if ($('btn-v140-launch-mod')) {
      $('btn-v140-launch-mod').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV140State(s);
        if (v.bas.modulesBuilt >= 5 || s.actionCooldowns.bas_mod > 0) return;
        if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 5;
        s.economy.deficit += 0.18;
        v.bas.modulesBuilt += 1;
        s.defence.sectors.cyber_space.readiness += 4;
        s.diplomacy.influence += 3;
        s.demographics.youth += 3;
        s.actionCooldowns.bas_mod = 4;
        const modInfo = BAS_MODULES[v.bas.modulesBuilt - 1];
        B.clampAllState();
        B.addTicker(s, `ISRO ORBITAL DOCKING: ${modInfo.name} docked successfully (${v.bas.modulesBuilt}/5)!`);
        if (v.bas.modulesBuilt === 5) B.addMilestone(s, 'Completed 5-Module Bharatiya Antariksh Station (BAS) in Orbit.');
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBas(s, v, B);
      });
    }

    if ($('btn-v140-sweep-all')) {
      $('btn-v140-sweep-all').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV140State(s);
        const tasks = buildQuickSweepQueue(s, B);
        if (!tasks.length) return;
        tasks.forEach((t) => { t.run(); v.sweepsExecuted += 1; });
        B.clampAllState();
        B.addTicker(s, `PMO EXECUTIVE SWEEP: Resolved ${tasks.length} cross-module bottleneck(s) in one directive!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderSweep(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '-') openV140Modal('bas');
      else if (ev.key === 'Escape' && $('modal-v140')) $('modal-v140').classList.add('hidden');
    });

    window.openRaisinaOrbital = openV140Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV140State(B.getState());
    if ($('modal-v140') && !$('modal-v140').classList.contains('hidden')) {
      renderV140Content();
    }
  }

  window.RaisinaFeaturesV140 = { onInit, onPassiveTick, onRender };
})();