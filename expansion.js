/* ==========================================================================
   RAISINA COMMAND v1.2 — EXPANSION MODULE
   Features: Union Cabinet Council, State Elections & Rajya Sabha,
   Annual Feb Union Budget Session, Tactical Map Overlays & PMO Chronicle
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SVG_NS = 'http://www.w3.org/2000/svg';

  let currentMapLayer = 'security';
  let chronicleFilter = 'all';

  const MINISTER_POOL = {
    finance: [
      { name: 'Arvind Deshmukh', archetype: 'Technocrat', competence: 82, loyalty: 74, scandalRisk: 14, trait: '+Fiscal discipline & investor trust; lowers deficit drift.' },
      { name: 'Meenakshi Iyer', archetype: 'Growth Reformer', competence: 79, loyalty: 78, scandalRisk: 18, trait: '+0.20% GDP momentum & startup confidence.' },
      { name: 'Rajendra Malhotra', archetype: 'Coalition Veteran', competence: 64, loyalty: 88, scandalRisk: 28, trait: '+Coalition stability; higher subsidy pressure.' }
    ],
    defence: [
      { name: 'Gen. (Retd.) Vikram Rathore', archetype: 'Strategic Hawk', competence: 85, loyalty: 80, scandalRisk: 12, trait: '+Tri-service readiness & border deterrence.' },
      { name: 'Suresh Kulkarni', archetype: 'Atmanirbhar Builder', competence: 77, loyalty: 82, scandalRisk: 16, trait: '+Indigenous defence modernization & domestic GDP.' },
      { name: 'Pratap Singhania', archetype: 'Party Heavyweight', competence: 65, loyalty: 90, scandalRisk: 26, trait: '+Political capital; slower modernization pace.' }
    ],
    mea: [
      { name: 'Amb. Devika Menon', archetype: 'Master Diplomat', competence: 86, loyalty: 78, scandalRisk: 10, trait: '+Global influence & strategic autonomy every month.' },
      { name: 'Harshvardhan Rao', archetype: 'Trade Envoy', competence: 78, loyalty: 76, scandalRisk: 15, trait: '+Bilateral trade growth & Forex inflows.' },
      { name: 'Karanvir Gill', archetype: 'Diaspora Populist', competence: 68, loyalty: 85, scandalRisk: 22, trait: '+Urban approval; slightly weaker great-power balance.' }
    ],
    home: [
      { name: 'Amitabh Chatterjee', archetype: 'Floor Strategist', competence: 81, loyalty: 88, scandalRisk: 22, trait: '+Coalition stability & faster Political Capital.' },
      { name: 'Ananya Verma', archetype: 'Modernizer', competence: 80, loyalty: 75, scandalRisk: 14, trait: '+Cyber resilience, law & order, and NDMA prep.' },
      { name: 'Brijesh Tiwari', archetype: 'Heartland Mobilizer', competence: 70, loyalty: 84, scandalRisk: 30, trait: '+Rural approval; higher controversy exposure.' }
    ],
    infra: [
      { name: 'Raghav Joshi', archetype: 'Highway Executor', competence: 87, loyalty: 82, scandalRisk: 14, trait: '+18% Mega-Project speed & strong capex multiplier.' },
      { name: 'Kavita Nair', archetype: 'Green Grid Architect', competence: 81, loyalty: 78, scandalRisk: 12, trait: '+Clean energy efficiency & lower inflation drift.' },
      { name: 'Dinesh Agarwal', archetype: 'Logistics Veteran', competence: 71, loyalty: 85, scandalRisk: 24, trait: '+Business confidence & port throughput.' }
    ],
    science: [
      { name: 'Dr. Raghavan Subramanian', archetype: 'ISRO/Semicon Lead', competence: 88, loyalty: 80, scandalRisk: 8, trait: '+Youth approval, Cyber/Space readiness & Global prestige.' },
      { name: 'Dr. Farah Siddiqui', archetype: 'AI & DPI Visionary', competence: 84, loyalty: 77, scandalRisk: 11, trait: '+Tech GDP growth & DPI global clout.' },
      { name: 'Siddharth Banerjee', archetype: 'Policy Coordinator', competence: 69, loyalty: 86, scandalRisk: 18, trait: '+Steady parliamentary backing for tech bills.' }
    ]
  };

  const PORTFOLIO_LABELS = {
    finance: 'Ministry of Finance',
    defence: 'Ministry of Defence',
    mea: 'External Affairs',
    home: 'Home Affairs',
    infra: 'Infra & Railways',
    science: 'Science, Tech & Space'
  };

  const STATE_POLL_CYCLES = [
    { id: 'east_belt', name: 'East & Bengal-Odisha Belt', states: 'West Bengal, Assam, Kerala, TN', rsSeats: 16, driver: 'rural', nextMonth: 6 },
    { id: 'north_heartland', name: 'Northern Heartland', states: 'Uttar Pradesh, Punjab, Uttarakhand', rsSeats: 22, driver: 'rural', nextMonth: 18 },
    { id: 'west_industrial', name: 'Western Industrial Corridor', states: 'Gujarat, Maharashtra, Goa', rsSeats: 18, driver: 'business', nextMonth: 30 },
    { id: 'central_plains', name: 'Central & Deccan Swing', states: 'MP, Rajasthan, Telangana, Chhattisgarh', rsSeats: 18, driver: 'urban', nextMonth: 42 },
    { id: 'south_tech', name: 'Southern & Bihar Frontier', states: 'Karnataka, Andhra, Bihar, Delhi', rsSeats: 20, driver: 'youth', nextMonth: 54 }
  ];

  const MAP_OVERLAYS = {
    security: [
      { x: 328, y: 88, color: '#ef4444', label: 'LEH AIRBASE', title: 'Leh Forward Air Station', desc: 'High-altitude IAF fighter & heavy-lift hub supporting Eastern Ladakh.', metricFn: (s) => [`IAF READY: ${Math.round(s.defence.branches.airforce.readiness)}%`, `LAC TENSION: ${Math.round(s.defence.sectors.northern_border.tension)}%`] },
      { x: 256, y: 240, color: '#f59e0b', label: 'INS VIKRANT', title: 'Western Naval Carrier Group', desc: 'Carrier Strike Group patrolling Arabian Sea energy lanes.', metricFn: (s) => [`NAVY READY: ${Math.round(s.defence.branches.navy.readiness)}%`, `NAVY MOD: ${Math.round(s.defence.branches.navy.modernization)}%`] },
      { x: 525, y: 182, color: '#ef4444', label: 'SILIGURI CORRIDOR', title: 'Tri-Service Eastern Corridor', desc: 'Strategic gateway connecting mainland India to the Northeast.', metricFn: (s) => [`ARMY READY: ${Math.round(s.defence.branches.army.readiness)}%`, `BORDER RISK: ${Math.round(s.defence.sectors.northern_border.tension)}%`] },
      { x: 556, y: 382, color: '#3b82f6', label: 'ANC PORT BLAIR', title: 'Andaman & Nicobar Command', desc: 'Joint tri-service theatre command watching Malacca Strait.', metricFn: (s) => [`IOR READY: ${Math.round(s.defence.sectors.indian_ocean.readiness)}%`, `IOR TENSION: ${Math.round(s.defence.sectors.indian_ocean.tension)}%`] }
    ],
    economy: [
      { x: 248, y: 254, color: '#10b981', label: 'DHOLERA FAB', title: 'Gujarat Semiconductor & Port Hub', desc: 'Flagship chip fab ecosystem and western freight terminal.', metricFn: (s) => [`GDP: $${s.economy.gdp.toFixed(2)}T`, `GROWTH: ${s.economy.gdpGrowth.toFixed(1)}%`] },
      { x: 300, y: 294, color: '#f59e0b', label: 'MUMBAI-HSR', title: 'Financial Capital & Bullet Rail Hub', desc: 'Dalal Street, RBI headquarters, and Western High-Speed Rail anchor.', metricFn: (s) => [`FOREX: $${Math.round(s.economy.forex)}B`, `INR/USD: ₹${s.economy.rupee.toFixed(2)}`] },
      { x: 348, y: 365, color: '#3b82f6', label: 'BENGALURU AI', title: 'Deep-Tech & ISRO Innovation Spine', desc: 'Global Capability Centres, sovereign AI labs, and aerospace startups.', metricFn: (s) => [`YOUTH APP: ${Math.round(s.demographics.youth)}%`, `SCI BUDGET: ${s.budget.science}%`] },
      { x: 462, y: 238, color: '#10b981', label: 'EAST FREIGHT', title: 'Eastern Dedicated Freight & Energy', desc: 'Coal, steel, and industrial logistics backbone to eastern ports.', metricFn: (s) => [`INFRA BUD: ${s.budget.infra}%`, `INFLATION: ${s.economy.inflation.toFixed(1)}%`] }
    ],
    political: [
      { x: 356, y: 196, color: '#f59e0b', label: 'NORTH (185)', title: 'Hindi Heartland Bloc (185 LS Seats)', desc: 'Decisive electoral battleground driven by rural welfare & inflation.', metricFn: (s) => [`RURAL APP: ${Math.round(s.demographics.rural)}%`, `URBAN APP: ${Math.round(s.demographics.urban)}%`] },
      { x: 274, y: 278, color: '#10b981', label: 'WEST (105)', title: 'Western Electoral Bloc (105 LS Seats)', desc: 'High business sensitivity, urban middle class, and industrial growth.', metricFn: (s) => [`BUSINESS: ${Math.round(s.demographics.business)}%`, `URBAN: ${Math.round(s.demographics.urban)}%`] },
      { x: 362, y: 382, color: '#3b82f6', label: 'SOUTH (130)', title: 'Southern Electoral Bloc (130 LS Seats)', desc: 'Driven by youth employment, federal devolution, and tech prosperity.', metricFn: (s) => [`YOUTH: ${Math.round(s.demographics.youth)}%`, `STABILITY: ${Math.round(s.home.stability)}%`] },
      { x: 484, y: 214, color: '#a855f7', label: 'EAST/NE (123)', title: 'Eastern & Northeast Bloc (123 LS Seats)', desc: 'Key coalition swing states sensitive to infrastructure and security.', metricFn: (s) => [`SEATS: ${s.parliament.seats}/543`, `RAJYA SABHA: ${s.expansion ? s.expansion.rajyaSabha : 116}/245`] }
    ]
  };

  function ensureExpansionState(s) {
    if (!s.expansion) {
      const pick = (k) => ({ ...MINISTER_POOL[k][0], poolIdx: 0 });
      s.expansion = {
        rajyaSabha: s.difficulty === 'normal' ? 116 : s.difficulty === 'hard' ? 106 : 101,
        cabinet: {
          finance: pick('finance'),
          defence: pick('defence'),
          mea: pick('mea'),
          home: pick('home'),
          infra: pick('infra'),
          science: pick('science')
        },
        stateHistory: STATE_POLL_CYCLES.map((c) => ({ ...c, status: 'UPCOMING', winner: null })),
        lastBudgetYear: 2026,
        activeBudgetTheme: 'Baseline Continuity',
        chronicle: [
          { date: 'MAY 2026', cat: 'milestone', text: 'Sworn in as Prime Minister of India. Union Council of Ministers constituted at Rashtrapati Bhavan.' }
        ]
      };
    }
    return s.expansion;
  }

  function logChronicle(s, cat, text) {
    const B = window.RaisinaBridge;
    const ex = ensureExpansionState(s);
    ex.chronicle.unshift({ date: B.formatDate(s.month), cat, text });
    if (ex.chronicle.length > 150) ex.chronicle.pop();
  }

  function onTick() {
    const B = window.RaisinaBridge;
    if (!B) return false;
    const s = B.getState();
    const ex = ensureExpansionState(s);
    const cab = ex.cabinet;

    s.economy.deficit = B.clamp(s.economy.deficit - (cab.finance.competence - 72) * 0.012, 1.5, 13.5);
    s.economy.gdpGrowth = B.clamp(s.economy.gdpGrowth + (cab.finance.competence - 75) * 0.008, -1.5, 11.5);
    const defBoost = (cab.defence.competence - 72) * 0.03;
    Object.values(s.defence.branches).forEach((br) => { br.readiness = B.clamp(br.readiness + defBoost, 15, 100); });
    s.diplomacy.influence = B.clamp(s.diplomacy.influence + (cab.mea.competence - 72) * 0.04, 10, 100);
    s.diplomacy.autonomy = B.clamp(s.diplomacy.autonomy + (cab.mea.competence - 75) * 0.03, 15, 100);
    s.home.stability = B.clamp(s.home.stability + (cab.home.competence - 72) * 0.035, 10, 100);
    if (cab.infra.competence >= 80) {
      s.projects.forEach((p) => { if (p.status === 'active') p.progress += 0.14; });
    }
    s.home.cyber = B.clamp(s.home.cyber + (cab.science.competence - 74) * 0.03, 15, 100);

    const avgLoyalty = Object.values(cab).reduce((a, m) => a + m.loyalty, 0) / 6;
    if (avgLoyalty < 55) s.parliament.coalitionStability = B.clamp(s.parliament.coalitionStability - 1.2, 5, 100);
    if (ex.rajyaSabha >= 123) {
      s.parliament.politicalCapital = B.clamp(s.parliament.politicalCapital + 1.5, 0, 100);
      s.parliament.coalitionStability = B.clamp(s.parliament.coalitionStability + 0.4, 5, 100);
    }

    const app = B.getApproval(s);
    Object.values(cab).forEach((m) => { m.loyalty = B.clamp(m.loyalty + (app - 54) * 0.03, 20, 100); });

    if (s.month % 6 === 0) {
      logChronicle(s, 'economy', `Half-yearly review: GDP $${s.economy.gdp.toFixed(2)}T (${s.economy.gdpGrowth.toFixed(1)}%), CPI ${s.economy.inflation.toFixed(1)}%, Forex $${Math.round(s.economy.forex)}B.`);
    }

    if (s.month > 0 && s.month % 12 === 9) { openUnionBudgetModal(s); return true; }
    if (s.month > 0 && s.month % 12 === 6) {
      const cycleIdx = Math.floor((s.month - 6) / 12) % ex.stateHistory.length;
      runStateElection(s, cycleIdx);
      return true;
    }
    if (s.month >= 4 && Math.random() < 0.09) {
      const risky = Object.entries(cab).sort((a, b) => (b[1].scandalRisk - b[1].loyalty * 0.3) - (a[1].scandalRisk - a[1].loyalty * 0.3))[0];
      if (risky && (risky[1].scandalRisk > 20 || risky[1].loyalty < 50)) {
        openCabinetControversy(s, risky[0], risky[1]);
        return true;
      }
    }
    return false;
  }

  function openUnionBudgetModal(s) { /* NO_POPUPS_PATCH */
    const _B = window.RaisinaBridge;
    const _ex = ensureExpansionState(s);
    const _fy = 2026 + Math.floor((4 + s.month) / 12);
    _B.addTicker(s, `UNION BUDGET FY ${_fy}-${String(_fy + 1).slice(-2)} tabled smoothly under current North Block sliders.`);
    _B.addMemo(s, `Finance Minister (${_ex.cabinet.finance.name})`, `Annual FY ${_fy}-${String(_fy + 1).slice(-2)} Budget enacted quietly.`);
    return;
    const B = window.RaisinaBridge;
    const ex = ensureExpansionState(s);
    B.setSpeed(0);
    B.AudioEngine.memo();

    const fyStart = 2026 + Math.floor((4 + s.month) / 12);
    const fyLabel = `FY ${fyStart}–${String(fyStart + 1).slice(-2)}`;

    $('special-eyebrow').textContent = `SANSAD BHAVAN · ANNUAL FINANCIAL STATEMENT (${fyLabel})`;
    $('special-title').textContent = `Union Budget ${fyStart} Presentation`;
    $('special-date').textContent = B.formatDate(s.month);
    $('special-desc').textContent = `Finance Minister ${ex.cabinet.finance.name} stands ready to present the ${fyLabel} Union Budget to the Lok Sabha. Choose the overarching fiscal doctrine for the coming financial year:`;

    const sumBox = $('special-summary-box');
    sumBox.classList.remove('hidden');
    sumBox.innerHTML = `
      <div class="mini-stat"><span class="metric-label">CURRENT GDP GROWTH</span><span class="mono">${s.economy.gdpGrowth.toFixed(1)}%</span></div>
      <div class="mini-stat"><span class="metric-label">FISCAL DEFICIT</span><span class="mono">${s.economy.deficit.toFixed(1)}% of GDP</span></div>
      <div class="mini-stat"><span class="metric-label">CPI INFLATION</span><span class="mono">${s.economy.inflation.toFixed(1)}%</span></div>
    `;

    const themes = [
      {
        title: 'Viksit Bharat Capex Push',
        desc: 'Boost railways, green grids, and industrial corridors; lifts GDP & business sentiment at modest fiscal cost.',
        hints: ['GDP Growth +0.4%', 'Project Speed +10%', 'Deficit +0.4%', 'Business +6'],
        apply: () => { s.economy.gdpGrowth += 0.4; s.modifiers.projectSpeed += 0.1; s.economy.deficit += 0.4; s.demographics.business += 6; s.demographics.youth += 4; ex.activeBudgetTheme = 'Viksit Capex Push'; }
      },
      {
        title: 'Aam Aadmi Welfare & Tax Relief Budget',
        desc: 'Raise income-tax exemption slabs and expand rural PM-KISAN transfers; strong approval surge.',
        hints: ['Urban +7 / Rural +7', 'Inflation -0.2%', 'Deficit +0.65%', 'Coalition +5'],
        apply: () => { s.demographics.urban += 7; s.demographics.rural += 7; s.economy.inflation -= 0.2; s.economy.deficit += 0.65; s.parliament.coalitionStability += 5; ex.activeBudgetTheme = 'Aam Aadmi Relief'; }
      },
      {
        title: 'Fiscal Consolidation & Rupee Fortress',
        desc: 'Trim subsidies, accelerate disinvestment, and reassure global credit rating agencies.',
        hints: ['Deficit -0.65%', 'Debt -1.2%', 'Forex +$18B', 'Rural -4'],
        apply: () => { s.economy.deficit -= 0.65; s.economy.debt -= 1.2; s.economy.forex += 18; s.demographics.business += 5; s.demographics.rural -= 4; ex.activeBudgetTheme = 'Fiscal Fortress'; }
      },
      {
        title: 'Atmanirbhar Defence & Deep-Tech Surge',
        desc: 'Expand indigenous arms R&D, semiconductor PLI, and ISRO budgets for strategic autonomy.',
        hints: ['All Forces +5 Mod', 'Cyber/Space +7', 'Influence +4', 'Deficit +0.45%'],
        apply: () => { Object.values(s.defence.branches).forEach((b) => { b.modernization += 5; b.readiness += 3; }); s.defence.sectors.cyber_space.readiness += 7; s.home.cyber += 5; s.diplomacy.influence += 4; s.economy.deficit += 0.45; ex.activeBudgetTheme = 'Defence & Deep-Tech'; }
      }
    ];

    renderSpecialChoices(themes, (chosen) => {
      chosen.apply();
      B.clampAllState();
      B.addTicker(s, `UNION BUDGET ${fyStart}: Parliament applauds "${chosen.title}" — markets reprice outlook.`);
      B.addMemo(s, `Finance Minister (${ex.cabinet.finance.name})`, `Presented ${fyLabel} Budget under "${chosen.title}" framework.`);
      B.addMilestone(s, `Presented ${fyLabel} Union Budget: ${chosen.title}.`);
      logChronicle(s, 'economy', `Union Budget ${fyLabel} passed — Doctrine: ${chosen.title}.`);
      B.AudioEngine.success();
      B.showToast(`${fyLabel} Union Budget enacted!`, 'success');
    });
  }

  function runStateElection(s, cycleIdx) {
    const B = window.RaisinaBridge;
    const ex = ensureExpansionState(s);
    const bloc = ex.stateHistory[cycleIdx];
    if (!bloc) return;

    // silent state poll (no popup)

    const driverScore = s.demographics[bloc.driver] || B.getApproval(s);
    const macroBoost = (s.economy.gdpGrowth - 6.0) * 3 - Math.max(0, s.economy.inflation - 5.5) * 4;
    const voteIndex = B.clamp(driverScore * 0.6 + B.getApproval(s) * 0.4 + macroBoost + B.rnd(-6, 6), 20, 90);

    let outcome, rsDelta, pcDelta, stabDelta, badgeTxt;
    if (voteIndex >= 60) { outcome = 'SWEEP'; rsDelta = Math.round(bloc.rsSeats * 0.45); pcDelta = 12; stabDelta = 8; badgeTxt = 'COALITION SWEEP'; }
    else if (voteIndex >= 49) { outcome = 'SPLIT'; rsDelta = 1; pcDelta = 3; stabDelta = 1; badgeTxt = 'MIXED VERDICT'; }
    else { outcome = 'LOSS'; rsDelta = -Math.round(bloc.rsSeats * 0.35); pcDelta = -8; stabDelta = -7; badgeTxt = 'OPPOSITION GAIN'; }

    ex.rajyaSabha = Math.round(B.clamp(ex.rajyaSabha + rsDelta, 72, 185));
    s.parliament.politicalCapital = B.clamp(s.parliament.politicalCapital + pcDelta, 0, 100);
    s.parliament.coalitionStability = B.clamp(s.parliament.coalitionStability + stabDelta, 10, 100);
    bloc.status = badgeTxt;
    bloc.winner = outcome;

    B.clampAllState();
    B.addTicker(s, `STATE POLLS (${bloc.name}): ${badgeTxt} — Rajya Sabha tally now ${ex.rajyaSabha}/245.`);
    B.addMilestone(s, `State Elections (${bloc.name}): ${badgeTxt} (RS: ${ex.rajyaSabha}/245).`);
    logChronicle(s, 'politics', `Vidhan Sabha polls in ${bloc.states}: ${badgeTxt} (${rsDelta >= 0 ? '+' : ''}${rsDelta} Rajya Sabha seats).`);
    return;
    $('special-title').textContent = `${bloc.name}: ${badgeTxt}`;
    $('special-date').textContent = B.formatDate(s.month);
    $('special-desc').textContent = `Votes have been counted across ${bloc.states}. Driven primarily by ${bloc.driver.toUpperCase()} voter sentiment and inflation trends, the verdict reshapes the Rajya Sabha upper house.`;

    const sumBox = $('special-summary-box');
    sumBox.classList.remove('hidden');
    sumBox.innerHTML = `
      <div class="mini-stat"><span class="metric-label">RAJYA SABHA SHIFT</span><span class="mono">${rsDelta >= 0 ? '+' : ''}${rsDelta} SEATS (${ex.rajyaSabha}/245)</span></div>
      <div class="mini-stat"><span class="metric-label">POLITICAL CAPITAL</span><span class="mono">${pcDelta >= 0 ? '+' : ''}${pcDelta} PC</span></div>
      <div class="mini-stat"><span class="metric-label">COALITION MORALE</span><span class="mono">${stabDelta >= 0 ? '+' : ''}${stabDelta}%</span></div>
    `;

    renderSpecialChoices([
      {
        title: outcome === 'LOSS' ? 'Order State Unit Overhaul & Review Welfare Delivery' : 'Address Victory Rally & Push Legislative Agenda',
        desc: outcome === 'LOSS' ? 'Acknowledge local anti-incumbency and tighten delivery before General Elections.' : 'Capitalize on state momentum to strengthen floor management in Sansad Bhavan.',
        hints: [outcome === 'LOSS' ? 'Coalition +3%' : 'Approval +2%'],
        apply: () => { if (outcome === 'LOSS') s.parliament.coalitionStability += 3; else { s.demographics.urban += 2; s.demographics.rural += 2; } }
      }
    ], (chosen) => {
      chosen.apply();
      B.clampAllState();
      B.addTicker(s, `STATE POLLS (${bloc.name}): ${badgeTxt} — Rajya Sabha tally now ${ex.rajyaSabha}/245.`);
      B.addMilestone(s, `State Elections (${bloc.name}): ${badgeTxt} (RS: ${ex.rajyaSabha}/245).`);
      logChronicle(s, 'politics', `Vidhan Sabha polls in ${bloc.states}: ${badgeTxt} (${rsDelta >= 0 ? '+' : ''}${rsDelta} Rajya Sabha seats).`);
    });
  }

  function openCabinetControversy(s, portKey, minister) { /* NO_POPUPS_PATCH */
    const _B = window.RaisinaBridge;
    _B.addMemo(s, 'Cabinet Secretary', `Internal audit resolved routine query in ${PORTFOLIO_LABELS[portKey] || portKey}.`);
    return;
    const B = window.RaisinaBridge;
    const ex = ensureExpansionState(s);
    B.setSpeed(0);
    B.AudioEngine.crisis();

    $('special-eyebrow').textContent = `CABINET CRISIS · ${PORTFOLIO_LABELS[portKey].toUpperCase()}`;
    $('special-title').textContent = `Media Leak Implicates ${minister.name} in Procurement Row`;
    $('special-date').textContent = B.formatDate(s.month);
    $('special-desc').textContent = `Investigative reports allege procedural shortcuts inside ${PORTFOLIO_LABELS[portKey]}. The Opposition is disrupting Question Hour and demanding ${minister.name}'s resignation.`;
    $('special-summary-box').classList.add('hidden');

    renderSpecialChoices([
      {
        title: `Back ${minister.name} Publicly & Reject Allegations`,
        desc: 'Preserve Cabinet loyalty and competence, though urban media approval takes a hit.',
        hints: ['Loyalty +15', 'Urban -5', 'Pol Cap -5'],
        apply: () => { minister.loyalty = B.clamp(minister.loyalty + 15, 20, 100); s.demographics.urban -= 5; s.parliament.politicalCapital -= 5; logChronicle(s, 'politics', `Backed ${minister.name} through parliamentary procurement row.`); }
      },
      {
        title: 'Accept Resignation & Appoint Fresh Technocrat',
        desc: 'Demonstrate zero tolerance for controversy and reset portfolio leadership cleanly.',
        hints: ['Urban +5', 'Coalition -4', 'New Minister Appointed'],
        apply: () => { rotateMinister(s, portKey); s.demographics.urban += 5; s.parliament.coalitionStability -= 4; logChronicle(s, 'politics', `Accepted resignation of ${minister.name}; appointed ${ex.cabinet[portKey].name}.`); }
      },
      {
        title: 'Order Independent CAG Audit While Keeping Minister',
        desc: 'Balanced institutional response that cools headlines without fracturing the alliance.',
        hints: ['Stability +3', 'Loyalty -8', 'Neutral Approval'],
        apply: () => { s.home.stability += 3; minister.loyalty = B.clamp(minister.loyalty - 8, 20, 100); minister.scandalRisk = B.clamp(minister.scandalRisk - 6, 6, 80); logChronicle(s, 'politics', `Ordered CAG audit into ${PORTFOLIO_LABELS[portKey]} procedures.`); }
      }
    ], (chosen) => {
      chosen.apply();
      B.clampAllState();
      B.addTicker(s, `CABINET WATCH: PMO resolves controversy in ${PORTFOLIO_LABELS[portKey]}.`);
    });
  }

  function renderSpecialChoices(choices, onSelect) {
    const B = window.RaisinaBridge;
    const container = $('special-choices');
    container.innerHTML = '';
    choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-title">${B.esc(c.title)}</span>
        <span class="choice-desc">${B.esc(c.desc)}</span>
        <div class="choice-hints">${c.hints.map((h) => `<span class="badge badge-neutral">${B.esc(h)}</span>`).join('')}</div>
      `;
      btn.addEventListener('click', () => {
        onSelect(c);
        $('modal-special').classList.add('hidden');
        B.autoSave();
        B.renderAll();
      });
      container.appendChild(btn);
    });
    $('modal-special').classList.remove('hidden');
  }

  function rotateMinister(s, portKey) {
    const ex = ensureExpansionState(s);
    const pool = MINISTER_POOL[portKey];
    const nextIdx = ((ex.cabinet[portKey].poolIdx || 0) + 1) % pool.length;
    ex.cabinet[portKey] = { ...pool[nextIdx], poolIdx: nextIdx };
  }

  function renderCabinetTab() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const ex = ensureExpansionState(s);

    const rs = ex.rajyaSabha;
    $('cab-rs-chip').textContent = `RAJYA SABHA: ${rs} / 245`;
    $('cab-rs-chip').className = `status-chip mono ${rs >= 123 ? 'chip-stable' : 'chip-warn'}`;
    $('rs-seats-text').textContent = `${rs} / 245`;
    $('rs-bar-fill').style.width = `${B.clamp((rs / 245) * 100, 5, 100)}%`;
    const rsBadge = $('rs-status-badge');
    rsBadge.textContent = rs >= 123 ? 'UPPER HOUSE MAJORITY' : `NEED ${123 - rs} FOR MAJORITY`;
    rsBadge.className = `badge mono ${rs >= 123 ? 'badge-emerald' : 'badge-saffron'}`;

    const nextPollMonth = Math.floor(s.month / 12) * 12 + (s.month % 12 < 6 ? 6 : 18);
    $('cab-next-state-poll').textContent = `NEXT STATE POLL: ${B.formatDate(nextPollMonth)}`;

    $('state-blocs-list').innerHTML = ex.stateHistory.map((b) => {
      const cls = b.winner === 'SWEEP' ? 'badge-emerald' : b.winner === 'LOSS' ? 'badge-crimson' : b.winner === 'SPLIT' ? 'badge-saffron' : 'badge-blue';
      return `
        <div class="state-bloc-card">
          <div class="state-bloc-top"><span>${B.esc(b.name)}</span><span class="badge mono ${cls}">${B.esc(b.status)}</span></div>
          <div class="state-bloc-meta"><span>${B.esc(b.states)}</span><span class="mono">${b.rsSeats} RS</span></div>
        </div>
      `;
    }).join('');

    const avgComp = Math.round(Object.values(ex.cabinet).reduce((a, m) => a + m.competence, 0) / 6);
    $('cab-avg-comp').textContent = `AVG COMPETENCE: ${avgComp} · BUDGET: ${ex.activeBudgetTheme.toUpperCase()}`;

    const hasLowLoyalty = Object.values(ex.cabinet).some((m) => m.loyalty < 48);
    const cabBadge = $('badge-cabinet');
    if (cabBadge) cabBadge.classList.toggle('hidden', !hasLowLoyalty);

    $('cabinet-ministers-grid').innerHTML = Object.entries(ex.cabinet).map(([key, m]) => `
      <div class="minister-card ${m.scandalRisk >= 25 || m.loyalty < 50 ? 'risk-high' : ''}">
        <div class="minister-head">
          <div>
            <div class="minister-portfolio">${B.esc(PORTFOLIO_LABELS[key])}</div>
            <div class="minister-name">${B.esc(m.name)}</div>
          </div>
          <span class="badge badge-blue">${B.esc(m.archetype)}</span>
        </div>
        <div class="minister-trait">${B.esc(m.trait)}</div>
        <div class="meter-group">
          <div class="meter-row"><span>Competence</span><span class="mono">${Math.round(m.competence)}%</span></div>
          <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(m.competence)}%"></div></div>
          <div class="meter-row"><span>Loyalty</span><span class="mono">${Math.round(m.loyalty)}%</span></div>
          <div class="progress-track"><div class="progress-fill ${m.loyalty < 50 ? 'fill-crimson' : 'fill-blue'}" style="width:${Math.round(m.loyalty)}%"></div></div>
          <div class="meter-row"><span>Controversy Risk</span><span class="mono">${Math.round(m.scandalRisk)}%</span></div>
        </div>
        <div class="minister-actions">
          <button type="button" class="btn-secondary" data-empower-min="${key}">EMPOWER (-6 PC)</button>
          <button type="button" class="btn-ghost" data-reshuffle-min="${key}">RESHUFFLE (-10 PC)</button>
        </div>
      </div>
    `).join('');

    $('cabinet-ministers-grid').querySelectorAll('[data-empower-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.empowerMin;
        if (s.parliament.politicalCapital < 6) return B.showToast('Need 6 Political Capital to empower minister.', 'warn');
        s.parliament.politicalCapital -= 6;
        ex.cabinet[key].loyalty = B.clamp(ex.cabinet[key].loyalty + 14, 20, 100);
        ex.cabinet[key].competence = B.clamp(ex.cabinet[key].competence + 3, 40, 98);
        B.AudioEngine.click();
        B.showToast(`Empowered ${ex.cabinet[key].name} (+14 Loyalty, +3 Competence).`, 'success');
        B.renderAll();
      });
    });

    $('cabinet-ministers-grid').querySelectorAll('[data-reshuffle-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.reshuffleMin;
        if (s.parliament.politicalCapital < 10) return B.showToast('Need 10 Political Capital for Cabinet Reshuffle.', 'warn');
        s.parliament.politicalCapital -= 10;
        const oldName = ex.cabinet[key].name;
        rotateMinister(s, key);
        const newMin = ex.cabinet[key];
        B.addTicker(s, `CABINET RESHUFFLE: ${newMin.name} takes charge of ${PORTFOLIO_LABELS[key]}.`);
        logChronicle(s, 'politics', `Cabinet Reshuffle: Replaced ${oldName} with ${newMin.name} (${newMin.archetype}) in ${PORTFOLIO_LABELS[key]}.`);
        B.AudioEngine.memo();
        B.showToast(`Appointed ${newMin.name} to ${PORTFOLIO_LABELS[key]}.`, 'success');
        B.renderAll();
      });
    });
  }

  function renderMapOverlay() {
    const B = window.RaisinaBridge;
    const svg = $('strategic-map');
    if (!svg) return;
    const s = B.getState();

    let layer = $('map-overlay-layer');
    if (!layer) {
      layer = document.createElementNS(SVG_NS, 'g');
      layer.id = 'map-overlay-layer';
      svg.appendChild(layer);
    }
    layer.innerHTML = '';

    const pins = MAP_OVERLAYS[currentMapLayer] || [];
    const tooltip = $('map-tooltip');

    pins.forEach((p) => {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'overlay-pin');
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('r', '5.2'); c.setAttribute('fill', p.color);
      const t = document.createElementNS(SVG_NS, 'text');
      t.setAttribute('x', p.x + 8); t.setAttribute('y', p.y + 3); t.textContent = p.label;
      g.appendChild(c); g.appendChild(t);

      g.addEventListener('mouseenter', () => {
        $('tooltip-title').textContent = p.title;
        const st = $('tooltip-status');
        st.textContent = currentMapLayer.toUpperCase();
        st.className = 'badge badge-blue';
        $('tooltip-desc').textContent = p.desc;
        $('tooltip-metrics').innerHTML = p.metricFn(s).map((m) => `<span>${B.esc(m)}</span>`).join('');
        tooltip.classList.remove('hidden');
      });
      g.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      layer.appendChild(g);
    });
  }

  function renderChronicleModal() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const ex = ensureExpansionState(s);
    const entries = ex.chronicle.filter((e) => chronicleFilter === 'all' || e.cat === chronicleFilter);
    $('chronicle-entries').innerHTML = entries.length
      ? entries.map((e) => `
          <div class="chron-entry cat-${B.esc(e.cat)}">
            <span class="chron-date mono">[${B.esc(e.date)}]</span>
            <span class="badge badge-neutral mono">${B.esc(e.cat)}</span>
            <span>${B.esc(e.text)}</span>
          </div>
        `).join('')
      : '<p class="small-muted">No chronicle entries recorded in this category yet.</p>';
  }

  function exportChronicleTxt() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const ex = ensureExpansionState(s);
    const header = [
      '====================================================================',
      'RAISINA COMMAND: PRIME MINISTER OF INDIA — OFFICIAL PMO CHRONICLE',
      `Exported Date: ${B.formatDate(s.month)} | Term ${s.term} | Difficulty: ${s.difficulty.toUpperCase()}`,
      `GDP: $${s.economy.gdp.toFixed(2)}T (${s.economy.gdpGrowth.toFixed(1)}%) | Inflation: ${s.economy.inflation.toFixed(1)}% | Forex: $${Math.round(s.economy.forex)}B`,
      `Lok Sabha: ${s.parliament.seats}/543 | Rajya Sabha: ${ex.rajyaSabha}/245 | Approval: ${B.getApproval(s).toFixed(1)}%`,
      '====================================================================',
      ''
    ];
    const lines = [...ex.chronicle].reverse().map((e) => `[${e.date}] (${e.cat.toUpperCase()}) ${e.text}`);
    const blob = new Blob([header.concat(lines).join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_COMMAND_Chronicle_${B.formatDate(s.month).replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Chronicle exported as .txt archive.', 'success');
  }

  function onInit() {
    const B = window.RaisinaBridge;
    document.querySelectorAll('.map-layer-tabs [data-map-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMapLayer = btn.dataset.mapLayer;
        document.querySelectorAll('.map-layer-tabs [data-map-layer]').forEach((b) => b.classList.toggle('active', b === btn));
        B.AudioEngine.click();
        renderMapOverlay();
      });
    });

    const chronBtn = $('btn-chronicle');
    if (chronBtn) {
      chronBtn.addEventListener('click', () => {
        B.setSpeed(0);
        renderChronicleModal();
        $('modal-chronicle').classList.remove('hidden');
        B.AudioEngine.click();
      });
    }
    const closeChron = $('btn-close-chronicle');
    if (closeChron) closeChron.addEventListener('click', () => $('modal-chronicle').classList.add('hidden'));

    const exportBtn = $('btn-export-chronicle');
    if (exportBtn) exportBtn.addEventListener('click', exportChronicleTxt);

    document.querySelectorAll('#chronicle-filters [data-chron-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        chronicleFilter = btn.dataset.chronFilter;
        document.querySelectorAll('#chronicle-filters [data-chron-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderChronicleModal();
      });
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureExpansionState(B.getState());
    renderCabinetTab();
    renderMapOverlay();
  }

  window.RaisinaExpansion = { onInit, onTick, onRender };
})();