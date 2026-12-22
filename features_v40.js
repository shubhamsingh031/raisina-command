/* ==========================================================================
   RAISINA COMMAND v4.0 — GRAND STRATEGY WAR ROOM & CAMPAIGN ENGINE
   1. 5-Sector Interactive Tactical Conflict Wargame (WWR + Escalation)
   2. 8-Industry Sensex Corporate Sector Board (Live SVG Sparklines + PLI/Tax)
   3. 4-Cell Counter-Intelligence & Double-Agent Subversion Desk
   4. 5 Playable Historical & Alternate-Start Scenarios
   5. Persistent Cross-Campaign PM Hall of Fame
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const HOF_KEY = 'raisina_hall_of_fame_v40';

  /* ---------------- 1. TACTICAL WARGAME 5-SECTOR DATA ------------------- */
  const WG_SECTORS_BASE = [
    { id: 'ladakh',    name: 'Eastern Ladakh (LAC)',     linked: 'northern_border', branch: 'army',     control: 74, pressure: 28, terrain: 'High-Altitude Mountain' },
    { id: 'arunachal', name: 'Arunachal & Tawang Ridge', linked: 'northern_border', branch: 'airforce', control: 76, pressure: 25, terrain: 'Alpine Forest / Passes' },
    { id: 'loc_west',  name: 'Western LoC & Punjab',     linked: 'western_border',  branch: 'army',     control: 78, pressure: 26, terrain: 'Plains & Drone Belt' },
    { id: 'arabian',   name: 'Arabian Sea Energy Lanes', linked: 'indian_ocean',    branch: 'navy',     control: 80, pressure: 22, terrain: 'Blue-Water Maritime' },
    { id: 'malacca',   name: 'Andaman & Malacca Gate',   linked: 'indian_ocean',    branch: 'navy',     control: 77, pressure: 24, terrain: 'Chokepoint Archipelago' }
  ];

  const WG_DIRECTIVES = [
    {
      id: 'iaf_sortie', name: 'IAF Air Dominance Sortie', wwr: 3, pc: 0, esc: 5,
      desc: 'Deploy Rafale/Su-30MKI combat air patrols to push back hostile probes.',
      tags: ['+14 Control', '-10 Pressure', '+5 Escalation', '-3d WWR'],
      run: (s, sec, wg) => {
        const bonus = s.defence.branches.airforce.readiness >= 75 ? 4 : 0;
        sec.control = clamp(sec.control + 14 + bonus, 5, 100);
        sec.pressure = clamp(sec.pressure - 10, 5, 100);
        wg.escalation = clamp(wg.escalation + 5, 0, 100);
      }
    },
    {
      id: 'brahmos_salvo', name: 'BrahMos & Pinaka Precision Salvo', wwr: 4, pc: 0, esc: 9,
      desc: 'Maximum kinetic deterrence against hostile forward depots; spikes escalation.',
      tags: ['+19 Control', '-15 Pressure', '+9 Escalation', '-4d WWR'],
      run: (s, sec, wg) => {
        sec.control = clamp(sec.control + 19, 5, 100);
        sec.pressure = clamp(sec.pressure - 15, 5, 100);
        wg.escalation = clamp(wg.escalation + 9, 0, 100);
      }
    },
    {
      id: 'ew_cyber', name: 'EW Radar & Cyber Jamming Sweep', wwr: 2, pc: 0, esc: 2,
      desc: 'Blinds hostile drones & command links with low escalation; scales with Cyber.',
      tags: ['+11 Control', '-12 Pressure', '+2 Escalation', '-2d WWR'],
      run: (s, sec, wg) => {
        const cyb = s.home.cyber >= 70 ? 5 : 0;
        sec.control = clamp(sec.control + 11 + cyb, 5, 100);
        sec.pressure = clamp(sec.pressure - 12, 5, 100);
        wg.escalation = clamp(wg.escalation + 2, 0, 100);
      }
    },
    {
      id: 'flag_meet', name: 'Corps Flag-Meeting & Deterrence Patrol', wwr: 1, pc: 4, esc: -9,
      desc: 'Stabilizes the line while actively cooling escalation risk through military hotlines.',
      tags: ['+8 Control', '-9 Pressure', '-9 Escalation', '-4 PC'],
      run: (s, sec, wg) => {
        sec.control = clamp(sec.control + 8, 5, 100);
        sec.pressure = clamp(sec.pressure - 9, 5, 100);
        wg.escalation = clamp(wg.escalation - 9, 0, 100);
      }
    }
  ];

  /* ---------------- 2. 8-INDUSTRY SENSEX SECTORS ------------------------ */
  const CORP_SECTORS_BASE = [
    { id: 'it_ai',    name: 'IT, SaaS & Sovereign AI',   index: 1000, driver: 'Science Budget, US/EU Ties, Youth' },
    { id: 'banking',  name: 'Banking, PSU & NBFCs',      index: 1000, driver: 'Low NPA, Credit Growth, GDP' },
    { id: 'defence',  name: 'Defence & Aerospace (HAL)', index: 1000, driver: 'Defence Budget, Indigenous Ratio' },
    { id: 'semicon',  name: 'Semiconductors, Auto & EV', index: 1000, driver: 'Low Corp Tax, Infra, Science' },
    { id: 'energy',   name: 'Clean Energy & Power Grid', index: 1000, driver: 'Infra Budget, Clean %, Coal Days' },
    { id: 'pharma',   name: 'Pharma & Biopharma',        index: 1000, driver: 'Health Budget, US/EU Exports' },
    { id: 'infra',    name: 'Infra, Cement & Steel',     index: 1000, driver: 'Infra Capex, Mega-Projects, GDP' },
    { id: 'fmcg',     name: 'Agri, Retail & FMCG',       index: 1000, driver: 'Low CPI, Monsoon, Rural Approval' }
  ];

  /* ---------------- 3. 4 FOREIGN COUNTER-INTEL CELLS -------------------- */
  const CI_CELLS_BASE = [
    { id: 'ci_ip',    name: 'Fab & Aerospace IP Espionage Ring', target: 'Semicon / DRDO Labs', progress: 22, flipped: false, dmgDesc: 'Drains -$12B Forex & -5 Cyber if it hits 100%.' },
    { id: 'ci_lac',   name: 'Himalayan Logistics Recon Network', target: 'BRO & Northern Command', progress: 26, flipped: false, dmgDesc: 'Spikes +12 Northern Tension & -6 Readiness at 100%.' },
    { id: 'ci_fint',  name: 'Coordinated Financial Disinfo Desk', target: 'Rupee & Dalal Street', progress: 18, flipped: false, dmgDesc: 'Hits -6 Business, +₹1.8 INR/USD & +10 Opp Momentum.' },
    { id: 'ci_grid',  name: 'Critical Power Grid Sleeper Malware', target: 'Regional Load Dispatch', progress: 20, flipped: false, dmgDesc: 'Triggers -8 Stability, -6 Cyber & -3 Coal Days.' }
  ];

  /* ---------------- 4. 5 PLAYABLE SCENARIOS ----------------------------- */
  const SCENARIOS = [
    {
      id: 'sc_1991_bop', name: '1991 Balance of Payments Crunch (Modernized)', tag: 'ECONOMIC SURVIVAL', diff: 'crisis',
      desc: 'Forex reserves have plunged to $218B, Sovereign Debt sits at 101%, Inflation is 9.4%, and Rupee is ₹97.50. Execute structural reforms and attract capital before sovereign default!',
      tags: ['Forex $218B', 'Debt 101%', 'CPI 9.4%', 'Seats 284'],
      setup: (s) => {
        s.economy.forex = 218; s.economy.debt = 101.2; s.economy.deficit = 8.2; s.economy.inflation = 9.4;
        s.economy.gdpGrowth = 3.4; s.economy.rupee = 97.5; s.parliament.seats = 284; s.parliament.politicalCapital = 55;
        s.demographics.urban = 46; s.demographics.rural = 48; s.demographics.business = 44;
      }
    },
    {
      id: 'sc_two_front', name: 'Operation Two-Front Crisis', tag: 'MILITARY FLASHPOINT', diff: 'hard',
      desc: 'Simultaneous provocations ignite along Eastern Ladakh, Arunachal, and the Malacca Strait. China relations are -78 and tensions exceed 70%. Command the Tactical Wargame and hold deterrence!',
      tags: ['China -78', 'LAC/IOR 72% Tension', 'Active Skirmish', 'WWR 32d'],
      setup: (s) => {
        s.diplomacy.nations.china.relation = -78;
        s.defence.sectors.northern_border.tension = 74; s.defence.sectors.western_border.tension = 62; s.defence.sectors.indian_ocean.tension = 68;
        s.defence.branches.army.readiness = 66; s.defence.branches.airforce.readiness = 65; s.defence.branches.navy.readiness = 68;
        s.parliament.seats = 302; s.parliament.politicalCapital = 52;
      },
      afterInit: (s) => {
        const v40 = ensureV40State(s);
        v40.wargame.sectors[0].control = 48; v40.wargame.sectors[0].pressure = 68;
        v40.wargame.sectors[4].control = 52; v40.wargame.sectors[4].pressure = 62;
        v40.wargame.escalation = 38; v40.wargame.wwrDays = 32;
      }
    },
    {
      id: 'sc_hung_parl', name: 'Coalition Tightrope (269-Seat Minority)', tag: 'POLITICAL THRILLER', diff: 'hard',
      desc: 'A fractured verdict leaves your coalition at 269 seats—3 short of 272—with alliance stability at 49%. Survive No-Confidence pressure, win allies, and stabilize Sansad Bhavan!',
      tags: ['269 / 543 Seats', 'Coalition 49%', '65 Pol Cap', 'High Stakes'],
      setup: (s) => {
        s.parliament.seats = 269; s.parliament.coalitionStability = 49; s.parliament.politicalCapital = 65;
        s.demographics.urban = 52; s.demographics.rural = 53; s.economy.gdpGrowth = 6.3;
      }
    },
    {
      id: 'sc_climate_energy', name: 'El Niño Heatwave & Energy Emergency', tag: 'CLIMATE & MACRO', diff: 'hard',
      desc: 'A brutal 85% LPA monsoon deficit collides with a $106 Brent crude spike and 6.5 days of thermal coal stock. Prevent blackouts, tame food inflation, and protect rural livelihoods.',
      tags: ['Monsoon 85% LPA', 'Coal 6.5d', 'CPI 7.4%', 'Brent $106'],
      setup: (s) => {
        s.economy.inflation = 7.4; s.economy.deficit = 5.9; s.demographics.rural = 45; s.demographics.urban = 49;
      },
      afterInit: (s) => {
        if (s.realismV22) { s.realismV22.monsoonLpa = 85; s.realismV22.coalDays = 6.5; s.realismV22.fciStockMt = 25; }
        if (s.v14) { s.v14.brent = 106; s.v14.climateIdx = 2; }
      }
    },
    {
      id: 'sc_viksit_10t', name: 'Viksit Bharat $10T Superpower Sprint', tag: 'AMBITION MODE', diff: 'normal',
      desc: 'Begin in a high-velocity 2029 baseline ($5.6T GDP, 7.6% growth, 315 seats) and race to cross $8T–$10T GDP, 90+ Global Influence, and full indigenous defence/space sovereignty.',
      tags: ['$5.6T Start', '7.6% Growth', '315 Seats', 'Forex $740B'],
      setup: (s) => {
        s.economy.gdp = 5.60; s.economy.gdpGrowth = 7.6; s.economy.forex = 740; s.economy.inflation = 4.1;
        s.diplomacy.influence = 75; s.parliament.seats = 315; s.parliament.politicalCapital = 60;
      }
    }
  ];

  /* -------------------- MODULE STATE & HELPERS -------------------------- */
  let activeV40Tab = 'wargame';
  let selectedWgSector = 'ladakh';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV40State(s) {
    if (!s.v40) {
      s.v40 = {
        scenarioName: '2026 Standard Mandate',
        wargame: {
          wwrDays: 36,
          escalation: 12,
          victories: 0,
          usedSectorMonth: {},
          sectors: WG_SECTORS_BASE.map((x) => ({ ...x }))
        },
        corpSectors: CORP_SECTORS_BASE.map((c) => ({ ...c, delta: 0, history: [1000, 1000] })),
        ciCells: CI_CELLS_BASE.map((c) => ({ ...c }))
      };
    }
    return s.v40;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV40State(s);

    // 1. TACTICAL WARGAME DYNAMICS
    const wg = v.wargame;
    wg.wwrDays = clamp(wg.wwrDays + (s.budget.defence >= 18 ? 1.2 : 0.4), 0, 45);
    wg.escalation = clamp(wg.escalation - 1.5, 0, 100);

    wg.sectors.forEach((sec) => {
      const parent = s.defence.sectors[sec.linked];
      const br = s.defence.branches[sec.branch];
      const parentTens = parent ? parent.tension : 30;
      const brReady = br ? br.readiness : 70;

      // Natural drift tied to real ministry tension & readiness
      const pressDelta = (parentTens - 35) * 0.08 - (brReady - 70) * 0.05;
      sec.pressure = clamp(sec.pressure + pressDelta, 5, 98);
      if (sec.pressure >= 50) {
        sec.control = clamp(sec.control - (sec.pressure - 46) * 0.14, 5, 100);
      } else {
        sec.control = clamp(sec.control + 0.8, 5, 100);
      }

      if (sec.control < 32) {
        s.home.stability = clamp(s.home.stability - 1.2, 10, 100);
        s.demographics.urban = clamp(s.demographics.urban - 0.8, 5, 95);
        B.addTicker(s, `FRONTIER BREACH WARNING: ${sec.name} control slipped to ${Math.round(sec.control)}% — open War Room (W)!`);
      }
    });

    if (wg.escalation >= 85) {
      s.economy.forex = clamp(s.economy.forex - 10, 140, 1400);
      s.diplomacy.influence = clamp(s.diplomacy.influence - 2, 10, 100);
      B.showToast('CRITICAL ESCALATION (>85%): Markets rattled! Use Flag-Meeting De-Escalation.', 'danger');
    }

    // 2. 8-INDUSTRY SENSEX SECTOR SIMULATION
    const e = s.economy;
    const n = s.diplomacy.nations;
    const npa = s.v35 ? s.v35.banking.npaPct : 2.9;
    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    const coal = s.realismV22 ? s.realismV22.coalDays : 16;

    const sectorForces = {
      it_ai:   (s.budget.science - 10) * 0.25 + (n.us.relation + n.eu.relation - 80) * 0.04 + (e.gdpGrowth - 6.2) * 0.6,
      banking: (e.gdpGrowth - 6.0) * 0.75 + (3.8 - npa) * 0.65 - Math.max(0, e.deficit - 5.8) * 0.7,
      defence: (s.budget.defence - 16) * 0.35 + (s.defence.indigenousRatio - 60) * 0.12 + wg.escalation * 0.03,
      semicon: (22 - s.policy.corporateTax) * 0.28 + (s.budget.science - 9) * 0.25 + (s.budget.infra - 20) * 0.14,
      energy:  (s.budget.infra - 20) * 0.25 + (coal < 9 ? -2.2 : 0.6) + (e.gdpGrowth - 6.0) * 0.4,
      pharma:  (s.budget.health - 16) * 0.22 + (n.us.relation + n.eu.relation - 80) * 0.03 + 0.5,
      infra:   (s.budget.infra - 20) * 0.35 + (e.gdpGrowth - 6.0) * 0.65 - (s.rbiRate - 6.25) * 0.5,
      fmcg:    (5.5 - e.inflation) * 0.7 + (monsoon - 96) * 0.12 + (s.demographics.rural - 55) * 0.08
    };

    v.corpSectors.forEach((cs) => {
      const pct = clamp((sectorForces[cs.id] || 0) * 0.75 + B.rnd(-1.6, 1.8), -7.5, 8.5);
      cs.delta = Number(pct.toFixed(1));
      cs.index = Math.round(clamp(cs.index * (1 + pct / 100), 420, 4800));
      cs.history.push(cs.index);
      if (cs.history.length > 14) cs.history.shift();
    });

    // 3. COUNTER-INTELLIGENCE CELLS
    const cybDef = (s.home.cyber - 60) * 0.08;
    v.ciCells.forEach((cell) => {
      if (cell.flipped) {
        // Double agent feeds steady bonus & slowly decays back
        cell.progress = clamp(cell.progress - 3, 0, 100);
        s.diplomacy.influence = clamp(s.diplomacy.influence + 0.12, 10, 100);
        if (cell.progress <= 0) cell.flipped = false;
        return;
      }
      const gain = clamp(3.8 - cybDef + B.rnd(-0.8, 2.2), 1.0, 9.0);
      cell.progress = clamp(cell.progress + gain, 0, 100);
      if (cell.progress >= 100) {
        cell.progress = 20;
        if (cell.id === 'ci_ip') { s.economy.forex -= 12; s.home.cyber -= 5; }
        else if (cell.id === 'ci_lac') { s.defence.sectors.northern_border.tension += 12; s.defence.sectors.northern_border.readiness -= 6; }
        else if (cell.id === 'ci_fint') { s.demographics.business -= 6; s.economy.rupee += 1.8; if (s.opsV13) s.opsV13.oppMomentum += 10; }
        else if (cell.id === 'ci_grid') { s.home.stability -= 8; s.home.cyber -= 6; if (s.realismV22) s.realismV22.coalDays -= 3; }
        B.clampAllState();
        B.AudioEngine.crisis();
        B.addTicker(s, `COUNTER-INTEL BREACH: "${cell.name}" executed sabotage! Open War Room (W) -> Counter-Intel.`);
        B.showToast(`Sabotage Alert: ${cell.name} struck!`, 'danger');
      }
    });
  }

  /* ------------------ SCENARIO LAUNCHER ENGINE -------------------------- */
  function launchScenario(scId) {
    const B = window.RaisinaBridge;
    const sc = SCENARIOS.find((x) => x.id === scId);
    if (!sc || !B || !B.setState) return;

    // Backup current campaign into Slot 3 automatically before switching
    try {
      const cur = B.getState();
      localStorage.setItem('raisina_cmd_slot_3', JSON.stringify({
        savedAt: new Date().toLocaleString(),
        dateLabel: B.formatDate(cur.month),
        difficulty: cur.difficulty,
        gdp: cur.economy.gdp.toFixed(2),
        seats: cur.parliament.seats,
        term: cur.term,
        state: { ...cur, pendingEvent: null, speed: 0 }
      }));
    } catch {}

    // Build clean fresh base state by cloning current structure & resetting cleanly
    const cur = B.getState();
    const fresh = {
      version: 1,
      difficulty: sc.diff,
      term: 1,
      month: 0,
      gameOver: false,
      activeTab: 'pmo',
      selectedNation: 'us',
      speed: 0,
      pendingEvent: null,
      delayedQueue: [],
      firedEvents: [],
      rbiRate: 6.25,
      actionCooldowns: {},
      economy: { gdp: 4.28, gdpGrowth: 6.6, inflation: 4.8, unemployment: 7.2, forex: 650, deficit: 5.0, debt: 82.0, rupee: 84.4, treasuryCr: 2.2 },
      budget: { defence: 18, infra: 24, health: 18, agri: 19, science: 10, internal: 11 },
      policy: { gst: 16, corporateTax: 22, incomeTax: 20, importTariffs: 14, subsidies: 15 },
      modifiers: { gdpGrowth: 0, inflation: 0, deficit: 0, projectSpeed: 1.0 },
      defence: {
        indigenousRatio: 62,
        branches: {
          army:     { name: 'Indian Army', share: 48, readiness: 74, modernization: 62 },
          navy:     { name: 'Indian Navy', share: 24, readiness: 76, modernization: 68 },
          airforce: { name: 'Indian Air Force', share: 28, readiness: 71, modernization: 65 }
        },
        sectors: {
          northern_border: { name: 'Northern Border (LAC)', readiness: 73, tension: 34 },
          western_border:  { name: 'Western Border (LoC/IB)', readiness: 76, tension: 30 },
          indian_ocean:    { name: 'Indian Ocean Maritime Zone', readiness: 75, tension: 26 },
          cyber_space:     { name: 'Cyber & Space Command', readiness: 67, tension: 28 }
        },
        activeOrders: []
      },
      diplomacy: JSON.parse(JSON.stringify(cur.diplomacy)),
      parliament: { seats: 296, coalitionStability: 72, politicalCapital: 48, passedBills: [] },
      demographics: { urban: 56, rural: 58, youth: 58, business: 60 },
      home: { stability: 76, cyber: 64, disaster: 68 },
      projects: cur.projects.map((p) => ({ id: p.id, status: 'idle', progress: 0 })),
      history: { gdpGrowth: [6.6], inflation: [4.8], approval: [58.0], security: [72] },
      prevKpis: null,
      memos: [{ date: 'MAY 2026', from: 'Cabinet Secretary', text: `SCENARIO ACTIVE: ${sc.name}. ${sc.desc}` }],
      ticker: [`SPECIAL SCENARIO LAUNCHED: ${sc.name} — Cabinet convenes emergency session at South Block.`],
      milestones: [{ date: 'MAY 2026', text: `Launched Scenario: ${sc.name}.` }]
    };

    // Reset diplomacy scores cleanly before scenario overrides
    const baseRels = { us: 54, russia: 48, china: -36, eu: 44, japan: 68, gulf: 62, asean: 50, south_asia: 34 };
    Object.entries(baseRels).forEach(([k, val]) => {
      if (fresh.diplomacy.nations[k]) fresh.diplomacy.nations[k].relation = val;
    });
    fresh.diplomacy.influence = 66;
    fresh.diplomacy.autonomy = 78;

    sc.setup(fresh);
    fresh.history.gdpGrowth = [fresh.economy.gdpGrowth];
    fresh.history.inflation = [fresh.economy.inflation];

    B.setSpeed(0);
    B.setState(fresh);
    // First render initializes all expansion sub-states cleanly
    B.renderAll();
    const s = B.getState();
    const v40 = ensureV40State(s);
    v40.scenarioName = sc.name;
    if (sc.afterInit) sc.afterInit(s);
    B.clampAllState();
    B.autoSave();
    B.renderAll();

    $('modal-v40').classList.add('hidden');
    B.AudioEngine.election();
    B.showToast(`Scenario Active: ${sc.name} (Previous game backed up to Slot 3).`, 'success');
  }

  /* -------------------- HALL OF FAME ARCHIVE ---------------------------- */
  function loadHallOfFame() {
    try { return JSON.parse(localStorage.getItem(HOF_KEY) || '[]'); } catch { return []; }
  }

  function archiveCurrentRun() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v40 = ensureV40State(s);
    const app = B.getApproval(s);
    const sec = B.getSecurityIndex(s);
    const overall = (
      clamp(50 + (s.economy.gdpGrowth - 5.5) * 9 - Math.max(0, s.economy.inflation - 5.2) * 8, 15, 99) +
      sec + s.diplomacy.influence + app
    ) / 4;
    const grade = overall >= 86 ? 'S' : overall >= 75 ? 'A' : overall >= 64 ? 'B' : overall >= 52 ? 'C' : overall >= 40 ? 'D' : 'F';

    const rec = {
      id: Date.now(),
      savedAt: new Date().toLocaleDateString(),
      scenario: v40.scenarioName || '2026 Standard Mandate',
      date: B.formatDate(s.month),
      term: s.term,
      grade,
      gdp: `$${s.economy.gdp.toFixed(2)}T (${s.economy.gdpGrowth.toFixed(1)}%)`,
      seats: `${s.parliament.seats}/543`,
      approval: `${app.toFixed(1)}%`,
      security: Math.round(sec),
      bills: s.parliament.passedBills.length
    };
    const list = loadHallOfFame();
    list.unshift(rec);
    try { localStorage.setItem(HOF_KEY, JSON.stringify(list.slice(0, 25))); } catch {}
    B.AudioEngine.success();
    B.showToast(`Archived to PM Hall of Fame (Grade ${grade})!`, 'success');
    renderV40Content();
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV40Modal(tab = 'wargame') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV40Tab(tab);
    $('modal-v40').classList.remove('hidden');
  }

  function switchV40Tab(tab) {
    activeV40Tab = tab;
    document.querySelectorAll('#v40-tabs [data-v40-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v40Tab === tab));
    ['wargame', 'sectors', 'counterintel', 'scenarios', 'hof'].forEach((k) => {
      const el = $(`v40-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV40Content();
  }

  function renderV40Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV40State(s);

    if (activeV40Tab === 'wargame') renderWargame(s, v, B);
    if (activeV40Tab === 'sectors') renderCorpSectors(s, v, B);
    if (activeV40Tab === 'counterintel') renderCounterIntel(s, v, B);
    if (activeV40Tab === 'scenarios') renderScenarios(B);
    if (activeV40Tab === 'hof') renderHallOfFame(B);
  }

  function renderWargame(s, v, B) {
    const wg = v.wargame;
    const hotCount = wg.sectors.filter((x) => x.pressure >= 48 || x.control < 60).length;
    $('wg-status-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">WAR WASTAGE RESERVES</span><span class="metric-val mono ${wg.wwrDays >= 20 ? 'val-good' : 'val-danger'}">${Math.round(wg.wwrDays)} / 45 Days</span><span class="metric-sub">40-Day High-Intensity Norm</span></div>
      <div class="metric-box"><span class="metric-label">ESCALATION LADDER</span><span class="metric-val mono ${wg.escalation >= 70 ? 'val-danger' : wg.escalation >= 40 ? 'val-warn' : 'val-good'}">${Math.round(wg.escalation)}%</span><span class="metric-sub">Sanction Risk &gt; 85%</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE FLASHPOINTS</span><span class="metric-val mono">${hotCount} / 5</span><span class="metric-sub">Contested Theatres</span></div>
      <div class="metric-box"><span class="metric-label">THEATRE VICTORIES</span><span class="metric-val mono val-good">${wg.victories}</span><span class="metric-sub">Deterrence Wins</span></div>
    `;

    $('wg-sectors-grid').innerHTML = wg.sectors.map((sec) => {
      const cls = sec.pressure >= 55 || sec.control < 55 ? 'hot' : sec.pressure >= 38 ? 'warm' : '';
      const badgeCls = cls === 'hot' ? 'badge-crimson' : cls === 'warm' ? 'badge-saffron' : 'badge-emerald';
      const statusTxt = cls === 'hot' ? 'FLASHPOINT' : cls === 'warm' ? 'SKIRMISH' : 'SECURED';
      return `
        <button type="button" class="wg-sector-tile ${cls} ${selectedWgSector === sec.id ? 'selected' : ''}" data-wg-sec="${sec.id}">
          <div class="item-top-row">
            <strong style="font-size:12.5px;">${B.esc(sec.name)}</strong>
            <span class="badge mono ${badgeCls}">${statusTxt}</span>
          </div>
          <span class="small-muted">${B.esc(sec.terrain)}</span>
          <div class="meter-row"><span>Indian Control</span><span class="mono">${Math.round(sec.control)}%</span></div>
          <div class="progress-track"><div class="progress-fill ${sec.control >= 65 ? 'fill-emerald' : 'fill-crimson'}" style="width:${Math.round(sec.control)}%"></div></div>
          <div class="meter-row"><span>Hostile Pressure</span><span class="mono">${Math.round(sec.pressure)}%</span></div>
        </button>
      `;
    }).join('');

    $('wg-sectors-grid').querySelectorAll('[data-wg-sec]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedWgSector = b.dataset.wgSec;
        B.AudioEngine.click();
        renderWargame(s, v, B);
      });
    });

    const cur = wg.sectors.find((x) => x.id === selectedWgSector) || wg.sectors[0];
    const usedThisMonth = wg.usedSectorMonth[cur.id] === s.month;
    $('wg-sel-name').textContent = cur.name;
    $('wg-sel-badge').textContent = usedThisMonth ? 'OP EXECUTED THIS MONTH' : `${Math.round(cur.control)}% CONTROL`;
    $('wg-sel-badge').className = `badge mono ${cur.control >= 65 ? 'badge-emerald' : 'badge-crimson'}`;
    $('wg-sel-meters').innerHTML = `
      <div class="meter-row"><span>Tactical Control</span><span class="mono">${Math.round(cur.control)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(cur.control)}%"></div></div>
      <div class="meter-row"><span>Adversary Pressure</span><span class="mono">${Math.round(cur.pressure)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-crimson" style="width:${Math.round(cur.pressure)}%"></div></div>
    `;

    $('wg-ops-list').innerHTML = WG_DIRECTIVES.map((d) => `
      <button type="button" class="diplo-btn" data-wg-op="${d.id}" ${usedThisMonth || wg.wwrDays < d.wwr ? 'disabled' : ''}>
        <span class="diplo-btn-title"><span>${B.esc(d.name)}</span><span class="badge badge-neutral mono">-${d.wwr}d WWR</span></span>
        <span class="diplo-btn-sub">${B.esc(d.desc)}</span>
        <div class="action-card-tags" style="margin-top:3px;">${d.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
      </button>
    `).join('');

    $('wg-ops-list').querySelectorAll('[data-wg-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = WG_DIRECTIVES.find((x) => x.id === btn.dataset.wgOp);
        if (!dir) return;
        if (dir.pc && s.parliament.politicalCapital < dir.pc) return B.showToast(`Need ${dir.pc} Political Capital.`, 'warn');
        if (wg.wwrDays < dir.wwr) return B.showToast('War Wastage Reserves too low! Restock WWR first.', 'danger');
        if (dir.pc) s.parliament.politicalCapital -= dir.pc;
        wg.wwrDays = clamp(wg.wwrDays - dir.wwr, 0, 45);
        dir.run(s, cur, wg);
        wg.usedSectorMonth[cur.id] = s.month;

        // Check Sector Victory Bonus
        if (cur.control >= 90 && cur.pressure <= 20) {
          wg.victories += 1;
          const parent = s.defence.sectors[cur.linked];
          if (parent) { parent.readiness = clamp(parent.readiness + 5, 15, 100); parent.tension = clamp(parent.tension - 8, 8, 95); }
          s.diplomacy.influence = clamp(s.diplomacy.influence + 3, 10, 100);
          B.AudioEngine.success();
          B.showToast(`Tactical Dominance Secured in ${cur.name}! (+3 Influence, -8 Tension)`, 'success');
        } else {
          B.AudioEngine.memo();
          B.showToast(`Executed ${dir.name} in ${cur.name}.`, 'info');
        }
        B.clampAllState(); B.renderAll(); renderWargame(s, v, B);
      });
    });
  }

  function renderCorpSectors(s, v, B) {
    const avgIdx = Math.round(v.corpSectors.reduce((a, c) => a + c.index, 0) / v.corpSectors.length);
    const best = [...v.corpSectors].sort((a, b) => b.index - a.index)[0];
    const worst = [...v.corpSectors].sort((a, b) => a.index - b.index)[0];
    $('sec-market-banner').innerHTML = `
      <div class="metric-box"><span class="metric-label">COMPOSITE SECTOR INDEX</span><span class="metric-val mono">${avgIdx}</span><span class="metric-sub">Base: 1000 (May 2026)</span></div>
      <div class="metric-box"><span class="metric-label">TOP PERFORMER</span><span class="metric-val mono val-good" style="font-size:14px;">${B.esc(best.name)}</span><span class="metric-sub mono">${best.index} (${best.delta >= 0 ? '+' : ''}${best.delta}%)</span></div>
      <div class="metric-box"><span class="metric-label">LAGGING SECTOR</span><span class="metric-val mono val-warn" style="font-size:14px;">${B.esc(worst.name)}</span><span class="metric-sub mono">${worst.index} (${worst.delta >= 0 ? '+' : ''}${worst.delta}%)</span></div>
    `;

    $('v40-sectors-grid').innerHTML = v.corpSectors.map((cs) => {
      const cd = s.actionCooldowns['corp_' + cs.id] || 0;
      const minV = Math.min(...cs.history) * 0.96, maxV = Math.max(...cs.history) * 1.04;
      const pts = cs.history.map((val, i) => {
        const x = (i / Math.max(1, cs.history.length - 1)) * 180;
        const y = 34 - ((val - minV) / Math.max(10, maxV - minV)) * 28;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      const col = cs.delta >= 0 ? '#34d399' : '#f87171';
      return `
        <div class="corp-sector-card">
          <div class="item-top-row">
            <strong style="font-size:12.5px;">${B.esc(cs.name)}</strong>
            <span class="badge mono ${cs.delta >= 0 ? 'badge-emerald' : 'badge-crimson'}">${cs.index} (${cs.delta >= 0 ? '+' : ''}${cs.delta}%)</span>
          </div>
          <span class="small-muted">${B.esc(cs.driver)}</span>
          <div class="corp-spark-wrap">
            <svg viewBox="0 0 180 38"><polyline fill="none" stroke="${col}" stroke-width="2" points="${pts}" /></svg>
          </div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-corp-act="${cs.id}:pli" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'PLI BOOST'}</button>
            <button type="button" class="btn-ghost" data-corp-act="${cs.id}:tax" ${cd > 0 || cs.index < 1020 ? 'disabled' : ''}>WINDFALL LEVY</button>
          </div>
        </div>
      `;
    }).join('');

    $('v40-sectors-grid').querySelectorAll('[data-corp-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cid, kind] = btn.dataset.corpAct.split(':');
        const cs = v.corpSectors.find((x) => x.id === cid);
        if (!cs) return;
        if (kind === 'pli') {
          s.economy.deficit += 0.16;
          s.economy.gdpGrowth += 0.12;
          s.demographics.business += 2;
          cs.index = Math.round(cs.index * 1.07);
          B.AudioEngine.success();
          B.showToast(`PLI Boost lifted ${cs.name} (+7% Index, +0.12% GDP).`, 'success');
        } else {
          s.economy.deficit -= 0.3;
          s.economy.treasuryCr += 0.5;
          s.demographics.business -= 2;
          cs.index = Math.round(cs.index * 0.94);
          B.AudioEngine.memo();
          B.showToast(`Windfall Levy on ${cs.name} cut Fiscal Deficit by -0.30%!`, 'info');
        }
        s.actionCooldowns['corp_' + cid] = 5;
        B.clampAllState(); B.renderAll(); renderCorpSectors(s, v, B);
      });
    });
  }

  function renderCounterIntel(s, v, B) {
    const intelPts = s.opsV13 ? Math.round(s.opsV13.intelPoints) : 0;
    const activeThreats = v.ciCells.filter((c) => !c.flipped).length;
    $('ci-summary-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVAILABLE INTEL POINTS</span><span class="metric-val mono val-good">${intelPts} / 100</span><span class="metric-sub">Earned Monthly (Tab 08)</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE FOREIGN CELLS</span><span class="metric-val mono ${activeThreats >= 3 ? 'val-warn' : 'val-good'}">${activeThreats} / 4</span><span class="metric-sub">Sabotage Triggers at 100%</span></div>
      <div class="metric-box"><span class="metric-label">CYBER SHIELD</span><span class="metric-val mono">${Math.round(s.home.cyber)}%</span><span class="metric-sub">Slows Infiltration Speed</span></div>
    `;

    $('v40-ci-grid').innerHTML = v.ciCells.map((cell) => {
      const cls = cell.flipped ? 'flipped' : cell.progress >= 72 ? 'critical' : '';
      return `
        <div class="ci-card ${cls}">
          <div class="item-top-row">
            <strong style="font-size:13px;">${B.esc(cell.name)}</strong>
            <span class="badge mono ${cell.flipped ? 'badge-emerald' : cell.progress >= 72 ? 'badge-crimson' : 'badge-saffron'}">${cell.flipped ? 'DOUBLE AGENT' : `${Math.round(cell.progress)}% RISK`}</span>
          </div>
          <span class="small-muted">Target: ${B.esc(cell.target)} · ${B.esc(cell.dmgDesc)}</span>
          <div class="progress-track"><div class="progress-fill ${cell.flipped ? 'fill-emerald' : cell.progress >= 72 ? 'fill-crimson' : 'fill-saffron'}" style="width:${Math.round(cell.progress)}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-ci-act="${cell.id}:raid" ${cell.flipped ? 'disabled' : ''}>NEUTRALIZE (-14 INTEL / -5 PC)</button>
            <button type="button" class="btn-primary" data-ci-act="${cell.id}:flip" ${cell.flipped ? 'disabled' : ''}>FLIP DOUBLE-AGENT (-22 INTEL)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v40-ci-grid').querySelectorAll('[data-ci-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cid, kind] = btn.dataset.ciAct.split(':');
        const cell = v.ciCells.find((x) => x.id === cid);
        if (!cell) return;
        const hasOps = Boolean(s.opsV13);
        if (kind === 'raid') {
          if (hasOps && s.opsV13.intelPoints >= 14) s.opsV13.intelPoints -= 14;
          else if (s.parliament.politicalCapital >= 5) s.parliament.politicalCapital -= 5;
          else return B.showToast('Need 14 Intel Points or 5 Political Capital.', 'warn');
          cell.progress = clamp(cell.progress - 55, 5, 100);
          s.home.stability += 2;
          B.AudioEngine.success();
          B.showToast(`IB/R&AW Raid dismantled "${cell.name}" (-55% Risk)!`, 'success');
        } else {
          if (!hasOps || s.opsV13.intelPoints < 22) return B.showToast('Need 22 Intel Points to turn a cell into Double Agents.', 'warn');
          s.opsV13.intelPoints -= 22;
          cell.flipped = true;
          cell.progress = 30;
          s.diplomacy.influence += 3;
          s.home.cyber += 4;
          B.AudioEngine.success();
          B.addTicker(s, `CLASSIFIED WIN: Counter-Intel flipped "${cell.name}" into a controlled disinformation feed!`);
          B.showToast(`Cell Flipped! Feeding controlled disinformation (+3 Influence, +4 Cyber).`, 'success');
        }
        B.clampAllState(); B.renderAll(); renderCounterIntel(s, v, B);
      });
    });
  }

  function renderScenarios(B) {
    $('v40-scenarios-grid').innerHTML = SCENARIOS.map((sc) => `
      <div class="scenario-card">
        <div class="item-top-row">
          <span class="badge badge-saffron mono">${B.esc(sc.tag)}</span>
          <span class="badge badge-neutral mono">${sc.diff.toUpperCase()}</span>
        </div>
        <h4>${B.esc(sc.name)}</h4>
        <p>${B.esc(sc.desc)}</p>
        <div class="action-card-tags">${sc.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
        <button type="button" class="btn-primary" style="margin-top:auto;" data-launch-sc="${sc.id}">LAUNCH SCENARIO ▶</button>
      </div>
    `).join('');

    $('v40-scenarios-grid').querySelectorAll('[data-launch-sc]').forEach((b) => {
      b.addEventListener('click', () => launchScenario(b.dataset.launchSc));
    });
  }

  function renderHallOfFame(B) {
    const list = loadHallOfFame();
    $('v40-hof-list').innerHTML = list.length
      ? list.map((r) => `
          <div class="hof-row">
            <div>
              <strong style="color:#f8f2e4;">${B.esc(r.scenario)}</strong>
              <div class="small-muted mono">${B.esc(r.date)} · Term ${r.term} · GDP ${B.esc(r.gdp)} · Seats ${B.esc(r.seats)} · App ${B.esc(r.approval)} · ${r.bills} Bills</div>
            </div>
            <span class="grade-pill mono grade-${B.esc(r.grade)}" style="width:42px;height:42px;font-size:20px;">${B.esc(r.grade)}</span>
          </div>
        `).join('')
      : '<p class="small-muted">No premierships archived yet. Click "ARCHIVE CURRENT PREMIERSHIP" above or complete a 5-year term to record your legacy.</p>';
  }

  /* ------------------------- INIT & EVENT BINDING ----------------------- */
  function onInit() {
    const B = window.RaisinaBridge;
    if ($('btn-v40-warroom')) $('btn-v40-warroom').addEventListener('click', () => openV40Modal('wargame'));
    if ($('btn-close-v40')) $('btn-close-v40').addEventListener('click', () => $('modal-v40').classList.add('hidden'));

    document.querySelectorAll('#v40-tabs [data-v40-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV40Tab(b.dataset.v40Tab));
    });

    if ($('btn-wg-replenish')) {
      $('btn-wg-replenish').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV40State(s);
        if (s.economy.forex < 210) return B.showToast('Forex reserves too low for emergency munitions.', 'danger');
        s.economy.forex -= 4;
        s.economy.deficit += 0.25;
        v.wargame.wwrDays = clamp(v.wargame.wwrDays + 12, 0, 45);
        B.AudioEngine.success();
        B.showToast('Restocked +12 Days War Wastage Reserves (-$4B Forex, +0.25% Deficit).', 'success');
        B.clampAllState(); B.renderAll(); renderWargame(s, v, B);
      });
    }

    if ($('btn-wg-flashpoint')) {
      $('btn-wg-flashpoint').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV40State(s);
        const target = v.wargame.sectors[Math.floor(Math.random() * v.wargame.sectors.length)];
        target.control = clamp(target.control - 26, 20, 100);
        target.pressure = clamp(target.pressure + 34, 0, 95);
        v.wargame.escalation = clamp(v.wargame.escalation + 14, 0, 100);
        selectedWgSector = target.id;
        B.AudioEngine.crisis();
        B.addTicker(s, `BORDER FLASHPOINT: Skirmish erupts in ${target.name}! War Room Wargame engaged.`);
        B.showToast(`Skirmish erupted in ${target.name}! Counter-deploy now.`, 'danger');
        renderWargame(s, v, B);
      });
    }

    if ($('btn-hof-snapshot')) $('btn-hof-snapshot').addEventListener('click', archiveCurrentRun);
    if ($('btn-hof-clear')) {
      $('btn-hof-clear').addEventListener('click', () => {
        try { localStorage.removeItem(HOF_KEY); } catch {}
        renderHallOfFame(B);
        B.showToast('Cleared Hall of Fame archive.', 'info');
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'w') openV40Modal('wargame');
      else if (ev.key === 'Escape' && $('modal-v40')) $('modal-v40').classList.add('hidden');
    });

    window.openRaisinaWarRoom = openV40Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV40State(B.getState());
    if ($('modal-v40') && !$('modal-v40').classList.contains('hidden')) {
      renderV40Content();
    }
  }

  window.RaisinaFeaturesV40 = { onInit, onPassiveTick, onRender, openV40Modal, launchScenario };
})();