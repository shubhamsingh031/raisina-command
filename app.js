/* ==========================================================================
   RAISINA COMMAND: PRIME MINISTER OF INDIA — CORE SIMULATION ENGINE
   Vanilla ES6+ | Zero Dependencies | Interconnected 6-Ministry Simulation
   ========================================================================== */
(() => {
  'use strict';

  /* ----------------------------- UTILITIES ------------------------------ */
  const $ = (id) => document.getElementById(id);
  const clamp = (v, min, max) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  };
  const rnd = (min, max) => min + Math.random() * (max - min);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  function formatDate(totalMonthsFromMay2026) {
    const idx = 4 + totalMonthsFromMay2026; // May = 4
    const year = 2026 + Math.floor(idx / 12);
    const month = MONTHS[((idx % 12) + 12) % 12];
    return `${month} ${year}`;
  }

  /* -------------------------- WEB AUDIO SYNTH --------------------------- */
  const AudioEngine = {
    ctx: null,
    enabled: true,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    },
    tone(freq, dur = 0.08, type = 'sine', vol = 0.05, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
    click() { this.tone(540, 0.045, 'triangle', 0.035); },
    memo() { this.tone(660, 0.09, 'sine', 0.04, 0); this.tone(880, 0.14, 'sine', 0.04, 0.08); },
    crisis() {
      this.tone(420, 0.14, 'sawtooth', 0.045, 0);
      this.tone(310, 0.18, 'sawtooth', 0.05, 0.16);
      this.tone(420, 0.14, 'sawtooth', 0.045, 0.36);
    },
    success() {
      this.tone(523, 0.09, 'triangle', 0.045, 0);
      this.tone(659, 0.1, 'triangle', 0.045, 0.08);
      this.tone(784, 0.16, 'triangle', 0.05, 0.16);
    },
    election() {
      for (let i = 0; i < 6; i++) this.tone(140 + i * 25, 0.07, 'square', 0.03, i * 0.09);
      this.tone(523, 0.35, 'triangle', 0.06, 0.58);
    }
  };

  /* ------------------------- STATIC GAME DATA --------------------------- */
  const DIFFICULTIES = {
    normal: { label: 'NORMAL', badge: 'badge-emerald', seats: 296, coalition: 74, inflation: 4.6, deficit: 4.9, debt: 81.4, forex: 655, riskMod: 1.0, eventChance: 0.42 },
    hard:   { label: 'HARD',   badge: 'badge-saffron', seats: 278, coalition: 63, inflation: 5.5, deficit: 5.6, debt: 85.2, forex: 605, riskMod: 1.25, eventChance: 0.52 },
    crisis: { label: 'CRISIS', badge: 'badge-crimson', seats: 274, coalition: 56, inflation: 6.4, deficit: 6.3, debt: 89.0, forex: 540, riskMod: 1.55, eventChance: 0.64 }
  };

  const PROCUREMENT_CATALOG = {
    indigenous: [
      { id: 'tejas_mk2', name: 'Tejas Mk2 Squadron Order', branch: 'airforce', cost: 0.45, months: 6, ready: 5, mod: 8, gdp: 0.12, ind: 3, desc: 'HAL indigenous medium-weight fighter batch.' },
      { id: 'zorawar_tank', name: 'Zorawar Light Tanks', branch: 'army', cost: 0.35, months: 5, ready: 6, mod: 7, gdp: 0.09, ind: 3, desc: 'High-altitude DRDO-L&T mountain armour.' },
      { id: 'p17b_frigate', name: 'Nilgiri-Class Stealth Frigates', branch: 'navy', cost: 0.55, months: 7, ready: 5, mod: 9, gdp: 0.14, ind: 4, desc: 'Mazagon Dock guided-missile frigates for IOR.' },
      { id: 'akash_ng', name: 'Akash-NG & Kusha SAM Grid', branch: 'airforce', cost: 0.30, months: 4, ready: 7, mod: 6, gdp: 0.08, ind: 2, desc: 'Layered indigenous air defence batteries.' }
    ],
    foreign: [
      { id: 'rafale_m', name: 'Rafale-M Carrier Jets (EU)', branch: 'navy', forex: 9, supplier: 'eu', ready: 9, mod: 7, ind: -2, desc: 'Immediate carrier air-wing upgrade from France.' },
      { id: 'mq9b_drones', name: 'MQ-9B Predator Drones (US)', branch: 'navy', forex: 6, supplier: 'us', ready: 8, mod: 6, ind: -2, desc: 'High-altitude ISR over LAC and Malacca Strait.' },
      { id: 's400_spares', name: 'Long-Range SAM Regiments (RU)', branch: 'airforce', forex: 7, supplier: 'russia', ready: 10, mod: 5, ind: -2, desc: 'Rapid air-denial shield; triggers Western friction.' },
      { id: 'apache_art', name: 'Heavy Lift & Attack Helis (US)', branch: 'army', forex: 5, supplier: 'us', ready: 8, mod: 5, ind: -1, desc: 'Rapid mountain strike mobility for Northern Command.' }
    ]
  };

  const DIPLO_ACTIONS = [
    { id: 'visit', name: 'PM State Visit', costPC: 6, rel: 10, inf: 2, trade: 4, desc: 'High-profile bilateral summit; boosts goodwill.' },
    { id: 'fta', name: 'Free Trade Pact (FTA)', costPC: 12, rel: 12, inf: 3, trade: 18, pact: 'FTA', desc: 'Expands exports & FDI; tests domestic tariff lobbies.' },
    { id: 'defence', name: '2+2 Defence Dialogue', costPC: 8, rel: 9, inf: 2, sec: 3, pact: 'Defence Pact', desc: 'Intel sharing & co-production; irritates rivals.' },
    { id: 'energy', name: 'Long-Term Energy Deal', costPC: 7, rel: 8, forex: 6, infBoost: -0.25, pact: 'Energy Corridor', desc: 'Locks discounted crude/LNG to cool CPI inflation.' },
    { id: 'naval', name: 'Joint Naval Exercise', costPC: 6, rel: 8, navy: 4, inf: 2, desc: 'Raises IOR deterrence and Navy readiness.' },
    { id: 'sanctions', name: 'Trade Curbs / Sanctions', costPC: 5, rel: -22, trade: -16, inf: 1, desc: 'Economic leverage; lowers dependence at trade cost.' },
    { id: 'neutrality', name: 'Strategic Autonomy Note', costPC: 4, rel: 3, autonomy: 6, inf: 2, desc: 'Reaffirms independent foreign policy across all blocs.' }
  ];

  const BILLS_CATALOG = [
    {
      id: 'labor_reform', title: 'Unified Labour & Apprenticeship Code', pc: 16, difficulty: 0.08,
      desc: 'Simplifies industrial hiring, gig-worker social security, and factory compliance.',
      tags: ['+0.45% GDP Growth', '+Business', '-Rural/Union Risk'],
      onPass: (s) => { s.modifiers.gdpGrowth += 0.45; s.demographics.business += 9; s.demographics.youth += 5; s.demographics.urban -= 2; s.economy.unemployment -= 0.6; }
    },
    {
      id: 'land_reform', title: 'Industrial Corridor Land Acquisition Act', pc: 20, difficulty: 0.16,
      desc: 'Fast-tracks land acquisition for expressways, fabs, and manufacturing parks with direct compensation.',
      tags: ['+0.55% GDP', '+Infra Speed', '-Rural Approval'],
      onPass: (s) => { s.modifiers.gdpGrowth += 0.55; s.modifiers.projectSpeed += 0.22; s.demographics.business += 10; s.demographics.rural -= 10; s.parliament.coalitionStability -= 6; }
    },
    {
      id: 'digital_privacy', title: 'Sovereign Digital Privacy & AI Act', pc: 14, difficulty: 0.04,
      desc: 'Mandates data localization, AI guardrails, and citizen consent over DPI rails.',
      tags: ['+Cyber +10', '+Youth & Urban', '+Global Influence'],
      onPass: (s) => { s.home.cyber += 10; s.demographics.youth += 8; s.demographics.urban += 6; s.diplomacy.influence += 4; }
    },
    {
      id: 'green_mandate', title: 'National Clean Energy & Grid Mandate', pc: 15, difficulty: 0.06,
      desc: 'Accelerates solar/nuclear baseload and industrial carbon credits; slight short-term energy cost.',
      tags: ['+Influence +5', '-Inflation Long-Term', '+Youth'],
      onPass: (s) => { s.modifiers.inflation -= 0.25; s.diplomacy.influence += 5; s.demographics.youth += 7; s.demographics.business -= 3; }
    },
    {
      id: 'police_mod', title: 'Smart Policing & Judicial Fast-Track Bill', pc: 14, difficulty: 0.05,
      desc: 'Digitizes courts, forensic labs, and state police modernization grants.',
      tags: ['+Stability +9', '+Urban +5', '+Security +3'],
      onPass: (s) => { s.home.stability += 9; s.demographics.urban += 5; s.defence.sectors.cyber_space.readiness += 4; }
    },
    {
      id: 'agri_market', title: 'Digital Mandi & Agri-Export Reform', pc: 22, difficulty: 0.20,
      desc: 'Opens interstate cold-chain logistics and contract farming; high protest risk if rural approval is low.',
      tags: ['+0.40% GDP', '-Food Inflation', 'High Protest Risk'],
      onPass: (s) => { s.modifiers.gdpGrowth += 0.40; s.modifiers.inflation -= 0.45; s.demographics.business += 6; s.demographics.rural -= 9; s.parliament.coalitionStability -= 7; }
    },
    {
      id: 'health_shield', title: 'Universal Ayushman Expansion Bill', pc: 12, difficulty: -0.05,
      desc: 'Extends cashless hospital coverage to middle-income families and seniors; adds fiscal spend.',
      tags: ['+Urban +8', '+Rural +7', '+0.35% Deficit'],
      onPass: (s) => { s.demographics.urban += 8; s.demographics.rural += 7; s.modifiers.deficit += 0.35; }
    },
    {
      id: 'defence_theatre', title: 'Integrated Theatre Commands Act', pc: 16, difficulty: 0.06,
      desc: 'Unifies Army, Navy, and Air Force operational commands under joint warfighting doctrine.',
      tags: ['+All Readiness +7', '+Deterrence', '+Security'],
      onPass: (s) => { s.defence.branches.army.readiness += 7; s.defence.branches.navy.readiness += 7; s.defence.branches.airforce.readiness += 7; s.defence.branches.army.modernization += 4; }
    }
  ];

  const MEGAPROJECTS_CATALOG = [
    {
      id: 'semicon', name: 'India Semiconductor Mission (3 Fabs)', category: 'DEEP TECH', months: 20, monthlyCost: 0.18,
      desc: 'Domestic 28nm–7nm chip fabs and OSAT assembly hubs in Gujarat, Assam, and Tamil Nadu.',
      buffTags: ['+0.55% GDP Growth', '+Cyber +12', '+Influence +6'],
      onComplete: (s) => { s.modifiers.gdpGrowth += 0.55; s.home.cyber += 12; s.diplomacy.influence += 6; s.demographics.youth += 8; s.demographics.business += 7; }
    },
    {
      id: 'hsr', name: 'Diamond Quadrilateral High-Speed Rail', category: 'INFRASTRUCTURE', months: 24, monthlyCost: 0.24,
      desc: '320 km/h bullet rail corridors linking Mumbai-Ahmedabad, Delhi-Varanasi, and Chennai-Bengaluru.',
      buffTags: ['+0.60% GDP Growth', '-Unemployment', '+Urban +9'],
      onComplete: (s) => { s.modifiers.gdpGrowth += 0.60; s.economy.unemployment -= 0.9; s.demographics.urban += 9; s.demographics.business += 6; }
    },
    {
      id: 'renew500', name: '500 GW Renewable & Storage Grid', category: 'ENERGY', months: 18, monthlyCost: 0.16,
      desc: 'Utility-scale solar, green hydrogen, pumped hydro, and HVDC transmission corridors.',
      buffTags: ['-0.55% Inflation', '+$30B Forex', '+Influence +5'],
      onComplete: (s) => { s.modifiers.inflation -= 0.55; s.economy.forex += 30; s.diplomacy.influence += 5; s.demographics.rural += 5; }
    },
    {
      id: 'gaganyaan', name: 'Gaganyaan & Bharatiya Antariksh Station', category: 'ISRO SPACE', months: 16, monthlyCost: 0.14,
      desc: 'Crewed Indian orbital flights, reusable launch vehicle, and space-domain surveillance.',
      buffTags: ['+Influence +10', '+Youth +11', '+Cyber/Space +12'],
      onComplete: (s) => { s.diplomacy.influence += 10; s.demographics.youth += 11; s.defence.sectors.cyber_space.readiness += 12; s.demographics.urban += 5; }
    },
    {
      id: 'dpi_export', name: 'Global UPI & DPI Export Alliance', category: 'DIGITAL', months: 12, monthlyCost: 0.08,
      desc: 'Deploy India Stack, instant UPI cross-border rails, and digital IDs across 35 partner nations.',
      buffTags: ['+Influence +8', '+$22B Forex', '+All Relations +4'],
      onComplete: (s) => { s.diplomacy.influence += 8; s.economy.forex += 22; Object.values(s.diplomacy.nations).forEach((n) => { n.relation = clamp(n.relation + 4, -100, 100); }); }
    },
    {
      id: 'deep_ports', name: 'Great Nicobar & Vadhavan Mega-Ports', category: 'MARITIME', months: 18, monthlyCost: 0.17,
      desc: 'Deep-draft transshipment hubs securing Indian Ocean commerce and naval logistics.',
      buffTags: ['+IOR Deterrence +14', '+0.40% GDP', '+Navy Mod +8'],
      onComplete: (s) => { s.modifiers.gdpGrowth += 0.40; s.defence.sectors.indian_ocean.readiness += 14; s.defence.branches.navy.modernization += 8; s.economy.forex += 18; }
    },
    {
      id: 'river_grid', name: 'National River Interlinking & Micro-Irrigation', category: 'WATER / AGRI', months: 22, monthlyCost: 0.19,
      desc: 'Drought-proofs central and peninsular farmland against erratic monsoons and heatwaves.',
      buffTags: ['+Rural +12', '+Disaster Prep +14', '-Food Inflation'],
      onComplete: (s) => { s.demographics.rural += 12; s.home.disaster += 14; s.modifiers.inflation -= 0.40; }
    }
  ];

  /* ----------------- 36+ DYNAMIC CRISIS & BRANCHING EVENTS -------------- */
  // Helper to create concise, high-impact event choices
  const ch = (title, desc, hints, apply) => ({ title, desc, hints, apply });

  const DELAYED_EVENTS = {
    followup_oil_subsidy_strain: {
      id: 'followup_oil_subsidy_strain', category: 'MACROECONOMY', advisor: 'Finance Secretary',
      title: 'Subsidy Bill Strains Bond Yields',
      desc: 'Months of absorbing global crude prices have pushed sovereign borrowing costs higher. Bond traders want clarity from North Block.',
      choices: [
        ch('Gradually Pass Through Fuel Prices', 'Trim the fiscal leak while shielding LPG for poor households.', ['Deficit ↓', 'Inflation ↑', 'Urban ↓'], (s) => { s.economy.deficit -= 0.55; s.economy.inflation += 0.45; s.demographics.urban -= 4; }),
        ch('Issue Sovereign Green & Diaspora Bonds', 'Tap NRI capital to bridge the gap without fuel hikes.', ['Forex ↑', 'Debt ↑', 'Approval Stable'], (s) => { s.economy.forex += 14; s.economy.debt += 1.4; s.demographics.urban += 2; }),
        ch('Hold Subsidies & Cut Capex Temporarily', 'Protect voters now by slowing public works.', ['Approval ↑', 'GDP Growth ↓', 'Deficit ↓'], (s) => { s.demographics.rural += 4; s.economy.gdpGrowth -= 0.4; s.economy.deficit -= 0.35; })
      ]
    },
    followup_lac_talks: {
      id: 'followup_lac_talks', category: 'NATIONAL SECURITY', advisor: 'National Security Advisor',
      title: 'Corps Commander Talks Reach Crucial Junction',
      desc: 'Following the earlier standoff along the Line of Actual Control, Beijing proposes a mutual buffer zone at two friction points.',
      choices: [
        ch('Accept Verifiable Disengagement', 'Lower immediate war risk while continuing border road builds.', ['Border Risk ↓', 'China Rel ↑', 'Stability ↑'], (s) => { s.defence.sectors.northern_border.tension -= 14; s.diplomacy.nations.china.relation += 8; s.home.stability += 3; }),
        ch('Demand Full Status Quo Ante', 'Reject unequal buffers; maintain forward winter deployment.', ['Security ↑', 'Deterrence ↑', 'Deficit ↑'], (s) => { s.defence.sectors.northern_border.readiness += 6; s.economy.deficit += 0.3; s.diplomacy.nations.china.relation -= 8; s.demographics.urban += 4; }),
        ch('Link Disengagement to Tech & Trade Curbs', 'Use market access as strategic leverage.', ['Influence ↑', 'Trade ↓', 'China Rel ↓'], (s) => { s.diplomacy.influence += 4; s.diplomacy.nations.china.trade -= 10; s.diplomacy.nations.china.relation -= 6; })
      ]
    },
    followup_chip_boom: {
      id: 'followup_chip_boom', category: 'TECH & INDUSTRY', advisor: 'Principal Scientific Adviser',
      title: 'Global Supply Chain Allies Seek Indian Co-Packaging',
      desc: 'Your response to the semiconductor supply shock convinced Japanese and US fabless firms to expand design & packaging lines in India.',
      choices: [
        ch('Fast-Track Plug-and-Play Tech Parks', 'Co-invest state land and power guarantees.', ['GDP ↑', 'Youth ↑', 'Forex ↑'], (s) => { s.economy.gdpGrowth += 0.35; s.demographics.youth += 7; s.economy.forex += 16; s.economy.deficit += 0.25; }),
        ch('Mandate 30% Local IP & University Labs', 'Build sovereign talent pipelines alongside assembly.', ['Influence ↑', 'Cyber ↑', 'Business Mixed'], (s) => { s.diplomacy.influence += 4; s.home.cyber += 5; s.demographics.youth += 6; s.demographics.business -= 2; }),
        ch('Require Export-Only Duty-Free Zones', 'Maximize foreign exchange earnings immediately.', ['Forex ↑↑', 'Deficit Neutral'], (s) => { s.economy.forex += 24; s.demographics.business += 5; })
      ]
    },
    followup_coalition_revolt_truce: {
      id: 'followup_coalition_revolt_truce', category: 'PARLIAMENT', advisor: 'Cabinet Secretary',
      title: 'Regional Allies Demand Special Economic Package',
      desc: 'The coalition partner you placated earlier now seeks formal cabinet clearance for a ₹35,000 Cr state infrastructure package.',
      choices: [
        ch('Approve Milestone-Linked Package', 'Tie disbursements strictly to verified highway and port builds.', ['Coalition ↑↑', 'Deficit ↑', 'GDP ↑'], (s) => { s.parliament.coalitionStability += 11; s.economy.deficit += 0.4; s.economy.gdpGrowth += 0.15; }),
        ch('Offer Cabinet Berth Instead of Cash', 'Protect the Union Budget through power-sharing.', ['Coalition ↑', 'Pol Cap ↓', 'Deficit Safe'], (s) => { s.parliament.coalitionStability += 7; s.parliament.politicalCapital -= 10; }),
        ch('Decline & Dare Them to Walk Out', 'Enforce fiscal discipline at risk of losing Lok Sabha seats.', ['Deficit ↓', 'Seats Risk ↓↓', 'Urban ↑'], (s) => { s.economy.deficit -= 0.2; s.parliament.seats -= 9; s.parliament.coalitionStability -= 10; s.demographics.urban += 4; })
      ]
    },
    followup_cyber_attribution: {
      id: 'followup_cyber_attribution', category: 'CYBER & INTEL', advisor: 'National Security Advisor',
      title: 'Forensic Attribution Traces Grid Malware Abroad',
      desc: 'CERT-In and NTRO have traced the earlier cyber intrusion to state-backed proxies operating outside Indian jurisdiction.',
      choices: [
        ch('Authorize Covert Counter-Cyber Deterrence', 'Quietly disrupt adversary command servers via Defence Cyber Agency.', ['Security ↑', 'Cyber ↑', 'Geopolitical Risk'], (s) => { s.defence.sectors.cyber_space.readiness += 9; s.home.cyber += 7; s.diplomacy.influence += 3; }),
        ch('Publish Dossier with Quad & EU Partners', 'Build international diplomatic pressure and joint threat feeds.', ['Influence ↑↑', 'US/EU Rel ↑', 'Cyber ↑'], (s) => { s.diplomacy.influence += 6; s.diplomacy.nations.us.relation += 6; s.diplomacy.nations.eu.relation += 6; s.home.cyber += 5; }),
        ch('Mandate Air-Gapped Critical Infrastructure', 'Spend domestically to harden grids, ports, and banking.', ['Cyber ↑↑', 'Deficit ↑', 'Business ↓'], (s) => { s.home.cyber += 11; s.economy.deficit += 0.3; s.demographics.business -= 2; })
      ]
    }
  };

  const EVENTS_POOL = [
    // --- ECONOMIC & MACRO (1-10) ---
    {
      id: 'crude_oil_spike', category: 'ENERGY SHOCK', advisor: 'Finance Secretary',
      weight: (s) => (s.diplomacy.nations.gulf.relation < 25 ? 2.2 : 1.1),
      title: 'Hormuz Disruption Sends Crude Above $112/bbl',
      desc: 'Tanker insurance premiums have tripled after maritime clashes in the Persian Gulf. India imports over 85% of its crude; CPI inflation and the rupee face acute pressure.',
      choices: [
        ch('Cut Excise Duty & Shield Pump Prices', 'Absorb the shock on the Union Budget to protect households.', ['Inflation ↓', 'Deficit ↑↑', 'Approval ↑'], (s) => { s.economy.deficit += 0.8; s.economy.inflation += 0.2; s.demographics.urban += 4; s.demographics.rural += 5; queueDelayed(s, 4, 'followup_oil_subsidy_strain'); }),
        ch('Tap Strategic Reserves & Discounted Bilateral Crude', 'Draw down cavern reserves and expand Rupee-settled oil buying.', ['Forex Protected', 'US/EU Friction', 'Inflation Mild'], (s) => { s.economy.forex -= 8; s.economy.inflation += 0.45; s.diplomacy.nations.russia.relation += 7; s.diplomacy.nations.us.relation -= 5; }),
        ch('Allow Market Pass-Through & Target DBT to Farmers', 'Keep fiscal math clean while cushioning rural transport.', ['Deficit Safe', 'Urban ↓', 'Inflation ↑'], (s) => { s.economy.inflation += 0.85; s.demographics.urban -= 6; s.demographics.rural += 2; s.economy.deficit += 0.15; })
      ]
    },
    {
      id: 'monsoon_shortfall', category: 'CLIMATE & AGRI', advisor: 'Cabinet Secretary',
      weight: (s) => (s.month % 12 >= 1 && s.month % 12 <= 4 ? 2.5 : 0.7),
      title: 'El Niño Triggers 14% Southwest Monsoon Deficit',
      desc: 'Reservoir levels across Maharashtra, Karnataka, and the Gangetic belt have dropped sharply. Kharif sowing is lagging, threatening food inflation.',
      choices: [
        ch('Release FCI Buffer Stocks & Curb Grain Exports', 'Flood domestic mandis to cap staple prices before festival season.', ['Inflation ↓', 'Rural Mixed', 'South Asia Rel ↓'], (s) => { s.economy.inflation -= 0.45; s.demographics.urban += 4; s.demographics.rural -= 3; s.diplomacy.nations.south_asia.relation -= 5; }),
        ch('Emergency Crop Insurance & MSP Bonus', 'Direct cash relief to affected districts via PM-KISAN.', ['Rural ↑↑', 'Deficit ↑', 'Stability ↑'], (s) => { s.demographics.rural += 8; s.economy.deficit += 0.65; s.home.stability += 4; }),
        ch('Mobilize NDMA Water Trains & Drought Relief', 'Focus on drinking water logistics and fodder camps.', ['Disaster Prep Tested', 'Moderate Cost', 'Rural ↑'], (s) => { const eff = s.home.disaster >= 65 ? 5 : 2; s.demographics.rural += eff; s.economy.deficit += 0.3; s.economy.inflation += 0.45; })
      ]
    },
    {
      id: 'credit_rating_warning', category: 'SOVEREIGN FINANCE', advisor: 'Finance Secretary',
      weight: (s) => (s.economy.deficit > 5.8 || s.economy.debt > 86 ? 3.0 : 0.6),
      title: 'Global Ratings Agency Places India on Negative Watch',
      desc: 'Analysts cite elevated debt-to-GDP and widening fiscal deficits. Foreign portfolio investors have pulled $4B from Dalal Street in 72 hours.',
      choices: [
        ch('Announce Glide Path & Freeze Non-Essential Spend', 'Commit publicly to cutting fiscal deficit by 0.8% next year.', ['Deficit ↓', 'Rupee Stable', 'Approval ↓'], (s) => { s.economy.deficit -= 0.7; s.economy.forex += 10; s.demographics.business += 6; s.demographics.rural -= 5; s.demographics.urban -= 3; }),
        ch('Rebut Methodology & Highlight Capex Multiplier', 'RBI defends rupee while North Block courts sovereign wealth funds.', ['Forex ↓', 'Pol Cap ↑', 'Growth Protected'], (s) => { s.economy.forex -= 14; s.parliament.politicalCapital += 5; s.diplomacy.nations.gulf.relation += 4; }),
        ch('Accelerate Strategic PSU Asset Monetization', 'Raise non-tax revenue through highways and rail leasing.', ['Deficit ↓', 'Forex ↑', 'Union Friction'], (s) => { s.economy.deficit -= 0.5; s.economy.forex += 8; s.demographics.business += 5; s.home.stability -= 3; })
      ]
    },
    {
      id: 'semiconductor_shock', category: 'SUPPLY CHAIN', advisor: 'Principal Scientific Adviser',
      weight: () => 1.2,
      title: 'East Asian Fab Disruption Sparks Chip Crunch',
      desc: 'Shipping bottlenecks in the Taiwan Strait have stalled automotive and telecom silicon deliveries. Indian EV and smartphone plants face 3-week slowdowns.',
      choices: [
        ch('Launch Emergency PLI Top-Up for Domestic OSAT', 'Co-fund rapid local packaging lines with Japanese/US firms.', ['Deficit ↑', 'GDP Long-Term ↑', 'Delayed Boom'], (s) => { s.economy.deficit += 0.4; s.demographics.business += 6; s.demographics.youth += 4; queueDelayed(s, 5, 'followup_chip_boom'); }),
        ch('Slash Component Import Duties Temporarily', 'Keep assembly lines running by cutting customs duties.', ['GDP Safe', 'Forex ↓', 'Trade ↑'], (s) => { s.economy.forex -= 10; s.economy.gdpGrowth += 0.1; s.diplomacy.nations.japan.relation += 5; s.diplomacy.nations.asean.relation += 5; }),
        ch('Let Industry Diversify Organically', 'Avoid fiscal strain; absorb a mild quarter of industrial slowdown.', ['Deficit Safe', 'GDP ↓', 'Business ↓'], (s) => { s.economy.gdpGrowth -= 0.35; s.demographics.business -= 5; })
      ]
    },
    {
      id: 'rupee_selloff', category: 'MONETARY POLICY', advisor: 'Finance Secretary',
      weight: (s) => (s.economy.rupee > 87 || s.economy.forex < 580 ? 2.4 : 0.8),
      title: 'Strong US Dollar Triggers Emerging Market Currency Selloff',
      desc: 'After a surprise Federal Reserve rate hold, capital is fleeing emerging markets. The rupee has breached key psychological resistance.',
      choices: [
        ch('Coordinate Heavy RBI Dollar Intervention', 'Deploy $18B in forex reserves to crush speculative shorts.', ['Rupee Stabilized', 'Forex ↓↓', 'Business ↑'], (s) => { s.economy.forex -= 18; s.economy.rupee -= 1.8; s.demographics.business += 4; }),
        ch('Raise Interest Rates & NRI Deposit Yields', 'Attract foreign inflows at the cost of slower credit growth.', ['Forex ↑', 'Inflation ↓', 'GDP ↓'], (s) => { s.economy.forex += 12; s.economy.inflation -= 0.4; s.economy.gdpGrowth -= 0.3; s.demographics.urban -= 3; }),
        ch('Allow Controlled Depreciation to Aid Exporters', 'Preserve reserves and boost IT/pharma export competitiveness.', ['Forex Safe', 'Exports ↑', 'Inflation ↑'], (s) => { s.economy.rupee += 1.6; s.economy.gdpGrowth += 0.2; s.economy.inflation += 0.45; })
      ]
    },
    {
      id: 'tariff_war', category: 'GLOBAL TRADE', advisor: 'Foreign Secretary',
      weight: () => 1.2,
      title: 'Trans-Atlantic Tariff Wall Threatens Indian Steel & Pharma',
      desc: 'New carbon border levies in Europe and reciprocal US tariff proposals threaten $22B in Indian manufacturing exports.',
      choices: [
        ch('Negotiate Sectoral Carve-Outs via High-Level Talks', 'Offer selective tariff reductions on tech & bourbon for exemptions.', ['US/EU Rel ↑', 'Trade Safe', 'Pol Cap ↓'], (s) => { s.diplomacy.nations.us.relation += 7; s.diplomacy.nations.eu.relation += 6; s.parliament.politicalCapital -= 6; s.economy.gdpGrowth += 0.15; }),
        ch('Impose Calibrated Retaliatory Tariffs', 'Signal resolve and rally domestic industrial lobbies.', ['Business ↑', 'US/EU Rel ↓', 'Influence ↑'], (s) => { s.demographics.business += 5; s.diplomacy.nations.us.relation -= 10; s.diplomacy.nations.eu.relation -= 8; s.diplomacy.influence += 3; }),
        ch('Pivot Export Incentives Toward ASEAN, Africa & Gulf', 'Diversify trade lanes through Rupee trade settlement.', ['ASEAN/Gulf ↑', 'Forex ↑', 'Deficit Small ↑'], (s) => { s.diplomacy.nations.asean.relation += 8; s.diplomacy.nations.gulf.relation += 7; s.economy.forex += 10; s.economy.deficit += 0.25; })
      ]
    },
    {
      id: 'startup_winter', category: 'INNOVATION', advisor: 'Finance Secretary',
      weight: () => 1.0,
      title: 'Tech Layoffs & Venture Capital Slowdown Hit Bengaluru-NCR',
      desc: 'Global VC funding has contracted, triggering layoffs across mid-stage tech startups and dampening youth job sentiment.',
      choices: [
        ch('Launch ₹25,000 Cr Deep-Tech Fund of Funds', 'Co-invest sovereign patient capital into AI, robotics, and defence tech.', ['Youth ↑↑', 'GDP ↑', 'Deficit ↑'], (s) => { s.demographics.youth += 9; s.economy.gdpGrowth += 0.25; s.economy.deficit += 0.35; s.home.cyber += 3; }),
        ch('Abolish Angel Tax Frictions & Ease ESOP Rules', 'Reform startup taxation with minimal direct fiscal drain.', ['Business ↑', 'Youth ↑', 'Revenue Small ↓'], (s) => { s.demographics.business += 7; s.demographics.youth += 6; s.economy.deficit += 0.15; }),
        ch('Expand National Skill & AI Reskilling Vouchers', 'Help displaced engineers transition into GCC and semiconductor roles.', ['Unemployment ↓', 'Youth ↑', 'Urban ↑'], (s) => { s.economy.unemployment -= 0.45; s.demographics.youth += 5; s.demographics.urban += 3; s.economy.deficit += 0.2; })
      ]
    },
    {
      id: 'onion_tomato_spike', category: 'COST OF LIVING', advisor: 'Cabinet Secretary',
      weight: (s) => (s.economy.inflation > 5.4 ? 2.2 : 1.0),
      title: 'Unseasonal Rains Double Vegetable & Pulse Prices',
      desc: 'Flash floods in key horticulture belts have driven retail food inflation above 9%, dominating prime-time news debates.',
      choices: [
        ch('Deploy Mobile Subsidized Ration Vans in Cities', 'Immediate optical and practical relief for urban households.', ['Urban ↑', 'Inflation ↓', 'Deficit Small ↑'], (s) => { s.demographics.urban += 6; s.economy.inflation -= 0.35; s.economy.deficit += 0.2; }),
        ch('Open Duty-Free Pulse Imports & Crack Down on Hoarders', 'Use Essential Commodities enforcement and rapid imports.', ['Inflation ↓↓', 'Business ↓', 'Forex Small ↓'], (s) => { s.economy.inflation -= 0.65; s.demographics.business -= 4; s.economy.forex -= 4; }),
        ch('Invest in Cold-Chain & Farmer Cooperatives', 'Slower relief today, stronger price stability tomorrow.', ['Rural ↑', 'Urban ↓', 'Long-Term Inflation ↓'], (s) => { s.demographics.rural += 6; s.demographics.urban -= 4; s.modifiers.inflation -= 0.15; s.economy.deficit += 0.25; })
      ]
    },
    {
      id: 'fdi_mega_offer', category: 'INVESTMENT', advisor: 'Finance Secretary',
      weight: () => 1.1,
      title: 'Global EV & Battery Consortium Eyes $14B Indian Gigafactory',
      desc: 'A multinational EV alliance wants to build a flagship battery and export plant in India, contingent on lower import tariffs for initial test fleets.',
      choices: [
        ch('Grant Phased Tariff Concession Tied to 60% Localization', 'Secure the investment while protecting domestic auto suppliers.', ['GDP ↑', 'Forex ↑', 'Youth ↑'], (s) => { s.economy.gdpGrowth += 0.35; s.economy.forex += 16; s.demographics.youth += 5; s.demographics.business += 4; }),
        ch('Insist on Zero Tariff Exceptions — Make in India First', 'Protect incumbent Indian automakers; risk losing half the deal.', ['Domestic Business ↑', 'Forex Neutral', 'Pol Cap ↑'], (s) => { s.demographics.business += 6; s.parliament.politicalCapital += 4; s.economy.gdpGrowth += 0.08; }),
        ch('Offer State Power Subsidies & Fast-Track Port Access', 'Sweeten the deal with infrastructure rather than tariff cuts.', ['GDP ↑↑', 'Deficit ↑', 'Influence ↑'], (s) => { s.economy.gdpGrowth += 0.4; s.economy.deficit += 0.35; s.diplomacy.influence += 3; })
      ]
    },
    {
      id: 'nbfc_liquidity_scare', category: 'BANKING', advisor: 'Finance Secretary',
      weight: () => 0.9,
      title: 'Mid-Tier Shadow Bank Liquidity Crunch Rattles Credit',
      desc: 'Two major non-banking lenders face rollover stress after aggressive micro-lending. Small businesses fear a credit freeze.',
      choices: [
        ch('Open Targeted RBI Liquidity Window for Sound NBFCs', 'Contain contagion without bailing out reckless promoters.', ['Stability ↑', 'Business ↑', 'Inflation Small ↑'], (s) => { s.home.stability += 5; s.demographics.business += 5; s.economy.inflation += 0.2; }),
        ch('Force Merger Under Public Sector Bank Oversight', 'Protect retail depositors decisively; adds fiscal liability.', ['Urban ↑', 'Deficit ↑', 'Stability ↑'], (s) => { s.demographics.urban += 5; s.economy.deficit += 0.45; s.home.stability += 6; }),
        ch('Let Insolvency Code (IBC) Run Strictly', 'Preserve moral hazard discipline; short-term credit tightens.', ['Credit Credibility ↑', 'GDP ↓', 'Business ↓'], (s) => { s.economy.gdpGrowth -= 0.3; s.demographics.business -= 4; s.economy.debt -= 0.4; })
      ]
    },

    // --- DEFENCE & NATIONAL SECURITY (11-19) ---
    {
      id: 'lac_patrol_clash', category: 'NATIONAL SECURITY', advisor: 'National Security Advisor',
      weight: (s) => (s.defence.sectors.northern_border.readiness < 72 || s.diplomacy.nations.china.relation < -30 ? 2.6 : 1.1),
      title: 'Forward Patrol Standoff in Eastern Ladakh & Arunachal',
      desc: 'Satellite imagery confirms PLA mechanized elements reinforcing two high-altitude ridges along the LAC. Northern Command requests clear Rules of Engagement.',
      choices: [
        ch('Authorize Mirror Deployment & Tactical Mirror-Hold', 'Match troop levels rapidly and open military hotline talks.', ['Deterrence ↑', 'Deficit ↑', 'Delayed Talks'], (s) => { s.defence.sectors.northern_border.readiness += 6; s.defence.sectors.northern_border.tension += 8; s.economy.deficit += 0.35; s.demographics.urban += 4; queueDelayed(s, 3, 'followup_lac_talks'); }),
        ch('Activate High-Alert Air Cover & Quad Intel Sharing', 'Demonstrate overwhelming escalation dominance with partner intel.', ['Security ↑↑', 'US/Japan ↑', 'China Rel ↓↓'], (s) => { s.defence.branches.airforce.readiness += 4; s.defence.sectors.northern_border.tension += 12; s.diplomacy.nations.us.relation += 8; s.diplomacy.nations.china.relation -= 15; queueDelayed(s, 4, 'followup_lac_talks'); }),
        ch('Pursue Quiet Back-Channel De-Escalation First', 'Avoid escalation while keeping forces on defensive alert.', ['Deficit Safe', 'China Rel Mild ↑', 'Approval Risk'], (s) => { s.defence.sectors.northern_border.tension -= 6; s.diplomacy.nations.china.relation += 5; s.demographics.urban -= 5; s.parliament.coalitionStability -= 4; })
      ]
    },
    {
      id: 'western_drone_incursion', category: 'BORDER SECURITY', advisor: 'National Security Advisor',
      weight: (s) => (s.defence.sectors.western_border.readiness < 72 ? 2.4 : 1.0),
      title: 'Swarm Drone Infiltration Along Western Frontier',
      desc: 'BSF and Army radars detected coordinated low-altitude quadcopters dropping arms and narcotics across Punjab and Jammu sectors.',
      choices: [
        ch('Deploy Indigenous Anti-Drone Laser & Radar Grid', 'Fast-track DRDO counter-UAS towers along the entire LoC/IB.', ['Western Ready ↑↑', 'Deficit ↑', 'Stability ↑'], (s) => { s.defence.sectors.western_border.readiness += 9; s.defence.sectors.western_border.tension -= 8; s.economy.deficit += 0.3; s.home.stability += 4; }),
        ch('Authorize Precision Retaliatory Strike on Launch Pads', 'Impose immediate kinetic costs; raises cross-border escalation risk.', ['Deterrence ↑↑', 'Approval ↑', 'Tension ↑'], (s) => { s.defence.sectors.western_border.tension += 14; s.demographics.urban += 6; s.demographics.rural += 4; s.diplomacy.influence += 2; }),
        ch('Joint Intelligence Sweep & Diplomatic Dossier at UN/FATF', 'Dismantle domestic networks and rally global pressure.', ['Stability ↑', 'Influence ↑', 'Low Cost'], (s) => { s.home.stability += 6; s.diplomacy.influence += 5; s.defence.sectors.western_border.tension -= 4; })
      ]
    },
    {
      id: 'ior_chokepoint', category: 'MARITIME SECURITY', advisor: 'National Security Advisor',
      weight: (s) => (s.defence.sectors.indian_ocean.readiness < 72 ? 2.2 : 1.0),
      title: 'Foreign Research & Dual-Use Vessel Enters Indian Ocean',
      desc: 'A foreign ballistic-missile tracking vessel has docked at a neighboring Indian Ocean port ahead of an upcoming DRDO missile test.',
      choices: [
        ch('Shadow Continuously with P-8I & Stealth Destroyers', 'Assert maritime domain awareness without violating international law.', ['IOR Ready ↑', 'Navy ↑', 'Influence ↑'], (s) => { s.defence.sectors.indian_ocean.readiness += 7; s.defence.branches.navy.readiness += 4; s.diplomacy.influence += 4; }),
        ch('Issue Demarche & Offer Port Infrastructure Credit to Neighbor', 'Counter strategic debt-traps with economic diplomacy.', ['South Asia Rel ↑', 'Forex ↓', 'IOR Tension ↓'], (s) => { s.diplomacy.nations.south_asia.relation += 10; s.economy.forex -= 6; s.defence.sectors.indian_ocean.tension -= 9; }),
        ch('Accelerate Andaman Tri-Service Airbase Expansion', 'Build permanent strategic leverage over Malacca approaches.', ['IOR Ready ↑↑', 'Deficit ↑', 'China Rel ↓'], (s) => { s.defence.sectors.indian_ocean.readiness += 10; s.economy.deficit += 0.35; s.diplomacy.nations.china.relation -= 7; })
      ]
    },
    {
      id: 'power_grid_cyberattack', category: 'CYBER DEFENCE', advisor: 'National Security Advisor',
      weight: (s) => (s.home.cyber < 68 ? 2.4 : 1.0),
      title: 'Zero-Day Malware Targets Western Regional Power Load Dispatch',
      desc: 'CERT-In intercepted suspicious telemetry inside Maharashtra and Gujarat grid substations. A full blackout could paralyze financial markets.',
      choices: [
        ch('Execute Controlled Isolation & National Cyber Shield', 'Brief localized rolling brownouts to purge malware cleanly.', ['Cyber ↑', 'Stability Safe', 'Delayed Trace'], (s) => { s.home.cyber += 6; s.defence.sectors.cyber_space.readiness += 5; s.demographics.urban -= 2; queueDelayed(s, 3, 'followup_cyber_attribution'); }),
        ch('Bring In Private Indian Cyber Firms & Global Threat Intel', 'Rapid containment and public-private SOC overhaul.', ['Cyber ↑↑', 'Business ↑', 'Cost Small'], (s) => { s.home.cyber += 9; s.demographics.business += 4; s.economy.deficit += 0.2; queueDelayed(s, 3, 'followup_cyber_attribution'); }),
        ch('Keep Grid Live Under Manual Override to Avoid Panic', 'Avoid market jitters, risking deeper lateral infection.', ['Markets Calm', 'Cyber Risk', 'Mixed Outcome'], (s) => { if (s.home.cyber > 66) { s.home.cyber += 2; } else { s.home.stability -= 7; s.economy.gdpGrowth -= 0.2; s.demographics.urban -= 5; } })
      ]
    },
    {
      id: 'red_sea_piracy', category: 'MARITIME TRADE', advisor: 'National Security Advisor',
      weight: () => 1.1,
      title: 'Indian-Crewed Merchant Tankers Attacked in Arabian Sea',
      desc: 'Drone and pirate skiff attacks off the Gulf of Aden threaten Indian exports to Europe and energy deliveries.',
      choices: [
        ch('Deploy Naval Escort Task Force & MARCOS Commandos', 'Establish visible Indian Navy net-security provider role.', ['Influence ↑↑', 'Navy Ready ↑', 'Forex Safe'], (s) => { s.diplomacy.influence += 7; s.defence.branches.navy.readiness += 5; s.defence.sectors.indian_ocean.readiness += 6; s.economy.deficit += 0.2; }),
        ch('Join Multilateral Maritime Coalition Patrols', 'Share escort burden with US, EU, and Gulf navies.', ['US/EU/Gulf ↑', 'Autonomy Small ↓'], (s) => { s.diplomacy.nations.us.relation += 6; s.diplomacy.nations.eu.relation += 6; s.diplomacy.nations.gulf.relation += 6; s.diplomacy.autonomy -= 3; }),
        ch('Subsidize Rerouting Around Cape of Good Hope', 'Avoid naval risk; shipping times and import prices rise.', ['Navy Safe', 'Inflation ↑', 'Deficit ↑'], (s) => { s.economy.inflation += 0.35; s.economy.deficit += 0.3; })
      ]
    },
    {
      id: 'defence_export_order', category: 'DEFENCE INDUSTRY', advisor: 'National Security Advisor',
      weight: () => 1.1,
      title: 'ASEAN & Gulf Partners Bid for BrahMos & Pinaka Systems',
      desc: 'Two friendly nations want to purchase $2.4B in Indian missiles and artillery rockets, establishing India as a tier-one arms exporter.',
      choices: [
        ch('Approve Full Export + Sovereign Credit Line', 'Boost indigenous defence ecosystem and Indo-Pacific ties.', ['Forex ↑', 'ASEAN/Gulf ↑', 'GDP ↑'], (s) => { s.economy.forex += 14; s.economy.gdpGrowth += 0.18; s.diplomacy.nations.asean.relation += 10; s.diplomacy.nations.gulf.relation += 6; s.defence.indigenousRatio += 3; }),
        ch('Approve Non-Lethal Radars & Patrol Craft Only', 'Avoid provoking regional adversaries while growing exports.', ['China Rel Neutral', 'Forex Small ↑', 'Influence ↑'], (s) => { s.economy.forex += 6; s.diplomacy.influence += 3; }),
        ch('Prioritize Indian Armed Forces Stockpiles First', 'Divert production lines to domestic border readiness.', ['Army/Navy Ready ↑', 'ASEAN Rel Small ↓'], (s) => { s.defence.branches.army.modernization += 5; s.defence.branches.navy.modernization += 4; s.diplomacy.nations.asean.relation -= 4; })
      ]
    },
    {
      id: 'asat_space_debris', category: 'SPACE SECURITY', advisor: 'Principal Scientific Adviser',
      weight: () => 0.9,
      title: 'Adversary Satellite Executes Close Approach Near NavIC Craft',
      desc: 'ISRO space situational awareness tracked an unannounced rendezvous maneuver near an Indian communications satellite.',
      choices: [
        ch('Execute Evasive Burn & Launch Rapid-Replenishment Cubesats', 'Demonstrate resilient space architecture without debris.', ['Cyber/Space ↑↑', 'Influence ↑', 'Deficit Small ↑'], (s) => { s.defence.sectors.cyber_space.readiness += 9; s.diplomacy.influence += 5; s.economy.deficit += 0.2; }),
        ch('Issue Public Warning & Propose UN Space Norms', 'Expose grey-zone tactics diplomatically.', ['Influence ↑', 'US/Japan Rel ↑'], (s) => { s.diplomacy.influence += 6; s.diplomacy.nations.us.relation += 5; s.diplomacy.nations.japan.relation += 5; }),
        ch('Fund Classified Orbital Inspector Program', 'Build reciprocal co-orbital deterrence quietly.', ['Cyber/Space ↑↑', 'Autonomy ↑', 'Deficit ↑'], (s) => { s.defence.sectors.cyber_space.readiness += 11; s.diplomacy.autonomy += 4; s.economy.deficit += 0.35; })
      ]
    },
    {
      id: 'ammo_shortage_audit', category: 'DEFENCE LOGISTICS', advisor: 'National Security Advisor',
      weight: (s) => (s.budget.defence < 16 ? 2.5 : 0.8),
      title: 'CAG Audit Flags Low War-Wastage Reserve Stocks',
      desc: 'A classified readiness review warns that artillery shell and precision-munition stockpiles fall short of 40-day high-intensity war norms.',
      choices: [
        ch('Authorize Emergency Private-Sector Munitions Contracts', 'Open full-shift Indian private factories to refill depots.', ['Army/IAF Ready ↑↑', 'GDP ↑', 'Deficit ↑'], (s) => { s.defence.branches.army.readiness += 8; s.defence.branches.airforce.readiness += 6; s.economy.deficit += 0.45; s.economy.gdpGrowth += 0.1; }),
        ch('Fast-Track Urgent Foreign Replenishment', 'Restock within 60 days using forex reserves.', ['Readiness ↑↑', 'Forex ↓'], (s) => { s.defence.branches.army.readiness += 9; s.economy.forex -= 12; }),
        ch('Phase Replenishment Over Next Two Budgets', 'Protect fiscal deficit; readiness remains exposed.', ['Deficit Safe', 'Security Risk'], (s) => { s.defence.branches.army.readiness -= 3; s.defence.sectors.northern_border.tension += 5; })
      ]
    },
    {
      id: 'nuclear_triad_patrol', category: 'STRATEGIC DETERRENCE', advisor: 'National Security Advisor',
      weight: () => 0.9,
      title: 'Next-Gen SSBN Submarine Completes Sea Trials',
      desc: 'India’s newest nuclear-powered ballistic missile submarine is ready for induction into the Strategic Forces Command.',
      choices: [
        ch('Commission with Full Deterrence Parade & No-First-Use Affirmation', 'Project calm, credible second-strike stability globally.', ['Security ↑', 'Influence ↑', 'Approval ↑'], (s) => { s.defence.branches.navy.modernization += 7; s.defence.sectors.indian_ocean.readiness += 6; s.diplomacy.influence += 4; s.demographics.urban += 4; }),
        ch('Induct Quietly Under Strict Operational Secrecy', 'Maximize strategic ambiguity and avoid arms-race headlines.', ['Navy Ready ↑', 'Autonomy ↑', 'Neighbors Calm'], (s) => { s.defence.branches.navy.readiness += 7; s.diplomacy.autonomy += 4; }),
        ch('Pair Induction with Regional Maritime Confidence Talks', 'Balance hard deterrence with diplomatic reassurance.', ['Influence ↑↑', 'ASEAN/South Asia ↑'], (s) => { s.diplomacy.influence += 6; s.diplomacy.nations.asean.relation += 6; s.diplomacy.nations.south_asia.relation += 5; })
      ]
    },

    // --- DIPLOMACY & GEOPOLITICS (20-27) ---
    {
      id: 'global_south_summit', category: 'DIPLOMACY', advisor: 'Foreign Secretary',
      weight: () => 1.2,
      title: 'New Delhi Invited to Host Global South & G20+ Conclave',
      desc: 'Over 45 developing nations want India to lead a joint declaration on climate finance, debt restructuring, and digital public infrastructure.',
      choices: [
        ch('Host Flagship Summit & Pledge $1B DPI Grant', 'Cement India as the bridge between the West and Global South.', ['Influence ↑↑', 'Autonomy ↑', 'Forex Small ↓'], (s) => { s.diplomacy.influence += 9; s.diplomacy.autonomy += 6; s.economy.forex -= 5; s.demographics.urban += 4; }),
        ch('Focus Summit on Clean Energy & Critical Minerals Access', 'Tie diplomacy directly to Indian industrial supply chains.', ['GDP ↑', 'Influence ↑', 'ASEAN/Gulf ↑'], (s) => { s.economy.gdpGrowth += 0.2; s.diplomacy.influence += 5; s.diplomacy.nations.asean.relation += 6; s.diplomacy.nations.gulf.relation += 6; }),
        ch('Keep Representation Lean to Focus on Domestic Economy', 'Save diplomatic bandwidth and treasury funds.', ['Deficit Safe', 'Influence Small ↓'], (s) => { s.diplomacy.influence -= 3; s.parliament.politicalCapital += 3; })
      ]
    },
    {
      id: 'us_russia_sanctions_bind', category: 'STRATEGIC AUTONOMY', advisor: 'Foreign Secretary',
      weight: () => 1.3,
      title: 'Western Secondary Sanctions Threaten Russian Defence Spares',
      desc: 'Washington warns that new payment sanctions could complicate India’s maintenance of legacy Sukhoi and submarine fleets.',
      choices: [
        ch('Negotiate Quiet CAATSA Waiver While Diversifying Slowly', 'Balance both capitals through sustained diplomatic legwork.', ['Autonomy ↑', 'US/RU Stable', 'Pol Cap ↓'], (s) => { s.diplomacy.autonomy += 7; s.parliament.politicalCapital -= 8; s.diplomacy.nations.us.relation += 3; s.diplomacy.nations.russia.relation += 3; }),
        ch('Defy Pressure & Deepen Rupee-Ruble Joint Production', 'Secure immediate defence spares; strains Western tech transfers.', ['Russia ↑↑', 'IAF Ready ↑', 'US/EU ↓↓'], (s) => { s.diplomacy.nations.russia.relation += 14; s.defence.branches.airforce.readiness += 6; s.diplomacy.nations.us.relation -= 14; s.diplomacy.nations.eu.relation -= 9; }),
        ch('Accelerate Pivot to US-EU-Indigenous Platforms', 'Win Western jet-engine tech transfers; short-term spares dip.', ['US/EU ↑↑', 'Russia ↓↓', 'Mod ↑'], (s) => { s.diplomacy.nations.us.relation += 14; s.diplomacy.nations.eu.relation += 10; s.diplomacy.nations.russia.relation -= 16; s.defence.branches.airforce.modernization += 7; s.defence.branches.airforce.readiness -= 4; })
      ]
    },
    {
      id: 'eu_fta_endgame', category: 'TRADE DIPLOMACY', advisor: 'Foreign Secretary',
      weight: () => 1.1,
      title: 'India–EU Free Trade Negotiations Hit Final Impasse',
      desc: 'Brussels insists on lower tariffs on European automobiles and wines; New Delhi wants freer mobility for Indian IT engineers and pharma approvals.',
      choices: [
        ch('Sign Balanced Compromise with Phased Auto Quotas', 'Unlock $40B in bilateral trade growth and green tech investment.', ['EU Rel ↑↑', 'GDP ↑', 'Business Mixed'], (s) => { s.diplomacy.nations.eu.relation += 15; s.diplomacy.nations.eu.trade += 22; s.economy.gdpGrowth += 0.3; s.demographics.youth += 5; s.demographics.business -= 2; }),
        ch('Hold Firm on Services Mobility & Carbon Tax Relief', 'Delay signature to extract stronger terms for Indian exporters.', ['Autonomy ↑', 'Business ↑', 'EU Rel ↓'], (s) => { s.diplomacy.autonomy += 4; s.demographics.business += 5; s.diplomacy.nations.eu.relation -= 6; }),
        ch('Sign Early-Harvest Tech & Pharma Pact First', 'Lock quick wins without touching sensitive auto/dairy lines.', ['EU Rel ↑', 'GDP Small ↑', 'No Backlash'], (s) => { s.diplomacy.nations.eu.relation += 8; s.diplomacy.nations.eu.trade += 10; s.economy.gdpGrowth += 0.12; })
      ]
    },
    {
      id: 'neighbor_debt_crisis', category: 'NEIGHBOURHOOD FIRST', advisor: 'Foreign Secretary',
      weight: () => 1.2,
      title: 'South Asian Neighbor Faces Sovereign Forex Collapse',
      desc: 'A neighboring capital is days away from fuel blackouts and debt default. Rival powers are offering high-interest loans tied to port leases.',
      choices: [
        ch('Extend $3B Currency Swap & Emergency Fuel Line', 'Stabilize the neighborhood and block rival strategic footholds.', ['South Asia ↑↑', 'Influence ↑', 'Forex ↓'], (s) => { s.diplomacy.nations.south_asia.relation += 18; s.diplomacy.influence += 6; s.economy.forex -= 10; s.defence.sectors.indian_ocean.tension -= 6; }),
        ch('Coordinate Joint Rescue Package with IMF & Japan', 'Share financial burden while anchoring Indo-Pacific leverage.', ['South Asia ↑', 'Japan ↑', 'Forex Small ↓'], (s) => { s.diplomacy.nations.south_asia.relation += 10; s.diplomacy.nations.japan.relation += 7; s.economy.forex -= 4; }),
        ch('Provide Humanitarian Medicine Only', 'Protect Indian taxpayers; rival port influence expands.', ['Forex Safe', 'IOR Tension ↑', 'South Asia ↓'], (s) => { s.defence.sectors.indian_ocean.tension += 10; s.diplomacy.nations.south_asia.relation -= 10; })
      ]
    },
    {
      id: 'imec_corridor', category: 'GEOECONOMICS', advisor: 'Foreign Secretary',
      weight: () => 1.0,
      title: 'India–Middle East–Europe Corridor (IMEC) Financing Summit',
      desc: 'Gulf sovereign funds and European banks seek India’s anchor commitment to build rail-port digital links from Mundra/Mumbai to Haifa and Piraeus.',
      choices: [
        ch('Commit Major Anchor Financing & Digital Fibre Backbone', 'Position India as Eurasia’s premier maritime-rail hub.', ['Gulf/EU/US ↑', 'GDP ↑', 'Deficit Small ↑'], (s) => { s.diplomacy.nations.gulf.relation += 10; s.diplomacy.nations.eu.relation += 9; s.diplomacy.nations.us.relation += 7; s.economy.gdpGrowth += 0.25; s.economy.deficit += 0.3; }),
        ch('Use Private Indian Port Conglomerates with Sovereign Guarantees', 'Limit budget impact while advancing strategic connectivity.', ['Business ↑', 'Gulf ↑', 'Influence ↑'], (s) => { s.demographics.business += 6; s.diplomacy.nations.gulf.relation += 7; s.diplomacy.influence += 5; }),
        ch('Defer Commitment Until Regional Security Stabilizes', 'Avoid stranded capital; slows geopolitical momentum.', ['Deficit Safe', 'Influence ↓'], (s) => { s.diplomacy.influence -= 3; })
      ]
    },
    {
      id: 'japan_shinkansen_tech', category: 'STRATEGIC TECH', advisor: 'Foreign Secretary',
      weight: () => 1.0,
      title: 'Tokyo Offers Next-Gen Solid-State Battery & Rail Co-Development',
      desc: 'Japan proposes a $10B concessional yen loan and joint R&D hub in India for EV batteries and next-gen rail signaling.',
      choices: [
        ch('Accept Full Package & Co-Locate R&D at IITs', 'Supercharge green manufacturing and Tokyo alignment.', ['Japan ↑↑', 'GDP ↑', 'Youth ↑'], (s) => { s.diplomacy.nations.japan.relation += 14; s.economy.gdpGrowth += 0.25; s.demographics.youth += 6; s.modifiers.projectSpeed += 0.08; }),
        ch('Negotiate Greater Technology Transfer for Indian PSUs', 'Slightly slower rollout, deeper indigenous IP ownership.', ['Japan ↑', 'Autonomy ↑', 'Mod ↑'], (s) => { s.diplomacy.nations.japan.relation += 8; s.diplomacy.autonomy += 4; s.home.cyber += 3; }),
        ch('Limit Loan Exposure to Keep Sovereign Debt Low', 'Take only the R&D exchange without sovereign yen debt.', ['Debt Safe', 'Japan Small ↑'], (s) => { s.diplomacy.nations.japan.relation += 4; })
      ]
    },
    {
      id: 'diaspora_crisis', category: 'CONSULAR OPS', advisor: 'Foreign Secretary',
      weight: () => 0.9,
      title: 'Regional Conflict Strands 18,000 Indian Citizens Abroad',
      desc: 'Sudden fighting near a major transit hub has closed civilian airspace. Families across Kerala, UP, and Punjab demand an immediate rescue.',
      choices: [
        ch('Launch Operation Kaveri-II with IAF C-17s & Naval Ships', 'Rapid military-civilian evacuation; iconic national unity boost.', ['Approval ↑↑', 'Influence ↑', 'Deficit Small ↑'], (s) => { s.demographics.urban += 7; s.demographics.rural += 6; s.diplomacy.influence += 6; s.economy.deficit += 0.2; }),
        ch('Charter Commercial Airbridges via Gulf Hubs', 'Safe, steady extraction with strong Gulf coordination.', ['Gulf ↑', 'Approval ↑', 'Low Military Strain'], (s) => { s.diplomacy.nations.gulf.relation += 6; s.demographics.urban += 4; s.economy.deficit += 0.12; }),
        ch('Coordinate Joint Evacuation Through UN & Partner Embassies', 'Lower cost, but slower media optics back home.', ['Deficit Safe', 'Approval ↓'], (s) => { s.demographics.urban -= 4; s.demographics.rural -= 3; })
      ]
    },
    {
      id: 'brics_currency_proposal', category: 'GEOPOLITICS', advisor: 'Foreign Secretary',
      weight: () => 1.0,
      title: 'BRICS+ Partners Push Proposal for Common Settlement Currency',
      desc: 'Beijing and Moscow advocate an alternative trade settlement currency. Washington warns any de-dollarization bloc could trigger steep tariffs.',
      choices: [
        ch('Champion Bilateral Local-Currency (Rupee) Trade Instead', 'Classic Indian strategic autonomy—expand INR without alienating the US.', ['Autonomy ↑↑', 'Influence ↑', 'Balanced Ties'], (s) => { s.diplomacy.autonomy += 9; s.diplomacy.influence += 5; s.diplomacy.nations.us.relation += 3; s.diplomacy.nations.russia.relation += 3; }),
        ch('Back the Multilateral Clearing Mechanism', 'Deepens Eurasian ties; provokes sharp US market jitters.', ['Russia/China ↑', 'US ↓↓', 'Forex Risk'], (s) => { s.diplomacy.nations.russia.relation += 10; s.diplomacy.nations.china.relation += 8; s.diplomacy.nations.us.relation -= 15; s.economy.forex -= 8; }),
        ch('Publicly Reject Common Currency & Align with Dollar System', 'Reassures Wall Street; weakens BRICS influence.', ['US/EU ↑', 'Russia/China ↓', 'Forex ↑'], (s) => { s.diplomacy.nations.us.relation += 10; s.diplomacy.nations.eu.relation += 6; s.diplomacy.nations.russia.relation -= 10; s.economy.forex += 8; })
      ]
    },

    // --- DOMESTIC, PARLIAMENT, INFRA & SPACE (28-36) ---
    {
      id: 'coalition_revolt', category: 'PARLIAMENT', advisor: 'Home Secretary',
      weight: (s) => (s.parliament.coalitionStability < 65 || s.parliament.seats < 285 ? 2.6 : 1.0),
      title: 'Key Coalition Ally Threatens Withdrawal Before Budget Vote',
      desc: 'A 16-MP regional ally is angry over central tax devolution and threatens to abstain during a crucial Lok Sabha finance bill division.',
      choices: [
        ch('Promise State Development Package & Back-Channel Summit', 'Calm the revolt immediately; expect them to ask for cash later.', ['Coalition ↑↑', 'Seats Safe', 'Delayed Demand'], (s) => { s.parliament.coalitionStability += 12; s.parliament.politicalCapital -= 6; queueDelayed(s, 4, 'followup_coalition_revolt_truce'); }),
        ch('Invoke Anti-Defection Whip & Court Independent MPs', 'Use parliamentary arithmetic to neutralize leverage.', ['Seats ↑', 'Pol Cap ↓↓', 'Coalition Mixed'], (s) => { s.parliament.seats += 4; s.parliament.politicalCapital -= 14; s.parliament.coalitionStability += 4; }),
        ch('Call Their Bluff & Appeal Directly to Voters', 'High-stakes gamble—if approval is high they blink; if low, seats drop.', ['High Risk/Reward'], (s) => { if (getApproval(s) >= 56) { s.parliament.coalitionStability += 10; s.parliament.politicalCapital += 8; } else { s.parliament.seats -= 11; s.parliament.coalitionStability -= 10; } })
      ]
    },
    {
      id: 'heatwave_emergency', category: 'DISASTER & CLIMATE', advisor: 'Home Secretary',
      weight: () => 1.2,
      title: 'Record 49°C Heatwave Grips Northern & Central Plains',
      desc: 'Peak power demand has smashed all records, threatening coal-plant reserves and hospital ERs across seven states.',
      choices: [
        ch('Invoke Emergency Power Act & Cool-Shelter Grants', 'Mandate 100% plant output, free ORS clinics, and work-hour shifts.', ['Urban/Rural ↑', 'Stability ↑', 'Deficit ↑'], (s) => { s.demographics.urban += 5; s.demographics.rural += 6; s.home.stability += 5; s.economy.deficit += 0.35; }),
        ch('Fast-Track Emergency LNG & Solar Peaking Imports', 'Keep industrial grids running at full tilt.', ['Business ↑', 'GDP Safe', 'Forex ↓'], (s) => { s.demographics.business += 6; s.economy.forex -= 7; s.demographics.urban += 2; }),
        ch('Issue State Advisories & Rely on Existing NDMA Funds', 'Avoid central fiscal overreach; outcome depends on disaster readiness.', ['Deficit Safe', 'Depends on NDMA'], (s) => { if (s.home.disaster >= 70) { s.home.stability += 2; } else { s.demographics.rural -= 6; s.demographics.urban -= 5; s.home.stability -= 5; } })
      ]
    },
    {
      id: 'farmer_march', category: 'DOMESTIC POLITICS', advisor: 'Home Secretary',
      weight: (s) => (s.demographics.rural < 52 ? 2.5 : 0.9),
      title: 'Farmer Unions Announce March Toward Delhi Borders',
      desc: 'Agrarian unions from northern states demand legal MSP guarantees and fertilizer subsidy boosts, threatening highway blockades around NCR.',
      choices: [
        ch('Open Direct Ministerial Talks & Offer Procurement Guarantee Fund', 'Defuse protests peacefully while moderating fiscal exposure.', ['Rural ↑↑', 'Stability ↑', 'Deficit ↑'], (s) => { s.demographics.rural += 10; s.home.stability += 6; s.economy.deficit += 0.55; }),
        ch('Offer Crop-Diversification Cash Bonus for Pulses & Oilseeds', 'Smart structural reform that lowers import bills too.', ['Rural ↑', 'Inflation ↓', 'Forex ↑'], (s) => { s.demographics.rural += 6; s.economy.inflation -= 0.25; s.economy.forex += 5; s.economy.deficit += 0.3; }),
        ch('Enforce Strict NCR Highway Security Cordons', 'Keep supply lines open; risks sharp rural backlash.', ['Business ↑', 'Rural ↓↓', 'Stability ↓'], (s) => { s.demographics.business += 4; s.demographics.rural -= 11; s.home.stability -= 7; })
      ]
    },
    {
      id: 'isro_historic_launch', category: 'SPACE & PRESTIGE', advisor: 'Principal Scientific Adviser',
      weight: () => 1.1,
      title: 'ISRO Prepares Flagship Lunar South Pole Sample-Return Launch',
      desc: 'Sriharikota launchpads are ready, but telemetry shows a 12% cryogenic valve anomaly risk if launched on the tight planetary window.',
      choices: [
        ch('Delay 30 Days for Exhaustive Cryogenic Redundancy Tests', 'Prioritize engineering certainty over media deadlines.', ['High Success', 'Influence ↑', 'Youth ↑'], (s) => { s.diplomacy.influence += 7; s.demographics.youth += 7; s.demographics.urban += 4; }),
        ch('Proceed on Schedule with Dual-Redundancy Telemetry', 'Bold gamble: massive global prestige if it succeeds, sharp sting if not.', ['High Risk/Reward'], (s) => { if (Math.random() > 0.25) { s.diplomacy.influence += 12; s.demographics.youth += 11; s.demographics.urban += 7; s.parliament.politicalCapital += 6; } else { s.diplomacy.influence -= 4; s.demographics.youth -= 4; } }),
        ch('Invite ASEAN & African Partner Payloads on Next Window', 'Turn the mission into a marquee diplomatic showcase.', ['Influence ↑↑', 'ASEAN ↑', 'Youth ↑'], (s) => { s.diplomacy.influence += 9; s.diplomacy.nations.asean.relation += 8; s.demographics.youth += 6; })
      ]
    },
    {
      id: 'rail_safety_incident', category: 'INFRASTRUCTURE', advisor: 'Cabinet Secretary',
      weight: () => 1.0,
      title: 'Major Freight-Passenger Rail Collision Sparks Safety Outcry',
      desc: 'A signaling failure on a congested trunk corridor has caused casualties and halted freight traffic across eastern India.',
      choices: [
        ch('Order Full Independent Probe & Nationwide Kavach Rollout', 'Dedicate emergency funds to anti-collision tech across all routes.', ['Urban ↑', 'Stability ↑', 'Deficit ↑'], (s) => { s.demographics.urban += 5; s.home.stability += 6; s.economy.deficit += 0.4; }),
        ch('Replace Railway Board Leadership & Suspend Faulty Contractors', 'Decisive accountability; boosts public confidence quickly.', ['Approval ↑', 'Pol Cap ↓'], (s) => { s.demographics.urban += 4; s.demographics.rural += 3; s.parliament.politicalCapital -= 6; }),
        ch('Compensate Victims & Maintain Existing Modernization Schedule', 'Contains spending, but opposition mounts fierce parliamentary attack.', ['Deficit Safe', 'Approval ↓', 'Coalition ↓'], (s) => { s.demographics.urban -= 6; s.parliament.coalitionStability -= 5; })
      ]
    },
    {
      id: 'youth_exam_leak', category: 'GOVERNANCE', advisor: 'Home Secretary',
      weight: () => 1.1,
      title: 'National Competitive Exam Paper Leak Sparks Campus Protests',
      desc: 'Millions of engineering and civil-service aspirants are protesting across coaching hubs after leaked test papers surfaced online.',
      choices: [
        ch('Cancel Tainted Paper, Enact Strict Anti-Cheating Law & CBI Probe', 'Short-term disruption, restores long-term meritocratic trust.', ['Youth ↑↑', 'Stability ↑', 'Pol Cap Small ↓'], (s) => { s.demographics.youth += 10; s.home.stability += 6; s.parliament.politicalCapital -= 5; }),
        ch('Shift Immediately to Encrypted Computer-Based Testing Centers', 'Modernize testing infrastructure with DPI biometrics.', ['Youth ↑', 'Cyber ↑', 'Deficit Small ↑'], (s) => { s.demographics.youth += 7; s.home.cyber += 4; s.economy.deficit += 0.2; }),
        ch('Retest Only Affected Centers to Save Academic Calendar', 'Faster turnaround, though nationwide anger lingers.', ['Low Cost', 'Youth ↓'], (s) => { s.demographics.youth -= 8; s.home.stability -= 4; })
      ]
    },
    {
      id: 'urban_smog_crisis', category: 'ENVIRONMENT', advisor: 'Cabinet Secretary',
      weight: (s) => (s.month % 12 === 5 || s.month % 12 === 6 ? 2.4 : 0.7), // Oct-Nov
      title: 'Severe Winter Air Quality Emergency Paralyses Indo-Gangetic Cities',
      desc: 'AQI crosses 480 across Delhi-NCR, Kanpur, and Patna, forcing school closures and drawing global media scrutiny.',
      choices: [
        ch('Fund Subsidized Happy-Seeder Machines & Bio-Pellet Buyback', 'Address stubble burning at the source without penalizing farmers.', ['Urban ↑', 'Rural ↑', 'Deficit ↑'], (s) => { s.demographics.urban += 7; s.demographics.rural += 4; s.economy.deficit += 0.3; }),
        ch('Impose Strict Construction & Diesel Freight Curbs', 'Rapid AQI drop, but slows metro economic activity.', ['Urban ↑', 'GDP ↓', 'Business ↓'], (s) => { s.demographics.urban += 5; s.economy.gdpGrowth -= 0.2; s.demographics.business -= 4; }),
        ch('Launch Electric Bus Mega-Tender for 40 Smart Cities', 'Builds clean urban transit and domestic EV demand.', ['Urban ↑', 'Youth ↑', 'Deficit ↑'], (s) => { s.demographics.urban += 6; s.demographics.youth += 5; s.economy.deficit += 0.35; })
      ]
    },
    {
      id: 'cyclone_east_coast', category: 'DISASTER RESPONSE', advisor: 'Home Secretary',
      weight: () => 1.0,
      title: 'Super Cyclone Intensifies Over Bay of Bengal',
      desc: 'IMD forecasts landfall along the Odisha–West Bengal–Andhra coast within 48 hours with 190 km/h gusts.',
      choices: [
        ch('Activate Zero-Casualty Mass Evacuation & Navy Relief Ships', 'Pre-position NDRF battalions and restore grids within 72 hours.', ['Stability ↑↑', 'Approval ↑', 'Deficit Small ↑'], (s) => { s.home.stability += 7; s.demographics.rural += 6; s.demographics.urban += 4; s.economy.deficit += 0.28; }),
        ch('Deploy Underground Power Cabling & Coastal Reconstruction Package', 'Higher spend, permanently lifts disaster readiness.', ['Disaster Prep ↑↑', 'Rural ↑', 'Deficit ↑'], (s) => { s.home.disaster += 10; s.demographics.rural += 7; s.economy.deficit += 0.45; }),
        ch('Coordinate Standard State Relief Funds', 'Rely on existing NDMA readiness levels.', ['Deficit Safe', 'Depends on NDMA'], (s) => { if (s.home.disaster >= 68) { s.demographics.rural += 2; } else { s.demographics.rural -= 6; s.home.stability -= 5; } })
      ]
    },
    {
      id: 'ai_sovereignty_summit', category: 'DEEP TECH', advisor: 'Principal Scientific Adviser',
      weight: () => 1.0,
      title: 'Indian Labs Unveil Open-Source Multilingual Sovereign AI Models',
      desc: 'A consortium of IITs and startups built a 22-language foundational AI model capable of running healthcare, legal, and agri advisories at 1/10th global cost.',
      choices: [
        ch('Fund 25,000-GPU National Compute Grid for Free Startup Access', 'Accelerate AI productivity across governance and startups.', ['Youth ↑↑', 'GDP ↑', 'Influence ↑'], (s) => { s.demographics.youth += 9; s.economy.gdpGrowth += 0.25; s.diplomacy.influence += 6; s.economy.deficit += 0.3; }),
        ch('Integrate Into Bhashini, Rural Telemedicine & Courts', 'Direct citizen impact across rural and urban India.', ['Rural ↑', 'Urban ↑', 'Stability ↑'], (s) => { s.demographics.rural += 6; s.demographics.urban += 6; s.home.stability += 4; s.economy.deficit += 0.2; }),
        ch('Export Sovereign AI Stack to Global South Partners', 'Strengthen geopolitical clout and Indian SaaS revenues.', ['Influence ↑↑', 'Forex ↑', 'Business ↑'], (s) => { s.diplomacy.influence += 8; s.economy.forex += 12; s.demographics.business += 5; })
      ]
    }
  ];

  /* -------------------------- STATE FACTORY ----------------------------- */
  function createInitialState(difficulty = 'normal') {
    const d = DIFFICULTIES[difficulty] || DIFFICULTIES.normal;
    return {
      version: 1,
      difficulty,
      term: 1,
      month: 0, // 0 = May 2026; 60 = Election
      gameOver: false,
      activeTab: 'pmo',
      selectedNation: 'us',
      speed: 0,
      pendingEvent: null,
      delayedQueue: [],
      firedEvents: [],
      rbiRate: 6.25,
      actionCooldowns: {},
      economy: {
        gdp: 4.28,
        gdpGrowth: difficulty === 'crisis' ? 6.0 : difficulty === 'hard' ? 6.4 : 6.8,
        inflation: d.inflation,
        unemployment: 7.2,
        forex: d.forex,
        deficit: d.deficit,
        debt: d.debt,
        rupee: 84.2,
        treasuryCr: 2.4 // Lakh Crore reserve indicator
      },
      budget: {
        defence: 18,
        infra: 24,
        health: 18,
        agri: 19,
        science: 10,
        internal: 11
      },
      policy: {
        gst: 16,
        corporateTax: 22,
        incomeTax: 20,
        importTariffs: 14,
        subsidies: 15
      },
      modifiers: {
        gdpGrowth: 0,
        inflation: 0,
        deficit: 0,
        projectSpeed: 1.0
      },
      defence: {
        indigenousRatio: 62,
        branches: {
          army:     { name: 'Indian Army', share: 48, readiness: 74, modernization: 62 },
          navy:     { name: 'Indian Navy', share: 24, readiness: 76, modernization: 68 },
          airforce: { name: 'Indian Air Force', share: 28, readiness: 71, modernization: 65 }
        },
        sectors: {
          northern_border: { name: 'Northern Border (LAC)', readiness: 73, tension: difficulty === 'crisis' ? 54 : 34 },
          western_border:  { name: 'Western Border (LoC/IB)', readiness: 76, tension: difficulty === 'crisis' ? 48 : 30 },
          indian_ocean:    { name: 'Indian Ocean Maritime Zone', readiness: 75, tension: difficulty === 'crisis' ? 44 : 26 },
          cyber_space:     { name: 'Cyber & Space Command', readiness: 67, tension: 28 }
        },
        activeOrders: []
      },
      diplomacy: {
        influence: 66,
        autonomy: 78,
        nations: {
          us:         { name: 'United States', role: 'Indo-Pacific & Deep Tech Partner', relation: 54, trade: 128, pacts: ['Defence Dialogue'], rivals: ['russia', 'china'], brief: 'Key destination for IT/pharma exports, jet engine co-production, and Quad maritime intel.' },
          russia:     { name: 'Russia', role: 'Legacy Defence & Energy Supplier', relation: 48, trade: 66, pacts: ['Energy Corridor'], rivals: ['us', 'eu'], brief: 'Provides discounted crude oil and legacy defence spares; balancing sanctions pressure is critical.' },
          china:      { name: 'China', role: 'LAC Rival & Supply Chain Giant', relation: -36, trade: 118, pacts: [], rivals: ['us', 'japan'], brief: 'Active Himalayan border friction paired with deep industrial supply chain exposure.' },
          eu:         { name: 'European Union', role: 'Trade, Green Tech & Capital Bloc', relation: 44, trade: 136, pacts: ['Tech Council'], rivals: ['russia'], brief: 'Major FDI source and clean-energy partner; carbon border levies remain a sticking point.' },
          japan:      { name: 'Japan', role: 'Infrastructure & Quad Strategist', relation: 68, trade: 24, pacts: ['Infra Loan Pact'], rivals: ['china'], brief: 'Trusted partner funding high-speed rail, semiconductor ecosystems, and Indo-Pacific deterrence.' },
          gulf:       { name: 'Gulf States', role: 'Energy Security & Diaspora Hub', relation: 62, trade: 162, pacts: ['Energy Corridor'], rivals: [], brief: 'Supplies critical crude/LNG, sovereign wealth capital, and hosts 9 million Indian expatriates.' },
          asean:      { name: 'ASEAN Bloc', role: 'Act East Trade & Maritime Bridge', relation: 50, trade: 124, pacts: ['ASEAN Trade'], rivals: [], brief: 'Gateway to East Asian supply chains and vital partner along the Malacca Strait.' },
          south_asia: { name: 'South Asian Neighbors', role: 'Neighbourhood First Perimeter', relation: 34, trade: 44, pacts: ['Power Grid Link'], rivals: [], brief: 'Economic and political stability across immediate neighbors directly impacts border and IOR security.' }
        }
      },
      parliament: {
        seats: d.seats,
        coalitionStability: d.coalition,
        politicalCapital: 45,
        passedBills: []
      },
      demographics: {
        urban: 56,
        rural: 59,
        youth: 58,
        business: 60
      },
      home: {
        stability: 76,
        cyber: 64,
        disaster: 68
      },
      projects: MEGAPROJECTS_CATALOG.map((p) => ({
        id: p.id,
        status: 'idle', // idle | active | completed
        progress: 0
      })),
      history: {
        gdpGrowth: [difficulty === 'crisis' ? 6.0 : difficulty === 'hard' ? 6.4 : 6.8],
        inflation: [d.inflation],
        approval: [58.0],
        security: [72]
      },
      prevKpis: null,
      memos: [
        { date: 'MAY 2026', from: 'Cabinet Secretary', text: 'Welcome to South Block, Prime Minister. All six ministries are online. Review your Union Budget sliders before advancing your first month.' },
        { date: 'MAY 2026', from: 'Finance Secretary', text: 'Macro baseline is stable. Watch the 100% budget cap—deficit borrowing widens inflation and sovereign debt.' },
        { date: 'MAY 2026', from: 'National Security Advisor', text: 'LAC and Indian Ocean sectors are calm for now. Keep tri-service readiness above 70% to maintain deterrence.' }
      ],
      ticker: [
        'Prime Minister takes oath at Rashtrapati Bhavan; Sensex opens 1.2% higher on policy continuity.',
        'North Block begins consultations on Union Budget allocations for FY 2026–27.',
        'ISRO confirms launch calendar for flagship deep-space and orbital missions.',
        'Integrated Defence Staff reports steady tri-service readiness across northern and maritime commands.'
      ],
      milestones: [
        { date: 'MAY 2026', text: `Assumed office as Prime Minister (${d.label} Mandate, ${d.seats} Lok Sabha seats).` }
      ]
    };
  }

  /* ----------------------- DERIVED CALCULATIONS ------------------------- */
  function getApproval(s) {
    const d = s.demographics;
    return clamp(d.urban * 0.28 + d.rural * 0.34 + d.youth * 0.22 + d.business * 0.16, 5, 95);
  }

  function getSecurityIndex(s) {
    const b = s.defence.branches;
    const sec = s.defence.sectors;
    const avgBranch = (
      (b.army.readiness * 0.6 + b.army.modernization * 0.4) +
      (b.navy.readiness * 0.6 + b.navy.modernization * 0.4) +
      (b.airforce.readiness * 0.6 + b.airforce.modernization * 0.4)
    ) / 3;
    const avgSector = (sec.northern_border.readiness + sec.western_border.readiness + sec.indian_ocean.readiness + sec.cyber_space.readiness) / 4;
    const avgTension = (sec.northern_border.tension + sec.western_border.tension + sec.indian_ocean.tension + sec.cyber_space.tension) / 4;
    return clamp(avgBranch * 0.45 + avgSector * 0.35 + s.home.stability * 0.22 - avgTension * 0.12, 5, 100);
  }

  function getSkirmishRisk(s) {
    const sec = s.defence.sectors;
    const diffMod = DIFFICULTIES[s.difficulty].riskMod;
    const avgReady = (sec.northern_border.readiness + sec.western_border.readiness + sec.indian_ocean.readiness) / 3;
    const avgTens = (sec.northern_border.tension + sec.western_border.tension + sec.indian_ocean.tension) / 3;
    const risk = ((100 - avgReady) * 0.42 + avgTens * 0.48) * diffMod - 18;
    return Math.round(clamp(risk, 4, 92));
  }

  function getBudgetTotal(s) {
    return Object.values(s.budget).reduce((a, b) => a + Number(b || 0), 0);
  }

  function getCreditRating(s) {
    const score = (105 - s.economy.debt) + (7 - s.economy.deficit) * 5 + (s.economy.gdpGrowth - 4) * 3;
    if (score >= 46) return { label: 'A-', cls: 'chip-stable' };
    if (score >= 34) return { label: 'BBB+', cls: 'chip-stable' };
    if (score >= 22) return { label: 'BBB-', cls: 'chip-warn' };
    return { label: 'BB+ (WATCH)', cls: 'chip-danger' };
  }

  function queueDelayed(s, monthsFromNow, delayedId) {
    s.delayedQueue.push({ triggerMonth: s.month + monthsFromNow, id: delayedId });
  }

  function addTicker(s, text) {
    s.ticker.unshift(text);
    if (s.ticker.length > 10) s.ticker.pop();
  }

  function addMemo(s, from, text) {
    s.memos.unshift({ date: formatDate(s.month), from, text });
    if (s.memos.length > 14) s.memos.pop();
  }

  function addMilestone(s, text) {
    s.milestones.push({ date: formatDate(s.month), text });
  }

  /* ----------------------- GLOBAL APP INSTANCE -------------------------- */
  let state = createInitialState('normal');
  let timerId = null;
  let onboardStep = 1;
  let selectedDifficulty = 'normal';

  /* ---------------------- SIMULATION MONTHLY TICK ----------------------- */
  function advanceMonth() {
    if (state.gameOver || state.pendingEvent) return; window.__raisinaInTick = true; setTimeout(() => { window.__raisinaInTick = false; }, 0);
    const _v20T0 = performance.now();
    if (window.RaisinaEngineV20) window.RaisinaEngineV20.beforeTick();

    // Snapshot KPIs for delta arrows
    state.prevKpis = {
      gdpGrowth: state.economy.gdpGrowth,
      deficit: state.economy.deficit,
      approval: getApproval(state),
      security: getSecurityIndex(state),
      influence: state.diplomacy.influence,
      seats: state.parliament.seats
    };

    state.month += 1;
    const diff = DIFFICULTIES[state.difficulty];
    const bud = state.budget;
    const pol = state.policy;
    const econ = state.economy;
    const budTotal = getBudgetTotal(state);
    const overspend = Math.max(0, budTotal - 100);

    // 1. ACTIVE MEGAPROJECTS PROGRESS & COST
    let projectMonthlyCost = 0;
    let infraSpeedBonus = 1 + (bud.infra - 20) * 0.015 + (bud.science - 10) * 0.015;
    state.projects.forEach((pState) => {
      if (pState.status !== 'active') return;
      const spec = MEGAPROJECTS_CATALOG.find((x) => x.id === pState.id);
      if (!spec) return;
      projectMonthlyCost += spec.monthlyCost;
      pState.progress += 1 * clamp(infraSpeedBonus * state.modifiers.projectSpeed, 0.7, 1.8);
      if (pState.progress >= spec.months) {
        pState.progress = spec.months;
        pState.status = 'completed';
        spec.onComplete(state);
        AudioEngine.success();
        addTicker(state, `HISTORIC MILESTONE: "${spec.name}" inaugurated — permanent national gains unlocked!`);
        addMemo(state, 'Cabinet Secretary', `${spec.name} is now operational. All permanent strategic modifiers are active.`);
        addMilestone(state, `Completed Mega-Project: ${spec.name}.`);
        showToast(`Mega-Project Completed: ${spec.name}!`, 'success');
      }
    });

    // 2. ACTIVE INDIGENOUS DEFENCE ORDERS
    for (let i = state.defence.activeOrders.length - 1; i >= 0; i--) {
      const ord = state.defence.activeOrders[i];
      ord.remaining -= 1;
      projectMonthlyCost += ord.monthlyCost || 0.05;
      if (ord.remaining <= 0) {
        const br = state.defence.branches[ord.branch];
        if (br) {
          br.readiness = clamp(br.readiness + ord.ready, 10, 100);
          br.modernization = clamp(br.modernization + ord.mod, 10, 100);
        }
        state.modifiers.gdpGrowth += ord.gdp * 0.25;
        state.defence.indigenousRatio = clamp(state.defence.indigenousRatio + ord.ind, 25, 95);
        addTicker(state, `Atmanirbhar Defence: ${ord.name} inducted into ${br ? br.name : 'service'}.`);
        state.defence.activeOrders.splice(i, 1);
      }
    }

    // 3. MACROECONOMICS & FISCAL SIMULATION
    const taxIndex = (pol.gst - 16) * 0.14 + (pol.corporateTax - 22) * 0.11 + (pol.incomeTax - 20) * 0.09 + (pol.importTariffs - 14) * 0.05;
    const subsidyDrag = (pol.subsidies - 15) * 0.13;
    const targetDeficit = clamp(4.7 + overspend * 0.22 + subsidyDrag + projectMonthlyCost * 1.4 - taxIndex + state.modifiers.deficit, 1.5, 13.5);
    econ.deficit = clamp(econ.deficit + (targetDeficit - econ.deficit) * 0.24 + rnd(-0.08, 0.08), 1.5, 13.5);

    const avgPacts = Object.values(state.diplomacy.nations).reduce((acc, n) => acc + n.pacts.length, 0);
    const rbiGrowthDrag = (state.rbiRate - 6.25) * 0.35;
    const targetGrowth = clamp(
      6.4
      + (bud.infra - 20) * 0.075
      + (bud.science - 10) * 0.055
      + (bud.health - 16) * 0.03
      - (pol.corporateTax - 22) * 0.075
      - (pol.gst - 16) * 0.04
      - (pol.importTariffs - 14) * 0.03
      - Math.max(0, econ.inflation - 6.2) * 0.35
      - Math.max(0, econ.debt - 92) * 0.08
      - rbiGrowthDrag
      + avgPacts * 0.09
      + state.modifiers.gdpGrowth,
      -1.5, 11.5
    );
    econ.gdpGrowth = clamp(econ.gdpGrowth + (targetGrowth - econ.gdpGrowth) * 0.22 + rnd(-0.1, 0.1), -1.5, 11.5);
    econ.gdp = clamp(econ.gdp * (1 + econ.gdpGrowth / 1200), 2.5, 18.0);

    const targetInflation = clamp(
      4.3
      + Math.max(0, econ.deficit - 4.8) * 0.55
      + overspend * 0.09
      + (pol.gst - 16) * 0.09
      + (pol.importTariffs - 14) * 0.05
      - (pol.subsidies - 15) * 0.07
      - (bud.agri - 18) * 0.05
      - (state.rbiRate - 6.25) * 0.55
      + state.modifiers.inflation,
      1.2, 16.5
    );
    econ.inflation = clamp(econ.inflation + (targetInflation - econ.inflation) * 0.24 + rnd(-0.1, 0.1), 1.2, 16.5);

    // Debt, Forex, Rupee, Unemployment
    const debtDelta = (econ.deficit - econ.gdpGrowth * 0.52) / 10.5;
    econ.debt = clamp(econ.debt + debtDelta, 52, 125);

    const tradeScore = Object.values(state.diplomacy.nations).reduce((a, n) => a + n.trade, 0);
    const forexDelta = (tradeScore - 760) * 0.015 + (22 - pol.corporateTax) * 0.15 + (pol.importTariffs - 14) * 0.12 - Math.max(0, econ.deficit - 6) * 1.4 - Math.max(0, econ.inflation - 6.5) * 1.1;
    econ.forex = clamp(econ.forex + forexDelta + rnd(-2, 2.5), 140, 1400);

    const rupeeTarget = clamp(84.2 + (econ.inflation - 4.6) * 1.4 + (econ.deficit - 5.0) * 0.9 - (econ.forex - 650) * 0.015, 72, 118);
    econ.rupee = clamp(econ.rupee + (rupeeTarget - econ.rupee) * 0.2, 72, 118);

    const unempTarget = clamp(7.4 - (econ.gdpGrowth - 6.5) * 0.45 - (bud.infra - 22) * 0.04, 3.2, 15.5);
    econ.unemployment = clamp(econ.unemployment + (unempTarget - econ.unemployment) * 0.18, 3.2, 15.5);

    econ.treasuryCr = clamp(econ.treasuryCr + (5.2 - econ.deficit) * 0.12, -4.0, 14.0);

    // 4. DEFENCE & STRATEGIC SECTORS
    const defBudget = bud.defence;
    Object.values(state.defence.branches).forEach((br) => {
      const effectiveShare = defBudget * (br.share / 100);
      const readyDrift = (effectiveShare - 5.4) * 0.48;
      const modDrift = (effectiveShare - 5.7) * 0.34 + (bud.science - 10) * 0.04;
      br.readiness = clamp(br.readiness + readyDrift, 20, 100);
      br.modernization = clamp(br.modernization + modDrift, 20, 100);
    });

    const b = state.defence.branches;
    const sec = state.defence.sectors;
    sec.northern_border.readiness = clamp(sec.northern_border.readiness + ((b.army.readiness * 0.65 + b.airforce.readiness * 0.35) - sec.northern_border.readiness) * 0.18, 20, 100);
    sec.western_border.readiness = clamp(sec.western_border.readiness + ((b.army.readiness * 0.6 + b.airforce.readiness * 0.4) - sec.western_border.readiness) * 0.18, 20, 100);
    sec.indian_ocean.readiness = clamp(sec.indian_ocean.readiness + ((b.navy.readiness * 0.75 + b.airforce.readiness * 0.25) - sec.indian_ocean.readiness) * 0.18, 20, 100);
    sec.cyber_space.readiness = clamp(sec.cyber_space.readiness + ((state.home.cyber * 0.6 + bud.science * 4.5) - sec.cyber_space.readiness) * 0.12, 20, 100);

    // Tension reacts to readiness and rival relations
    const chinaHostility = Math.max(0, -state.diplomacy.nations.china.relation);
    sec.northern_border.tension = clamp(sec.northern_border.tension + (chinaHostility * 0.04 + (70 - sec.northern_border.readiness) * 0.08 - 1.2) * diff.riskMod, 10, 95);
    sec.western_border.tension = clamp(sec.western_border.tension + ((70 - sec.western_border.readiness) * 0.08 - 0.5) * diff.riskMod, 10, 95);
    sec.indian_ocean.tension = clamp(sec.indian_ocean.tension + ((70 - sec.indian_ocean.readiness) * 0.07 + chinaHostility * 0.02 - 0.7) * diff.riskMod, 10, 95);
    sec.cyber_space.tension = clamp(sec.cyber_space.tension + ((65 - state.home.cyber) * 0.07 - 0.4), 10, 95);

    // 5. DIPLOMACY & GLOBAL INFLUENCE
    const avgRel = Object.values(state.diplomacy.nations).reduce((acc, n) => acc + n.relation, 0) / 8;
    const infTarget = clamp(52 + avgRel * 0.35 + (econ.gdp - 4.0) * 4.2 + (state.diplomacy.autonomy - 65) * 0.22 + avgPacts * 1.4, 15, 100);
    state.diplomacy.influence = clamp(state.diplomacy.influence + (infTarget - state.diplomacy.influence) * 0.15, 15, 100);
    state.diplomacy.autonomy = clamp(state.diplomacy.autonomy + (75 - state.diplomacy.autonomy) * 0.03, 20, 100);

    // 6. HOME AFFAIRS, DEMOGRAPHICS & PARLIAMENT
    state.home.stability = clamp(state.home.stability + (bud.internal - 10) * 0.24 - Math.max(0, econ.inflation - 6.5) * 0.45 + (getApproval(state) - 50) * 0.04, 15, 100);
    state.home.cyber = clamp(state.home.cyber + (bud.science - 9) * 0.15 + (bud.internal - 10) * 0.12 - 0.1, 20, 100);
    state.home.disaster = clamp(state.home.disaster + (bud.internal - 10) * 0.18 + (bud.infra - 22) * 0.06 - 0.12, 20, 100);

    const demo = state.demographics;
    demo.urban = clamp(demo.urban + (5.2 - econ.inflation) * 0.32 - (pol.incomeTax - 20) * 0.12 - (pol.gst - 16) * 0.10 + (bud.health - 17) * 0.12, 8, 95);
    demo.rural = clamp(demo.rural + (bud.agri - 18) * 0.18 + (pol.subsidies - 15) * 0.14 + (5.5 - econ.inflation) * 0.26, 8, 95);
    demo.youth = clamp(demo.youth + (econ.gdpGrowth - 6.2) * 0.35 + (7.5 - econ.unemployment) * 0.25 + (bud.science - 10) * 0.12 + (bud.health - 17) * 0.08, 8, 95);
    demo.business = clamp(demo.business + (23 - pol.corporateTax) * 0.22 + (econ.gdpGrowth - 6.0) * 0.35 + (bud.infra - 22) * 0.14 - Math.max(0, econ.deficit - 6.2) * 0.35, 8, 95);

    const approval = getApproval(state);
    state.parliament.coalitionStability = clamp(
      state.parliament.coalitionStability + (approval - 51) * 0.08 + (state.home.stability - 65) * 0.04,
      10, 100
    );
    const pcGain = clamp(2.5 + (approval - 50) * 0.09 + (state.parliament.coalitionStability - 60) * 0.04, 0.5, 8);
    state.parliament.politicalCapital = clamp(state.parliament.politicalCapital + pcGain, 0, 100);

    // Coalition seat drift if stability gets critically low
    if (state.parliament.coalitionStability < 34 && Math.random() < 0.45) {
      const loss = Math.floor(rnd(3, 8));
      state.parliament.seats = clamp(state.parliament.seats - loss, 210, 420);
      addTicker(state, `PARLIAMENT ALERT: ${loss} coalition MPs cross over amid plunging alliance morale!`);
      showToast(`Coalition defection: -${loss} Lok Sabha seats!`, 'danger');
    }

    // 7. RECORD HISTORY TELEMETRY (Keep last 36 months)
    const secIdx = getSecurityIndex(state);
    state.history.gdpGrowth.push(Number(econ.gdpGrowth.toFixed(2)));
    state.history.inflation.push(Number(econ.inflation.toFixed(2)));
    state.history.approval.push(Number(approval.toFixed(1)));
    state.history.security.push(Math.round(secIdx));
    ['gdpGrowth', 'inflation', 'approval', 'security'].forEach((k) => {
      if (state.history[k].length > 36) state.history[k].shift();
    });

    // Dynamic ambient headline every few months
    if (state.month % 3 === 0) {
      if (econ.gdpGrowth >= 7.2) addTicker(state, `Markets rally as Q-series prints ${econ.gdpGrowth.toFixed(1)}% real GDP growth.`);
      else if (econ.inflation >= 6.4) addTicker(state, `RBI flags elevated ${econ.inflation.toFixed(1)}% CPI print; households feel price squeeze.`);
      else if (secIdx >= 78) addTicker(state, `Joint Chiefs report peak deterrence readiness across Northern and IOR theatres.`);
      else addTicker(state, `Union Cabinet reviews ${formatDate(state.month)} progress; public approval stands at ${approval.toFixed(1)}%.`);
    }

    // Cooldown decrement
    Object.keys(state.actionCooldowns).forEach((k) => {
      if (state.actionCooldowns[k] > 0) state.actionCooldowns[k] -= 1;
    });

    // 8. CHECK GAME OVER CONDITIONS
    if (checkGameOver()) {
      setSpeed(0);
      renderAll();
      return;
    }

    // 9. CHECK 60-MONTH GENERAL ELECTION
    if (state.month >= state.term * 60) {
      setSpeed(0);
      renderAll();
      triggerGeneralElection();
      return;
    }

    // 10. TRIGGER DELAYED OR DYNAMIC CRISIS EVENT
    if (window.RaisinaExpansionV13) window.RaisinaExpansionV13.onPassiveTick();
    if (window.RaisinaExpansionV14) window.RaisinaExpansionV14.onPassiveTick();
    if (window.RaisinaExpansionV15) window.RaisinaExpansionV15.onPassiveTick();
    if (window.RaisinaExpansionV16) window.RaisinaExpansionV16.onPassiveTick();
    if (window.RaisinaRealismV22) window.RaisinaRealismV22.onPassiveTick();
    if (window.RaisinaContentV25) window.RaisinaContentV25.onPassiveTick();
    if (window.RaisinaGrandV30) window.RaisinaGrandV30.onPassiveTick();
    if (window.RaisinaFeaturesV35) window.RaisinaFeaturesV35.onPassiveTick();
    if (window.RaisinaFeaturesV40) window.RaisinaFeaturesV40.onPassiveTick();
    if (window.RaisinaFeaturesV45) window.RaisinaFeaturesV45.onPassiveTick();
    if (window.RaisinaFeaturesV50) window.RaisinaFeaturesV50.onPassiveTick();
    if (window.RaisinaFeaturesV60) window.RaisinaFeaturesV60.onPassiveTick();
    if (window.RaisinaFeaturesV65) window.RaisinaFeaturesV65.onPassiveTick();
    if (window.RaisinaFeaturesV70) window.RaisinaFeaturesV70.onPassiveTick();
    if (window.RaisinaFeaturesV75) window.RaisinaFeaturesV75.onPassiveTick();
    if (window.RaisinaFeaturesV80) window.RaisinaFeaturesV80.onPassiveTick();
    if (window.RaisinaFeaturesV85) window.RaisinaFeaturesV85.onPassiveTick();
    if (window.RaisinaFeaturesV90) window.RaisinaFeaturesV90.onPassiveTick();
    if (window.RaisinaFeaturesV95) window.RaisinaFeaturesV95.onPassiveTick();
    if (window.RaisinaFeaturesV100) window.RaisinaFeaturesV100.onPassiveTick();
    if (window.RaisinaFeaturesV105) window.RaisinaFeaturesV105.onPassiveTick();
    if (window.RaisinaFeaturesV110) window.RaisinaFeaturesV110.onPassiveTick();
    if (window.RaisinaFeaturesV115) window.RaisinaFeaturesV115.onPassiveTick();
    if (window.RaisinaFeaturesV120) window.RaisinaFeaturesV120.onPassiveTick();
    if (window.RaisinaFeaturesV125) window.RaisinaFeaturesV125.onPassiveTick();
    if (window.RaisinaFeaturesV130) window.RaisinaFeaturesV130.onPassiveTick();
    if (window.RaisinaFeaturesV135) window.RaisinaFeaturesV135.onPassiveTick();
    if (window.RaisinaFeaturesV140) window.RaisinaFeaturesV140.onPassiveTick();
    if (window.RaisinaFeaturesV145) window.RaisinaFeaturesV145.onPassiveTick();
    if (window.RaisinaCoreV150) window.RaisinaCoreV150.onPassiveTick();
    if (window.RaisinaAIPM) window.RaisinaAIPM.onPassiveTick();
    if (window.RaisinaAICabinetV165) window.RaisinaAICabinetV165.onPassiveTick();
    if (window.RaisinaAIGeoV170) window.RaisinaAIGeoV170.onPassiveTick();
    if (window.RaisinaAIParlV180) window.RaisinaAIParlV180.onPassiveTick();
    if (window.RaisinaAIFedV185) window.RaisinaAIFedV185.onPassiveTick();
    if (window.RaisinaAIIntelV190) window.RaisinaAIIntelV190.onPassiveTick();
    if (window.RaisinaAISovV200) window.RaisinaAISovV200.onPassiveTick();
    if (window.RaisinaAILiveOpsV210) window.RaisinaAILiveOpsV210.onPassiveTick();
    if (window.RaisinaAICmdV215) window.RaisinaAICmdV215.onPassiveTick();
    if (window.RaisinaUXv205) window.RaisinaUXv205.onPassiveTick();
    let handledSpecial = window.RaisinaExpansion && window.RaisinaExpansion.onTick();
    if (!handledSpecial && window.RaisinaExpansionV13) handledSpecial = window.RaisinaExpansionV13.onEventTick();
    if (!handledSpecial && window.RaisinaContentV25) handledSpecial = window.RaisinaContentV25.onEventTick();
    if (!handledSpecial) maybeTriggerEvent();

    // 11. AUTOSAVE & RENDER
    if (window.RaisinaEngineV20) window.RaisinaEngineV20.afterTick(performance.now() - _v20T0);
    autoSave();
    renderAll();
  }

  function checkGameOver() {
    if (state.economy.debt >= 115 || state.economy.forex <= 180) {
      triggerGameOver('SOVEREIGN DEBT & FOREX DEFAULT', 'India has exhausted its external reserves and breached sovereign debt ceilings. Emergency IMF restructuring has forced the resignation of the Union Cabinet.');
      return true;
    }
    if (state.parliament.seats < 272 && state.parliament.coalitionStability < 42) {
      triggerGameOver('NO-CONFIDENCE MOTION LOST', `With coalition strength down to ${state.parliament.seats} seats and alliance cohesion shattered, the Lok Sabha passed a No-Confidence Motion against your government.`);
      return true;
    }
    if (getSecurityIndex(state) < 28 || state.home.stability < 22) {
      triggerGameOver('NATIONAL SECURITY COLLAPSE', 'Simultaneous border crises and acute domestic instability overwhelmed state capacity, triggering a constitutional emergency.');
      return true;
    }
    return false;
  }

  function maybeTriggerEvent() { /* NO_POPUPS_PATCH */ return;
    // Check delayed follow-ups first
    const idx = state.delayedQueue.findIndex((d) => d.triggerMonth <= state.month);
    if (idx !== -1) {
      const item = state.delayedQueue.splice(idx, 1)[0];
      const ev = DELAYED_EVENTS[item.id];
      if (ev) {
        openEventModal(ev, true);
        return;
      }
    }

    // Probabilistic primary crisis
    if (state.month < 2) return;
    const chance = DIFFICULTIES[state.difficulty].eventChance;
    if (Math.random() > chance) return;

    // Pick weighted event not fired in last 10 events
    const recent = new Set(state.firedEvents.slice(-12));
    const candidates = EVENTS_POOL.filter((e) => !recent.has(e.id));
    if (!candidates.length) return;

    const weights = candidates.map((e) => Math.max(0.2, typeof e.weight === 'function' ? e.weight(state) : 1));
    const totalW = weights.reduce((a, b) => a + b, 0);
    let pick = Math.random() * totalW;
    let chosen = candidates[0];
    for (let i = 0; i < candidates.length; i++) {
      pick -= weights[i];
      if (pick <= 0) { chosen = candidates[i]; break; }
    }

    state.firedEvents.push(chosen.id);
    openEventModal(chosen, false);
  }

  /* ----------------------- EVENT MODAL HANDLING ------------------------- */
  function openEventModal(ev, isFollowUp) {
    setSpeed(0);
    state.pendingEvent = ev;
    AudioEngine.crisis();

    $('event-category').textContent = isFollowUp ? `${ev.category} · FOLLOW-UP` : ev.category;
    $('event-advisor').textContent = `BRIEFING BY: ${ev.advisor.toUpperCase()}`;
    $('event-title').textContent = ev.title;
    $('event-date').textContent = formatDate(state.month);
    $('event-description').textContent = ev.desc;

    const ctxBox = $('event-context-box');
    if (isFollowUp) {
      ctxBox.textContent = 'DELAYED CONSEQUENCE: This development stems directly from a Cabinet decision you authorized earlier in your term.';
      ctxBox.classList.remove('hidden');
    } else {
      ctxBox.classList.add('hidden');
    }

    const choicesEl = $('event-choices');
    choicesEl.innerHTML = '';
    ev.choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-title">${esc(c.title)}</span>
        <span class="choice-desc">${esc(c.desc)}</span>
        <div class="choice-hints">${c.hints.map((h) => `<span class="badge badge-neutral">${esc(h)}</span>`).join('')}</div>
      `;
      btn.addEventListener('click', () => {
        AudioEngine.memo();
        c.apply(state);
        clampAllState();
        addMemo(state, ev.advisor, `Decision logged on "${ev.title}": ${c.title}.`);
        addTicker(state, `PMO DIRECTIVE: ${c.title} — ${ev.title}`);
        state.pendingEvent = null;
        $('modal-event').classList.add('hidden');
        autoSave();
        renderAll();
      });
      choicesEl.appendChild(btn);
    });

    $('modal-event').classList.remove('hidden');
  }

  function clampAllState() {
    const e = state.economy;
    e.gdpGrowth = clamp(e.gdpGrowth, -1.5, 11.5);
    e.inflation = clamp(e.inflation, 1.2, 16.5);
    e.unemployment = clamp(e.unemployment, 3.0, 16.0);
    e.forex = clamp(e.forex, 140, 1400);
    e.deficit = clamp(e.deficit, 1.5, 13.5);
    e.debt = clamp(e.debt, 50, 125);
    e.rupee = clamp(e.rupee, 70, 120);

    Object.keys(state.demographics).forEach((k) => { state.demographics[k] = clamp(state.demographics[k], 5, 95); });
    state.home.stability = clamp(state.home.stability, 10, 100);
    state.home.cyber = clamp(state.home.cyber, 15, 100);
    state.home.disaster = clamp(state.home.disaster, 15, 100);

    Object.values(state.defence.branches).forEach((b) => {
      b.readiness = clamp(b.readiness, 15, 100);
      b.modernization = clamp(b.modernization, 15, 100);
    });
    Object.values(state.defence.sectors).forEach((sec) => {
      sec.readiness = clamp(sec.readiness, 15, 100);
      sec.tension = clamp(sec.tension, 8, 95);
    });
    Object.values(state.diplomacy.nations).forEach((n) => {
      n.relation = clamp(n.relation, -100, 100);
      n.trade = clamp(n.trade, 5, 450);
    });
    state.diplomacy.influence = clamp(state.diplomacy.influence, 10, 100);
    state.diplomacy.autonomy = clamp(state.diplomacy.autonomy, 15, 100);
    state.parliament.seats = Math.round(clamp(state.parliament.seats, 180, 440));
    state.parliament.coalitionStability = clamp(state.parliament.coalitionStability, 5, 100);
    state.parliament.politicalCapital = clamp(state.parliament.politicalCapital, 0, 100);
  }

  /* ------------------- ELECTION & SCORECARD ENGINE ---------------------- */
  function scoreToGrade(val) {
    if (val >= 88) return 'S';
    if (val >= 76) return 'A';
    if (val >= 64) return 'B';
    if (val >= 52) return 'C';
    if (val >= 40) return 'D';
    return 'F';
  }

  function buildScorecard() {
    const econScore = clamp(50 + (state.economy.gdpGrowth - 5.5) * 9 - Math.max(0, state.economy.inflation - 5.2) * 8 - Math.max(0, state.economy.deficit - 5.2) * 6 + (state.economy.forex - 600) * 0.04, 15, 99);
    const secScore = clamp(getSecurityIndex(state) * 1.05 - getSkirmishRisk(state) * 0.15, 15, 99);
    const dipScore = clamp(state.diplomacy.influence * 0.72 + state.diplomacy.autonomy * 0.32, 15, 99);
    const govScore = clamp(getApproval(state) * 0.65 + state.home.stability * 0.25 + state.parliament.passedBills.length * 3.2, 15, 99);
    const overall = (econScore + secScore + dipScore + govScore) / 4;

    return {
      overallGrade: scoreToGrade(overall),
      pillars: [
        { name: 'ECONOMY', grade: scoreToGrade(econScore), note: `GDP $${state.economy.gdp.toFixed(2)}T · ${state.economy.gdpGrowth.toFixed(1)}%` },
        { name: 'SECURITY', grade: scoreToGrade(secScore), note: `Index ${Math.round(getSecurityIndex(state))}/100` },
        { name: 'DIPLOMACY', grade: scoreToGrade(dipScore), note: `Clout ${Math.round(state.diplomacy.influence)} · Aut. ${Math.round(state.diplomacy.autonomy)}` },
        { name: 'GOVERNANCE', grade: scoreToGrade(govScore), note: `${state.parliament.passedBills.length} Bills · ${getApproval(state).toFixed(0)}% App.` }
      ]
    };
  }

  function triggerGeneralElection() {
    AudioEngine.election();
    const approval = getApproval(state);
    const sec = getSecurityIndex(state);
    const econBonus = (state.economy.gdpGrowth - 6.0) * 2.5 - Math.max(0, state.economy.inflation - 5.5) * 3.2;

    // 543 Seats distributed across 5 regions
    const regions = [
      { name: 'North & Hindi Belt', total: 185, weight: state.demographics.rural * 0.55 + state.demographics.urban * 0.45 + sec * 0.12 },
      { name: 'West India',         total: 105, weight: state.demographics.business * 0.45 + state.demographics.urban * 0.35 + state.demographics.rural * 0.20 },
      { name: 'South India',        total: 130, weight: state.demographics.youth * 0.40 + state.demographics.urban * 0.35 + state.diplomacy.influence * 0.25 },
      { name: 'East India',         total: 98,  weight: state.demographics.rural * 0.60 + state.demographics.youth * 0.40 },
      { name: 'Northeast',          total: 25,  weight: state.home.stability * 0.45 + state.defence.sectors.northern_border.readiness * 0.35 + approval * 0.20 }
    ];

    let totalWon = 0;
    const regionalBreakdown = regions.map((r) => {
      const share = clamp(0.18 + ((r.weight + econBonus) - 26) / 105 + rnd(-0.04, 0.04), 0.16, 0.84);
      const won = Math.round(r.total * share);
      totalWon += won;
      return { name: r.name, won, total: r.total };
    });

    const wonElection = totalWon >= 272;
    const electionYear = 2026 + state.term * 5;
    const card = buildScorecard();

    $('endgame-eyebrow').textContent = `ELECTION COMMISSION OF INDIA · ${electionYear} GENERAL ELECTION`;
    $('endgame-title').textContent = wonElection
      ? `Mandate Renewed — Coalition Wins ${totalWon} Seats`
      : `Electoral Defeat — Coalition Falls to ${totalWon} Seats`;
    $('endgame-summary').textContent = wonElection
      ? `Voters have returned your coalition to Lok Sabha with ${totalWon} out of 543 seats (majority: 272). You may now lead India into Term ${state.term + 1} with your full economic and strategic legacy intact.`
      : `With ${totalWon} seats (short of the 272 majority mark), the opposition alliance has been invited to form the next government. Your premiership enters the history books.`;

    const gp = $('endgame-overall-grade');
    gp.textContent = card.overallGrade;
    gp.className = `grade-pill mono grade-${card.overallGrade}`;

    $('election-results-block').classList.remove('hidden');
    $('election-coalition-seats').textContent = `${totalWon} / 543`;
    const vb = $('election-verdict-badge');
    vb.textContent = wonElection ? 'MAJORITY SECURED (272 NEEDED)' : 'SHORT OF MAJORITY (272 NEEDED)';
    vb.className = `badge ${wonElection ? 'badge-emerald' : 'badge-crimson'}`;
    $('election-bar-fill').style.width = `${clamp((totalWon / 543) * 100, 4, 100)}%`;

    $('election-regional-grid').innerHTML = regionalBreakdown.map((r) => `
      <div class="region-card">
        <div class="region-card-name">${esc(r.name)}</div>
        <div class="region-card-seats mono">${r.won} / ${r.total}</div>
      </div>
    `).join('');

    renderScorecardAndMilestones(card);

    const t2Btn = $('btn-endgame-term2');
    if (wonElection) {
      t2Btn.textContent = `BEGIN TERM ${state.term + 1} (${electionYear}–${electionYear + 5}) ▶`;
      t2Btn.classList.remove('hidden');
      t2Btn.onclick = () => {
        state.term += 1;
        state.parliament.seats = totalWon;
        state.parliament.coalitionStability = clamp(65 + (totalWon - 272) * 0.4, 55, 95);
        state.parliament.politicalCapital = clamp(state.parliament.politicalCapital + 25, 30, 100);
        addMilestone(state, `Won ${electionYear} General Election with ${totalWon}/543 seats; began Term ${state.term}.`);
        addTicker(state, `SWORN IN FOR TERM ${state.term}: Coalition commands ${totalWon} Lok Sabha seats.`);
        $('modal-endgame').classList.add('hidden');
        AudioEngine.success();
        autoSave();
        renderAll();
      };
    } else {
      state.gameOver = true;
      t2Btn.classList.add('hidden');
    }

    $('modal-endgame').classList.remove('hidden');
  }

  function triggerGameOver(reasonTitle, summaryText) {
    state.gameOver = true;
    AudioEngine.crisis();
    const card = buildScorecard();

    $('endgame-eyebrow').textContent = `TERM ENDED PREMATURELY · ${formatDate(state.month)}`;
    $('endgame-title').textContent = reasonTitle;
    $('endgame-summary').textContent = summaryText;

    const gp = $('endgame-overall-grade');
    gp.textContent = card.overallGrade;
    gp.className = `grade-pill mono grade-${card.overallGrade}`;

    $('election-results-block').classList.add('hidden');
    $('btn-endgame-term2').classList.add('hidden');
    renderScorecardAndMilestones(card);
    $('modal-endgame').classList.remove('hidden');
  }

  function renderScorecardAndMilestones(card) {
    $('scorecard-grades').innerHTML = card.pillars.map((p) => `
      <div class="scorecard-item">
        <span class="scorecard-pillar">${esc(p.name)}</span>
        <span class="scorecard-grade mono">${esc(p.grade)}</span>
        <span class="scorecard-note">${esc(p.note)}</span>
      </div>
    `).join('');

    $('endgame-milestones').innerHTML = state.milestones.slice(-10).reverse().map((m) => `
      <li><span class="ms-date">[${esc(m.date)}]</span><span>${esc(m.text)}</span></li>
    `).join('');
  }

  /* ------------------------ PERSISTENCE (LS) ---------------------------- */
  const STORAGE_PREFIX = 'raisina_cmd_slot_';

  function saveToSlot(slotKey) {
    try {
      const payload = {
        savedAt: new Date().toLocaleString(),
        dateLabel: formatDate(state.month),
        difficulty: state.difficulty,
        gdp: state.economy.gdp.toFixed(2),
        seats: state.parliament.seats,
        term: state.term,
        state: { ...state, pendingEvent: null, speed: 0 }
      };
      localStorage.setItem(STORAGE_PREFIX + slotKey, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  function loadFromSlot(slotKey) {
    try {
      const raw = localStorage.getItem(STORAGE_PREFIX + slotKey);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) return false;
      state = parsed.state;
      state.speed = 0;
      state.pendingEvent = null;
      setSpeed(0);
      renderAll();
      return true;
    } catch {
      return false;
    }
  }

  function autoSave() {
    if (window.__RAISINA_HEADLESS) return;
    if (saveToSlot('auto')) {
      $('rail-autosave-status').textContent = `SAVED ${formatDate(state.month)}`;
    }
  }

  function renderSaveSlots() {
    const slots = [
      { key: 'auto', title: 'Auto-Save (Latest Monthly Tick)', isAuto: true },
      { key: '1', title: 'Manual Slot 1', isAuto: false },
      { key: '2', title: 'Manual Slot 2', isAuto: false },
      { key: '3', title: 'Manual Slot 3', isAuto: false }
    ];

    $('save-slots-list').innerHTML = slots.map((slot) => {
      let meta = null;
      try { meta = JSON.parse(localStorage.getItem(STORAGE_PREFIX + slot.key)); } catch { meta = null; }
      return `
        <div class="save-slot-card">
          <div class="save-slot-meta">
            <span class="save-slot-title">${esc(slot.title)}</span>
            <span class="save-slot-details mono">${
              meta
                ? `${esc(meta.dateLabel)} · Term ${meta.term} · GDP $${esc(meta.gdp)}T · ${meta.seats} Seats (${esc(meta.savedAt)})`
                : 'Empty Slot'
            }</span>
          </div>
          <div class="save-slot-actions">
            ${!slot.isAuto ? `<button class="btn-secondary" data-save-slot="${slot.key}">SAVE</button>` : ''}
            <button class="btn-primary" data-load-slot="${slot.key}" ${meta ? '' : 'disabled'}>LOAD</button>
          </div>
        </div>
      `;
    }).join('');

    $('save-slots-list').querySelectorAll('[data-save-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.saveSlot;
        saveToSlot(k);
        AudioEngine.success();
        showToast(`Saved campaign to Slot ${k}.`, 'success');
        renderSaveSlots();
      });
    });

    $('save-slots-list').querySelectorAll('[data-load-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.loadSlot;
        if (loadFromSlot(k)) {
          AudioEngine.memo();
          $('modal-saves').classList.add('hidden');
          showToast(`Loaded campaign from ${k === 'auto' ? 'Auto-Save' : 'Slot ' + k}.`, 'success');
        }
      });
    });
  }

  /* ----------------------- LIVE SVG CHARTS ------------------------------ */
  function renderCharts() {
    // 1. GDP Growth Trend Line
    const gdpData = state.history.gdpGrowth;
    $('chart-gdp-latest').textContent = `${state.economy.gdpGrowth.toFixed(1)}%`;
    $('chart-gdp').innerHTML = buildLineChartSVG(
      [{ data: gdpData, color: '#34d399', fill: 'rgba(16,185,129,0.16)' }],
      0, 10, '%'
    );

    // 2. Inflation vs Approval Dual-Line
    const infData = state.history.inflation.map((v) => v * 8); // scaled 0-100 visually alongside approval
    const appData = state.history.approval;
    $('chart-inflation-approval').innerHTML = buildLineChartSVG(
      [
        { data: appData, color: '#34d399', fill: null },
        { data: infData, color: '#f87171', fill: null }
      ],
      0, 100, ''
    );

    // 3. Union Budget Stacked Bar
    const bud = state.budget;
    const total = Math.max(1, getBudgetTotal(state));
    $('chart-budget-total').textContent = `${total}%`;
    const slices = [
      { key: 'Def', val: bud.defence, color: '#ef4444' },
      { key: 'Inf', val: bud.infra, color: '#f59e0b' },
      { key: 'Hlt', val: bud.health, color: '#10b981' },
      { key: 'Agr', val: bud.agri, color: '#84cc16' },
      { key: 'Sci', val: bud.science, color: '#3b82f6' },
      { key: 'Int', val: bud.internal, color: '#a855f7' }
    ];
    let x = 0;
    const barRects = slices.map((sl) => {
      const w = (sl.val / total) * 260;
      const r = `<rect x="${x.toFixed(1)}" y="18" width="${Math.max(1, w - 1).toFixed(1)}" height="28" rx="3" fill="${sl.color}" />`;
      x += w;
      return r;
    }).join('');
    const legendItems = slices.map((sl, i) => {
      const lx = (i % 3) * 88 + 4;
      const ly = i < 3 ? 72 : 94;
      return `<g transform="translate(${lx},${ly})">
        <rect width="8" height="8" rx="2" fill="${sl.color}" />
        <text x="12" y="8" fill="#cbd5e1" font-family="monospace" font-size="9.5">${sl.key} ${sl.val}%</text>
      </g>`;
    }).join('');
    $('chart-budget-bar').innerHTML = `<svg viewBox="0 0 260 112">${barRects}${legendItems}</svg>`;

    // 4. Lok Sabha 543-Seat Semicircle Arc
    const seats = state.parliament.seats;
    const opp = Math.max(0, 543 - seats);
    $('chart-parliament-status').textContent = seats >= 272 ? 'MAJORITY' : 'MINORITY';
    const ratio = clamp(seats / 543, 0, 1);
    const radius = 64;
    const circum = Math.PI * radius;
    const coalitionLen = circum * ratio;
    const arcColor = seats >= 272 ? '#f59e0b' : '#ef4444';
    $('chart-parliament-arc').innerHTML = `
      <svg viewBox="0 0 180 110">
        <path d="M 26 88 A 64 64 0 0 1 154 88" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="16" stroke-linecap="butt" />
        <path d="M 26 88 A 64 64 0 0 1 154 88" fill="none" stroke="${arcColor}" stroke-width="16"
          stroke-dasharray="${coalitionLen.toFixed(1)} ${circum.toFixed(1)}" />
        <line x1="90" y1="15" x2="90" y2="34" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2" />
        <text x="90" y="70" text-anchor="middle" fill="#f8f2e4" font-family="monospace" font-size="18" font-weight="800">${seats}</text>
        <text x="90" y="86" text-anchor="middle" fill="#9fb0c7" font-family="monospace" font-size="8.5">COALITION · OPP ${opp}</text>
        <text x="90" y="102" text-anchor="middle" fill="#6b7d96" font-family="monospace" font-size="8">272 MAJORITY MARK</text>
      </svg>
    `;
  }

  function buildLineChartSVG(series, minY, maxY, suffix) {
    const W = 260, H = 112, padL = 26, padR = 8, padT = 10, padB = 18;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const gridLines = [0, 0.5, 1].map((t) => {
      const y = padT + innerH * (1 - t);
      const val = (minY + (maxY - minY) * t).toFixed(0);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-width="1" />
              <text x="${padL - 4}" y="${y + 3}" text-anchor="end" fill="#6b7d96" font-family="monospace" font-size="8.5">${val}${suffix}</text>`;
    }).join('');

    const paths = series.map((s) => {
      const pts = s.data.length > 1 ? s.data : [s.data[0], s.data[0]];
      const coords = pts.map((v, i) => {
        const x = padL + (i / (pts.length - 1)) * innerW;
        const y = padT + innerH * (1 - clamp((v - minY) / (maxY - minY), 0, 1));
        return [x, y];
      });
      const d = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`).join(' ');
      const area = s.fill ? `<path d="${d} L ${(padL + innerW).toFixed(1)} ${(padT + innerH).toFixed(1)} L ${padL} ${(padT + innerH).toFixed(1)} Z" fill="${s.fill}" />` : '';
      const last = coords[coords.length - 1];
      return `${area}<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" />
              <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.2" fill="${s.color}" />`;
    }).join('');

    return `<svg viewBox="0 0 ${W} ${H}">${gridLines}${paths}</svg>`;
  }

  /* ---------------------- SVG MAP STATE & INTEL ------------------------- */
  function zoneClassFromScore(readiness, tension) {
    if (tension >= 62 || readiness < 48) return 'state-flashpoint';
    if (tension >= 42 || readiness < 65) return 'state-elevated';
    return 'state-stable';
  }

  function getZoneIntel(zoneId) {
    const sec = state.defence.sectors;
    const app = getApproval(state);
    const map = {
      northern_border: {
        title: 'Northern Frontier & LAC',
        cls: zoneClassFromScore(sec.northern_border.readiness, sec.northern_border.tension),
        desc: 'High-altitude Himalayan border theatre monitored by Northern & Eastern Commands.',
        metrics: [`READY: ${Math.round(sec.northern_border.readiness)}%`, `TENSION: ${Math.round(sec.northern_border.tension)}%`, `CHINA REL: ${Math.round(state.diplomacy.nations.china.relation)}`, `ARMY: ${Math.round(state.defence.branches.army.readiness)}%`]
      },
      western_border: {
        title: 'Western Frontier (LoC & IB)',
        cls: zoneClassFromScore(sec.western_border.readiness, sec.western_border.tension),
        desc: 'Integrated armour, air-defence, and counter-UAS posture across Punjab, Rajasthan & Gujarat.',
        metrics: [`READY: ${Math.round(sec.western_border.readiness)}%`, `TENSION: ${Math.round(sec.western_border.tension)}%`, `IAF: ${Math.round(state.defence.branches.airforce.readiness)}%`, `RISK: ${getSkirmishRisk(state)}%`]
      },
      heartland: {
        title: 'New Delhi & Northern Heartland',
        cls: app < 42 ? 'state-flashpoint' : app < 54 ? 'state-elevated' : 'state-stable',
        desc: 'Seat of Raisina Hill, Parliament, and key agrarian/urban voter base.',
        metrics: [`APPROVAL: ${app.toFixed(1)}%`, `SEATS: ${state.parliament.seats}/543`, `STABILITY: ${Math.round(state.home.stability)}%`, `INFLATION: ${state.economy.inflation.toFixed(1)}%`]
      },
      northeast: {
        title: 'East & Northeast Corridor',
        cls: zoneClassFromScore(sec.northern_border.readiness + 4, sec.northern_border.tension - 4),
        desc: 'Siliguri strategic corridor, Act East connectivity, and eastern Himalayan defences.',
        metrics: [`INFRA BUD: ${state.budget.infra}%`, `ASEAN REL: ${Math.round(state.diplomacy.nations.asean.relation)}`, `STABILITY: ${Math.round(state.home.stability)}%`, `NDMA: ${Math.round(state.home.disaster)}%`]
      },
      south_india: {
        title: 'Deccan Tech, Space & Industrial Belt',
        cls: state.economy.gdpGrowth < 4.5 ? 'state-elevated' : 'state-stable',
        desc: 'Bengaluru-Chennai-Hyderabad deep-tech corridor, ISRO launch hubs, and manufacturing exports.',
        metrics: [`GDP GROWTH: ${state.economy.gdpGrowth.toFixed(1)}%`, `YOUTH APP: ${Math.round(state.demographics.youth)}%`, `CYBER: ${Math.round(state.home.cyber)}%`, `SCI BUD: ${state.budget.science}%`]
      },
      indian_ocean: {
        title: 'Indian Ocean Maritime Command',
        cls: zoneClassFromScore(sec.indian_ocean.readiness, sec.indian_ocean.tension),
        desc: 'Andaman-Nicobar tri-service chokepoint guarding Malacca and Gulf energy shipping lanes.',
        metrics: [`IOR READY: ${Math.round(sec.indian_ocean.readiness)}%`, `TENSION: ${Math.round(sec.indian_ocean.tension)}%`, `NAVY: ${Math.round(state.defence.branches.navy.readiness)}%`, `FOREX: $${Math.round(state.economy.forex)}B`]
      },
      cyber_space: {
        title: 'ISRO & Defence Cyber Agency',
        cls: zoneClassFromScore(sec.cyber_space.readiness, sec.cyber_space.tension),
        desc: 'Orbital surveillance, NavIC resilience, and CERT-In national grid hardening.',
        metrics: [`CYBER RES: ${Math.round(state.home.cyber)}%`, `SPACE READY: ${Math.round(sec.cyber_space.readiness)}%`, `SCI BUD: ${state.budget.science}%`, `INFLUENCE: ${Math.round(state.diplomacy.influence)}`]
      },
      south_asia: {
        title: 'Neighbourhood First Perimeter',
        cls: state.diplomacy.nations.south_asia.relation < 0 ? 'state-elevated' : 'state-stable',
        desc: 'Regional power-grid, trade, and maritime cooperation with South Asian neighbors.',
        metrics: [`RELATIONS: ${Math.round(state.diplomacy.nations.south_asia.relation)}`, `TRADE: $${Math.round(state.diplomacy.nations.south_asia.trade)}B`, `INFLUENCE: ${Math.round(state.diplomacy.influence)}`, `AUTONOMY: ${Math.round(state.diplomacy.autonomy)}`]
      }
    };
    return map[zoneId] || map.heartland;
  }

  function updateMapVisuals() {
    const zoneBindings = [
      ['zone-northern', 'northern_border'],
      ['zone-western', 'western_border'],
      ['zone-heartland', 'heartland'],
      ['zone-northeast', 'northeast'],
      ['zone-south', 'south_india'],
      ['zone-ior', 'indian_ocean'],
      ['marker-northern', 'northern_border'],
      ['marker-western', 'western_border'],
      ['marker-ior', 'indian_ocean'],
      ['marker-cyber', 'cyber_space']
    ];
    zoneBindings.forEach(([elId, zoneId]) => {
      const el = $(elId);
      if (!el) return;
      const intel = getZoneIntel(zoneId);
      el.classList.remove('state-stable', 'state-elevated', 'state-flashpoint');
      el.classList.add(intel.cls);
    });
  }

  /* ------------------------- MASTER RENDERER ---------------------------- */
  function setDelta(elId, curr, prev, invert = false) {
    const el = $(elId);
    if (!el) return;
    if (prev === null || prev === undefined) {
      el.textContent = '—';
      el.className = 'kpi-delta neutral';
      return;
    }
    const diff = curr - prev;
    if (Math.abs(diff) < 0.04) {
      el.textContent = '—';
      el.className = 'kpi-delta neutral';
      return;
    }
    const positive = invert ? diff < 0 : diff > 0;
    el.textContent = diff > 0 ? '▲' : '▼';
    el.className = `kpi-delta ${positive ? 'up' : 'down'}`;
  }

  function renderAll() {
    if (window.__RAISINA_HEADLESS) return;
    if (window.RaisinaEngineV20) window.RaisinaEngineV20.beforeRender();
    const e = state.economy;
    const app = getApproval(state);
    const sec = getSecurityIndex(state);
    const pk = state.prevKpis || {};
    const monthsLeft = Math.max(0, state.term * 60 - state.month);

    // TOP HUD
    $('kpi-gdp').textContent = `$${e.gdp.toFixed(2)}T`;
    $('kpi-gdp-growth').textContent = `${e.gdpGrowth.toFixed(1)}%`;
    setDelta('kpi-gdp-delta', e.gdpGrowth, pk.gdpGrowth);

    $('kpi-deficit').textContent = `${e.deficit.toFixed(1)}%`;
    $('kpi-forex').textContent = `$${Math.round(e.forex)}B`;
    setDelta('kpi-deficit-delta', e.deficit, pk.deficit, true);

    $('kpi-approval').textContent = `${app.toFixed(1)}%`;
    setDelta('kpi-approval-delta', app, pk.approval);

    $('kpi-security').textContent = `${Math.round(sec)} / 100`;
    setDelta('kpi-security-delta', sec, pk.security);

    $('kpi-influence').textContent = `${Math.round(state.diplomacy.influence)} / 100`;
    setDelta('kpi-influence-delta', state.diplomacy.influence, pk.influence);

    $('kpi-seats').textContent = `${state.parliament.seats} / 543`;
    setDelta('kpi-seats-delta', state.parliament.seats, pk.seats);

    $('hud-date').textContent = formatDate(state.month);
    const diffInfo = DIFFICULTIES[state.difficulty];
    const diffBadge = $('hud-difficulty-badge');
    diffBadge.textContent = diffInfo.label;
    diffBadge.className = `badge ${diffInfo.badge}`;
    $('hud-term-countdown').textContent = `TERM ${state.term} · ${monthsLeft} MO TO POLLS`;

    // RAIL FOOTER
    $('rail-pol-cap').textContent = `${Math.round(state.parliament.politicalCapital)} / 100`;
    $('rail-pol-cap-bar').style.width = `${Math.round(state.parliament.politicalCapital)}%`;
    $('rail-treasury').textContent = `₹${e.treasuryCr.toFixed(1)}L Cr`;

    // ACTIVE ALERTS & NAV BADGES
    const alerts = computeAlerts();
    $('alert-count-chip').textContent = `${alerts.length} ACTIVE`;
    $('badge-pmo').textContent = alerts.length;
    $('badge-pmo').classList.toggle('hidden', alerts.length === 0);
    $('badge-finance').classList.toggle('hidden', !(e.inflation > 6.2 || e.deficit > 6.2 || getBudgetTotal(state) > 100));
    $('badge-defence').classList.toggle('hidden', getSkirmishRisk(state) < 38);
    $('badge-home').classList.toggle('hidden', !(state.parliament.seats < 278 || state.parliament.coalitionStability < 48));

    // TAB 1: PMO
    const threatEl = $('pmo-threat-level');
    const risk = getSkirmishRisk(state);
    if (risk >= 55) { threatEl.textContent = 'DEFCON: HIGH ALERT'; threatEl.className = 'status-chip chip-danger'; }
    else if (risk >= 34) { threatEl.textContent = 'DEFCON: ELEVATED'; threatEl.className = 'status-chip chip-warn'; }
    else { threatEl.textContent = 'DEFCON: GUARDED'; threatEl.className = 'status-chip chip-stable'; }

    $('pmo-election-phase').textContent = monthsLeft <= 12 ? `ELECTION COUNTDOWN (${monthsLeft} MO)` : 'GOVERNANCE PHASE';

    $('pmo-alerts-list').innerHTML = alerts.length
      ? alerts.map((a) => `
          <div class="alert-item sev-${a.sev}">
            <div class="item-top-row"><span class="item-title">${esc(a.title)}</span><span class="badge badge-${a.sev === 'danger' ? 'crimson' : a.sev === 'warn' ? 'saffron' : 'emerald'}">${esc(a.tag)}</span></div>
            <p class="item-body">${esc(a.body)}</p>
          </div>
        `).join('')
      : `<div class="alert-item sev-good"><div class="item-top-row"><span class="item-title">All Theatres Within Nominal Parameters</span><span class="badge badge-emerald">NOMINAL</span></div><p class="item-body">Macroeconomy, borders, and coalition arithmetic are currently stable.</p></div>`;

    $('pmo-memos-list').innerHTML = state.memos.map((m) => `
      <div class="memo-item">
        <div class="item-top-row"><span class="item-title">${esc(m.from)}</span><span class="item-meta mono">${esc(m.date)}</span></div>
        <p class="item-body">${esc(m.text)}</p>
      </div>
    `).join('');

    updateMapVisuals();
    renderCharts();

    // TAB 2: FINANCE
    renderFinanceTab();
    // TAB 3: DEFENCE
    renderDefenceTab();
    // TAB 4: MEA
    renderMEATab();
    // TAB 5: HOME & PARLIAMENT
    renderHomeTab();
    // TAB 6: INFRA & SPACE
    renderInfraTab();

    // TICKER
    const _tk = state.ticker.map((t) => `<span>${esc(t)}</span>`).join(''); if ($('ticker-track').dataset.hash !== _tk) { $('ticker-track').dataset.hash = _tk; $('ticker-track').innerHTML = _tk; }
    if (window.RaisinaExpansion) window.RaisinaExpansion.onRender();
    if (window.RaisinaExpansionV13) window.RaisinaExpansionV13.onRender();
    if (window.RaisinaExpansionV14) window.RaisinaExpansionV14.onRender();
    if (window.RaisinaExpansionV15) window.RaisinaExpansionV15.onRender();
    if (window.RaisinaExpansionV16) window.RaisinaExpansionV16.onRender();
    if (window.RaisinaRealismV22) window.RaisinaRealismV22.onRender();
    if (window.RaisinaContentV25) window.RaisinaContentV25.onRender();
    if (window.RaisinaGrandV30) window.RaisinaGrandV30.onRender();
    if (window.RaisinaFeaturesV35) window.RaisinaFeaturesV35.onRender();
    if (window.RaisinaFeaturesV40) window.RaisinaFeaturesV40.onRender();
    if (window.RaisinaFeaturesV45) window.RaisinaFeaturesV45.onRender();
    if (window.RaisinaFeaturesV50) window.RaisinaFeaturesV50.onRender();
    if (window.RaisinaPolishV55) window.RaisinaPolishV55.onRender();
    if (window.RaisinaFeaturesV60) window.RaisinaFeaturesV60.onRender();
    if (window.RaisinaFeaturesV65) window.RaisinaFeaturesV65.onRender();
    if (window.RaisinaFeaturesV70) window.RaisinaFeaturesV70.onRender();
    if (window.RaisinaFeaturesV75) window.RaisinaFeaturesV75.onRender();
    if (window.RaisinaFeaturesV80) window.RaisinaFeaturesV80.onRender();
    if (window.RaisinaFeaturesV85) window.RaisinaFeaturesV85.onRender();
    if (window.RaisinaFeaturesV90) window.RaisinaFeaturesV90.onRender();
    if (window.RaisinaFeaturesV95) window.RaisinaFeaturesV95.onRender();
    if (window.RaisinaFeaturesV100) window.RaisinaFeaturesV100.onRender();
    if (window.RaisinaFeaturesV105) window.RaisinaFeaturesV105.onRender();
    if (window.RaisinaFeaturesV110) window.RaisinaFeaturesV110.onRender();
    if (window.RaisinaFeaturesV115) window.RaisinaFeaturesV115.onRender();
    if (window.RaisinaFeaturesV120) window.RaisinaFeaturesV120.onRender();
    if (window.RaisinaFeaturesV125) window.RaisinaFeaturesV125.onRender();
    if (window.RaisinaFeaturesV130) window.RaisinaFeaturesV130.onRender();
    if (window.RaisinaFeaturesV135) window.RaisinaFeaturesV135.onRender();
    if (window.RaisinaFeaturesV140) window.RaisinaFeaturesV140.onRender();
    if (window.RaisinaFeaturesV145) window.RaisinaFeaturesV145.onRender();
    if (window.RaisinaCoreV150) window.RaisinaCoreV150.onRender();
    if (window.RaisinaAIPM) window.RaisinaAIPM.onRender();
    if (window.RaisinaAICabinetV165) window.RaisinaAICabinetV165.onRender();
    if (window.RaisinaAIGeoV170) window.RaisinaAIGeoV170.onRender();
    if (window.RaisinaAIParlV180) window.RaisinaAIParlV180.onRender();
    if (window.RaisinaAIFedV185) window.RaisinaAIFedV185.onRender();
    if (window.RaisinaAIIntelV190) window.RaisinaAIIntelV190.onRender();
    if (window.RaisinaAISovV200) window.RaisinaAISovV200.onRender();
    if (window.RaisinaAILiveOpsV210) window.RaisinaAILiveOpsV210.onRender();
    if (window.RaisinaAICmdV215) window.RaisinaAICmdV215.onRender();
    if (window.RaisinaUXv205) window.RaisinaUXv205.onRender();
    if (window.RaisinaEngineV20) window.RaisinaEngineV20.onRender();
  }

  function computeAlerts() {
    const list = [];
    const e = state.economy;
    if (e.inflation >= 6.2) list.push({ sev: e.inflation >= 7.8 ? 'danger' : 'warn', tag: 'CPI', title: `Inflation Breach (${e.inflation.toFixed(1)}%)`, body: 'Above RBI upper tolerance band (6%). Erode household approval unless checked.' });
    if (e.debt >= 95) list.push({ sev: 'danger', tag: 'DEBT', title: `Sovereign Debt Critical (${e.debt.toFixed(1)}%)`, body: 'Approaching default threshold (115%). Tighten fiscal deficit immediately.' });
    if (getBudgetTotal(state) > 100) list.push({ sev: 'warn', tag: 'BUDGET', title: `Unfunded Deficit Spending (${getBudgetTotal(state)}%)`, body: 'Budget sliders exceed 100%; excess is financed by costly sovereign borrowing.' });
    if (getSkirmishRisk(state) >= 40) list.push({ sev: 'danger', tag: 'DEFENCE', title: `Elevated Border Flashpoint Risk (${getSkirmishRisk(state)}%)`, body: 'Raise tri-service readiness or ease rival tensions to avoid escalation.' });
    if (state.parliament.seats < 276) list.push({ sev: 'danger', tag: 'SANSAD', title: `Razor-Thin Majority (${state.parliament.seats}/543)`, body: 'Coalition defections below 272 seats risk a No-Confidence collapse.' });
    if (e.forex < 420) list.push({ sev: 'warn', tag: 'FOREX', title: `Thin Forex Cushion ($${Math.round(e.forex)}B)`, body: 'Protect external reserves by moderating foreign arms imports and boosting exports.' });
    return list;
  }

  function renderFinanceTab() {
    const e = state.economy;
    const cr = getCreditRating(state);
    const crEl = $('fin-credit-rating');
    crEl.textContent = `SOVEREIGN RATING: ${cr.label}`;
    crEl.className = `status-chip ${cr.cls}`;

    $('fin-gdp-growth').textContent = `${e.gdpGrowth.toFixed(1)}%`;
    $('fin-gdp-growth').className = `metric-val mono ${e.gdpGrowth >= 6.5 ? 'val-good' : e.gdpGrowth < 4.5 ? 'val-danger' : 'val-warn'}`;
    $('fin-gdp-nominal').textContent = `$${e.gdp.toFixed(2)}T Nominal`;

    $('fin-inflation').textContent = `${e.inflation.toFixed(1)}%`;
    $('fin-inflation').className = `metric-val mono ${e.inflation <= 5.5 ? 'val-good' : e.inflation > 6.8 ? 'val-danger' : 'val-warn'}`;

    $('fin-unemployment').textContent = `${e.unemployment.toFixed(1)}%`;
    $('fin-forex').textContent = `$${Math.round(e.forex)}B`;
    $('fin-forex-cover').textContent = `${(e.forex / 58.5).toFixed(1)} Mo Cover`;

    $('fin-deficit').textContent = `${e.deficit.toFixed(1)}%`;
    $('fin-deficit').className = `metric-val mono ${e.deficit <= 5.2 ? 'val-good' : e.deficit > 6.8 ? 'val-danger' : 'val-warn'}`;

    $('fin-debt').textContent = `${e.debt.toFixed(1)}%`;
    $('fin-debt').className = `metric-val mono ${e.debt < 86 ? 'val-good' : e.debt > 98 ? 'val-danger' : 'val-warn'}`;

    $('fin-rupee').textContent = `₹${e.rupee.toFixed(2)}`;
    $('fin-rupee-status').textContent = e.rupee < 86 ? 'Stable' : e.rupee < 92 ? 'Softening' : 'Under Pressure';

    const budTotal = getBudgetTotal(state);
    const bt = $('budget-total-pct');
    bt.textContent = `${budTotal}%`;
    bt.className = `mono badge ${budTotal <= 100 ? 'badge-emerald' : 'badge-crimson'}`;
    $('budget-deficit-warning').classList.toggle('hidden', budTotal <= 100);

    Object.entries(state.budget).forEach(([k, v]) => {
      const sl = $(`slider-bud-${k}`);
      const vl = $(`val-bud-${k}`);
      if (sl) sl.value = v;
      if (vl) vl.textContent = `${v}%`;
    });

    const polMap = { gst: 'gst', corporateTax: 'corp', incomeTax: 'income', importTariffs: 'tariffs', subsidies: 'subsidies' };
    Object.entries(polMap).forEach(([stateKey, domKey]) => {
      const sl = $(`slider-tax-${domKey}`);
      const vl = $(`val-tax-${domKey}`);
      if (sl) sl.value = state.policy[stateKey];
      if (vl) vl.textContent = `${state.policy[stateKey]}%`;
    });

    $('fin-revenue-outlook').textContent = `RBI REPO: ${state.rbiRate.toFixed(2)}%`;
  }

  function renderDefenceTab() {
    const risk = getSkirmishRisk(state);
    const det = $('def-deterrence-chip');
    const secIdx = getSecurityIndex(state);
    det.textContent = secIdx >= 75 ? 'DETERRENCE: CREDIBLE' : secIdx >= 55 ? 'DETERRENCE: STRAINED' : 'DETERRENCE: VULNERABLE';
    det.className = `status-chip ${secIdx >= 75 ? 'chip-stable' : secIdx >= 55 ? 'chip-warn' : 'chip-danger'}`;
    $('def-skirmish-risk').textContent = `BORDER RISK: ${risk}%`;
    $('def-skirmish-risk').className = `status-chip mono ${risk < 28 ? 'chip-info' : risk < 48 ? 'chip-warn' : 'chip-danger'}`;

    const mapBranch = [
      ['army', 'army'],
      ['navy', 'navy'],
      ['airforce', 'iaf']
    ];
    mapBranch.forEach(([key, dom]) => {
      const b = state.defence.branches[key];
      $(`${dom}-share-val`).textContent = `${b.share}% SHARE`;
      $(`${dom}-readiness-val`).textContent = `${Math.round(b.readiness)}%`;
      $(`${dom}-readiness-bar`).style.width = `${Math.round(b.readiness)}%`;
      $(`${dom}-modern-val`).textContent = `${Math.round(b.modernization)}%`;
      $(`${dom}-modern-bar`).style.width = `${Math.round(b.modernization)}%`;
      const sl = $(`slider-branch-${dom}`);
      if (sl) sl.value = b.share;
    });

    $('defence-sectors-list').innerHTML = Object.entries(state.defence.sectors).map(([id, sec]) => {
      const cls = zoneClassFromScore(sec.readiness, sec.tension);
      const badgeCls = cls === 'state-flashpoint' ? 'badge-crimson' : cls === 'state-elevated' ? 'badge-saffron' : 'badge-emerald';
      const label = cls === 'state-flashpoint' ? 'FLASHPOINT' : cls === 'state-elevated' ? 'ELEVATED' : 'STABLE';
      return `
        <div class="sector-card">
          <div class="sector-head">
            <h4>${esc(sec.name)}</h4>
            <span class="badge ${badgeCls}">${label}</span>
          </div>
          <div class="meter-row"><span>Theatre Readiness</span><span class="mono">${Math.round(sec.readiness)}%</span></div>
          <div class="progress-track"><div class="progress-fill ${sec.readiness >= 70 ? 'fill-emerald' : 'fill-saffron'}" style="width:${Math.round(sec.readiness)}%"></div></div>
          <div class="sector-footer">
            <span class="mono">Tension Index: ${Math.round(sec.tension)}%</span>
            <button class="btn-ghost" data-reinforce-sector="${id}">FORWARD DEPLOY (-4 PC)</button>
          </div>
        </div>
      `;
    }).join('');

    $('defence-sectors-list').querySelectorAll('[data-reinforce-sector]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.reinforceSector;
        if (state.parliament.politicalCapital < 4) return showToast('Need 4 Political Capital for emergency deployment.', 'warn');
        state.parliament.politicalCapital -= 4;
        state.economy.deficit += 0.15;
        state.defence.sectors[id].readiness = clamp(state.defence.sectors[id].readiness + 7, 15, 100);
        state.defence.sectors[id].tension = clamp(state.defence.sectors[id].tension - 5, 8, 95);
        AudioEngine.click();
        showToast(`Reinforced ${state.defence.sectors[id].name}.`, 'success');
        renderAll();
      });
    });

    $('def-indigenous-ratio').textContent = `INDIGENOUS: ${Math.round(state.defence.indigenousRatio)}%`;

    $('procurement-indigenous-list').innerHTML = PROCUREMENT_CATALOG.indigenous.map((item) => {
      const active = state.defence.activeOrders.find((o) => o.id === item.id);
      return `
        <div class="action-card">
          <div class="action-card-top">
            <span class="action-card-title">${esc(item.name)}</span>
            <span class="badge badge-blue mono">${active ? `${active.remaining} MO LEFT` : `${item.months} MO`}</span>
          </div>
          <p class="action-card-desc">${esc(item.desc)}</p>
          <div class="action-card-tags">
            <span class="badge badge-emerald">+${item.ready} Ready / +${item.mod} Mod</span>
            <span class="badge badge-neutral">Deficit +${item.cost}%</span>
          </div>
          <button class="btn-secondary" data-buy-ind="${item.id}" ${active ? 'disabled' : ''}>${active ? 'IN PRODUCTION' : 'COMMISSION ORDER'}</button>
        </div>
      `;
    }).join('');

    $('procurement-foreign-list').innerHTML = PROCUREMENT_CATALOG.foreign.map((item) => {
      const cd = state.actionCooldowns['buy_' + item.id] || 0;
      return `
        <div class="action-card">
          <div class="action-card-top">
            <span class="action-card-title">${esc(item.name)}</span>
            <span class="badge badge-saffron mono">-$${item.forex}B FOREX</span>
          </div>
          <p class="action-card-desc">${esc(item.desc)}</p>
          <div class="action-card-tags">
            <span class="badge badge-emerald">Instant +${item.ready} Ready</span>
            <span class="badge badge-neutral">${item.supplier.toUpperCase()} Rel +8</span>
          </div>
          <button class="btn-secondary" data-buy-for="${item.id}" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `COOLDOWN (${cd} MO)` : 'EXECUTE FAST-TRACK BUY'}</button>
        </div>
      `;
    }).join('');

    $('procurement-indigenous-list').querySelectorAll('[data-buy-ind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = PROCUREMENT_CATALOG.indigenous.find((x) => x.id === btn.dataset.buyInd);
        if (!item) return;
        state.economy.deficit += item.cost * 0.5;
        state.defence.activeOrders.push({ ...item, remaining: item.months, monthlyCost: item.cost / item.months });
        addTicker(state, `DAC clears indigenous order for ${item.name}.`);
        AudioEngine.success();
        showToast(`Commissioned ${item.name} (${item.months} months).`, 'success');
        renderAll();
      });
    });

    $('procurement-foreign-list').querySelectorAll('[data-buy-for]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = PROCUREMENT_CATALOG.foreign.find((x) => x.id === btn.dataset.buyFor);
        if (!item) return;
        if (state.economy.forex < item.forex + 200) return showToast('Forex reserves too low for foreign arms purchase.', 'danger');
        state.economy.forex -= item.forex;
        const br = state.defence.branches[item.branch];
        br.readiness = clamp(br.readiness + item.ready, 15, 100);
        br.modernization = clamp(br.modernization + item.mod, 15, 100);
        state.defence.indigenousRatio = clamp(state.defence.indigenousRatio + item.ind, 25, 95);
        const sup = state.diplomacy.nations[item.supplier];
        if (sup) {
          sup.relation = clamp(sup.relation + 8, -100, 100);
          sup.rivals.forEach((rk) => {
            if (state.diplomacy.nations[rk]) state.diplomacy.nations[rk].relation = clamp(state.diplomacy.nations[rk].relation - 4, -100, 100);
          });
        }
        state.actionCooldowns['buy_' + item.id] = 6;
        addTicker(state, `Fast-track defence deal signed: ${item.name}.`);
        AudioEngine.memo();
        showToast(`Inducted ${item.name} immediately.`, 'success');
        renderAll();
      });
    });
  }

  function renderMEATab() {
    const totalPacts = Object.values(state.diplomacy.nations).reduce((a, n) => a + n.pacts.length, 0);
    $('mea-autonomy-score').textContent = `STRATEGIC AUTONOMY: ${Math.round(state.diplomacy.autonomy)}`;
    $('mea-active-pacts').textContent = `ACTIVE PACTS: ${totalPacts}`;

    $('mea-nations-grid').innerHTML = Object.entries(state.diplomacy.nations).map(([key, n]) => {
      const badgeCls = n.relation >= 35 ? 'badge-emerald' : n.relation >= -10 ? 'badge-saffron' : 'badge-crimson';
      const sign = n.relation > 0 ? '+' : '';
      return `
        <button type="button" class="nation-card ${state.selectedNation === key ? 'selected' : ''}" data-select-nation="${key}">
          <div class="nation-card-head">
            <span class="nation-name">${esc(n.name)}</span>
            <span class="badge mono ${badgeCls}">${sign}${Math.round(n.relation)}</span>
          </div>
          <div class="nation-meta">
            <span>Trade: $${Math.round(n.trade)}B</span>
            <span>${n.pacts.length} Pact${n.pacts.length === 1 ? '' : 's'}</span>
          </div>
        </button>
      `;
    }).join('');

    $('mea-nations-grid').querySelectorAll('[data-select-nation]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedNation = btn.dataset.selectNation;
        AudioEngine.click();
        renderMEATab();
      });
    });

    const cur = state.diplomacy.nations[state.selectedNation];
    if (!cur) return;
    const sign = cur.relation > 0 ? '+' : '';
    $('mea-selected-name').textContent = cur.name;
    $('mea-selected-role').textContent = cur.role;
    const sc = $('mea-selected-score');
    sc.textContent = `${sign}${Math.round(cur.relation)}`;
    sc.className = `mono badge ${cur.relation >= 35 ? 'badge-emerald' : cur.relation >= -10 ? 'badge-saffron' : 'badge-crimson'}`;
    $('mea-selected-trade').textContent = `$${Math.round(cur.trade)}B / yr`;
    $('mea-selected-pacts').textContent = cur.pacts.length ? cur.pacts.join(', ') : 'None';
    $('mea-selected-rivals').textContent = cur.rivals.length ? cur.rivals.map((r) => state.diplomacy.nations[r].name).join(', ') : 'Minimal';
    $('mea-selected-bar').style.width = `${clamp((cur.relation + 100) / 2, 2, 100)}%`;
    $('mea-selected-brief').textContent = cur.brief;

    $('mea-actions-grid').innerHTML = DIPLO_ACTIONS.map((act) => {
      const cdKey = `mea_${state.selectedNation}_${act.id}`;
      const cd = state.actionCooldowns[cdKey] || 0;
      const alreadyPact = act.pact && cur.pacts.includes(act.pact);
      return `
        <button type="button" class="diplo-btn" data-diplo-act="${act.id}" ${cd > 0 || alreadyPact ? 'disabled' : ''}>
          <span class="diplo-btn-title">
            <span>${esc(act.name)}</span>
            <span class="mono badge badge-neutral">${alreadyPact ? 'ACTIVE' : cd > 0 ? `${cd} MO` : `-${act.costPC} PC`}</span>
          </span>
          <span class="diplo-btn-sub">${esc(act.desc)}</span>
        </button>
      `;
    }).join('');

    $('mea-actions-grid').querySelectorAll('[data-diplo-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = DIPLO_ACTIONS.find((x) => x.id === btn.dataset.diploAct);
        if (!act) return;
        if (state.parliament.politicalCapital < act.costPC) return showToast(`Need ${act.costPC} Political Capital.`, 'warn');
        state.parliament.politicalCapital -= act.costPC;
        cur.relation = clamp(cur.relation + (act.rel || 0), -100, 100);
        if (act.trade) cur.trade = clamp(cur.trade + act.trade, 8, 420);
        if (act.inf) state.diplomacy.influence = clamp(state.diplomacy.influence + act.inf, 10, 100);
        if (act.autonomy) state.diplomacy.autonomy = clamp(state.diplomacy.autonomy + act.autonomy, 15, 100);
        if (act.forex) state.economy.forex += act.forex;
        if (act.infBoost) state.modifiers.inflation += act.infBoost;
        if (act.sec) state.defence.sectors.indian_ocean.readiness = clamp(state.defence.sectors.indian_ocean.readiness + act.sec, 15, 100);
        if (act.navy) state.defence.branches.navy.readiness = clamp(state.defence.branches.navy.readiness + act.navy, 15, 100);
        if (act.pact && !cur.pacts.includes(act.pact)) {
          cur.pacts.push(act.pact);
          addMilestone(state, `Signed ${act.pact} with ${cur.name}.`);
        }

        // Strategic Autonomy Rival Friction
        if (act.rel > 0 && cur.rivals.length && act.id !== 'neutrality') {
          cur.rivals.forEach((rk) => {
            const rival = state.diplomacy.nations[rk];
            if (rival) rival.relation = clamp(rival.relation - Math.round(act.rel * 0.45), -100, 100);
          });
          state.diplomacy.autonomy = clamp(state.diplomacy.autonomy - 2, 15, 100);
        }

        state.actionCooldowns[`mea_${state.selectedNation}_${act.id}`] = 4;
        addTicker(state, `MEA DISPATCH: India concludes ${act.name} with ${cur.name}.`);
        AudioEngine.memo();
        showToast(`${act.name} executed with ${cur.name}.`, 'success');
        renderAll();
      });
    });
  }

  function renderHomeTab() {
    const stab = Math.round(state.parliament.coalitionStability);
    const cs = $('home-coalition-status');
    cs.textContent = `COALITION STABILITY: ${stab}%`;
    cs.className = `status-chip mono ${stab >= 65 ? 'chip-stable' : stab >= 45 ? 'chip-warn' : 'chip-danger'}`;
    $('home-polcap-chip').textContent = `POL CAP: ${Math.round(state.parliament.politicalCapital)}`;

    const app = getApproval(state);
    $('home-weighted-approval').textContent = `AVG: ${app.toFixed(1)}%`;

    const demoMeta = [
      ['urban', 'Urban Middle Class', 'fill-blue'],
      ['rural', 'Rural & Farmers', 'fill-emerald'],
      ['youth', 'Youth & Tech Sector', 'fill-saffron'],
      ['business', 'Business & Industry', 'fill-blue']
    ];
    $('demographics-list').innerHTML = demoMeta.map(([k, label, fill]) => {
      const val = Math.round(state.demographics[k]);
      return `
        <div class="meter-row"><span>${label}</span><span class="mono">${val}%</span></div>
        <div class="progress-track"><div class="progress-fill ${val < 40 ? 'fill-crimson' : fill}" style="width:${val}%"></div></div>
      `;
    }).join('');

    $('home-stability-chip').textContent = `STABILITY: ${Math.round(state.home.stability)}%`;
    $('home-internal-val').textContent = `${Math.round(state.home.stability)}%`;
    $('home-internal-bar').style.width = `${Math.round(state.home.stability)}%`;
    $('home-cyber-val').textContent = `${Math.round(state.home.cyber)}%`;
    $('home-cyber-bar').style.width = `${Math.round(state.home.cyber)}%`;
    $('home-disaster-val').textContent = `${Math.round(state.home.disaster)}%`;
    $('home-disaster-bar').style.width = `${Math.round(state.home.disaster)}%`;

    // Bills list with live passage probability
    $('legislation-list').innerHTML = BILLS_CATALOG.map((bill) => {
      const passed = state.parliament.passedBills.includes(bill.id);
      const seatMargin = (state.parliament.seats - 272) * 0.008;
      const prob = Math.round(clamp((0.52 + seatMargin + (state.parliament.coalitionStability - 60) * 0.006 - bill.difficulty) * 100, 12, 97));
      return `
        <div class="bill-card ${passed ? 'passed' : ''}">
          <div class="bill-head">
            <span class="bill-title">${esc(bill.title)}</span>
            <span class="badge mono ${passed ? 'badge-emerald' : prob >= 65 ? 'badge-blue' : 'badge-saffron'}">
              ${passed ? 'ENACTED' : `${prob}% PASS ODDS`}
            </span>
          </div>
          <p class="bill-desc">${esc(bill.desc)}</p>
          <div class="bill-footer">
            <div class="bill-effects">${bill.tags.map((t) => `<span class="badge badge-neutral">${esc(t)}</span>`).join('')}</div>
            <button class="btn-primary" data-table-bill="${bill.id}" ${passed ? 'disabled' : ''}>
              ${passed ? 'LAW IN FORCE' : `TABLE BILL (-${bill.pc} PC)`}
            </button>
          </div>
        </div>
      `;
    }).join('');

    $('legislation-list').querySelectorAll('[data-table-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bill = BILLS_CATALOG.find((b) => b.id === btn.dataset.tableBill);
        if (!bill) return;
        if (state.parliament.politicalCapital < bill.pc) return showToast(`Need ${bill.pc} Political Capital to table this bill.`, 'warn');
        if (state.parliament.seats < 272) return showToast('You lack a 272-seat Lok Sabha majority to pass legislation!', 'danger');

        state.parliament.politicalCapital -= bill.pc;
        const seatMargin = (state.parliament.seats - 272) * 0.008;
        const prob = clamp(0.52 + seatMargin + (state.parliament.coalitionStability - 60) * 0.006 - bill.difficulty, 0.12, 0.97);

        if (Math.random() <= prob) {
          state.parliament.passedBills.push(bill.id);
          bill.onPass(state);
          clampAllState();
          addTicker(state, `SANSAD BHAVAN: Lok Sabha passes "${bill.title}" by division vote.`);
          addMilestone(state, `Enacted legislation: ${bill.title}.`);
          AudioEngine.success();
          showToast(`Bill Enacted: ${bill.title}!`, 'success');
        } else {
          state.parliament.coalitionStability = clamp(state.parliament.coalitionStability - 8, 10, 100);
          addTicker(state, `PARLIAMENT SETBACK: "${bill.title}" stalled in committee amid coalition dissent.`);
          AudioEngine.crisis();
          showToast(`Bill Defeated in Lok Sabha! Coalition stability fell.`, 'danger');
        }
        renderAll();
      });
    });
  }

  function renderInfraTab() {
    const activeCount = state.projects.filter((p) => p.status === 'active').length;
    const doneCount = state.projects.filter((p) => p.status === 'completed').length;
    $('infra-active-count').textContent = `ACTIVE MISSIONS: ${activeCount} / 3`;
    $('infra-completed-count').textContent = `COMPLETED: ${doneCount}`;

    $('megaprojects-grid').innerHTML = MEGAPROJECTS_CATALOG.map((spec) => {
      const ps = state.projects.find((x) => x.id === spec.id);
      const pct = Math.min(100, Math.round((ps.progress / spec.months) * 100));
      const cardCls = ps.status === 'completed' ? 'completed-project' : ps.status === 'active' ? 'active-project' : '';
      const badgeCls = ps.status === 'completed' ? 'badge-emerald' : ps.status === 'active' ? 'badge-saffron' : 'badge-blue';
      const statusTxt = ps.status === 'completed' ? 'OPERATIONAL' : ps.status === 'active' ? `${pct}% BUILT` : spec.category;

      return `
        <article class="project-card ${cardCls}">
          <div class="project-head">
            <h3>${esc(spec.name)}</h3>
            <span class="badge mono ${badgeCls}">${esc(statusTxt)}</span>
          </div>
          <p class="project-desc">${esc(spec.desc)}</p>
          <div class="project-buffs">${spec.buffTags.map((b) => `<span class="badge badge-neutral">${esc(b)}</span>`).join('')}</div>
          <div class="meter-row">
            <span>${ps.status === 'completed' ? 'Mission Complete' : `Est. Timeline: ${spec.months} Months`}</span>
            <span class="mono">${pct}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${ps.status === 'completed' ? 'fill-emerald' : 'fill-saffron'}" style="width:${pct}%"></div></div>
          <div class="project-footer">
            <span class="small-muted mono">Cost: +${spec.monthlyCost.toFixed(2)}% Deficit/mo</span>
            ${
              ps.status === 'idle'
                ? `<button class="btn-primary" data-start-proj="${spec.id}" ${activeCount >= 3 ? 'disabled' : ''}>LAUNCH MISSION</button>`
                : ps.status === 'active'
                  ? `<button class="btn-ghost" data-pause-proj="${spec.id}">PAUSE</button>`
                  : `<span class="badge badge-emerald">BUFFS ACTIVE</span>`
            }
          </div>
        </article>
      `;
    }).join('');

    $('megaprojects-grid').querySelectorAll('[data-start-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ps = state.projects.find((x) => x.id === btn.dataset.startProj);
        const spec = MEGAPROJECTS_CATALOG.find((x) => x.id === btn.dataset.startProj);
        if (!ps || !spec) return;
        ps.status = 'active';
        addTicker(state, `PMO LAUNCH: Construction begins on ${spec.name}.`);
        AudioEngine.success();
        showToast(`Launched Mega-Project: ${spec.name}.`, 'success');
        renderAll();
      });
    });

    $('megaprojects-grid').querySelectorAll('[data-pause-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ps = state.projects.find((x) => x.id === btn.dataset.pauseProj);
        if (ps) ps.status = 'idle';
        AudioEngine.click();
        renderAll();
      });
    });
  }

  /* ----------------------- SPEED, TOAST & CONTROLS ---------------------- */
  function setSpeed(spd) {
    state.speed = spd;
    if (timerId) { clearInterval(timerId); timerId = null; }
    document.querySelectorAll('.time-controls [data-speed]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.speed) === spd);
    });
    if (spd === 1) timerId = setInterval(advanceMonth, 2400);
    if (spd === 2) timerId = setInterval(advanceMonth, 1100);
  }

  function showToast(msg, type = 'info') { if (window.__raisinaInTick) return;
    const c = $('toast-container');
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3200);
  }

  /* ---------------------- ONBOARDING MODAL LOGIC ------------------------ */
  function openOnboarding() {
    setSpeed(0);
    onboardStep = 1;
    updateOnboardingUI();
    $('modal-onboarding').classList.remove('hidden');
  }

  function updateOnboardingUI() {
    $('onboard-step-indicator').textContent = `STEP ${onboardStep} / 3`;
    document.querySelectorAll('.onboard-step').forEach((el) => {
      el.classList.toggle('hidden', Number(el.dataset.step) !== onboardStep);
    });
    $('btn-onboard-prev').classList.toggle('hidden', onboardStep === 1);
    $('btn-onboard-next').classList.toggle('hidden', onboardStep === 3);
    $('btn-onboard-start').classList.toggle('hidden', onboardStep !== 3);
  }

  function startNewCampaign(diff) {
    state = createInitialState(diff);
    setSpeed(0);
    $('modal-onboarding').classList.add('hidden');
    $('modal-endgame').classList.add('hidden');
    $('modal-event').classList.add('hidden');
    AudioEngine.success();
    autoSave();
    renderAll();
    showToast(`Sworn in as Prime Minister (${DIFFICULTIES[diff].label} Mandate).`, 'success');
  }

  /* ----------------------- WIRE ALL EVENT LISTENERS --------------------- */
  function bindEvents() {
    // Left Rail Tab Navigation
    document.querySelectorAll('.nav-btn[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        state.activeTab = tab;
        document.querySelectorAll('.nav-btn').forEach((b) => {
          const active = b.dataset.tab === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('.tab-view').forEach((v) => {
          v.classList.toggle('active', v.id === `tab-${tab}`);
        });
        AudioEngine.click();
      });
    });

    // Time Controls
    $('btn-pause').addEventListener('click', () => { AudioEngine.click(); setSpeed(0); });
    $('btn-speed-1x').addEventListener('click', () => { AudioEngine.click(); setSpeed(1); });
    $('btn-speed-2x').addEventListener('click', () => { AudioEngine.click(); setSpeed(2); });
    $('btn-next-month').addEventListener('click', () => { AudioEngine.click(); advanceMonth(); });

    // Spacebar shortcut to advance 1 month when no modal is open
    document.addEventListener('keydown', (ev) => {
      if (ev.code === 'Space' && !['INPUT', 'BUTTON', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        const anyModalOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.classList.contains('hidden'));
        if (!anyModalOpen) {
          ev.preventDefault();
          advanceMonth();
        }
      }
    });

    // Audio, Save/Load, New Game
    $('btn-audio-toggle').addEventListener('click', (ev) => {
      AudioEngine.enabled = !AudioEngine.enabled;
      ev.currentTarget.textContent = AudioEngine.enabled ? '🔊' : '🔇';
      ev.currentTarget.setAttribute('aria-pressed', String(AudioEngine.enabled));
      if (AudioEngine.enabled) AudioEngine.click();
    });

    $('btn-save-load').addEventListener('click', () => {
      setSpeed(0);
      renderSaveSlots();
      $('modal-saves').classList.remove('hidden');
      AudioEngine.click();
    });
    $('btn-close-saves').addEventListener('click', () => $('modal-saves').classList.add('hidden'));
    $('btn-new-game').addEventListener('click', () => { AudioEngine.click(); openOnboarding(); });
    $('btn-endgame-new').addEventListener('click', () => { $('modal-endgame').classList.add('hidden'); openOnboarding(); });

    // Onboarding Controls
    $('btn-onboard-prev').addEventListener('click', () => { onboardStep = Math.max(1, onboardStep - 1); updateOnboardingUI(); AudioEngine.click(); });
    $('btn-onboard-next').addEventListener('click', () => { onboardStep = Math.min(3, onboardStep + 1); updateOnboardingUI(); AudioEngine.click(); });
    $('btn-onboard-skip').addEventListener('click', () => startNewCampaign(selectedDifficulty));
    $('btn-onboard-start').addEventListener('click', () => startNewCampaign(selectedDifficulty));

    document.querySelectorAll('.diff-card[data-difficulty]').forEach((card) => {
      card.addEventListener('click', () => {
        selectedDifficulty = card.dataset.difficulty;
        document.querySelectorAll('.diff-card').forEach((c) => c.classList.toggle('selected', c === card));
        AudioEngine.click();
      });
    });

    // Interactive SVG Map Hover & Click
    const tooltip = $('map-tooltip');
    document.querySelectorAll('#strategic-map [data-zone]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const intel = getZoneIntel(el.dataset.zone);
        $('tooltip-title').textContent = intel.title;
        const st = $('tooltip-status');
        st.textContent = intel.cls === 'state-flashpoint' ? 'FLASHPOINT' : intel.cls === 'state-elevated' ? 'ELEVATED' : 'STABLE';
        st.className = `badge ${intel.cls === 'state-flashpoint' ? 'badge-crimson' : intel.cls === 'state-elevated' ? 'badge-saffron' : 'badge-emerald'}`;
        $('tooltip-desc').textContent = intel.desc;
        $('tooltip-metrics').innerHTML = intel.metrics.map((m) => `<span>${esc(m)}</span>`).join('');
        tooltip.classList.remove('hidden');
      });
      el.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      el.addEventListener('click', () => {
        const z = el.dataset.zone;
        const targetTab = ['northern_border', 'western_border', 'indian_ocean', 'cyber_space'].includes(z) ? 'defence' : z === 'south_asia' ? 'mea' : 'home';
        document.querySelector(`.nav-btn[data-tab="${targetTab}"]`).click();
      });
    });

    // Finance Budget Sliders
    document.querySelectorAll('#budget-sliders input[data-budget]').forEach((sl) => {
      sl.addEventListener('input', () => {
        state.budget[sl.dataset.budget] = Number(sl.value);
        renderFinanceTab();
        renderCharts();
      });
    });

    // Auto-Balance Budget to 100%
    $('btn-autobalance-budget').addEventListener('click', () => {
      const keys = Object.keys(state.budget);
      const total = getBudgetTotal(state);
      if (total === 100) return;
      let running = 0;
      keys.forEach((k, i) => {
        if (i === keys.length - 1) {
          state.budget[k] = Math.max(4, 100 - running);
        } else {
          const scaled = Math.max(4, Math.round((state.budget[k] / total) * 100));
          state.budget[k] = scaled;
          running += scaled;
        }
      });
      AudioEngine.click();
      showToast('Union Budget balanced cleanly to 100%.', 'success');
      renderAll();
    });

    // Finance Policy Sliders
    document.querySelectorAll('#tax-sliders input[data-policy]').forEach((sl) => {
      sl.addEventListener('input', () => {
        state.policy[sl.dataset.policy] = Number(sl.value);
        renderFinanceTab();
      });
    });

    // RBI & Disinvestment Actions
    $('btn-rbi-rate-hike').addEventListener('click', () => {
      if (state.actionCooldowns.rbi) return showToast(`RBI Monetary Policy Committee cooldown: ${state.actionCooldowns.rbi} mo.`, 'warn');
      state.rbiRate = clamp(state.rbiRate + 0.5, 4.0, 9.5);
      state.actionCooldowns.rbi = 3;
      addTicker(state, `RBI MPC hikes repo rate by 50 bps to ${state.rbiRate.toFixed(2)}% to anchor inflation.`);
      AudioEngine.click();
      showToast(`Repo Rate raised to ${state.rbiRate.toFixed(2)}%.`, 'info');
      renderAll();
    });

    $('btn-rbi-rate-cut').addEventListener('click', () => {
      if (state.actionCooldowns.rbi) return showToast(`RBI Monetary Policy Committee cooldown: ${state.actionCooldowns.rbi} mo.`, 'warn');
      state.rbiRate = clamp(state.rbiRate - 0.5, 4.0, 9.5);
      state.actionCooldowns.rbi = 3;
      addTicker(state, `RBI MPC cuts repo rate by 50 bps to ${state.rbiRate.toFixed(2)}% to spur credit & GDP.`);
      AudioEngine.click();
      showToast(`Repo Rate lowered to ${state.rbiRate.toFixed(2)}%.`, 'success');
      renderAll();
    });

    $('btn-disinvestment').addEventListener('click', () => {
      if (state.actionCooldowns.disinv) return showToast(`Disinvestment drive cooldown: ${state.actionCooldowns.disinv} mo.`, 'warn');
      state.economy.deficit = clamp(state.economy.deficit - 0.45, 1.5, 13.5);
      state.economy.treasuryCr += 0.8;
      state.demographics.business = clamp(state.demographics.business + 4, 5, 95);
      state.demographics.rural = clamp(state.demographics.rural - 2, 5, 95);
      state.actionCooldowns.disinv = 6;
      addTicker(state, 'North Block executes strategic PSU stake sale, trimming fiscal deficit.');
      AudioEngine.memo();
      showToast('PSU Disinvestment completed: Deficit -0.45%.', 'success');
      renderAll();
    });

    // Defence Branch Weight Sliders (Auto-normalize to 100%)
    document.querySelectorAll('#service-branches-grid input[data-branch-share]').forEach((sl) => {
      sl.addEventListener('input', () => {
        const changed = sl.dataset.branchShare;
        const val = Number(sl.value);
        const others = Object.keys(state.defence.branches).filter((k) => k !== changed);
        const rem = 100 - val;
        const sumOthers = others.reduce((a, k) => a + state.defence.branches[k].share, 0) || 1;
        state.defence.branches[changed].share = val;
        state.defence.branches[others[0]].share = Math.max(15, Math.round((state.defence.branches[others[0]].share / sumOthers) * rem));
        state.defence.branches[others[1]].share = Math.max(15, 100 - val - state.defence.branches[others[0]].share);
        renderDefenceTab();
      });
    });

    // Home Affairs & Parliament Quick Actions
    $('btn-party-whip').addEventListener('click', () => {
      if (state.parliament.politicalCapital < 10) return showToast('Need 10 Political Capital to issue Coalition Whip.', 'warn');
      state.parliament.politicalCapital -= 10;
      state.parliament.coalitionStability = clamp(state.parliament.coalitionStability + 12, 10, 100);
      AudioEngine.memo();
      showToast('Coalition Whip issued: Alliance Stability +12%.', 'success');
      renderAll();
    });

    $('btn-disaster-fund').addEventListener('click', () => {
      if (state.actionCooldowns.ndma) return showToast(`NDMA top-up cooldown: ${state.actionCooldowns.ndma} mo.`, 'warn');
      state.economy.deficit += 0.25;
      state.home.disaster = clamp(state.home.disaster + 10, 15, 100);
      state.actionCooldowns.ndma = 4;
      AudioEngine.click();
      showToast('NDMA Disaster Relief Reserve topped up (+10%).', 'success');
      renderAll();
    });

    $('btn-cyber-drill').addEventListener('click', () => {
      if (state.actionCooldowns.cyber) return showToast(`CERT-In drill cooldown: ${state.actionCooldowns.cyber} mo.`, 'warn');
      state.economy.deficit += 0.2;
      state.home.cyber = clamp(state.home.cyber + 9, 15, 100);
      state.defence.sectors.cyber_space.readiness = clamp(state.defence.sectors.cyber_space.readiness + 6, 15, 100);
      state.actionCooldowns.cyber = 4;
      AudioEngine.click();
      showToast('CERT-In National Cyber Hardening Drill completed (+9%).', 'success');
      renderAll();
    });

    $('btn-public-outreach').addEventListener('click', () => {
      if (state.parliament.politicalCapital < 8) return showToast('Need 8 Political Capital for National Address.', 'warn');
      state.parliament.politicalCapital -= 8;
      state.demographics.urban = clamp(state.demographics.urban + 3, 5, 95);
      state.demographics.rural = clamp(state.demographics.rural + 3, 5, 95);
      state.demographics.youth = clamp(state.demographics.youth + 3, 5, 95);
      addTicker(state, 'PM addresses the nation outlining economic reforms and infrastructure milestones.');
      AudioEngine.memo();
      showToast('National Outreach lifted public approval across demographics.', 'success');
      renderAll();
    });
  }

  /* --------------------------- INITIALIZE ------------------------------- */
  function init() {
    bindEvents();
    if (window.RaisinaExpansion) window.RaisinaExpansion.onInit();
    if (window.RaisinaExpansionV13) window.RaisinaExpansionV13.onInit();
    if (window.RaisinaExpansionV14) window.RaisinaExpansionV14.onInit();
    if (window.RaisinaExpansionV15) window.RaisinaExpansionV15.onInit();
    if (window.RaisinaExpansionV16) window.RaisinaExpansionV16.onInit();
    if (window.RaisinaEngineV20) window.RaisinaEngineV20.onInit();
    if (window.RaisinaTutorialV21) window.RaisinaTutorialV21.onInit();
    if (window.RaisinaRealismV22) window.RaisinaRealismV22.onInit();
    if (window.RaisinaContentV25) window.RaisinaContentV25.onInit();
    if (window.RaisinaGrandV30) window.RaisinaGrandV30.onInit();
    if (window.RaisinaFeaturesV35) window.RaisinaFeaturesV35.onInit();
    if (window.RaisinaFeaturesV40) window.RaisinaFeaturesV40.onInit();
    if (window.RaisinaFeaturesV45) window.RaisinaFeaturesV45.onInit();
    if (window.RaisinaFeaturesV50) window.RaisinaFeaturesV50.onInit();
    if (window.RaisinaPolishV55) window.RaisinaPolishV55.onInit();
    if (window.RaisinaFeaturesV60) window.RaisinaFeaturesV60.onInit();
    if (window.RaisinaFeaturesV65) window.RaisinaFeaturesV65.onInit();
    if (window.RaisinaFeaturesV70) window.RaisinaFeaturesV70.onInit();
    if (window.RaisinaFeaturesV75) window.RaisinaFeaturesV75.onInit();
    if (window.RaisinaFeaturesV80) window.RaisinaFeaturesV80.onInit();
    if (window.RaisinaFeaturesV85) window.RaisinaFeaturesV85.onInit();
    if (window.RaisinaFeaturesV90) window.RaisinaFeaturesV90.onInit();
    if (window.RaisinaFeaturesV95) window.RaisinaFeaturesV95.onInit();
    if (window.RaisinaFeaturesV100) window.RaisinaFeaturesV100.onInit();
    if (window.RaisinaFeaturesV105) window.RaisinaFeaturesV105.onInit();
    if (window.RaisinaFeaturesV110) window.RaisinaFeaturesV110.onInit();
    if (window.RaisinaFeaturesV115) window.RaisinaFeaturesV115.onInit();
    if (window.RaisinaFeaturesV120) window.RaisinaFeaturesV120.onInit();
    if (window.RaisinaFeaturesV125) window.RaisinaFeaturesV125.onInit();
    if (window.RaisinaFeaturesV130) window.RaisinaFeaturesV130.onInit();
    if (window.RaisinaFeaturesV135) window.RaisinaFeaturesV135.onInit();
    if (window.RaisinaFeaturesV140) window.RaisinaFeaturesV140.onInit();
    if (window.RaisinaFeaturesV145) window.RaisinaFeaturesV145.onInit();
    if (window.RaisinaCoreV150) window.RaisinaCoreV150.onInit();
    if (window.RaisinaAIPM) window.RaisinaAIPM.onInit();
    if (window.RaisinaAICabinetV165) window.RaisinaAICabinetV165.onInit();
    if (window.RaisinaAIGeoV170) window.RaisinaAIGeoV170.onInit();
    if (window.RaisinaAIParlV180) window.RaisinaAIParlV180.onInit();
    if (window.RaisinaAIFedV185) window.RaisinaAIFedV185.onInit();
    if (window.RaisinaAIIntelV190) window.RaisinaAIIntelV190.onInit();
    if (window.RaisinaAISovV200) window.RaisinaAISovV200.onInit();
    if (window.RaisinaAILiveOpsV210) window.RaisinaAILiveOpsV210.onInit();
    if (window.RaisinaAICmdV215) window.RaisinaAICmdV215.onInit();
    if (window.RaisinaUXv205) window.RaisinaUXv205.onInit();
    const hasAuto = Boolean(localStorage.getItem(STORAGE_PREFIX + 'auto'));
    if (hasAuto && loadFromSlot('auto')) {
      showToast('Restored your latest South Block Auto-Save.', 'info');
    } else {
      renderAll();
      openOnboarding();
    }
  }

  window.RaisinaBridge = {
    getState: () => state,
    setState: (nextState) => { state = nextState; },
    clamp, rnd, esc, formatDate, getApproval, getSecurityIndex, getBudgetTotal,
    setSpeed, renderAll, autoSave, clampAllState, addTicker, addMemo, addMilestone,
    showToast, AudioEngine
  };

  document.addEventListener('DOMContentLoaded', init);
})();
