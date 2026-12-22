/* ==========================================================================
   RAISINA COMMAND v4.5 — SOVEREIGN OPERATIONS HUB & CHANAKYA ADVISOR
   1. Chanakya Live Diagnostic Co-Pilot (Audits all 15 modules + 1-click fixes)
   2. ISRO Live Launch Telemetry Simulator (8 Missions x 4 Launch Vehicles)
   3. National Infrastructure PPP Tender Auction House (6 Mega-Contracts)
   4. India 2047 Demographic, HDI & 4-River-Basin Water Grid
   5. Supreme Court Constitutional Bench & PIL Docket
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* -------------------- 1. ISRO LAUNCH CATALOG -------------------------- */
  const ISRO_MISSIONS = [
    { id: 'm_navic',   name: 'NavIC-2G Atomic-Clock Navigation Sat',   costDef: 0.08, minClass: 1, rewardTxt: '+6 Space Ready, +4 Autonomy', onWin: (s) => { s.defence.sectors.cyber_space.readiness += 6; s.diplomacy.autonomy += 4; } },
    { id: 'm_comm36',  name: '36-Sat Global Commercial Broadband Batch', costDef: 0.05, minClass: 2, rewardTxt: '+$9B Forex, +4 Business, +3 Influence', onWin: (s) => { s.economy.forex += 9; s.demographics.business += 4; s.diplomacy.influence += 3; } },
    { id: 'm_gsatmil', name: 'GSAT-7C Encrypted Tri-Service Military Sat', costDef: 0.11, minClass: 2, rewardTxt: '+7 All Sector Readiness, +5 Cyber', onWin: (s) => { Object.values(s.defence.sectors).forEach((x) => { x.readiness += 7; }); s.home.cyber += 5; } },
    { id: 'm_gagan',   name: 'Gaganyaan-H1 Crewed Orbital Flight',     costDef: 0.18, minClass: 3, rewardTxt: '+10 Influence, +10 Youth, +6 Urban', onWin: (s) => { s.diplomacy.influence += 10; s.demographics.youth += 10; s.demographics.urban += 6; } },
    { id: 'm_cy4',     name: 'Chandrayaan-4 Polar Sample Return',      costDef: 0.16, minClass: 3, rewardTxt: '+11 Influence, +8 Space, +7 Youth', onWin: (s) => { s.diplomacy.influence += 11; s.defence.sectors.cyber_space.readiness += 8; s.demographics.youth += 7; } },
    { id: 'm_venus',   name: 'Shukrayaan-1 Venus Atmospheric Orbiter', costDef: 0.12, minClass: 2, rewardTxt: '+8 Influence, +6 Youth, +4 EU/Japan', onWin: (s) => { s.diplomacy.influence += 8; s.demographics.youth += 6; s.diplomacy.nations.eu.relation += 4; s.diplomacy.nations.japan.relation += 4; } },
    { id: 'm_mars2',   name: 'Mangalyaan-2 Martian Sky-Crane Lander',  costDef: 0.15, minClass: 3, rewardTxt: '+9 Influence, +7 Space, +6 Youth', onWin: (s) => { s.diplomacy.influence += 9; s.defence.sectors.cyber_space.readiness += 7; s.demographics.youth += 6; } },
    { id: 'm_bas01',   name: 'Bharatiya Antariksh Station Core (BAS-01)', costDef: 0.22, minClass: 3, rewardTxt: '+13 Influence, +9 Space, +8 Autonomy', onWin: (s) => { s.diplomacy.influence += 13; s.defence.sectors.cyber_space.readiness += 9; s.diplomacy.autonomy += 8; } }
  ];

  const ISRO_ROCKETS = [
    { id: 'sslv',  name: 'SSLV (Small Rapid Launcher)',     cls: 1, baseRel: 86, extraCost: 0.00 },
    { id: 'pslv',  name: 'PSLV-XL (Polar Workhorse)',       cls: 2, baseRel: 94, extraCost: 0.03 },
    { id: 'lvm3',  name: 'HLVM3 (Human-Rated Heavy Lift)',  cls: 3, baseRel: 91, extraCost: 0.06 },
    { id: 'nglv',  name: 'NGLV "Soorya" Reusable Booster',  cls: 3, baseRel: 89, extraCost: 0.02 }
  ];

  /* -------------------- 2. PPP TENDER AUCTIONS -------------------------- */
  const TENDERS_CATALOG = [
    {
      id: 't_ladakh_hvdc', name: 'Ladakh 50 GW Solar & HVDC Transmission Link', sector: 'CLEAN ENERGY',
      desc: 'High-altitude renewable mega-park feeding zero-carbon power straight into Northern India.',
      bids: [
        { who: 'Indian PSU Consortium (NTPC + PowerGrid)', months: 14, note: 'Deficit +0.28%, +5 Clean Grid, +4 Stability', apply: (s) => { s.economy.deficit += 0.28; s.home.stability += 4; if (s.realismV22) s.realismV22.cleanEnergyPct += 5; } },
        { who: 'Indian Private Infra Conglomerate', months: 10, note: 'Deficit +0.16%, +0.22% GDP, +5 Business', apply: (s) => { s.economy.deficit += 0.16; s.modifiers.gdpGrowth += 0.22; s.demographics.business += 5; } },
        { who: 'Indo-Gulf Sovereign Green JV', months: 11, note: '+$14B Forex FDI, +8 Gulf Rel, +4 Clean Grid', apply: (s) => { s.economy.forex += 14; s.diplomacy.nations.gulf.relation += 8; if (s.realismV22) s.realismV22.cleanEnergyPct += 4; } }
      ]
    },
    {
      id: 't_bullet_nagpur', name: 'Mumbai–Nagpur–Hyderabad High-Speed Rail', sector: 'RAILWAYS',
      desc: '320 km/h passenger & light-cargo corridor connecting Maharashtra and Deccan tech hubs.',
      bids: [
        { who: 'Indian Railways PSU + RVNL', months: 16, note: 'Deficit +0.32%, +6 Rural/Urban, -0.4% Unemp', apply: (s) => { s.economy.deficit += 0.32; s.demographics.urban += 6; s.demographics.rural += 4; s.economy.unemployment -= 0.4; } },
        { who: 'Domestic Engineering PPP (L&T Led)', months: 12, note: 'Deficit +0.20%, +0.28% GDP, +6 Business', apply: (s) => { s.economy.deficit += 0.20; s.modifiers.gdpGrowth += 0.28; s.demographics.business += 6; } },
        { who: 'Indo-Japanese Shinkansen Concessional JV', months: 13, note: '+10 Japan Rel, +$10B Forex, +5 Urban', apply: (s) => { s.diplomacy.nations.japan.relation += 10; s.economy.forex += 10; s.demographics.urban += 5; } }
      ]
    },
    {
      id: 't_nicobar_port', name: 'Great Nicobar Galathea Bay Transshipment Port', sector: 'MARITIME',
      desc: 'Deep-draft 20m container & naval logistics hub 40 nautical miles from the Malacca lane.',
      bids: [
        { who: 'Major Port Authority + Indian Navy Works', months: 14, note: '+10 IOR Ready, +5 Autonomy, Deficit +0.25%', apply: (s) => { s.defence.sectors.indian_ocean.readiness += 10; s.diplomacy.autonomy += 5; s.economy.deficit += 0.25; } },
        { who: 'Indian Maritime Logistics Operator', months: 10, note: '+$14B Forex, +6 IOR Ready, +5 Business', apply: (s) => { s.economy.forex += 14; s.defence.sectors.indian_ocean.readiness += 6; s.demographics.business += 5; } },
        { who: 'Singapore–ASEAN–India Port Consortium', months: 11, note: '+11 ASEAN Rel, +$12B Forex, +0.2% GDP', apply: (s) => { s.diplomacy.nations.asean.relation += 11; s.economy.forex += 12; s.modifiers.gdpGrowth += 0.2; } }
      ]
    },
    {
      id: 't_fab4', name: 'Semiconductor Fab #4 (14nm Logic & Power Chips)', sector: 'DEEP TECH',
      desc: 'Sub-20nm foundry serving EV inverters, telecom towers, and indigenous defence avionics.',
      bids: [
        { who: 'SCL Mohali + DRDO Sovereign Foundry', months: 16, note: '+9 Cyber, +5 Indig Defence, Deficit +0.3%', apply: (s) => { s.home.cyber += 9; s.defence.indigenousRatio += 5; s.economy.deficit += 0.3; } },
        { who: 'Indian Tech Conglomerate + Design Houses', months: 12, note: '+0.32% GDP, +7 Youth, Deficit +0.2%', apply: (s) => { s.modifiers.gdpGrowth += 0.32; s.demographics.youth += 7; s.economy.deficit += 0.2; } },
        { who: 'US–Japan–India Foundry Alliance', months: 11, note: '+8 US/Japan Rel, +$16B Forex, +6 Cyber', apply: (s) => { s.diplomacy.nations.us.relation += 8; s.diplomacy.nations.japan.relation += 8; s.economy.forex += 16; s.home.cyber += 6; } }
      ]
    },
    {
      id: 't_vande200', name: '200 Vande Bharat Sleeper & Amrit Bharat Trainsets', sector: 'MOBILITY',
      desc: 'Modernizes long-distance overnight rail travel across northern, eastern, and southern trunk lines.',
      bids: [
        { who: 'ICF Chennai & Modern Coach Factory (PSU)', months: 11, note: '+6 Urban, +5 Rural, Deficit +0.22%', apply: (s) => { s.demographics.urban += 6; s.demographics.rural += 5; s.economy.deficit += 0.22; } },
        { who: 'Indian Private Rail Consortium', months: 8, note: '+5 Urban, +5 Business, -0.3% Unemp', apply: (s) => { s.demographics.urban += 5; s.demographics.business += 5; s.economy.unemployment -= 0.3; s.economy.deficit += 0.15; } },
        { who: 'Indo-European Rolling Stock JV', months: 9, note: '+8 EU Rel, +5 Urban, Forex -$4B', apply: (s) => { s.diplomacy.nations.eu.relation += 8; s.demographics.urban += 5; s.economy.forex -= 4; } }
      ]
    },
    {
      id: 't_jet_metal', name: 'Single-Crystal Jet Engine Metallurgy Foundry', sector: 'DEFENCE R&D',
      desc: 'Breaks India’s last bottleneck in high-temperature fighter turbine blades for AMCA & Tejas Mk2.',
      bids: [
        { who: 'Midhani + HAL + GTRE Sovereign Lab', months: 15, note: '+10 IAF Mod, +6 Indig, Deficit +0.24%', apply: (s) => { s.defence.branches.airforce.modernization += 10; s.defence.indigenousRatio += 6; s.economy.deficit += 0.24; } },
        { who: 'Indian Private Aerospace Forge', months: 11, note: '+7 IAF Mod, +0.2% GDP, +4 Business', apply: (s) => { s.defence.branches.airforce.modernization += 7; s.modifiers.gdpGrowth += 0.2; s.demographics.business += 4; } },
        { who: 'Indo-French Safran Metallurgy JV', months: 10, note: '+9 IAF Mod, +9 EU Rel, Forex -$5B', apply: (s) => { s.defence.branches.airforce.modernization += 9; s.diplomacy.nations.eu.relation += 9; s.economy.forex -= 5; } }
      ]
    }
  ];

  /* ---------------- 3. 4 MAJOR RIVER BASINS ----------------------------- */
  const RIVER_BASINS_BASE = [
    { id: 'indus', name: 'Indus–Sutlej–Beas Basin', states: 'J&K, Punjab, Haryana, Rajasthan', level: 74, dispute: 28 },
    { id: 'ganga', name: 'Ganga–Yamuna Basin', states: 'UK, UP, Bihar, Delhi, West Bengal', level: 78, dispute: 22 },
    { id: 'brahma', name: 'Brahmaputra–Barak Basin', states: 'Arunachal, Assam, Northeast', level: 86, dispute: 24 },
    { id: 'deccan', name: 'Cauvery–Godavari–Krishna Basin', states: 'Karnataka, TN, AP, Telangana, MH', level: 64, dispute: 42 }
  ];

  /* ---------------- 4. SUPREME COURT PIL CASES -------------------------- */
  const SCOURT_POOL = [
    {
      id: 'sc_ai_privacy', title: 'PIL: Biometric & AI Surveillance Fundamental Rights Review', bench: '5-Judge Constitutional Bench',
      desc: 'Civil liberties petitioners challenge automated facial recognition and metadata retention under Article 21 privacy norms.',
      options: [
        { label: 'Accept Judicial Privacy Safeguards', note: 'SC Trust +9, Urban +4, Cyber -2', apply: (s) => { bumpSC(s, 9); s.demographics.urban += 4; s.home.cyber -= 2; } },
        { label: 'Defend National Security Exemption Firmly', note: 'Cyber +5, Stability +3, SC Trust -7', apply: (s) => { s.home.cyber += 5; s.home.stability += 3; bumpSC(s, -7); } },
        { label: 'Propose Statutory Independent Oversight Board', note: 'SC Trust +5, Pol Cap -5, Cyber +2', apply: (s) => { bumpSC(s, 5); s.parliament.politicalCapital -= 5; s.home.cyber += 2; } }
      ]
    },
    {
      id: 'sc_port_env', title: 'Environmental Stay Petition on Great Nicobar & Coastal Ports', bench: '3-Judge Green Bench',
      desc: 'Ecological groups request an immediate injunction halting dredging work until a fresh biodiversity offset plan is deposited.',
      options: [
        { label: 'Commit Double Mangrove & Ecological Offset Fund', note: 'SC Trust +7, Deficit +0.18%, GDP Safe', apply: (s) => { bumpSC(s, 7); s.economy.deficit += 0.18; s.diplomacy.influence += 2; } },
        { label: 'Invoke Strategic Maritime Defence Priority Affidavit', note: 'IOR Ready +5, Business +4, SC Trust -6', apply: (s) => { s.defence.sectors.indian_ocean.readiness += 5; s.demographics.business += 4; bumpSC(s, -6); } },
        { label: 'Pause Dredging 60 Days for Joint Scientific Audit', note: 'SC Trust +8, Youth +3, GDP -0.1%', apply: (s) => { bumpSC(s, 8); s.demographics.youth += 3; s.economy.gdpGrowth -= 0.1; } }
      ]
    },
    {
      id: 'sc_river_award', title: 'Inter-State Cauvery & Krishna Water Sharing Execution Suit', bench: '3-Judge Federal Bench',
      desc: 'Downstream states allege shortfall in dry-season reservoir releases and seek Supreme Court contempt directions.',
      options: [
        { label: 'Empower Automated Satellite Reservoir Telemetry Board', note: 'SC Trust +7, Water Dispute -15, Pol Cap -4', apply: (s) => { bumpSC(s, 7); s.parliament.politicalCapital -= 4; if (s.v45) s.v45.basins.forEach((b) => { b.dispute = clamp(b.dispute - 15, 5, 95); }); } },
        { label: 'Broker Chief Ministers Compromise Package', note: 'Coalition +5, Rural +4, Deficit +0.15%', apply: (s) => { s.parliament.coalitionStability += 5; s.demographics.rural += 4; s.economy.deficit += 0.15; } }
      ]
    },
    {
      id: 'sc_gst_dev', title: 'Federal Suit: State Cesses vs 16th Finance Commission Divisible Pool', bench: '5-Judge Constitutional Bench',
      desc: 'Four state governments petition that central cesses and surcharges shrink the divisible tax pool promised to states.',
      options: [
        { label: 'Fold 25% of Special Cesses Into Divisible Pool', note: 'SC Trust +8, Coalition +6, Deficit +0.25%', apply: (s) => { bumpSC(s, 8); s.parliament.coalitionStability += 6; s.economy.deficit += 0.25; } },
        { label: 'Defend Constitutional Entry & Capex Flexibility', note: 'Deficit Safe, Business +3, SC Trust -6', apply: (s) => { s.demographics.business += 3; bumpSC(s, -6); } }
      ]
    },
    {
      id: 'sc_ordinance_rev', title: 'Constitutional Challenge to Repeated Executive Ordinances', bench: '7-Judge Bench',
      desc: 'Petitioners argue frequent executive ordinances bypass parliamentary scrutiny and request strict judicial limits.',
      options: [
        { label: 'Commit to Codifying Ordinances in Next Sansad Session', note: 'SC Trust +10, Pol Cap -5, Stability +3', apply: (s) => { bumpSC(s, 10); s.parliament.politicalCapital -= 5; s.home.stability += 3; } },
        { label: 'Argue Urgent National Economic Necessity', note: 'Pol Cap +3, SC Trust -7', apply: (s) => { s.parliament.politicalCapital += 3; bumpSC(s, -7); } }
      ]
    }
  ];

  function bumpSC(s, delta) {
    if (s.v15 && s.v15.institutions) {
      s.v15.institutions.sc = clamp(s.v15.institutions.sc + delta, 20, 100);
    }
  }

  /* -------------------- STATE & HELPERS --------------------------------- */
  let activeV45Tab = 'chanakya';
  let launchInProgress = false;

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV45State(s) {
    if (!s.v45) {
      s.v45 = {
        isroCompleted: [],
        isroLaunches: 0,
        isroFailures: 0,
        isroCooldown: 0,
        tenders: TENDERS_CATALOG.map((t) => ({ id: t.id, status: 'open', winner: null, bidIdx: -1, progress: 0, months: 12 })),
        society: {
          stemQuality: 64,
          healthIndex: 62,
          gini: 35.2,
          hdi: 0.672
        },
        basins: RIVER_BASINS_BASE.map((b) => ({ ...b })),
        activeCases: [SCOURT_POOL[0].id],
        resolvedCases: []
      };
    }
    return s.v45;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV45State(s);

    if (v.isroCooldown > 0) v.isroCooldown -= 1;

    // 1. Advance Awarded PPP Tenders
    v.tenders.forEach((ts) => {
      if (ts.status !== 'building') return;
      ts.progress += 1;
      if (ts.progress >= ts.months) {
        ts.progress = ts.months;
        ts.status = 'completed';
        const spec = TENDERS_CATALOG.find((x) => x.id === ts.id);
        const bid = spec && spec.bids[ts.bidIdx];
        if (bid) bid.apply(s);
        B.clampAllState();
        B.AudioEngine.success();
        B.addTicker(s, `MEGA-TENDER DELIVERED: "${spec.name}" completed by ${ts.winner}!`);
        B.addMilestone(s, `Completed PPP Mega-Tender: ${spec.name} (${ts.winner}).`);
        B.showToast(`Tender Completed: ${spec.name}!`, 'success');
      }
    });

    // 2. India 2047 HDI & 4 River Basins
    const soc = v.society;
    soc.stemQuality = clamp(soc.stemQuality + (s.budget.science - 9) * 0.14 + (s.budget.health - 17) * 0.08, 30, 99);
    soc.healthIndex = clamp(soc.healthIndex + (s.budget.health - 17) * 0.18 - Math.max(0, s.economy.inflation - 6.5) * 0.1, 30, 99);
    soc.gini = Number(clamp(soc.gini + (s.policy.gst - 16) * 0.04 - (s.budget.agri - 18) * 0.04 - (s.budget.health - 17) * 0.03, 26, 48).toFixed(1));
    soc.hdi = Number(clamp(0.50 + (soc.stemQuality * 0.0014) + (soc.healthIndex * 0.0013) + (s.economy.gdp - 4.0) * 0.014, 0.55, 0.94).toFixed(3));

    if (soc.stemQuality >= 78) s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.05, -1.5, 11.5);

    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    v.basins.forEach((b) => {
      b.level = clamp(b.level + (monsoon - 97) * 0.18 + (s.budget.agri - 18) * 0.08 - 0.25, 22, 100);
      if (b.level < 52) b.dispute = clamp(b.dispute + 2.2, 5, 95);
      else b.dispute = clamp(b.dispute - 0.6, 5, 95);
    });
    const maxDispute = Math.max(...v.basins.map((b) => b.dispute));
    if (maxDispute >= 72) {
      s.demographics.rural = clamp(s.demographics.rural - 0.7, 5, 95);
      s.home.stability = clamp(s.home.stability - 0.5, 10, 100);
    }

    // 3. Supreme Court Docket Arrivals & Penalties for Ignored Cases
    if (v.activeCases.length >= 2) {
      bumpSC(s, -0.5);
    }
    if (s.month >= 3 && s.month % 7 === 0 && v.activeCases.length < 3) {
      const next = SCOURT_POOL.find((c) => !v.activeCases.includes(c.id) && !v.resolvedCases.includes(c.id));
      if (next) {
        v.activeCases.push(next.id);
        B.addTicker(s, `SUPREME COURT DOCKET: New ${next.bench} case filed — "${next.title}".`);
        B.showToast(`New Supreme Court Case Filed (Open ⚡ OPS HUB -> Supreme Court).`, 'warn');
      }
    }
  }

  /* ------------------ CHANAKYA DIAGNOSTIC AI ENGINE --------------------- */
  function buildChanakyaBriefs(s) {
    const B = window.RaisinaBridge;
    const briefs = [];
    const e = s.economy;
    const budTotal = B.getBudgetTotal(s);

    if (budTotal > 100) {
      briefs.push({ sev: 'critical', tag: 'BUDGET OVERRUN', title: `Union Budget is over-allocated at ${budTotal}%`, body: `Unfunded spending above 100% is inflating sovereign borrowing and CPI. Click Auto-Balance in Finance immediately.`, actionLabel: 'GO TO FINANCE', run: () => jumpTab('finance') });
    }
    if (e.inflation >= 6.0) {
      briefs.push({ sev: e.inflation >= 7.2 ? 'critical' : 'warn', tag: 'INFLATION ALERT', title: `CPI Inflation (${e.inflation.toFixed(1)}%) breached RBI 6% ceiling`, body: `Use FCI Open Market Sales or Release SPR in Realism Desk (R), raise RBI Repo Rate, or trim GST/Deficit.`, actionLabel: 'OPEN REALISM DESK', run: () => { if (window.RaisinaRealismV22) window.RaisinaRealismV22.openRealismModal(); } });
    }
    if (e.debt >= 92 || e.forex <= 400) {
      briefs.push({ sev: 'critical', tag: 'SOVEREIGN RISK', title: `External/Debt Buffer Strained (Debt ${e.debt.toFixed(1)}%, Forex $${Math.round(e.forex)}B)`, body: `Invoke Fiscal Fortress doctrine, levy Windfall Taxes on booming Sensex sectors, or invoke the Sovereign Bond Ordinance.`, actionLabel: 'OPEN MARKETS & ORDINANCES', run: () => jumpTab('vision') });
    }
    if (s.parliament.seats < 278 || s.parliament.coalitionStability < 52) {
      briefs.push({ sev: 'critical', tag: 'PARLIAMENT RISK', title: `Fragile Lok Sabha Floor (${s.parliament.seats}/543, Stability ${Math.round(s.parliament.coalitionStability)}%)`, body: `Issue a Coalition Whip in Home Affairs, hold a Joint Sitting Ordinance, or win upcoming State Elections.`, actionLabel: 'GO TO PARLIAMENT', run: () => jumpTab('home') });
    }
    if (s.realismV22 && s.realismV22.coalDays < 10) {
      briefs.push({ sev: 'critical', tag: 'POWER CRUNCH', title: `Thermal Coal Stock Low (${s.realismV22.coalDays.toFixed(1)} Days)`, body: `Dispatch Indian Railways Coal Rakes inside the Realism Desk before summer brownouts hit GDP.`, actionLabel: 'DISPATCH COAL RAKES', run: () => { if (window.RaisinaRealismV22) window.RaisinaRealismV22.openRealismModal(); } });
    }
    if (s.v40 && s.v40.ciCells.some((c) => !c.flipped && c.progress >= 65)) {
      briefs.push({ sev: 'warn', tag: 'SPY CELL ALERT', title: 'Foreign Intelligence Cell Approaching Sabotage Threshold', body: `Open War Room -> Counter-Intel to neutralize or flip an active foreign espionage network before it hits 100%.`, actionLabel: 'OPEN COUNTER-INTEL', run: () => { if (window.openRaisinaWarRoom) window.openRaisinaWarRoom('counterintel'); } });
    }
    if (s.v45 && s.v45.activeCases.length > 0) {
      briefs.push({ sev: 'warn', tag: 'SUPREME COURT', title: `${s.v45.activeCases.length} Pending Constitutional Bench Case(s)`, body: `Direct the Attorney General in the Supreme Court Docket tab to protect judicial alignment and project clearances.`, actionLabel: 'OPEN COURT DOCKET', run: () => switchV45Tab('scourt') });
    }
    if (s.opsV13 && s.opsV13.oppMomentum >= 58) {
      briefs.push({ sev: 'warn', tag: 'OPPOSITION AI', title: `Opposition Momentum Rising (${Math.round(s.opsV13.oppMomentum)}%)`, body: `Target issue: ${s.opsV13.oppTarget}. Launch a PM Townhall or Convene a Press Conference to blunt their campaign.`, actionLabel: 'OPEN MEDIA WAR ROOM', run: () => jumpTab('ops') });
    }
    if (s.projects.filter((p) => p.status === 'active').length === 0) {
      briefs.push({ sev: 'opp', tag: 'GROWTH OPPORTUNITY', title: 'Zero National Mega-Projects Currently Under Construction', body: `You can run up to 3 Mega-Projects simultaneously (500GW Grid, Semiconductors, Gaganyaan) for permanent buffs.`, actionLabel: 'LAUNCH PROJECTS', run: () => jumpTab('infra') });
    }
    if (s.v45 && s.v45.tenders.some((t) => t.status === 'open')) {
      briefs.push({ sev: 'opp', tag: 'PPP TENDERS', title: 'Unassigned Mega-Infrastructure Tenders Ready for Auction', body: `Award PPP contracts to Indian PSUs, Conglomerates, or Foreign JVs to unlock FDI and GDP multipliers.`, actionLabel: 'OPEN TENDER AUCTION', run: () => switchV45Tab('tenders') });
    }
    if (briefs.length === 0) {
      briefs.push({ sev: 'opp', tag: 'STRATEGIC ADVANTAGE', title: 'All 15 National Systems Operating Inside Optimal Parameters', body: `Strong macroeconomic and security fundamentals! Push your 24-Program Tech Tree (T) or run a 500-Timeline Monte Carlo Forecast (E).`, actionLabel: 'OPEN TECH TREE', run: () => { if (window.openBharatAtlas) window.openBharatAtlas('tech'); } });
    }
    return briefs;
  }

  function jumpTab(tabKey) {
    $('modal-v45').classList.add('hidden');
    const btn = document.querySelector(`.nav-btn[data-tab="${tabKey}"]`);
    if (btn) btn.click();
  }

  /* ------------------ LIVE ISRO LAUNCH SIMULATOR ------------------------ */
  function getIsroReliability(s, mission, rocket, qaVal) {
    const classPenalty = rocket.cls < mission.minClass ? -28 : (rocket.cls > mission.minClass ? 4 : 0);
    const sciBonus = (s.budget.science - 10) * 0.5;
    return Math.round(clamp(rocket.baseRel + (qaVal - 70) * 0.25 + classPenalty + sciBonus, 25, 99));
  }

  function runIsroLaunchSequence() {
    if (launchInProgress) return;
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV45State(s);
    if (v.isroCooldown > 0) return B.showToast(`Sriharikota pad turnaround: ${v.isroCooldown} mo remaining.`, 'warn');

    const mId = $('isro-mission-select').value;
    const rId = $('isro-rocket-select').value;
    const qa = Number($('isro-qa-slider').value);
    const mission = ISRO_MISSIONS.find((x) => x.id === mId);
    const rocket = ISRO_ROCKETS.find((x) => x.id === rId);
    if (!mission || !rocket) return;

    const totalDefCost = Number((mission.costDef + rocket.extraCost + (qa - 50) * 0.0012).toFixed(2));
    const rel = getIsroReliability(s, mission, rocket, qa);
    const willSucceed = Math.random() * 100 <= rel;

    launchInProgress = true;
    $('btn-isro-launch').disabled = true;
    const logEl = $('isro-telem-log');
    logEl.innerHTML = '';

    const stages = [
      { t: 0,    pct: 12, alt: '1.8 km',   vel: '0.42 km/s', g: '1.8 G', phase: 'LIFTOFF',     msg: `[T+00:08] ${rocket.name} core ignition nominal. Tower cleared at Sriharikota.` },
      { t: 550,  pct: 32, alt: '18.4 km',  vel: '1.65 km/s', g: '3.1 G', phase: 'MAX-Q',       msg: `[T+01:12] Passing Max-Q aerodynamic pressure. Telemetry locked.` },
      { t: 1100, pct: 55, alt: '64.2 km',  vel: '3.82 km/s', g: '2.4 G', phase: 'STAGE SEP',   msg: `[T+02:45] Solid strap-on separation confirmed. Core liquid stage burning clean.` },
      { t: 1650, pct: 78, alt: '158.0 km', vel: '6.40 km/s', g: '1.9 G', phase: 'CRYO BURN',   msg: `[T+05:30] Payload fairing jettisoned. Indigenous CE-20 cryogenic stage ignited.` },
      { t: 2250, pct: 100, alt: '412.5 km', vel: '7.82 km/s', g: '0.0 G', phase: willSucceed ? 'ORBIT LOCKED' : 'ANOMALY', msg: willSucceed ? `[T+16:10] SUCCESS! ${mission.name} injected into precision orbit!` : `[T+07:14] ANOMALY: Cryogenic chamber pressure drop detected — mission terminated safely over Bay of Bengal.` }
    ];

    stages.forEach((st, i) => {
      setTimeout(() => {
        if ($('isro-alt')) $('isro-alt').textContent = st.alt;
        if ($('isro-vel')) $('isro-vel').textContent = st.vel;
        if ($('isro-g')) $('isro-g').textContent = st.g;
        if ($('isro-phase-badge')) {
          $('isro-phase-badge').textContent = st.phase;
          $('isro-phase-badge').className = `badge mono ${st.phase === 'ORBIT LOCKED' ? 'badge-emerald' : st.phase === 'ANOMALY' ? 'badge-crimson' : 'badge-saffron'}`;
        }
        if ($('isro-orbit-fill')) $('isro-orbit-fill').style.width = `${st.pct}%`;
        if ($('isro-rocket-marker')) $('isro-rocket-marker').style.left = `${Math.min(96, st.pct)}%`;
        const line = document.createElement('div');
        line.textContent = st.msg;
        if (st.phase === 'ORBIT LOCKED') line.style.color = '#34d399';
        if (st.phase === 'ANOMALY') line.style.color = '#f87171';
        logEl.appendChild(line);
        logEl.scrollTop = logEl.scrollHeight;
        B.AudioEngine.tone(280 + i * 110, 0.08, 'triangle', 0.04);

        if (i === stages.length - 1) {
          s.economy.deficit += totalDefCost;
          v.isroLaunches += 1;
          v.isroCooldown = 3;
          if (willSucceed) {
            if (!v.isroCompleted.includes(mission.id)) v.isroCompleted.push(mission.id);
            mission.onWin(s);
            B.addTicker(s, `ISRO TRIUMPH: ${rocket.name} places "${mission.name}" into precision orbit!`);
            B.addMilestone(s, `ISRO Launch Success: ${mission.name} aboard ${rocket.name}.`);
            B.AudioEngine.success();
            B.showToast(`Orbit Achieved: ${mission.name}!`, 'success');
          } else {
            v.isroFailures += 1;
            s.diplomacy.influence -= 2;
            B.addTicker(s, `ISRO REVIEW: ${mission.name} mission aborted after upper-stage anomaly; failure review ordered.`);
            B.AudioEngine.crisis();
            B.showToast(`Launch Anomaly on ${mission.name}. Raise QA or match Rocket Class!`, 'danger');
          }
          launchInProgress = false;
          B.clampAllState(); B.autoSave(); B.renderAll();
          renderV45Content();
        }
      }, st.t);
    });
  }

  /* ------------------ MODAL & SUBVIEW RENDERERS ------------------------- */
  function openV45Modal(tab = 'chanakya') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV45Tab(tab);
    $('modal-v45').classList.remove('hidden');
  }

  function switchV45Tab(tab) {
    activeV45Tab = tab;
    document.querySelectorAll('#v45-tabs [data-v45-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v45Tab === tab));
    ['chanakya', 'isro', 'tenders', 'society', 'scourt'].forEach((k) => {
      const el = $(`v45-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV45Content();
  }

  function renderV45Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV45State(s);

    if (activeV45Tab === 'chanakya') renderChanakya(s, B);
    if (activeV45Tab === 'isro') renderIsro(s, v, B);
    if (activeV45Tab === 'tenders') renderTenders(s, v, B);
    if (activeV45Tab === 'society') renderSociety(s, v, B);
    if (activeV45Tab === 'scourt') renderSCourt(s, v, B);
  }

  function renderChanakya(s, B) {
    const briefs = buildChanakyaBriefs(s);
    const crit = briefs.filter((b) => b.sev === 'critical').length;
    const warn = briefs.filter((b) => b.sev === 'warn').length;
    $('chanakya-health-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CRITICAL RISKS</span><span class="metric-val mono ${crit > 0 ? 'val-danger' : 'val-good'}">${crit}</span><span class="metric-sub">Immediate PMO Action</span></div>
      <div class="metric-box"><span class="metric-label">ELEVATED WARNINGS</span><span class="metric-val mono ${warn > 0 ? 'val-warn' : 'val-good'}">${warn}</span><span class="metric-sub">Monitor Closely</span></div>
      <div class="metric-box"><span class="metric-label">MODULES AUDITED</span><span class="metric-val mono">15 / 15</span><span class="metric-sub">Offline Heuristic Engine</span></div>
      <div class="metric-box"><span class="metric-label">STRATEGIC OUTLOOK</span><span class="metric-val mono ${crit === 0 ? 'val-good' : 'val-danger'}">${crit === 0 ? 'COMMANDING' : 'ACTION NEEDED'}</span><span class="metric-sub">${B.formatDate(s.month)}</span></div>
    `;

    const listEl = $('chanakya-briefs-list');
    listEl.innerHTML = '';
    briefs.forEach((br) => {
      const card = document.createElement('div');
      card.className = `chanakya-card sev-${br.sev}`;
      card.innerHTML = `
        <div style="flex:1;min-width:220px;">
          <div class="item-top-row" style="justify-content:flex-start;gap:8px;margin-bottom:3px;">
            <span class="badge mono ${br.sev === 'critical' ? 'badge-crimson' : br.sev === 'warn' ? 'badge-saffron' : 'badge-emerald'}">${B.esc(br.tag)}</span>
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(br.title)}</strong>
          </div>
          <p class="small-muted">${B.esc(br.body)}</p>
        </div>
        <button type="button" class="btn-primary">${B.esc(br.actionLabel)} →</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        B.AudioEngine.click();
        br.run();
      });
      listEl.appendChild(card);
    });
  }

  function renderIsro(s, v, B) {
    const rate = v.isroLaunches ? Math.round(((v.isroLaunches - v.isroFailures) / v.isroLaunches) * 100) : 100;
    $('isro-stats-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ORBITAL LAUNCHES</span><span class="metric-val mono">${v.isroLaunches}</span><span class="metric-sub">Success Rate: ${rate}%</span></div>
      <div class="metric-box"><span class="metric-label">MISSIONS ACHIEVED</span><span class="metric-val mono val-good">${v.isroCompleted.length} / ${ISRO_MISSIONS.length}</span><span class="metric-sub">Unique National Payloads</span></div>
      <div class="metric-box"><span class="metric-label">SPACE COMMAND READY</span><span class="metric-val mono">${Math.round(s.defence.sectors.cyber_space.readiness)}%</span><span class="metric-sub">NavIC &amp; ISR Shield</span></div>
      <div class="metric-box"><span class="metric-label">PAD TURNAROUND</span><span class="metric-val mono">${v.isroCooldown === 0 ? 'READY' : `${v.isroCooldown} MO`}</span><span class="metric-sub">Sriharikota Launch Pad</span></div>
    `;

    const mSel = $('isro-mission-select');
    const rSel = $('isro-rocket-select');
    if (mSel && mSel.options.length === 0) {
      ISRO_MISSIONS.forEach((m) => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = `${m.name} (Class ${m.minClass}+)`;
        mSel.appendChild(opt);
      });
    }
    if (rSel && rSel.options.length === 0) {
      ISRO_ROCKETS.forEach((r) => {
        const opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = `${r.name} [Class ${r.cls}]`;
        rSel.appendChild(opt);
      });
      rSel.value = 'lvm3';
    }

    const mission = ISRO_MISSIONS.find((x) => x.id === mSel.value) || ISRO_MISSIONS[0];
    const rocket = ISRO_ROCKETS.find((x) => x.id === rSel.value) || ISRO_ROCKETS[2];
    const qa = Number($('isro-qa-slider').value);
    const rel = getIsroReliability(s, mission, rocket, qa);
    const totalCost = (mission.costDef + rocket.extraCost + (qa - 50) * 0.0012).toFixed(2);

    $('isro-qa-val').textContent = `${qa}%`;
    $('isro-odds-badge').textContent = `RELIABILITY: ${rel}%`;
    $('isro-odds-badge').className = `badge mono ${rel >= 85 ? 'badge-emerald' : rel >= 65 ? 'badge-saffron' : 'badge-crimson'}`;
    $('isro-mission-brief').innerHTML = `
      <h4>${B.esc(mission.name)}</h4>
      <p><strong>Reward:</strong> ${B.esc(mission.rewardTxt)}<br/>
      <strong>Est. Cost:</strong> +${totalCost}% Deficit · ${rocket.cls < mission.minClass ? '<span style="color:#f87171;">Warning: Rocket under-powered for this payload!</span>' : 'Vehicle payload capacity verified.'}</p>
    `;
    $('btn-isro-launch').disabled = launchInProgress || v.isroCooldown > 0;
    $('btn-isro-launch').textContent = v.isroCooldown > 0 ? `PAD TURNAROUND (${v.isroCooldown} MO)` : 'INITIATE T-MINUS LAUNCH SEQUENCE ▶';

    $('isro-completed-list').innerHTML = v.isroCompleted.length
      ? v.isroCompleted.map((id) => {
          const m = ISRO_MISSIONS.find((x) => x.id === id);
          return `<span class="badge badge-emerald">✓ ${B.esc(m ? m.name : id)}</span>`;
        }).join('')
      : '<span class="small-muted">No orbital missions completed from Mission Control yet.</span>';
  }

  function renderTenders(s, v, B) {
    const openN = v.tenders.filter((t) => t.status === 'open').length;
    const bldN = v.tenders.filter((t) => t.status === 'building').length;
    const doneN = v.tenders.filter((t) => t.status === 'completed').length;
    $('tenders-summary-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OPEN FOR BIDDING</span><span class="metric-val mono">${openN}</span><span class="metric-sub">Ready to Award</span></div>
      <div class="metric-box"><span class="metric-label">UNDER CONSTRUCTION</span><span class="metric-val mono val-warn">${bldN}</span><span class="metric-sub">Active Execution</span></div>
      <div class="metric-box"><span class="metric-label">COMMISSIONED</span><span class="metric-val mono val-good">${doneN} / ${TENDERS_CATALOG.length}</span><span class="metric-sub">Permanent Multipliers</span></div>
    `;

    $('tenders-grid').innerHTML = TENDERS_CATALOG.map((spec) => {
      const ts = v.tenders.find((x) => x.id === spec.id);
      const pct = Math.min(100, Math.round((ts.progress / Math.max(1, ts.months)) * 100));
      return `
        <div class="tender-card ${ts.status !== 'open' ? 'awarded' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(spec.sector)}</span>
            <span class="badge mono ${ts.status === 'completed' ? 'badge-emerald' : ts.status === 'building' ? 'badge-saffron' : 'badge-neutral'}">
              ${ts.status === 'completed' ? 'COMPLETED' : ts.status === 'building' ? `${pct}% BUILT` : 'OPEN AUCTION'}
            </span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(spec.name)}</strong>
          <p class="small-muted">${B.esc(spec.desc)}</p>
          ${
            ts.status === 'open'
              ? `<div class="tender-bids-col">
                  ${spec.bids.map((b, idx) => `
                    <button type="button" class="bid-btn" data-award-tender="${spec.id}:${idx}">
                      <strong>${B.esc(b.who)} · ${b.months} Mo</strong>
                      <span class="small-muted">${B.esc(b.note)}</span>
                    </button>
                  `).join('')}
                </div>`
              : `<div>
                  <div class="meter-row"><span>Awarded: ${B.esc(ts.winner)}</span><span class="mono">${pct}%</span></div>
                  <div class="progress-track"><div class="progress-fill ${ts.status === 'completed' ? 'fill-emerald' : 'fill-saffron'}" style="width:${pct}%"></div></div>
                </div>`
          }
        </div>
      `;
    }).join('');

    $('tenders-grid').querySelectorAll('[data-award-tender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [tid, idxStr] = btn.dataset.awardTender.split(':');
        const idx = Number(idxStr);
        const spec = TENDERS_CATALOG.find((x) => x.id === tid);
        const ts = v.tenders.find((x) => x.id === tid);
        if (!spec || !ts || ts.status !== 'open') return;
        const bid = spec.bids[idx];
        ts.status = 'building';
        ts.winner = bid.who;
        ts.bidIdx = idx;
        ts.months = bid.months;
        ts.progress = 0;
        B.addTicker(s, `PPP TENDER AWARDED: ${bid.who} wins "${spec.name}" (${bid.months}-month timeline).`);
        B.AudioEngine.success();
        B.showToast(`Contract Awarded to ${bid.who}!`, 'success');
        B.autoSave(); B.renderAll(); renderTenders(s, v, B);
      });
    });
  }

  function renderSociety(s, v, B) {
    const soc = v.society;
    const avgWater = Math.round(v.basins.reduce((a, b) => a + b.level, 0) / v.basins.length);
    const maxDisp = Math.round(Math.max(...v.basins.map((b) => b.dispute)));

    $('soc-kpi-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">INDIA HDI INDEX</span><span class="metric-val mono val-good">${soc.hdi.toFixed(3)}</span><span class="metric-sub">2047 High-HDI Track (0.85+)</span></div>
      <div class="metric-box"><span class="metric-label">GINI INEQUALITY</span><span class="metric-val mono ${soc.gini <= 35 ? 'val-good' : 'val-warn'}">${soc.gini.toFixed(1)}</span><span class="metric-sub">Lower = More Inclusive</span></div>
      <div class="metric-box"><span class="metric-label">AVG RIVER RESERVOIRS</span><span class="metric-val mono ${avgWater >= 60 ? 'val-good' : 'val-danger'}">${avgWater}%</span><span class="metric-sub">4 National River Basins</span></div>
      <div class="metric-box"><span class="metric-label">PEAK WATER DISPUTE</span><span class="metric-val mono ${maxDisp >= 65 ? 'val-danger' : 'val-good'}">${maxDisp}%</span><span class="metric-sub">Inter-State Tension</span></div>
    `;

    $('soc-hdi-badge').textContent = `HDI INDEX: ${soc.hdi.toFixed(3)}`;
    $('soc-hdi-meters').innerHTML = `
      <div class="meter-row"><span>STEM &amp; Digital Workforce Quality</span><span class="mono">${Math.round(soc.stemQuality)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${Math.round(soc.stemQuality)}%"></div></div>
      <div class="meter-row"><span>National Healthcare &amp; ICU Capacity</span><span class="mono">${Math.round(soc.healthIndex)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(soc.healthIndex)}%"></div></div>
    `;

    const wb = $('soc-water-badge');
    wb.textContent = maxDisp >= 65 ? 'DISPUTE ALERT' : avgWater < 55 ? 'WATER STRESS' : 'BASINS: ADEQUATE';
    wb.className = `badge mono ${maxDisp >= 65 ? 'badge-crimson' : avgWater < 55 ? 'badge-saffron' : 'badge-emerald'}`;

    $('soc-basins-list').innerHTML = v.basins.map((b) => `
      <div class="action-card">
        <div class="item-top-row">
          <strong style="font-size:12px;">${B.esc(b.name)}</strong>
          <span class="badge mono ${b.dispute >= 60 ? 'badge-crimson' : b.level < 55 ? 'badge-saffron' : 'badge-emerald'}">LVL ${Math.round(b.level)}% · DISP ${Math.round(b.dispute)}%</span>
        </div>
        <span class="small-muted">${B.esc(b.states)}</span>
        <div class="progress-track"><div class="progress-fill ${b.level >= 60 ? 'fill-blue' : 'fill-saffron'}" style="width:${Math.round(b.level)}%"></div></div>
      </div>
    `).join('');
  }

  function renderSCourt(s, v, B) {
    const scTrust = s.v15 ? Math.round(s.v15.institutions.sc) : 78;
    $('scourt-summary-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE PIL DOCKET</span><span class="metric-val mono ${v.activeCases.length >= 2 ? 'val-warn' : 'val-good'}">${v.activeCases.length}</span><span class="metric-sub">Pending Hearings</span></div>
      <div class="metric-box"><span class="metric-label">CASES RESOLVED</span><span class="metric-val mono val-good">${v.resolvedCases.length}</span><span class="metric-sub">Constitutional Record</span></div>
      <div class="metric-box"><span class="metric-label">SC ALIGNMENT TRUST</span><span class="metric-val mono">${scTrust}%</span><span class="metric-sub">Institutional Credibility</span></div>
    `;

    const listEl = $('scourt-docket-list');
    if (!v.activeCases.length) {
      listEl.innerHTML = '<div class="alert-item sev-good"><span class="item-body">Docket Clear! No urgent Constitutional Bench hearings pending against the Union Government.</span></div>';
      return;
    }

    listEl.innerHTML = '';
    v.activeCases.forEach((cid) => {
      const c = SCOURT_POOL.find((x) => x.id === cid);
      if (!c) return;
      const card = document.createElement('div');
      card.className = 'scourt-case-card';
      card.innerHTML = `
        <div class="item-top-row">
          <strong style="font-size:14px;color:#f8f2e4;">${B.esc(c.title)}</strong>
          <span class="badge badge-saffron mono">${B.esc(c.bench)}</span>
        </div>
        <p class="small-muted">${B.esc(c.desc)}</p>
        <div class="scourt-actions">
          ${c.options.map((o, idx) => `<button type="button" class="btn-secondary" data-sc-opt="${cid}:${idx}">${B.esc(o.label)} (${B.esc(o.note)})</button>`).join('')}
        </div>
      `;
      card.querySelectorAll('[data-sc-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [caseId, optIdx] = btn.dataset.scOpt.split(':');
          const opt = c.options[Number(optIdx)];
          if (!opt) return;
          opt.apply(s);
          v.activeCases = v.activeCases.filter((x) => x !== caseId);
          v.resolvedCases.push(caseId);
          B.clampAllState();
          B.addTicker(s, `SUPREME COURT RULING: Union Government resolves "${c.title}" (${opt.label}).`);
          B.AudioEngine.memo();
          B.showToast(`Supreme Court Case Resolved: ${opt.label}`, 'success');
          B.autoSave(); B.renderAll(); renderSCourt(s, v, B);
        });
      });
      listEl.appendChild(card);
    });
  }

  /* ------------------------- INIT & EVENT BINDING ----------------------- */
  function onInit() {
    const B = window.RaisinaBridge;
    if ($('btn-v45-hub')) $('btn-v45-hub').addEventListener('click', () => openV45Modal('chanakya'));
    if ($('btn-close-v45')) $('btn-close-v45').addEventListener('click', () => $('modal-v45').classList.add('hidden'));

    document.querySelectorAll('#v45-tabs [data-v45-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV45Tab(b.dataset.v45Tab));
    });

    // ISRO interactive bindings
    ['isro-mission-select', 'isro-rocket-select', 'isro-qa-slider'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('input', () => renderV45Content());
      if (el) el.addEventListener('change', () => renderV45Content());
    });
    if ($('btn-isro-launch')) $('btn-isro-launch').addEventListener('click', runIsroLaunchSequence);

    // Society & Water Policy Buttons
    if ($('btn-soc-stem')) {
      $('btn-soc-stem').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV45State(s);
        if (s.actionCooldowns.soc_stem) return B.showToast(`Cooldown: ${s.actionCooldowns.soc_stem} mo.`, 'warn');
        v.society.stemQuality = clamp(v.society.stemQuality + 8, 30, 99);
        s.demographics.youth += 4; s.economy.deficit += 0.22; s.actionCooldowns.soc_stem = 5;
        B.AudioEngine.success(); B.showToast('NEP STEM & IIT Expansion boosted Workforce Quality (+8%)!', 'success');
        B.clampAllState(); B.renderAll(); renderSociety(s, v, B);
      });
    }
    if ($('btn-soc-health')) {
      $('btn-soc-health').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV45State(s);
        if (s.actionCooldowns.soc_health) return B.showToast(`Cooldown: ${s.actionCooldowns.soc_health} mo.`, 'warn');
        v.society.healthIndex = clamp(v.society.healthIndex + 8, 30, 99);
        s.demographics.rural += 3; s.demographics.urban += 3; s.economy.deficit += 0.24; s.actionCooldowns.soc_health = 5;
        B.AudioEngine.success(); B.showToast('AIIMS & District ICU Drive lifted Healthcare Index (+8%)!', 'success');
        B.clampAllState(); B.renderAll(); renderSociety(s, v, B);
      });
    }
    if ($('btn-soc-gini')) {
      $('btn-soc-gini').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV45State(s);
        if (s.actionCooldowns.soc_gini) return B.showToast(`Cooldown: ${s.actionCooldowns.soc_gini} mo.`, 'warn');
        v.society.gini = Number(clamp(v.society.gini - 1.6, 26, 48).toFixed(1));
        s.demographics.rural += 4; s.home.stability += 3; s.demographics.business -= 2; s.actionCooldowns.soc_gini = 5;
        B.AudioEngine.memo(); B.showToast('MSME & Wage Floor lowered Gini Inequality (-1.6 pts)!', 'success');
        B.clampAllState(); B.renderAll(); renderSociety(s, v, B);
      });
    }
    if ($('btn-water-tribunal')) {
      $('btn-water-tribunal').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV45State(s);
        if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 5;
        v.basins.forEach((b) => { b.dispute = clamp(b.dispute - 16, 5, 95); });
        s.parliament.coalitionStability += 3;
        B.AudioEngine.memo(); B.showToast('Inter-State Water Tribunal Accord cooled all basin disputes (-16%)!', 'success');
        B.clampAllState(); B.renderAll(); renderSociety(s, v, B);
      });
    }
    if ($('btn-water-micro')) {
      $('btn-water-micro').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV45State(s);
        if (s.actionCooldowns.water_micro) return B.showToast(`Cooldown: ${s.actionCooldowns.water_micro} mo.`, 'warn');
        s.economy.deficit += 0.2;
        v.basins.forEach((b) => { b.level = clamp(b.level + 9, 22, 100); });
        s.demographics.rural += 3; s.actionCooldowns.water_micro = 4;
        B.AudioEngine.success(); B.showToast('National Micro-Irrigation Blitz lifted all 4 river reservoirs (+9%)!', 'success');
        B.clampAllState(); B.renderAll(); renderSociety(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'x') openV45Modal('chanakya');
      else if (ev.key === 'Escape' && $('modal-v45')) $('modal-v45').classList.add('hidden');
    });

    window.openRaisinaOpsHub = openV45Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV45State(B.getState());
    if ($('modal-v45') && !$('modal-v45').classList.contains('hidden')) {
      renderV45Content();
    }
  }

  window.RaisinaFeaturesV45 = { onInit, onPassiveTick, onRender, openV45Modal };
})();