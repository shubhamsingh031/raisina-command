/* ==========================================================================
   RAISINA COMMAND v2.5 — BHARAT GRAND CONTENT PACK
   - All 28 States & 8 Union Territories (Exact 543 Lok Sabha Seats)
   - 24-Program Strategic Tech & National Capability Tree (4 Branches)
   - 4 Extended Diplomatic Partners (AU, UK, Israel, Australia)
   - 40 New Late-2026 & Near-Future Branching Events + 6 Delayed Chains
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ------------- ALL 28 STATES + 8 UTs (EXACTLY 543 LS SEATS) ----------- */
  const STATES_CATALOG = [
    // 28 STATES (524 Seats)
    { id: 'up', name: 'Uttar Pradesh', type: 'State', region: 'North', seats: 80, gsdpPct: 8.6, dev: 61, align: 64, campKey: 'north', spec: 'Defence Industrial Corridor, Jewar Mega-Airport, expressway grid & decisive 80-seat heartland.' },
    { id: 'mh', name: 'Maharashtra', type: 'State', region: 'West', seats: 48, gsdpPct: 13.8, dev: 82, align: 60, campKey: 'west', spec: 'Mumbai financial capital, Vadhavan deep-water port, Pune auto/IT belt & Samruddhi corridor.' },
    { id: 'wb', name: 'West Bengal', type: 'State', region: 'East', seats: 42, gsdpPct: 5.7, dev: 66, align: 46, campKey: 'east', spec: 'Siliguri Strategic Corridor, Haldia-Kolkata eastern maritime gateway & Bay of Bengal trade hub.' },
    { id: 'br', name: 'Bihar', type: 'State', region: 'East', seats: 40, gsdpPct: 3.1, dev: 52, align: 60, campKey: 'east', spec: 'High-growth demographic dividend, eastern expressways, ethanol/agri processing & flood-resilience belt.' },
    { id: 'tn', name: 'Tamil Nadu', type: 'State', region: 'South', seats: 39, gsdpPct: 9.1, dev: 84, align: 44, campKey: 'south', spec: 'India’s electronics, EV & smartphone export engine, space propulsion hub & deep coastal ports.' },
    { id: 'mp', name: 'Madhya Pradesh', type: 'State', region: 'North', seats: 29, gsdpPct: 4.7, dev: 63, align: 68, campKey: 'north', spec: 'Central logistics heartland, wheat & pulse breadbasket, solar parks and clean cities.' },
    { id: 'ka', name: 'Karnataka', type: 'State', region: 'South', seats: 28, gsdpPct: 8.4, dev: 83, align: 54, campKey: 'south', spec: 'Bengaluru global AI, SaaS, aerospace (HAL/ISRO) and deep-tech R&D nerve centre.' },
    { id: 'gj', name: 'Gujarat', type: 'State', region: 'West', seats: 26, gsdpPct: 8.3, dev: 81, align: 74, campKey: 'west', spec: 'Dholera/Sanand semiconductor fabs, GIFT City IFSC, Mundra maritime logistics & green hydrogen.' },
    { id: 'rj', name: 'Rajasthan', type: 'State', region: 'North', seats: 25, gsdpPct: 5.1, dev: 65, align: 63, campKey: 'north', spec: 'Western border deterrence shield, Thar mega solar parks, petrochemicals & tourism.' },
    { id: 'ap', name: 'Andhra Pradesh', type: 'State', region: 'South', seats: 25, gsdpPct: 4.9, dev: 70, align: 62, campKey: 'south', spec: 'Sriharikota ISRO spaceport, Visakhapatnam Eastern Naval Command & green ammonia coast.' },
    { id: 'od', name: 'Odisha', type: 'State', region: 'East', seats: 21, gsdpPct: 2.9, dev: 64, align: 65, campKey: 'east', spec: 'Steel, aluminium & rare-earth mineral belt, Abdul Kalam Island missile range & cyclone-resilience model.' },
    { id: 'kl', name: 'Kerala', type: 'State', region: 'South', seats: 20, gsdpPct: 3.8, dev: 86, align: 42, campKey: 'south', spec: 'Vizhinjam deep-water transshipment port, Kochi Naval Shipyard (INS Vikrant) & high human-development hub.' },
    { id: 'tg', name: 'Telangana', type: 'State', region: 'South', seats: 17, gsdpPct: 5.0, dev: 79, align: 52, campKey: 'south', spec: 'Hyderabad pharma & vaccine capital of the world, GCC tech hub & missile/DRDO R&D cluster.' },
    { id: 'as', name: 'Assam', type: 'State', region: 'Northeast', seats: 14, gsdpPct: 1.9, dev: 60, align: 66, campKey: 'ne', spec: 'Morigaon semiconductor OSAT hub, Act East gateway to ASEAN, Brahmaputra logistics & oilfields.' },
    { id: 'jh', name: 'Jharkhand', type: 'State', region: 'East', seats: 14, gsdpPct: 1.5, dev: 56, align: 55, campKey: 'east', spec: 'Coal, uranium & critical minerals heartland powering India’s thermal grids and heavy steel.' },
    { id: 'pb', name: 'Punjab', type: 'State', region: 'North', seats: 13, gsdpPct: 2.5, dev: 71, align: 45, campKey: 'north', spec: 'FCI grain basket, vital Western Frontier security belt & agricultural diversification priority.' },
    { id: 'cg', name: 'Chhattisgarh', type: 'State', region: 'North', seats: 11, gsdpPct: 1.7, dev: 60, align: 64, campKey: 'north', spec: 'Power-surplus coal & iron ore hub with critical internal-security and tribal development priorities.' },
    { id: 'hr', name: 'Haryana', type: 'State', region: 'North', seats: 10, gsdpPct: 3.7, dev: 77, align: 61, campKey: 'north', spec: 'NCR auto, Gurugram counter-drone & corporate hub, and high-yield agrarian belt.' },
    { id: 'uk', name: 'Uttarakhand', type: 'State', region: 'North', seats: 5, gsdpPct: 1.1, dev: 72, align: 69, campKey: 'north', spec: 'Central Sector Himalayan border roads, hydropower & Char Dham all-weather connectivity.' },
    { id: 'hp', name: 'Himachal Pradesh', type: 'State', region: 'North', seats: 4, gsdpPct: 0.7, dev: 75, align: 56, campKey: 'north', spec: 'Atal Tunnel / Shinku La logistics axis to Ladakh, pharma manufacturing & clean hydro.' },
    { id: 'ar', name: 'Arunachal Pradesh', type: 'State', region: 'Northeast', seats: 2, gsdpPct: 0.14, dev: 58, align: 70, campKey: 'ne', spec: 'Eastern LAC frontline, Sela Tunnel, Frontier Highway & massive untapped hydroelectric potential.' },
    { id: 'ga', name: 'Goa', type: 'State', region: 'West', seats: 2, gsdpPct: 0.34, dev: 85, align: 64, campKey: 'west', spec: 'INS Hansa naval aviation base, shipyards, pharma exports & high-value tourism.' },
    { id: 'mn', name: 'Manipur', type: 'State', region: 'Northeast', seats: 2, gsdpPct: 0.15, dev: 57, align: 48, campKey: 'ne', spec: 'Strategic Moreh land-port to ASEAN; requires sustained peacebuilding and highway security.' },
    { id: 'ml', name: 'Meghalaya', type: 'State', region: 'Northeast', seats: 2, gsdpPct: 0.16, dev: 61, align: 62, campKey: 'ne', spec: 'Eastern Air Command HQ (Shillong), cross-border trade with Bangladesh & clean tourism.' },
    { id: 'tr', name: 'Tripura', type: 'State', region: 'Northeast', seats: 2, gsdpPct: 0.26, dev: 63, align: 65, campKey: 'ne', spec: 'Maitri Setu link to Chittagong Port, natural gas reserves & digital connectivity.' },
    { id: 'mz', name: 'Mizoram', type: 'State', region: 'Northeast', seats: 1, gsdpPct: 0.11, dev: 65, align: 58, campKey: 'ne', spec: 'Kaladan Multi-Modal Transit Corridor gateway connecting Northeast India to Bay of Bengal.' },
    { id: 'nl', name: 'Nagaland', type: 'State', region: 'Northeast', seats: 1, gsdpPct: 0.13, dev: 59, align: 61, campKey: 'ne', spec: 'Eastern border stability, organic agro-exports & Naga peace accord continuity.' },
    { id: 'sk', name: 'Sikkim', type: 'State', region: 'Northeast', seats: 1, gsdpPct: 0.15, dev: 74, align: 68, campKey: 'ne', spec: 'Nathu La / Doklam strategic Himalayan tri-junction, 100% organic farming & pharma hub.' },
    // 8 UNION TERRITORIES (19 Seats) -> Total 543 Seats
    { id: 'dl', name: 'Delhi (NCT)', type: 'UT', region: 'UT', seats: 7, gsdpPct: 3.8, dev: 86, align: 58, campKey: 'north', spec: 'National Capital, Raisina Hill, Parliament, metro-rail network & winter AQI battleground.' },
    { id: 'jk', name: 'Jammu & Kashmir', type: 'UT', region: 'UT', seats: 5, gsdpPct: 0.8, dev: 66, align: 56, campKey: 'north', spec: 'Chenab Rail Bridge, Zoji La Tunnel, LoC counter-infiltration shield & tourism revival.' },
    { id: 'dn', name: 'Dadra & Nagar Haveli and Daman & Diu', type: 'UT', region: 'UT', seats: 2, gsdpPct: 0.22, dev: 73, align: 66, campKey: 'west', spec: 'Western coastal plastics, textiles & light-manufacturing industrial cluster.' },
    { id: 'an', name: 'Andaman & Nicobar Islands', type: 'UT', region: 'UT', seats: 1, gsdpPct: 0.05, dev: 68, align: 68, campKey: 'south', spec: 'Tri-Service ANC Command & Great Nicobar Transshipment Hub watching the Malacca Strait.' },
    { id: 'ch', name: 'Chandigarh', type: 'UT', region: 'UT', seats: 1, gsdpPct: 0.2, dev: 85, align: 60, campKey: 'north', spec: 'Western Command logistics anchor, Semi-Conductor Laboratory (SCL Mohali) & urban planning model.' },
    { id: 'la', name: 'Ladakh', type: 'UT', region: 'UT', seats: 1, gsdpPct: 0.04, dev: 62, align: 62, campKey: 'north', spec: 'Siachen & Eastern Ladakh LAC frontier, Leh Airbase, geothermal & 13 GW high-altitude solar grid.' },
    { id: 'ld', name: 'Lakshadweep', type: 'UT', region: 'UT', seats: 1, gsdpPct: 0.02, dev: 70, align: 64, campKey: 'south', spec: 'INS Jatayu Arabian Sea naval outpost guarding Nine Degree Channel energy lanes.' },
    { id: 'py', name: 'Puducherry', type: 'UT', region: 'UT', seats: 1, gsdpPct: 0.16, dev: 78, align: 58, campKey: 'south', spec: 'Coromandel coastal heritage, medical education & southern light-industry hub.' }
  ];

  /* ----------------- 24-PROGRAM STRATEGIC TECH TREE --------------------- */
  const TECH_TREE = [
    // DEFENCE R&D (6)
    { id: 'tech_kusha', branch: 'defence', tier: 1, name: 'Project Kusha (Sudarshan Chakra SAM)', months: 14, pc: 8, defCost: 0.12, desc: 'Indigenous M1/M2/M3 long-range SAM interceptors (120–400 km) built by DRDO, BEL & Solar Industries.', tags: ['IAF +9 Mod', 'Northern Ready +8', 'Indig +4%'], onDone: (s) => { s.defence.branches.airforce.modernization += 9; s.defence.sectors.northern_border.readiness += 8; s.defence.indigenousRatio += 4; } },
    { id: 'tech_c295', branch: 'defence', tier: 1, name: 'Tata–Airbus C-295 Transport Ecosystem', months: 10, pc: 6, defCost: 0.08, desc: 'Vadodara final assembly line scaling Made-in-India tactical airlift & private aerospace suppliers.', tags: ['IAF +7 Ready', 'GDP +0.18%', 'Business +4'], onDone: (s) => { s.defence.branches.airforce.readiness += 7; s.modifiers.gdpGrowth += 0.18; s.demographics.business += 4; s.defence.indigenousRatio += 3; } },
    { id: 'tech_rudram', branch: 'defence', tier: 1, name: 'Rudram-1/2 & Counter-UAS Drone Grid', months: 11, pc: 7, defCost: 0.09, desc: 'Anti-radiation SEAD missiles plus Gurugram/DRDO laser & microwave counter-drone shields.', tags: ['Western Ready +9', 'IAF +6 Ready', 'Tension -6'], onDone: (s) => { s.defence.sectors.western_border.readiness += 9; s.defence.sectors.western_border.tension -= 6; s.defence.branches.airforce.readiness += 6; } },
    { id: 'tech_p75i', branch: 'defence', tier: 2, name: 'Project-75(I) AIP Submarine Fleet (Full ToT)', months: 18, pc: 10, defCost: 0.15, desc: 'Next-gen air-independent propulsion hunter-killer submarines with full design transfer & export rights.', tags: ['Navy +11 Mod', 'IOR Ready +10', 'EU +7 Rel'], onDone: (s) => { s.defence.branches.navy.modernization += 11; s.defence.sectors.indian_ocean.readiness += 10; s.diplomacy.nations.eu.relation += 7; } },
    { id: 'tech_amca', branch: 'defence', tier: 2, name: 'AMCA 5th-Gen Stealth & 120 kN Engine', months: 20, pc: 12, defCost: 0.18, desc: 'Twin-engine stealth fighter with sensing-skin avionics, internal weapons bay & indigenous jet core.', tags: ['IAF +12 Mod', 'Influence +7', 'Indig +6%'], onDone: (s) => { s.defence.branches.airforce.modernization += 12; s.defence.branches.airforce.readiness += 6; s.diplomacy.influence += 7; s.defence.indigenousRatio += 6; } },
    { id: 'tech_brahmos_ng', branch: 'defence', tier: 2, name: 'BrahMos-NG & Scramjet Hypersonic', months: 16, pc: 10, defCost: 0.14, desc: 'Compact Mach 3.5–6+ air/sea strike missiles enabling multi-platform saturation deterrence & exports.', tags: ['All Branches +6 Mod', 'Forex +$14B', 'ASEAN +7'], onDone: (s) => { Object.values(s.defence.branches).forEach((b) => { b.modernization += 6; }); s.economy.forex += 14; s.diplomacy.nations.asean.relation += 7; } },

    // ISRO & SPACE (6)
    { id: 'tech_vyom', branch: 'space', tier: 1, name: 'Gaganyaan Vyommitra & Crewed Orbit', months: 12, pc: 7, defCost: 0.09, desc: 'Uncrewed humanoid orbital validation followed by Indian astronauts launching aboard HLVM3.', tags: ['Influence +8', 'Youth +9', 'Urban +5'], onDone: (s) => { s.diplomacy.influence += 8; s.demographics.youth += 9; s.demographics.urban += 5; } },
    { id: 'tech_priv_space', branch: 'space', tier: 1, name: 'Private Sriharikota Orbital Constellations', months: 10, pc: 6, defCost: 0.07, desc: 'Scale Indian private launchers and small-sat ISR constellations for telecom, crops & border watch.', tags: ['Cyber/Space +8', 'GDP +0.18%', 'Business +5'], onDone: (s) => { s.defence.sectors.cyber_space.readiness += 8; s.modifiers.gdpGrowth += 0.18; s.demographics.business += 5; } },
    { id: 'tech_cy4', branch: 'space', tier: 2, name: 'Chandrayaan-4 Dual-Launch Sample Return', months: 16, pc: 9, defCost: 0.11, desc: '5-module lunar docking & Earth return mission bringing 3 kg of lunar south-pole regolith home.', tags: ['Influence +10', 'Youth +8', 'Space +7'], onDone: (s) => { s.diplomacy.influence += 10; s.demographics.youth += 8; s.defence.sectors.cyber_space.readiness += 7; } },
    { id: 'tech_lupex', branch: 'space', tier: 2, name: 'Chandrayaan-5 / LUPEX (ISRO–JAXA)', months: 14, pc: 8, defCost: 0.09, desc: 'Joint Indo-Japanese polar rover mapping permanently shadowed lunar water-ice reserves.', tags: ['Japan +12 Rel', 'Influence +6', 'Space +6'], onDone: (s) => { s.diplomacy.nations.japan.relation += 12; s.diplomacy.influence += 6; s.defence.sectors.cyber_space.readiness += 6; } },
    { id: 'tech_bas01', branch: 'space', tier: 2, name: 'Bharatiya Antariksh Station (BAS-01)', months: 20, pc: 11, defCost: 0.15, desc: 'Core orbital habitat module establishing India’s permanent sovereign microgravity space station.', tags: ['Influence +12', 'Autonomy +7', 'Youth +10'], onDone: (s) => { s.diplomacy.influence += 12; s.diplomacy.autonomy += 7; s.demographics.youth += 10; } },
    { id: 'tech_nglv', branch: 'space', tier: 2, name: 'NGLV "Soorya" Reusable Heavy Rocket', months: 18, pc: 9, defCost: 0.13, desc: 'LOX-Methane vertically landing booster cutting orbital launch costs by 65% for global clients.', tags: ['Forex +$20B', 'Space +10', 'GDP +0.20%'], onDone: (s) => { s.economy.forex += 20; s.defence.sectors.cyber_space.readiness += 10; s.modifiers.gdpGrowth += 0.20; } },

    // DEEP TECH & DIGITAL (6)
    { id: 'tech_semicon2', branch: 'deeptech', tier: 1, name: 'Semicon 2.0 Full-Stack Ecosystem (₹1.27L Cr)', months: 16, pc: 9, defCost: 0.16, desc: 'Expands beyond 12 approved units into wafer materials, lithography tools, chip design & talent.', tags: ['GDP +0.45%', 'Forex +$22B', 'Cyber +9'], onDone: (s) => { s.modifiers.gdpGrowth += 0.45; s.economy.forex += 22; s.home.cyber += 9; s.demographics.business += 7; } },
    { id: 'tech_ai_grid', branch: 'deeptech', tier: 1, name: 'IndiaAI 50,000-GPU Sovereign Compute', months: 12, pc: 7, defCost: 0.11, desc: 'Subsidized national GPU clusters training multilingual Bhashini, agri, health & governance models.', tags: ['GDP +0.30%', 'Youth +9', 'Stability +5'], onDone: (s) => { s.modifiers.gdpGrowth += 0.30; s.demographics.youth += 9; s.home.stability += 5; } },
    { id: 'tech_quantum', branch: 'deeptech', tier: 2, name: 'National Quantum Encryption & Compute', months: 16, pc: 8, defCost: 0.11, desc: 'Quantum key distribution securing Raisina Hill, RBI banking backbones & military satellite links.', tags: ['Cyber +14', 'Space +8', 'Influence +5'], onDone: (s) => { s.home.cyber += 14; s.defence.sectors.cyber_space.readiness += 8; s.diplomacy.influence += 5; } },
    { id: 'tech_6g', branch: 'deeptech', tier: 1, name: 'Bharat 6G Patent & Telecom Stack', months: 14, pc: 7, defCost: 0.09, desc: 'Indigenous telecom base stations and 6G standard-essential patents exported to Global South.', tags: ['Influence +6', 'Forex +$15B', 'Urban +5'], onDone: (s) => { s.diplomacy.influence += 6; s.economy.forex += 15; s.demographics.urban += 5; } },
    { id: 'tech_upi50', branch: 'deeptech', tier: 1, name: 'UPI Cross-Border 50-Nation Settlement', months: 10, pc: 6, defCost: 0.06, desc: 'Zero-fee instant diaspora remittances and Rupee trade rails across Asia, Gulf, Europe & Africa.', tags: ['Forex +$18B', 'Autonomy +6', 'Gulf/ASEAN +6'], onDone: (s) => { s.economy.forex += 18; s.diplomacy.autonomy += 6; s.diplomacy.nations.gulf.relation += 6; s.diplomacy.nations.asean.relation += 6; } },
    { id: 'tech_h2', branch: 'deeptech', tier: 2, name: 'Green Hydrogen & Electrolyzer Export Hubs', months: 16, pc: 8, defCost: 0.13, desc: 'Kandla, Paradip & Tuticorin green ammonia terminals decarbonizing steel and cutting crude imports.', tags: ['CPI -0.35%', 'EU/Japan +8', 'Forex +$16B'], onDone: (s) => { s.modifiers.inflation -= 0.35; s.diplomacy.nations.eu.relation += 8; s.diplomacy.nations.japan.relation += 8; s.economy.forex += 16; } },

    // LOGISTICS & ENERGY (6)
    { id: 'tech_vadhavan', branch: 'logistics', tier: 1, name: 'Vadhavan 23M-TEU Mega Container Port', months: 18, pc: 8, defCost: 0.15, desc: 'Deep-draft western gateway anchoring IMEC Eurasia trade and cutting Indian export freight times.', tags: ['GDP +0.35%', 'Forex +$20B', 'Business +7'], onDone: (s) => { s.modifiers.gdpGrowth += 0.35; s.economy.forex += 20; s.demographics.business += 7; } },
    { id: 'tech_arun3', branch: 'logistics', tier: 1, name: 'Arun-3 & South Asia Cross-Border Hydro Grid', months: 12, pc: 6, defCost: 0.08, desc: '900 MW Arun-3 Nepal hydropower and Bhutan–Bangladesh grid links stabilizing eastern peak power.', tags: ['South Asia +14', 'CPI -0.20%', 'Stability +4'], onDone: (s) => { s.diplomacy.nations.south_asia.relation += 14; s.modifiers.inflation -= 0.20; s.home.stability += 4; } },
    { id: 'tech_dfc2', branch: 'logistics', tier: 1, name: 'Dedicated Freight Corridor Phase-2 (East-West)', months: 16, pc: 8, defCost: 0.14, desc: 'Double-stack electric freight rail cutting logistics cost from 13% to 8% of GDP.', tags: ['GDP +0.38%', 'CPI -0.30%', 'Unemp -0.6%'], onDone: (s) => { s.modifiers.gdpGrowth += 0.38; s.modifiers.inflation -= 0.30; s.economy.unemployment -= 0.6; } },
    { id: 'tech_smr', branch: 'logistics', tier: 2, name: 'Bharat Small Modular Nuclear Reactors (SMR)', months: 18, pc: 9, defCost: 0.14, desc: '220 MW compact industrial nuclear units replacing retiring coal stations with 24x7 zero-carbon power.', tags: ['CPI -0.30%', 'GDP +0.25%', 'Influence +5'], onDone: (s) => { s.modifiers.inflation -= 0.30; s.modifiers.gdpGrowth += 0.25; s.diplomacy.influence += 5; if (s.realismV22) s.realismV22.cleanEnergyPct = Math.min(78, s.realismV22.cleanEnergyPct + 8); } },
    { id: 'tech_coldchain', branch: 'logistics', tier: 1, name: 'Kisan Rail & National Cold-Chain Grid', months: 11, pc: 6, defCost: 0.09, desc: 'Solar cold storages across 400 districts slashing post-harvest vegetable & pulse wastage.', tags: ['Rural +9', 'CPI -0.40%', 'Urban +5'], onDone: (s) => { s.demographics.rural += 9; s.modifiers.inflation -= 0.40; s.demographics.urban += 5; } },
    { id: 'tech_rareearth', branch: 'logistics', tier: 2, name: 'Critical Minerals & Lithium Refining Mission', months: 15, pc: 8, defCost: 0.12, desc: 'Domestic rare-earth separation and battery-grade lithium refining breaking single-country supply risk.', tags: ['Autonomy +8', 'Business +6', 'Forex +$14B'], onDone: (s) => { s.diplomacy.autonomy += 8; s.demographics.business += 6; s.economy.forex += 14; } }
  ];

  /* ----------------- 4 EXTENDED DIPLOMATIC PARTNERS --------------------- */
  const EXTENDED_PARTNERS = [
    { id: 'au', name: 'African Union (55 Nations)', role: 'Critical Minerals, DPI & Global South Anchor', relation: 58, trade: 98, focus: 'Lithium/cobalt mining, UPI exports, pharma & UNSC reform backing.' },
    { id: 'uk', name: 'United Kingdom', role: 'FTA, Fintech & Jet-Engine Co-Development', relation: 52, trade: 56, focus: 'Electric naval propulsion, services mobility, defence R&D & City of London capital.' },
    { id: 'il', name: 'Israel', role: 'Micro-Irrigation, Drones & Air Defence Tech', relation: 60, trade: 14, focus: 'Co-developed SAM radars, precision desert agriculture, cyber & IMEC connectivity.' },
    { id: 'au_oz', name: 'Australia', role: 'Quad Maritime, Critical Minerals & Coking Coal', relation: 64, trade: 32, focus: 'Lithium/rare-earth supply, IOR maritime domain awareness & Gaganyaan capsule recovery.' }
  ];

  /* ----------------- 40 NEW BRANCHING EVENTS (+ FOLLOW-UPS) ------------- */
  const ch = (title, desc, hints, apply) => ({ title, desc, hints, apply });

  const V25_DELAYED = {
    v25_del_semicon_yield: {
      id: 'v25_del_semicon_yield', category: 'SEMICON 2.0', advisor: 'Electronics & IT Secretary',
      title: 'Dholera & Morigaon Chip Fabs Hit 88% Commercial Yield',
      desc: 'Following your earlier Semicon 2.0 decision, Indian-packaged automotive and telecom chips have passed global Tier-1 quality certification.',
      choices: [
        ch('Launch "Chips for Bharat" Export Promotion Drive', 'Capture European and ASEAN automotive silicon orders.', ['Forex +$18B', 'GDP +0.3%', 'Business +6'], (s) => { s.economy.forex += 18; s.economy.gdpGrowth += 0.3; s.demographics.business += 6; }),
        ch('Reserve 35% Output for Defence, ISRO & Telecom Security', 'Eliminate hardware backdoor exposure across critical infrastructure.', ['Cyber +8', 'Defence Mod +5', 'Autonomy +5'], (s) => { s.home.cyber += 8; s.defence.branches.airforce.modernization += 5; s.diplomacy.autonomy += 5; }),
        ch('Fund 100 University Fab-Lab Chip Design Fellowships', 'Double down on next-generation 3nm design talent.', ['Youth +9', 'Influence +4', 'Deficit +0.15%'], (s) => { s.demographics.youth += 9; s.diplomacy.influence += 4; s.economy.deficit += 0.15; })
      ]
    },
    v25_del_kusha_export: {
      id: 'v25_del_kusha_export', category: 'DEFENCE EXPORTS', advisor: 'National Security Advisor',
      title: 'Project Kusha Interceptor Success Draws Global Buyers',
      desc: 'Word of Project Kusha’s 142+ km hit-to-kill validation has prompted three friendly nations to request co-production talks.',
      choices: [
        ch('Approve Friendly-Nation Co-Production with BEL & BDL', 'Establish India as an air-defence supplier while earning hard currency.', ['Forex +$16B', 'Influence +6', 'ASEAN +8'], (s) => { s.economy.forex += 16; s.diplomacy.influence += 6; s.diplomacy.nations.asean.relation += 8; }),
        ch('Keep M3 400-km Variant Strictly Classified for IAF/Navy', 'Protect core radar seeker tech while exporting M1 variant only.', ['IAF +7 Mod', 'Autonomy +5', 'Forex +$6B'], (s) => { s.defence.branches.airforce.modernization += 7; s.diplomacy.autonomy += 5; s.economy.forex += 6; })
      ]
    },
    v25_del_cy4_return: {
      id: 'v25_del_cy4_return', category: 'ISRO HISTORIC', advisor: 'ISRO Chairman',
      title: 'Chandrayaan-4 Re-Entry Capsule Splashes Down Safely!',
      desc: 'Indian Navy recovery ships have retrieved 3 kg of pristine lunar south-pole regolith—making India only the fourth nation in history to complete lunar sample return.',
      choices: [
        ch('Share Micro-Samples with 20 Global & African Universities', 'Turn scientific triumph into generational diplomatic prestige.', ['Influence +11', 'Youth +10', 'All Rel +3'], (s) => { s.diplomacy.influence += 11; s.demographics.youth += 10; Object.values(s.diplomacy.nations).forEach((n) => { n.relation += 3; }); }),
        ch('Fast-Track Bharatiya Antariksh Station Funding Immediately', 'Ride national euphoria into permanent orbital leadership.', ['Space +10', 'Urban +7', 'Deficit +0.25%'], (s) => { s.defence.sectors.cyber_space.readiness += 10; s.demographics.urban += 7; s.economy.deficit += 0.25; })
      ]
    }
  };

  function queueV25Delay(s, months, id) {
    if (!s.v25) return;
    s.v25.delayed.push({ triggerMonth: s.month + months, id });
  }

  // 40 Rich, High-Impact Branching Events
  const V25_EVENTS = [
    { id: 'v25_semicon2_rollout', cat: 'SEMICON 2.0', adv: 'Electronics & IT Secretary', title: 'Semicon 2.0: Global Lithography Supplier Seeks Co-Location', desc: 'Following India’s ₹1.27L Cr Semicon 2.0 outlay, a top wafer-equipment firm wants guaranteed ultra-pure water and 24x7 clean power in Gujarat and Assam.', choices: [
      ch('Approve Full Sovereign Infrastructure Guarantee', 'Lock in upstream chip-tool manufacturing inside India.', ['Deficit +0.3%', 'Delayed Chip Boom', 'Business +6'], (s) => { s.economy.deficit += 0.3; s.demographics.business += 6; queueV25Delay(s, 4, 'v25_del_semicon_yield'); }),
      ch('Co-Fund with State Governments & Japanese Partners', 'Split capital costs while deepening Tokyo tech links.', ['Japan +9', 'Deficit +0.12%', 'Delayed Chip Boom'], (s) => { s.diplomacy.nations.japan.relation += 9; s.economy.deficit += 0.12; queueV25Delay(s, 5, 'v25_del_semicon_yield'); }),
      ch('Insist on 40% Indian Engineer IP Sharing First', 'Stronger sovereignty, slower initial ramp.', ['Youth +6', 'Autonomy +5'], (s) => { s.demographics.youth += 6; s.diplomacy.autonomy += 5; })
    ] },
    { id: 'v25_kusha_trial', cat: 'AIR DEFENCE', adv: 'DRDO Chairman', title: 'Project Kusha Live Salvo Test Over Bay of Bengal', desc: 'DRDO and BEL are ready to test the M2 250-km interceptor under Mission Sudarshan Chakra against supersonic sea-skimming targets.', choices: [
      ch('Authorize Full Multi-Target Saturation Trial', 'Bold validation that unlocks rapid IAF induction & export interest.', ['IAF +7 Mod', 'Security +4', 'Delayed Export'], (s) => { s.defence.branches.airforce.modernization += 7; s.defence.sectors.northern_border.readiness += 5; queueV25Delay(s, 4, 'v25_del_kusha_export'); }),
      ch('Run Phased Single-Target Telemetry Test First', 'Zero failure risk, steady modernization pace.', ['IAF +4 Mod', 'Deficit Safe'], (s) => { s.defence.branches.airforce.modernization += 4; })
    ] },
    { id: 'v25_p75i_tot', cat: 'NAVAL POWER', adv: 'Chief of Naval Staff', title: 'Project-75(I): Full Submarine Design Transfer Offer Arrives', desc: 'A European submarine consortium offers 100% design transfer to build 6 AIP submarines in Mumbai and turn India into an Indo-Pacific submarine export yard.', choices: [
      ch('Sign Full-ToT Deal with Mazagon Dock Export Clause', 'Transformative underwater deterrence for the Indian Ocean.', ['Navy +10 Mod', 'EU +9', 'Forex -$8B'], (s) => { s.defence.branches.navy.modernization += 10; s.diplomacy.nations.eu.relation += 9; s.economy.forex -= 8; }),
      ch('Demand Higher Indigenous Sonar & Torpedo Content First', 'Saves Forex and strengthens DRDO naval labs.', ['Indig +4%', 'Navy +5 Mod', 'Forex -$4B'], (s) => { s.defence.indigenousRatio += 4; s.defence.branches.navy.modernization += 5; s.economy.forex -= 4; })
    ] },
    { id: 'v25_c295_first', cat: 'MAKE IN INDIA', adv: 'Defence Secretary', title: 'First Made-in-India C-295 Tactical Aircraft Rolls Out at Vadodara', desc: 'The first private-sector military transport built completely in India is ready for IAF induction, creating 15,000 high-precision aerospace jobs.', choices: [
      ch('Expand Order for Maritime Patrol & Coast Guard Variants', 'Double domestic aerospace scale and IOR surveillance.', ['Navy +6 Ready', 'GDP +0.2%', 'Deficit +0.25%'], (s) => { s.defence.branches.navy.readiness += 6; s.economy.gdpGrowth += 0.2; s.economy.deficit += 0.25; }),
      ch('Launch Regional Export Campaign to ASEAN & Africa', 'Monetize the Vadodara assembly line globally.', ['Forex +$10B', 'ASEAN +6', 'Influence +4'], (s) => { s.economy.forex += 10; s.diplomacy.nations.asean.relation += 6; s.diplomacy.influence += 4; })
    ] },
    { id: 'v25_cy4_docking', cat: 'DEEP SPACE', adv: 'ISRO Chairman', title: 'Chandrayaan-4 Dual-Launch Lunar Orbit Docking Window', desc: 'ISRO’s two LVM3 vehicles have lifted the 5-module Chandrayaan-4 stack; automated lunar-orbit docking and sample transfer commence tonight.', choices: [
      ch('Broadcast Live Globally & Invite Schoolchildren to ISTRAC', 'Inspire a generation and project Indian science worldwide.', ['Youth +7', 'Influence +5', 'Delayed Return'], (s) => { s.demographics.youth += 7; s.diplomacy.influence += 5; queueV25Delay(s, 3, 'v25_del_cy4_return'); }),
      ch('Run Quiet Telemetry-First Precision Operations', 'Minimize pressure on flight controllers; high mission reliability.', ['Space +6', 'Delayed Return'], (s) => { s.defence.sectors.cyber_space.readiness += 6; queueV25Delay(s, 3, 'v25_del_cy4_return'); })
    ] },
    { id: 'v25_arun3_nepal', cat: 'ENERGY DIPLOMACY', adv: 'Foreign Secretary', title: '900 MW Arun-3 Hydropower & Cross-Border Grid Summit', desc: 'Kathmandu and Dhaka propose a tri-nation clean-power trading grid anchored by Indian transmission lines and SJVN hydropower stations.', choices: [
      ch('Sign 25-Year Tri-Nation Clean Power Exchange Pact', 'Strengthen Neighbourhood First while cooling eastern coal demand.', ['South Asia +12', 'Clean Grid +3%', 'CPI -0.2%'], (s) => { s.diplomacy.nations.south_asia.relation += 12; s.economy.inflation -= 0.2; if (s.realismV22) s.realismV22.cleanEnergyPct += 3; }),
      ch('Tie Power Credit Lines to Digital UPI Integration', 'Expand India Stack across South Asia simultaneously.', ['South Asia +8', 'Influence +5', 'Forex +$6B'], (s) => { s.diplomacy.nations.south_asia.relation += 8; s.diplomacy.influence += 5; s.economy.forex += 6; })
    ] },
    { id: 'v25_amca_engine', cat: 'AEROSPACE', adv: 'National Security Advisor', title: '120 kN Fifth-Generation Jet Engine Co-Development Bid', desc: 'France, the UK, and the US have submitted competing proposals to co-develop the high-thrust AMCA jet engine with full Indian IP ownership.', choices: [
      ch('Select Full-IP Joint Venture with GTRE Bengaluru Lead', 'Higher upfront cost, permanent aerospace sovereignty.', ['IAF +9 Mod', 'Autonomy +7', 'Forex -$9B'], (s) => { s.defence.branches.airforce.modernization += 9; s.diplomacy.autonomy += 7; s.economy.forex -= 9; }),
      ch('Split Risk via Indo-European Co-Production Consortium', 'Faster induction and deep EU industrial alignment.', ['IAF +7 Mod', 'EU +10', 'Forex -$6B'], (s) => { s.defence.branches.airforce.modernization += 7; s.diplomacy.nations.eu.relation += 10; s.economy.forex -= 6; })
    ] },
    { id: 'v25_ai_bpo_shift', cat: 'LABOR & AI', adv: 'Principal Scientific Adviser', title: 'Agentic AI Automation Disrupts Traditional IT Support Sector', desc: 'Global clients are replacing routine call-centre and legacy coding contracts with autonomous AI agents, unsettling tier-1 IT graduates.', choices: [
      ch('Launch National AI-Engineering & GCC Pivot Mission', 'Subsidize rapid upskilling of 2M engineers into AI/ML & chip design.', ['Youth +8', 'GDP +0.25%', 'Deficit +0.3%'], (s) => { s.demographics.youth += 8; s.economy.gdpGrowth += 0.25; s.economy.deficit += 0.3; }),
      ch('Offer Tax Holidays for Global AI Data Centres in India', 'Turn India into the world’s low-cost green AI inference hub.', ['Forex +$16B', 'Business +7', 'Coal Load ↑'], (s) => { s.economy.forex += 16; s.demographics.business += 7; if (s.realismV22) s.realismV22.coalDays -= 2; })
    ] },
    { id: 'v25_deepfake_polls', cat: 'INFO WARFARE', adv: 'Home Secretary', title: 'Coordinated AI Deepfake Campaign Targets State Voters', desc: 'Synthetic voice clones of senior leaders and fabricated riot clips are spreading rapidly across encrypted messaging groups.', choices: [
      ch('Mandate Cryptographic Watermarking & 2-Hour Takedowns', 'Aggressive cyber defense; some tech platforms grumble.', ['Stability +7', 'Cyber +6', 'Business -2'], (s) => { s.home.stability += 7; s.home.cyber += 6; s.demographics.business -= 2; }),
      ch('Deploy ECI–CERT-In Real-Time Verification Bot on UPI/SMS', 'Empowers citizens without heavy censorship optics.', ['Urban +5', 'Cyber +5', 'Influence +3'], (s) => { s.demographics.urban += 5; s.home.cyber += 5; s.diplomacy.influence += 3; })
    ] },
    { id: 'v25_rare_earth_ban', cat: 'SUPPLY CHAIN', adv: 'Commerce Secretary', title: 'Export Curbs Hit Rare-Earth Magnets Needed for EVs & Missiles', desc: 'A major refining monopoly has restricted exports of neodymium and gallium, threatening Indian EV motors and AESA radar production.', choices: [
      ch('Sign Emergency Critical Minerals Offtake with Australia & Africa', 'Diversify raw inputs rapidly while building domestic refineries.', ['Forex -$6B', 'Autonomy +7', 'Business +4'], (s) => { s.economy.forex -= 6; s.diplomacy.autonomy += 7; s.demographics.business += 4; }),
      ch('Fast-Track Domestic Beach-Sand & Odisha Monazite Processing', 'Lower forex hit, builds sovereign rare-earth supply.', ['GDP +0.2%', 'Indig +4%', 'Deficit +0.25%'], (s) => { s.economy.gdpGrowth += 0.2; s.defence.indigenousRatio += 4; s.economy.deficit += 0.25; })
    ] },
    { id: 'v25_green_steel', cat: 'INDUSTRY', adv: 'Steel & Mines Secretary', title: 'EU Carbon Border Tax Squeezes Indian Steel Exporters', desc: 'European carbon levies have added 14% duty on blast-furnace steel from Odisha and Jharkhand.', choices: [
      ch('Launch Green-Hydrogen Steel Transition Credit Line', 'Modernize Indian mills and win premium EU green-steel share.', ['EU +8', 'GDP +0.22%', 'Deficit +0.3%'], (s) => { s.diplomacy.nations.eu.relation += 8; s.economy.gdpGrowth += 0.22; s.economy.deficit += 0.3; }),
      ch('Challenge CBAM at WTO & Redirect Steel to Gulf/Africa Infra', 'Defend domestic mills and build Global South solidarity.', ['Business +6', 'Gulf +6', 'EU -6'], (s) => { s.demographics.business += 6; s.diplomacy.nations.gulf.relation += 6; s.diplomacy.nations.eu.relation -= 6; })
    ] },
    { id: 'v25_water_bengaluru', cat: 'URBAN INFRA', adv: 'Cabinet Secretary', title: 'Severe Summer Groundwater Depletion Hits Tech Metros', desc: 'Borewells across Bengaluru, Chennai, and Gurugram are running dry ahead of the monsoon, forcing private water tankers to triple rates.', choices: [
      ch('Fund Desalination, Lake Revival & Recycled Greywater Mandate', 'Permanent urban resilience with strong middle-class goodwill.', ['Urban +7', 'Disaster +6', 'Deficit +0.3%'], (s) => { s.demographics.urban += 7; s.home.disaster += 6; s.economy.deficit += 0.3; }),
      ch('Emergency Inter-Basin Water Trains & Industrial Conservation', 'Rapid crisis containment while limiting central spend.', ['Urban +4', 'Business -2', 'Deficit +0.12%'], (s) => { s.demographics.urban += 4; s.demographics.business -= 2; s.economy.deficit += 0.12; })
    ] },
    { id: 'v25_pharma_global', cat: 'HEALTH & EXPORTS', adv: 'Health Secretary', title: 'Indian Biopharma Cracks Low-Cost CAR-T Cancer & GLP-1 Therapy', desc: 'Domestic biotech clusters in Hyderabad and Pune have cleared Phase-3 trials for therapies priced 90% below Western levels.', choices: [
      ch('Include Breakthrough Drugs Under Ayushman Bharat & Export Globally', 'Transform healthcare optics at home and earn billions abroad.', ['Urban +6', 'Rural +5', 'Forex +$14B'], (s) => { s.demographics.urban += 6; s.demographics.rural += 5; s.economy.forex += 14; s.economy.deficit += 0.2; }),
      ch('Fast-Track US-FDA & EMA Mutual Recognition Talks', 'Maximize pharmaceutical export surplus and FDI.', ['Forex +$20B', 'US/EU +5', 'Business +6'], (s) => { s.economy.forex += 20; s.diplomacy.nations.us.relation += 5; s.diplomacy.nations.eu.relation += 5; s.demographics.business += 6; })
    ] },
    { id: 'v25_siliguri_rail', cat: 'STRATEGIC CORRIDOR', adv: 'National Security Advisor', title: 'Underground Rail & Alternate Logistics Plan for Siliguri Corridor', desc: 'Military planners propose underground hardened rail tunnels and multi-modal Brahmaputra ferries to make the Chicken’s Neck blockade-proof.', choices: [
      ch('Approve Full Hardened Tunnel & Multi-Modal Package', 'Permanently secures Northeast India and boosts eastern trade.', ['Northern Ready +7', 'GDP +0.15%', 'Deficit +0.3%'], (s) => { s.defence.sectors.northern_border.readiness += 7; s.economy.gdpGrowth += 0.15; s.economy.deficit += 0.3; }),
      ch('Pair Domestic Expansion with Kaladan & Bangladesh Transit Links', 'Adds diplomatic redundancy across eastern neighbors.', ['South Asia +7', 'ASEAN +5', 'Northern Ready +4'], (s) => { s.diplomacy.nations.south_asia.relation += 7; s.diplomacy.nations.asean.relation += 5; s.defence.sectors.northern_border.readiness += 4; })
    ] },
    { id: 'v25_unmanned_tanker', cat: 'FUTURE WARFARE', adv: 'Chief of Air Staff', title: 'IAF Evaluates Autonomous Unmanned Mid-Air Refuellers & CATS', desc: 'HAL and Indian drone startups propose pairing Tejas squadrons with unmanned loyal-wingman drones and autonomous tankers.', choices: [
      ch('Fund Full CATS Warrior & Drone Swarm Induction', 'Leapfrogs legacy force ratios at lower pilot risk.', ['IAF +8 Mod', 'Youth +4', 'Deficit +0.25%'], (s) => { s.defence.branches.airforce.modernization += 8; s.demographics.youth += 4; s.economy.deficit += 0.25; }),
      ch('Prioritize Proven Manned Tankers First for Immediate Readiness', 'Safer near-term force multiplier using Forex.', ['IAF +7 Ready', 'Forex -$6B'], (s) => { s.defence.branches.airforce.readiness += 7; s.economy.forex -= 6; })
    ] },
    { id: 'v25_gift_city_boom', cat: 'FINTECH', adv: 'Finance Secretary', title: 'Sovereign Wealth Funds Seek Direct Rupee Bond Settlement in GIFT City', desc: 'Gulf and Singapore funds want to route $25B in infrastructure debt through Gujarat’s GIFT City IFSC with streamlined repatriation.', choices: [
      ch('Approve Direct Rupee Bond Window & Zero Withholding Tax', 'Massive Forex cushion and lower sovereign borrowing costs.', ['Forex +$22B', 'Deficit -0.3%', 'Business +6'], (s) => { s.economy.forex += 22; s.economy.deficit -= 0.3; s.demographics.business += 6; }),
      ch('Keep RBI Capital-Flow Guardrails & Cap Annual Inflows', 'Protects against hot-money volatility.', ['Forex +$10B', 'Stability +4'], (s) => { s.economy.forex += 10; s.home.stability += 4; })
    ] },
    { id: 'v25_malacca_drill', cat: 'MARITIME', adv: 'Chief of Naval Staff', title: 'Hostile Submarine Flotilla Detected Crossing Sunda Strait', desc: 'Indian Navy P-8I aircraft and Andaman seabed sensors tracked foreign attack submarines entering the eastern Indian Ocean.', choices: [
      ch('Deploy Anti-Submarine Destroyer Ring & INS Vikrant Group', 'Clear maritime red line; reinforces net security provider status.', ['IOR Ready +8', 'Navy +5 Ready', 'China -6'], (s) => { s.defence.sectors.indian_ocean.readiness += 8; s.defence.branches.navy.readiness += 5; s.diplomacy.nations.china.relation -= 6; }),
      ch('Coordinate Continuous Quad + ASEAN Maritime Tracking Feed', 'Multiplies sensor reach across the entire Indo-Pacific.', ['US/Japan/ASEAN +6', 'IOR Tension -5'], (s) => { s.diplomacy.nations.us.relation += 6; s.diplomacy.nations.japan.relation += 6; s.diplomacy.nations.asean.relation += 6; s.defence.sectors.indian_ocean.tension -= 5; })
    ] },
    { id: 'v25_ev_battery_fire', cat: 'CONSUMER SAFETY', adv: 'Transport Secretary', title: 'Summer EV Thermal Runaway Incidents Trigger Buyer Anxiety', desc: 'A cluster of electric two-wheeler battery fires during a 47°C heatwave has slowed domestic EV sales.', choices: [
      ch('Enforce Strict BIS Thermal-Cell Certification & Recall Norms', 'Short-term industry compliance cost; restores urban consumer trust.', ['Urban +5', 'Stability +4', 'Business -2'], (s) => { s.demographics.urban += 5; s.home.stability += 4; s.demographics.business -= 2; }),
      ch('Co-Fund Domestic Solid-State & LFP Battery Testing Labs', 'Raises quality without hurting EV adoption momentum.', ['Youth +5', 'Business +4', 'Deficit +0.15%'], (s) => { s.demographics.youth += 5; s.demographics.business += 4; s.economy.deficit += 0.15; })
    ] },
    { id: 'v25_gold_surge', cat: 'EXTERNAL BALANCE', adv: 'RBI Governor', title: 'Record Festive Gold Imports Widen Current Account Deficit', desc: 'Global safe-haven buying has sent domestic gold demand soaring, putting sudden depreciation pressure on the Rupee.', choices: [
      ch('Issue Attractive Sovereign Gold Bonds to Divert Physical Imports', 'Protects Forex reserves while giving households safe returns.', ['Forex +$12B', 'Urban +4', 'Rupee Stable'], (s) => { s.economy.forex += 12; s.demographics.urban += 4; s.economy.rupee -= 0.7; }),
      ch('Raise Customs Duty on Raw Bullion Temporarily', 'Immediate CAD relief; risks smuggling complaints from jewellers.', ['Forex +$9B', 'Business -3', 'Deficit -0.2%'], (s) => { s.economy.forex += 9; s.demographics.business -= 3; s.economy.deficit -= 0.2; })
    ] },
    { id: 'v25_space_tourism', cat: 'NEWSPACE', adv: 'ISRO Chairman', title: 'Indian Space Startups Land $1.8B Foreign Satellite Launch Orders', desc: 'After the first private orbital launch from Sriharikota, global constellations are queuing for Indian small-sat launch slots.', choices: [
      ch('Open Kulasekarapattinam Dedicated SSLV Spaceport Early', 'Doubles Indian launch cadence and captures global commercial share.', ['Forex +$14B', 'Youth +6', 'Influence +4'], (s) => { s.economy.forex += 14; s.demographics.youth += 6; s.diplomacy.influence += 4; }),
      ch('Offer Venture Matching Grants for Sat-to-Mobile Broadband', 'Connects remote Himalayan & rural villages via Indian satellites.', ['Rural +6', 'Space +6', 'Deficit +0.18%'], (s) => { s.demographics.rural += 6; s.defence.sectors.cyber_space.readiness += 6; s.economy.deficit += 0.18; })
    ] },
    { id: 'v25_olympics_bid', cat: 'SOFT POWER', adv: 'Cabinet Secretary', title: 'IOC Encourages India’s Formal Bid for 2036 Summer Olympics', desc: 'International sporting federations signal strong backing if New Delhi commits to multi-city green stadium and transit infrastructure.', choices: [
      ch('Submit Formal Multi-City Viksit Bharat Olympic Bid', 'Massive youth pride and global prestige; requires sustained capex.', ['Influence +8', 'Youth +8', 'Deficit +0.35%'], (s) => { s.diplomacy.influence += 8; s.demographics.youth += 8; s.economy.deficit += 0.35; }),
      ch('Prioritize Grassroots District Sports Academies First', 'Prudent spend with steady rural & youth goodwill.', ['Rural +4', 'Youth +5', 'Deficit +0.1%'], (s) => { s.demographics.rural += 4; s.demographics.youth += 5; s.economy.deficit += 0.1; })
    ] },
    { id: 'v25_cyber_upi_ddos', cat: 'FINTECH SECURITY', adv: 'CERT-In Director', title: 'Massive Botnet DDoS Targets UPI Festive Payment Peak', desc: 'During Diwali shopping peak, foreign botnets hammer NPCI switches at 14 million requests per second.', choices: [
      ch('Activate Automated Sovereign Scrubbing Centres & Reserve Nodes', 'Zero downtime proves Indian DPI resilience to the world.', ['Cyber +7', 'Influence +4', 'Urban +4'], (s) => { s.home.cyber += 7; s.diplomacy.influence += 4; s.demographics.urban += 4; }),
      ch('Throttle Cross-Border Traffic & Launch Joint Interpol Trace', 'Protects domestic banks cleanly while building global intel ties.', ['Cyber +5', 'US/EU +4'], (s) => { s.home.cyber += 5; s.diplomacy.nations.us.relation += 4; s.diplomacy.nations.eu.relation += 4; })
    ] },
    { id: 'v25_climate_cop', cat: 'CLIMATE DIPLOMACY', adv: 'Foreign Secretary', title: 'Rich Nations Demand Early Coal Phase-Out at Climate Summit', desc: 'Western delegations press India to commit to a hard 2040 coal exit without matching $100B+ concessional climate finance.', choices: [
      ch('Hold Firm on "Equity + Clean Tech Transfer" & 2070 Net Zero', 'Defends Indian industrialization while leading the Global South.', ['Autonomy +7', 'Influence +5', 'Business +4'], (s) => { s.diplomacy.autonomy += 7; s.diplomacy.influence += 5; s.demographics.business += 4; }),
      ch('Pledge 600 GW Clean Capacity in Exchange for $15B Green Loans', 'Wins European praise and cheap clean-grid capital.', ['EU +9', 'Forex +$12B', 'Clean Grid ↑'], (s) => { s.diplomacy.nations.eu.relation += 9; s.economy.forex += 12; if (s.realismV22) s.realismV22.cleanEnergyPct += 3; })
    ] },
    { id: 'v25_railway_vande', cat: 'TRANSPORT', adv: 'Railway Board Chairman', title: 'Vande Bharat Sleeper Fleet Draws 400% Overbooking Demand', desc: 'Semi-high-speed overnight trains connecting metros to Tier-2 cities have become an instant middle-class hit, prompting requests for 200 more trainsets.', choices: [
      ch('Double ICF Chennai & Latur Coach Production Lines', 'Boosts domestic rail manufacturing, jobs, and urban approval.', ['Urban +6', 'GDP +0.2%', 'Deficit +0.25%'], (s) => { s.demographics.urban += 6; s.economy.gdpGrowth += 0.2; s.economy.deficit += 0.25; }),
      ch('Reserve 50% New Capacity for Unreserved Amrit Bharat Trains', 'Protects migrant workers and lifts rural/lower-income approval.', ['Rural +7', 'Urban +3', 'Deficit +0.2%'], (s) => { s.demographics.rural += 7; s.demographics.urban += 3; s.economy.deficit += 0.2; })
    ] },
    { id: 'v25_textile_shift', cat: 'EXPORTS', adv: 'Commerce Secretary', title: 'Global Apparel Brands Shift $9B Orders Toward Indian Textile Parks', desc: 'Regional supply disruptions in neighboring apparel hubs have global retailers looking to Tiruppur, Surat, and PM MITRA parks.', choices: [
      ch('Fast-Track Customs & Labour Flexibility in 7 PM MITRA Parks', 'Major job creation for rural and semi-urban youth.', ['Unemp -0.6%', 'Forex +$12B', 'Rural +4'], (s) => { s.economy.unemployment -= 0.6; s.economy.forex += 12; s.demographics.rural += 4; }),
      ch('Pair Export Incentives with Zero-Liquid-Discharge Green Compliance', 'Wins premium EU/US ESG buyers for the long haul.', ['EU/US +5', 'Forex +$9B', 'GDP +0.18%'], (s) => { s.diplomacy.nations.eu.relation += 5; s.diplomacy.nations.us.relation += 5; s.economy.forex += 9; s.economy.gdpGrowth += 0.18; })
    ] },
    { id: 'v25_himalayan_glof', cat: 'DISASTER', adv: 'NDMA Chief', title: 'Glacial Lake Outburst Flood (GLOF) Threatens Himalayan Hydro Dams', desc: 'ISRO radar satellites detect rapid swelling in two high-altitude glacial lakes above Sikkim and Uttarakhand.', choices: [
      ch('Deploy Army Engineers to Siphon Lakes & Install Early Sensors', 'Preventative engineering saves lives and protects hydro grids.', ['Disaster +8', 'Stability +5', 'Deficit +0.2%'], (s) => { s.home.disaster += 8; s.home.stability += 5; s.economy.deficit += 0.2; }),
      ch('Evacuate Downstream Valleys & Open Spillways Immediately', 'Rapid zero-casualty precaution with temporary power dip.', ['Stability +6', 'Rural +4'], (s) => { s.home.stability += 6; s.demographics.rural += 4; })
    ] },
    { id: 'v25_port_strike', cat: 'LOGISTICS', adv: 'Labour Secretary', title: 'Dockworkers Threaten Strike Across 12 Major Ports Over Automation', desc: 'Port unions fear crane automation and private terminal leases will cut jobs just as export volumes hit record highs.', choices: [
      ch('Guarantee Zero Layoffs + Retraining & Productivity Bonus', 'Keeps exports moving smoothly while modernizing terminals.', ['Business +5', 'Stability +5', 'Deficit +0.18%'], (s) => { s.demographics.business += 5; s.home.stability += 5; s.economy.deficit += 0.18; }),
      ch('Invoke Essential Services Maintenance Act (ESMA) to Keep Ports Open', 'Zero export delay, sharp labor friction.', ['Forex Safe', 'Stability -5', 'Rural -3'], (s) => { s.home.stability -= 5; s.demographics.rural -= 3; })
    ] },
    { id: 'v25_drone_kisan', cat: 'AGRITECH', adv: 'Agriculture Secretary', title: 'Nano-Urea & Kisan Drone Cooperatives Slash Fertilizer Imports', desc: 'Rural women’s SHGs operating spraying drones have cut chemical fertilizer wastage by 25% across pilot districts.', choices: [
      ch('Scale to 100,000 Subsidized Kisan Drones Nationwide', 'Cuts sovereign fertilizer subsidy bill and lifts rural incomes.', ['Rural +7', 'CPI -0.25%', 'Forex +$8B'], (s) => { s.demographics.rural += 7; s.economy.inflation -= 0.25; s.economy.forex += 8; s.economy.deficit += 0.18; }),
      ch('Let Private Agritech Startups Lead with Credit Guarantees', 'Zero budget strain, strong rural-business ecosystem.', ['Business +5', 'Rural +4', 'GDP +0.12%'], (s) => { s.demographics.business += 5; s.demographics.rural += 4; s.economy.gdpGrowth += 0.12; })
    ] },
    { id: 'v25_navy_carrier3', cat: 'NAVAL STRATEGY', adv: 'Chief of Naval Staff', title: 'Indian Navy Pushes for Third Aircraft Carrier (INS Vishal Class)', desc: 'With two carriers active, Admirals argue a third carrier guarantees continuous dual-ocean presence across both Arabian Sea and Bay of Bengal.', choices: [
      ch('Approve Indigenous Cochin Shipyard Carrier Construction', 'Ultimate blue-water dominance and domestic shipbuilding boom.', ['Navy +10 Mod', 'IOR Ready +8', 'Deficit +0.4%'], (s) => { s.defence.branches.navy.modernization += 10; s.defence.sectors.indian_ocean.readiness += 8; s.economy.deficit += 0.4; }),
      ch('Prioritize Nuclear Attack Submarines & Unmanned Carrier Wing Instead', 'Higher asymmetric sea-denial punch per rupee.', ['Navy +8 Ready', 'IOR Ready +7', 'Deficit +0.25%'], (s) => { s.defence.branches.navy.readiness += 8; s.defence.sectors.indian_ocean.readiness += 7; s.economy.deficit += 0.25; })
    ] },
    { id: 'v25_gcc_boom', cat: 'SERVICES BOOM', adv: 'Commerce Secretary', title: '50 Fortune-500 Firms Announce New R&D GCCs Across Tier-2 Cities', desc: 'Global Capability Centres are expanding beyond metros into Jaipur, Coimbatore, Kochi, Bhubaneswar, and Chandigarh.', choices: [
      ch('Launch Plug-and-Play Tier-2 Fibre, Metro & Airport Grants', 'Spreads high-wage jobs nationwide and relieves metro congestion.', ['Youth +7', 'GDP +0.28%', 'Unemp -0.5%'], (s) => { s.demographics.youth += 7; s.economy.gdpGrowth += 0.28; s.economy.unemployment -= 0.5; s.economy.deficit += 0.22; }),
      ch('Simplify Cross-Border Data & Tax Transfer Pricing Rules', 'Zero fiscal cost, immediate foreign corporate enthusiasm.', ['Business +7', 'Forex +$12B'], (s) => { s.demographics.business += 7; s.economy.forex += 12; })
    ] },
    { id: 'v25_border_villages', cat: 'FRONTIER', adv: 'Home Secretary', title: 'Vibrant Villages Phase-2: High-Altitude Himalayan Settlement Plan', desc: 'Local councils in Ladakh, Himachal, and Arunachal seek 4G/5G towers, heated schools, and tourism permits near forward border passes.', choices: [
      ch('Fund Full All-Weather Border Village Modernization', 'Strengthens civilian presence and local intelligence along the LAC.', ['Northern Ready +6', 'Stability +5', 'Deficit +0.2%'], (s) => { s.defence.sectors.northern_border.readiness += 6; s.home.stability += 5; s.economy.deficit += 0.2; }),
      ch('Open Regulated Border Heritage Tourism with Army Coordination', 'Creates local jobs and national pride at minimal cost.', ['Urban +4', 'Northern Ready +3'], (s) => { s.demographics.urban += 4; s.defence.sectors.northern_border.readiness += 3; })
    ] },
    { id: 'v25_med_colleges', cat: 'HEALTHCARE', adv: 'Health Secretary', title: 'Doctor-to-Population Shortage Highlights Rural District Hospitals', desc: 'Rapid population ageing in southern states and rural gaps in eastern India have strained district ICUs.', choices: [
      ch('Add 50,000 MBBS/PG Seats & AI Tele-ICU District Hubs', 'Big boost to public health and youth medical careers.', ['Rural +6', 'Youth +6', 'Deficit +0.28%'], (s) => { s.demographics.rural += 6; s.demographics.youth += 6; s.economy.deficit += 0.28; }),
      ch('Incentivize Private Hospital Chains in Tier-3 Districts via PPP', 'Faster bed expansion with lower central borrowing.', ['Urban +4', 'Business +4', 'Rural +3'], (s) => { s.demographics.urban += 4; s.demographics.business += 4; s.demographics.rural += 3; })
    ] },
    { id: 'v25_suez_alt', cat: 'GEOECONOMICS', adv: 'Foreign Secretary', title: 'INSTC North-South & IMEC Corridors Compete for Indian Cargo', desc: 'Exporters want clear government backing on whether to route Eurasian freight via the Russian/Iranian INSTC or the Gulf/European IMEC corridor.', choices: [
      ch('Dual-Track Both Corridors Under Strategic Autonomy', 'Hedges geopolitical shocks and maximizes trade reach.', ['Autonomy +7', 'Gulf/RU/EU +4', 'GDP +0.18%'], (s) => { s.diplomacy.autonomy += 7; s.diplomacy.nations.gulf.relation += 4; s.diplomacy.nations.russia.relation += 4; s.diplomacy.nations.eu.relation += 4; s.economy.gdpGrowth += 0.18; }),
      ch('Anchor Full Priority on IMEC Gulf-Europe High-Speed Spine', 'Attracts massive Western and Gulf sovereign capital.', ['Gulf/EU/US +8', 'Russia -5', 'Forex +$14B'], (s) => { s.diplomacy.nations.gulf.relation += 8; s.diplomacy.nations.eu.relation += 8; s.diplomacy.nations.us.relation += 8; s.diplomacy.nations.russia.relation -= 5; s.economy.forex += 14; })
    ] },
    { id: 'v25_solar_dump', cat: 'TRADE POLICY', adv: 'Commerce Secretary', title: 'Cheap Foreign Solar Modules Flood Market Amid 500 GW Push', desc: 'Imported solar panels are 22% cheaper than Indian modules—helping power developers hit green targets fast, but threatening local solar factories.', choices: [
      ch('Enforce Approved Domestic List (ALMM) + PLI Wafer Rebate', 'Protects Indian solar manufacturing and builds export scale.', ['Business +6', 'Indig +2%', 'CPI +0.15%'], (s) => { s.demographics.business += 6; s.defence.indigenousRatio += 2; s.economy.inflation += 0.15; }),
      ch('Allow Temporary Duty-Free Imports to Crush Power Tariffs', 'Accelerates clean-grid rollout and lowers electricity bills.', ['Clean Grid +4%', 'CPI -0.25%', 'Business -3'], (s) => { s.economy.inflation -= 0.25; s.demographics.business -= 3; if (s.realismV22) s.realismV22.cleanEnergyPct += 4; })
    ] },
    { id: 'v25_quantum_break', cat: 'DEEP TECH', adv: 'Principal Scientific Adviser', title: 'IISc–IIT Consortium Demonstrates 100-Qubit Photonic Processor', desc: 'Indian researchers achieve a milestone in room-temperature quantum cryptography, catching the eye of global defence and banking labs.', choices: [
      ch('Establish National Quantum Security Agency Under PMO', 'Hardens banking, nuclear C2, and defence communications.', ['Cyber +9', 'Influence +5', 'Deficit +0.15%'], (s) => { s.home.cyber += 9; s.diplomacy.influence += 5; s.economy.deficit += 0.15; }),
      ch('Open Joint Indo-US-Japan Quantum Commercialization Alliance', 'Draws billions in global R&D capital to Indian campuses.', ['US/Japan +7', 'Youth +6', 'Forex +$10B'], (s) => { s.diplomacy.nations.us.relation += 7; s.diplomacy.nations.japan.relation += 7; s.demographics.youth += 6; s.economy.forex += 10; })
    ] },
    { id: 'v25_judiciary_backlog', cat: 'GOVERNANCE', adv: 'Law Secretary', title: 'Commercial Court Backlogs Slow Foreign Contract Enforcement', desc: 'Global investors praise India’s growth but flag slow commercial arbitration as a barrier to long-term factory commitments.', choices: [
      ch('Create Dedicated AI-Assisted Commercial & Infra Fast-Track Courts', 'Boosts Ease of Doing Business and judicial credibility.', ['Business +7', 'GDP +0.2%', 'SC Trust +6'], (s) => { s.demographics.business += 7; s.economy.gdpGrowth += 0.2; if (s.v15) s.v15.institutions.sc = Math.min(100, s.v15.institutions.sc + 6); }),
      ch('Expand Online Lok Adalats & Mediation Hubs Nationwide', 'Delivers fast everyday justice for citizens at low cost.', ['Urban +5', 'Rural +4', 'Stability +4'], (s) => { s.demographics.urban += 5; s.demographics.rural += 4; s.home.stability += 4; })
    ] },
    { id: 'v25_diaspora_remit', cat: 'EXTERNAL FINANCE', adv: 'Foreign Secretary', title: 'Gulf Economic Boom Sparks Demand for 400,000 Skilled Indian Workers', desc: 'Saudi, UAE, and Qatari mega-projects seek Indian engineers, nurses, and tech architects via formal skill-mobility treaties.', choices: [
      ch('Sign Protected Mobility & Instant UPI Remittance Corridor', 'Boosts annual remittances, lowers unemployment & strengthens Gulf ties.', ['Forex +$14B', 'Gulf +8', 'Unemp -0.4%'], (s) => { s.economy.forex += 14; s.diplomacy.nations.gulf.relation += 8; s.economy.unemployment -= 0.4; }),
      ch('Negotiate Dual-Training Academies Funded by Gulf Partners in India', 'Upgrades Indian vocational schools while retaining half the talent.', ['Youth +6', 'Gulf +6', 'GDP +0.15%'], (s) => { s.demographics.youth += 6; s.diplomacy.nations.gulf.relation += 6; s.economy.gdpGrowth += 0.15; })
    ] },
    { id: 'v25_metro_phase4', cat: 'URBAN MOBILITY', adv: 'Urban Affairs Secretary', title: '25 Indian Cities Request Central Co-Funding for Metro & RRTS Rail', desc: 'Rapid urbanisation has pushed commuter congestion to record highs across Pune, Patna, Surat, Indore, and Bengaluru.', choices: [
      ch('Approve Regional Rapid Transit (Namo Bharat) + Metro Package', 'Transforms urban productivity and middle-class loyalty.', ['Urban +7', 'GDP +0.22%', 'Deficit +0.32%'], (s) => { s.demographics.urban += 7; s.economy.gdpGrowth += 0.22; s.economy.deficit += 0.32; }),
      ch('Prioritize Electric Bus Rapid Transit & Municipal Green Bonds', 'Cuts urban smog cleanly with minimal central debt.', ['Urban +5', 'Deficit +0.1%'], (s) => { s.demographics.urban += 5; s.economy.deficit += 0.1; })
    ] },
    { id: 'v25_unsc_push', cat: 'GRAND DIPLOMACY', adv: 'Foreign Secretary', title: 'UN General Assembly Debates Permanent Security Council Expansion', desc: 'A rare cross-regional coalition of African, Latin American, and G4 nations tables a text backing India’s permanent UNSC seat.', choices: [
      ch('Launch All-Out Diplomatic Blitz Across Every Capital', 'Burns Political Capital for a historic leap in global clout.', ['Influence +11', 'Pol Cap -10', 'Autonomy +5'], (s) => { s.diplomacy.influence += 11; s.parliament.politicalCapital -= 10; s.diplomacy.autonomy += 5; }),
      ch('Build Quiet Long-Term G4 + African Union Text Consensus', 'Steady, low-friction diplomatic dividend.', ['Influence +6', 'Japan/EU +4'], (s) => { s.diplomacy.influence += 6; s.diplomacy.nations.japan.relation += 4; s.diplomacy.nations.eu.relation += 4; })
    ] },
    { id: 'v25_defence_ai_taara', cat: 'FUTURE ARMY', adv: 'Chief of Army Staff', title: 'Army Unveils Autonomous Mule & Robotic Recon Units for Siachen', desc: 'Indian robotics firms demonstrate high-altitude legged robots and unmanned supply vehicles that slash soldier frostbite and ambush casualties.', choices: [
      ch('Induct 2,000 Robotic Logistics & Recon Units Across Ladakh', 'Boosts high-altitude Army morale and operational endurance.', ['Army +7 Ready', 'Northern Ready +6', 'Deficit +0.18%'], (s) => { s.defence.branches.army.readiness += 7; s.defence.sectors.northern_border.readiness += 6; s.economy.deficit += 0.18; }),
      ch('Open Robotics Defence Challenge Across All IITs & Startups', 'Slower rollout, sparks domestic dual-use robotics industry.', ['Youth +6', 'Army +4 Mod', 'GDP +0.12%'], (s) => { s.demographics.youth += 6; s.defence.branches.army.modernization += 4; s.economy.gdpGrowth += 0.12; })
    ] }
  ];

  /* -------------------- STATE INITIALIZATION ---------------------------- */
  let activeSubView = 'states';
  let activeRegFilter = 'all';
  let activeTechFilter = 'all';
  let selectedStateId = 'up';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV25State(s) {
    if (!s.v25) {
      s.v25 = {
        states: STATES_CATALOG.map((st) => ({
          id: st.id, align: st.align, dev: st.dev, growth: Number((6.2 + (st.dev - 65) * 0.05).toFixed(1)), grants: 0
        })),
        tech: TECH_TREE.map((t) => ({ id: t.id, status: 'idle', progress: 0 })),
        extPartners: EXTENDED_PARTNERS.map((p) => ({ ...p, pacts: [] })),
        fired: [],
        delayed: [],
        archiveLog: []
      };
    }
    return s.v25;
  }

  /* ----------------------- MONTHLY TICK & EVENTS ------------------------ */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV25State(s);

    // 1. Advance Active Tech Tree Programs
    const sciSpeed = clamp(1 + (s.budget.science - 10) * 0.03 + (s.budget.infra - 20) * 0.015, 0.75, 1.75);
    v.tech.forEach((ts) => {
      if (ts.status !== 'active') return;
      const spec = TECH_TREE.find((x) => x.id === ts.id);
      if (!spec) return;
      s.economy.deficit = clamp(s.economy.deficit + spec.defCost * 0.25, 1.5, 13.5);
      ts.progress += sciSpeed;
      if (ts.progress >= spec.months) {
        ts.progress = spec.months;
        ts.status = 'done';
        spec.onDone(s);
        B.clampAllState();
        B.AudioEngine.success();
        B.addTicker(s, `STRATEGIC BREAKTHROUGH: "${spec.name}" achieved operational status!`);
        B.addMilestone(s, `Completed Tech Program: ${spec.name}.`);
        v.archiveLog.unshift({ date: B.formatDate(s.month), cat: 'TECH', text: `Completed ${spec.name} (${spec.tags.join(', ')}).` });
        B.showToast(`Tech Unlocked: ${spec.name}!`, 'success');
      }
    });

    // 2. Subtle drift across all 36 States & UTs linked to national macro
    const app = B.getApproval(s);
    v.states.forEach((st) => {
      st.align = clamp(st.align + (app - 55) * 0.04 + (s.economy.gdpGrowth - 6.2) * 0.08 - Math.max(0, s.economy.inflation - 6.0) * 0.14, 15, 95);
      st.growth = Number(clamp(s.economy.gdpGrowth + (st.dev - 68) * 0.04, -1.5, 13.5).toFixed(1));
    });

    // 3. Extended Diplomacy Passive Dividend
    const extAvg = v.extPartners.reduce((a, p) => a + p.relation, 0) / v.extPartners.length;
    if (extAvg >= 62) {
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.15, 10, 100);
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
    }
  }

  function onEventTick() { /* NO_POPUPS_PATCH */ return false;
    const B = window.RaisinaBridge;
    if (!B) return false;
    const s = B.getState();
    const v = ensureV25State(s);

    // Delayed v2.5 follow-up events first
    const dIdx = v.delayed.findIndex((d) => d.triggerMonth <= s.month);
    if (dIdx !== -1) {
      const item = v.delayed.splice(dIdx, 1)[0];
      const ev = V25_DELAYED[item.id];
      if (ev) { openV25EventModal(ev, true); return true; }
    }

    // 45% share of normal monthly event triggers draw from the 40-event v2.5 library
    if (s.month < 2 || Math.random() > 0.24) return false;
    const recent = new Set(v.fired.slice(-22));
    const pool = V25_EVENTS.filter((e) => !recent.has(e.id));
    if (!pool.length) return false;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    v.fired.push(chosen.id);
    openV25EventModal(chosen, false);
    return true;
  }

  function openV25EventModal(ev, isFollowUp) {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV25State(s);
    B.setSpeed(0);
    B.AudioEngine.crisis();

    $('v25-ev-cat').textContent = isFollowUp ? `${ev.cat || ev.category} · FOLLOW-UP` : (ev.cat || ev.category);
    $('v25-ev-adv').textContent = `BRIEFING BY: ${(ev.adv || ev.advisor || 'CABINET SECRETARY').toUpperCase()}`;
    $('v25-ev-title').textContent = ev.title;
    $('v25-ev-date').textContent = B.formatDate(s.month);
    $('v25-ev-desc').textContent = ev.desc;

    const ctx = $('v25-ev-context');
    if (isFollowUp) {
      ctx.textContent = 'DELAYED CONSEQUENCE: Triggered directly by your earlier strategic decision.';
      ctx.classList.remove('hidden');
    } else {
      ctx.classList.add('hidden');
    }

    const box = $('v25-ev-choices');
    box.innerHTML = '';
    ev.choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-title">${B.esc(c.title)}</span>
        <span class="choice-desc">${B.esc(c.desc)}</span>
        <div class="choice-hints">${c.hints.map((h) => `<span class="badge badge-neutral">${B.esc(h)}</span>`).join('')}</div>
      `;
      btn.addEventListener('click', () => {
        B.AudioEngine.memo();
        c.apply(s);
        B.clampAllState();
        B.addMemo(s, ev.adv || ev.advisor || 'Cabinet Secretary', `Authorized "${c.title}" on ${ev.title}.`);
        B.addTicker(s, `PMO ORDER: ${c.title} — ${ev.title}`);
        v.archiveLog.unshift({ date: B.formatDate(s.month), cat: ev.cat || ev.category || 'EVENT', text: `${ev.title} -> ${c.title}` });
        $('modal-v25-event').classList.add('hidden');
        B.autoSave();
        B.renderAll();
      });
      box.appendChild(btn);
    });

    $('modal-v25-event').classList.remove('hidden');
  }

  /* ----------------------- ATLAS MODAL RENDERING ------------------------ */
  function openAtlasModal(view = 'states') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchSubView(view);
    $('modal-atlas').classList.remove('hidden');
  }

  function switchSubView(view) {
    activeSubView = view;
    document.querySelectorAll('#v25-view-tabs [data-v25-view]').forEach((b) => b.classList.toggle('active', b.dataset.v25View === view));
    ['states', 'tech', 'extdiplo', 'lore'].forEach((k) => {
      const el = $(`v25-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== view);
    });
    renderAtlasContent();
  }

  function renderAtlasContent() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV25State(s);

    if (activeSubView === 'states') renderStatesAtlas(s, v, B);
    if (activeSubView === 'tech') renderTechTree(s, v, B);
    if (activeSubView === 'extdiplo') renderExtDiplo(s, v, B);
    if (activeSubView === 'lore') renderArchive(s, v, B);
  }

  function renderStatesAtlas(s, v, B) {
    const q = ($('atlas-search') ? $('atlas-search').value : '').trim().toLowerCase();
    const list = STATES_CATALOG.filter((cat) => {
      if (activeRegFilter !== 'all' && cat.region !== activeRegFilter) return false;
      if (q && !cat.name.toLowerCase().includes(q) && !cat.spec.toLowerCase().includes(q) && !cat.region.toLowerCase().includes(q)) return false;
      return true;
    });

    $('atlas-states-grid').innerHTML = list.map((cat) => {
      const st = v.states.find((x) => x.id === cat.id) || { align: cat.align, dev: cat.dev, growth: 6.5 };
      const a = Math.round(st.align);
      const aCls = a >= 62 ? 'align-high' : a >= 48 ? 'align-mid' : 'align-low';
      return `
        <button type="button" class="state-tile ${aCls} ${selectedStateId === cat.id ? 'selected' : ''}" data-pick-state="${cat.id}">
          <div class="item-top-row">
            <strong style="font-size:12px;">${B.esc(cat.name)}</strong>
            <span class="badge badge-neutral mono">${cat.seats} LS</span>
          </div>
          <div class="nation-meta">
            <span>Align ${a}%</span>
            <span>GSDP ${st.growth}%</span>
          </div>
        </button>
      `;
    }).join('');

    $('atlas-states-grid').querySelectorAll('[data-pick-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedStateId = btn.dataset.pickState;
        B.AudioEngine.click();
        renderStatesAtlas(s, v, B);
      });
    });

    // Detail Pane
    const cat = STATES_CATALOG.find((x) => x.id === selectedStateId) || STATES_CATALOG[0];
    const st = v.states.find((x) => x.id === cat.id);
    $('asd-name').textContent = cat.name;
    $('asd-seats').textContent = `${cat.seats} LOK SABHA SEATS`;
    $('asd-meta').textContent = `${cat.type} · ${cat.region} Zone · ${cat.gsdpPct}% of National GDP · Grants Executed: ${st.grants}`;
    $('asd-specialty').textContent = cat.spec;
    $('asd-metrics').innerHTML = `
      <div class="meter-row"><span>Public / Political Alignment</span><span class="mono">${Math.round(st.align)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${st.align >= 60 ? 'fill-emerald' : st.align >= 45 ? 'fill-saffron' : 'fill-crimson'}" style="width:${Math.round(st.align)}%"></div></div>
      <div class="meter-row"><span>Infrastructure &amp; HDI Index</span><span class="mono">${Math.round(st.dev)} / 100</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${Math.round(st.dev)}%"></div></div>
      <div class="meter-row"><span>Projected GSDP Growth</span><span class="mono">${st.growth}% YoY</span></div>
    `;

    const cdKey = `st_grant_${cat.id}`;
    const cd = s.actionCooldowns[cdKey] || 0;
    const actions = [
      { id: 'ind', title: 'Industrial & Tech Park Package', sub: '+7 Dev, +6 Align, +0.12% GDP · Deficit +0.18%', run: () => { st.dev = clamp(st.dev + 7, 20, 100); st.align = clamp(st.align + 6, 15, 95); s.economy.gdpGrowth += 0.12; s.economy.deficit += 0.18; } },
      { id: 'infra', title: 'PM Expressway & Rail Connectivity', sub: '+8 Dev, +7 Align, Regional Swing +4 · -5 PC', pc: 5, run: () => { st.dev = clamp(st.dev + 8, 20, 100); st.align = clamp(st.align + 7, 15, 95); s.economy.deficit += 0.15; if (s.v15 && s.v15.regionBoost) s.v15.regionBoost[cat.campKey] = clamp((s.v15.regionBoost[cat.campKey] || 0) + 4, 0, 22); } },
      { id: 'summit', title: 'PM Outreach & Federal Dialogue', sub: '+10 Align, +3 Stability · -6 PC', pc: 6, run: () => { st.align = clamp(st.align + 10, 15, 95); s.home.stability += 3; s.demographics.rural += 1.5; s.demographics.urban += 1.5; } }
    ];

    $('asd-actions').innerHTML = actions.map((a) => `
      <button type="button" class="diplo-btn" data-st-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
        <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'CAPEX')}</span></span>
        <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
      </button>
    `).join('');

    $('asd-actions').querySelectorAll('[data-st-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.stAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        st.grants += 1;
        s.actionCooldowns[cdKey] = 4;
        B.clampAllState();
        B.addTicker(s, `FEDERAL INITIATIVE: PM launches "${act.title}" in ${cat.name}.`);
        B.AudioEngine.success();
        B.showToast(`${act.title} launched in ${cat.name}!`, 'success');
        B.renderAll();
        renderStatesAtlas(s, v, B);
      });
    });
  }

  function renderTechTree(s, v, B) {
    const activeCount = v.tech.filter((t) => t.status === 'active').length;
    const doneCount = v.tech.filter((t) => t.status === 'done').length;
    $('tech-summary-badge').textContent = `${doneCount} / ${TECH_TREE.length} COMPLETED · ${activeCount} / 4 ACTIVE`;

    const list = TECH_TREE.filter((t) => activeTechFilter === 'all' || t.branch === activeTechFilter);
    $('v25-tech-grid').innerHTML = list.map((spec) => {
      const ts = v.tech.find((x) => x.id === spec.id);
      const pct = Math.min(100, Math.round((ts.progress / spec.months) * 100));
      const badgeCls = ts.status === 'done' ? 'badge-emerald' : ts.status === 'active' ? 'badge-saffron' : 'badge-blue';
      const badgeTxt = ts.status === 'done' ? 'OPERATIONAL' : ts.status === 'active' ? `${pct}%` : `TIER ${spec.tier} · ${spec.months}M`;
      return `
        <div class="tech-card ${ts.status}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${spec.branch.toUpperCase()}</span>
            <span class="badge mono ${badgeCls}">${badgeTxt}</span>
          </div>
          <h4>${B.esc(spec.name)}</h4>
          <p>${B.esc(spec.desc)}</p>
          <div class="action-card-tags">${spec.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          ${ts.status !== 'idle' ? `<div class="progress-track"><div class="progress-fill ${ts.status === 'done' ? 'fill-emerald' : 'fill-saffron'}" style="width:${pct}%"></div></div>` : ''}
          ${
            ts.status === 'idle'
              ? `<button type="button" class="btn-primary" data-start-tech="${spec.id}" ${activeCount >= 4 ? 'disabled' : ''}>AUTHORIZE (-${spec.pc} PC)</button>`
              : ts.status === 'active'
                ? `<button type="button" class="btn-ghost" data-pause-tech="${spec.id}">PAUSE PROGRAM</button>`
                : `<span class="badge badge-emerald" style="align-self:flex-start;">PERMANENT BUFF ACTIVE</span>`
          }
        </div>
      `;
    }).join('');

    $('v25-tech-grid').querySelectorAll('[data-start-tech]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spec = TECH_TREE.find((x) => x.id === btn.dataset.startTech);
        const ts = v.tech.find((x) => x.id === btn.dataset.startTech);
        if (!spec || !ts) return;
        if (s.parliament.politicalCapital < spec.pc) return B.showToast(`Need ${spec.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= spec.pc;
        ts.status = 'active';
        B.addTicker(s, `STRATEGIC R&D: Union Cabinet clears "${spec.name}".`);
        B.AudioEngine.success();
        B.showToast(`Authorized Tech Program: ${spec.name}.`, 'success');
        B.renderAll();
        renderTechTree(s, v, B);
      });
    });

    $('v25-tech-grid').querySelectorAll('[data-pause-tech]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ts = v.tech.find((x) => x.id === btn.dataset.pauseTech);
        if (ts) ts.status = 'idle';
        B.AudioEngine.click();
        renderTechTree(s, v, B);
      });
    });
  }

  function renderExtDiplo(s, v, B) {
    $('v25-extdiplo-grid').innerHTML = v.extPartners.map((p) => {
      const cd = s.actionCooldowns['ext_' + p.id] || 0;
      const cls = p.relation >= 60 ? 'badge-emerald' : p.relation >= 30 ? 'badge-blue' : 'badge-saffron';
      return `
        <article class="panel">
          <div class="panel-header">
            <div>
              <h3>${B.esc(p.name)}</h3>
              <span class="small-muted">${B.esc(p.role)}</span>
            </div>
            <span class="badge mono ${cls}">+${Math.round(p.relation)}</span>
          </div>
          <p class="small-muted">${B.esc(p.focus)}</p>
          <div class="meter-row"><span>Bilateral Trade Volume</span><span class="mono">$${Math.round(p.trade)}B / yr</span></div>
          <div class="meter-row"><span>Active Agreements</span><span class="mono">${p.pacts.length ? B.esc(p.pacts.join(', ')) : 'Framework Dialogue'}</span></div>
          <div class="policy-actions-bar">
            <button type="button" class="btn-secondary" data-ext-act="${p.id}:summit" ${cd > 0 ? 'disabled' : ''}>STRATEGIC SUMMIT (-5 PC)</button>
            <button type="button" class="btn-primary" data-ext-act="${p.id}:pact" ${cd > 0 ? 'disabled' : ''}>MINERALS / TECH PACT (-8 PC)</button>
          </div>
        </article>
      `;
    }).join('');

    $('v25-extdiplo-grid').querySelectorAll('[data-ext-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pid, kind] = btn.dataset.extAct.split(':');
        const p = v.extPartners.find((x) => x.id === pid);
        if (!p) return;
        const pc = kind === 'pact' ? 8 : 5;
        if (s.parliament.politicalCapital < pc) return B.showToast(`Need ${pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= pc;
        if (kind === 'summit') {
          p.relation = clamp(p.relation + 10, -100, 100);
          p.trade += 8;
          s.diplomacy.influence += 2;
        } else {
          p.relation = clamp(p.relation + 12, -100, 100);
          p.trade += 16;
          s.economy.forex += 10;
          s.diplomacy.autonomy += 3;
          if (!p.pacts.includes('Strategic Tech & Minerals Pact')) p.pacts.push('Strategic Tech & Minerals Pact');
        }
        s.actionCooldowns['ext_' + p.id] = 4;
        B.clampAllState();
        B.addTicker(s, `EXTENDED DIPLOMACY: India deepens strategic ties with ${p.name}.`);
        B.AudioEngine.memo();
        B.showToast(`Diplomatic initiative completed with ${p.name}!`, 'success');
        B.renderAll();
        renderExtDiplo(s, v, B);
      });
    });
  }

  function renderArchive(s, v, B) {
    const doneTech = v.tech.filter((t) => t.status === 'done').length;
    const totalGrants = v.states.reduce((a, x) => a + x.grants, 0);
    const totalSeatsCheck = STATES_CATALOG.reduce((a, x) => a + x.seats, 0);
    $('v25-archive-stats').innerHTML = `
      <div class="metric-box"><span class="metric-label">FEDERAL COVERAGE</span><span class="metric-val mono">36 Units · ${totalSeatsCheck} Seats</span><span class="metric-sub">28 States + 8 UTs</span></div>
      <div class="metric-box"><span class="metric-label">TECH PROGRAMS</span><span class="metric-val mono">${doneTech} / ${TECH_TREE.length}</span><span class="metric-sub">Defence · Space · Tech · Energy</span></div>
      <div class="metric-box"><span class="metric-label">STATE GRANTS</span><span class="metric-val mono">${totalGrants}</span><span class="metric-sub">PM Federal Initiatives</span></div>
      <div class="metric-box"><span class="metric-label">EVENTS RESOLVED</span><span class="metric-val mono">${v.fired.length + (s.firedEvents ? s.firedEvents.length : 0)}</span><span class="metric-sub">76+ Total Event Library</span></div>
    `;
    $('v25-archive-log').innerHTML = v.archiveLog.length
      ? v.archiveLog.map((e) => `
          <div class="chron-entry cat-milestone">
            <span class="chron-date mono">[${B.esc(e.date)}]</span>
            <span class="badge badge-neutral mono">${B.esc(e.cat)}</span>
            <span>${B.esc(e.text)}</span>
          </div>
        `).join('')
      : '<p class="small-muted">Your v2.5 strategic breakthroughs, federal grants, and grand events will be archived here.</p>';
  }

  /* --------------------------- INIT & RENDER ---------------------------- */
  function onInit() {
    if ($('btn-atlas-open')) $('btn-atlas-open').addEventListener('click', () => openAtlasModal('states'));
    if ($('btn-tech-open')) $('btn-tech-open').addEventListener('click', () => openAtlasModal('tech'));
    if ($('btn-close-atlas')) $('btn-close-atlas').addEventListener('click', () => $('modal-atlas').classList.add('hidden'));

    document.querySelectorAll('#v25-view-tabs [data-v25-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchSubView(btn.dataset.v25View));
    });

    if ($('atlas-search')) $('atlas-search').addEventListener('input', () => renderAtlasContent());

    document.querySelectorAll('#atlas-region-filters [data-reg-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegFilter = btn.dataset.regFilter;
        document.querySelectorAll('#atlas-region-filters [data-reg-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAtlasContent();
      });
    });

    document.querySelectorAll('#tech-branch-filters [data-tech-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTechFilter = btn.dataset.techFilter;
        document.querySelectorAll('#tech-branch-filters [data-tech-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderAtlasContent();
      });
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const k = ev.key.toLowerCase();
      if (k === 'b') openAtlasModal('states');
      else if (k === 't') openAtlasModal('tech');
      else if (ev.key === 'Escape' && $('modal-atlas')) $('modal-atlas').classList.add('hidden');
    });

    window.openBharatAtlas = openAtlasModal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV25State(B.getState());
    if ($('modal-atlas') && !$('modal-atlas').classList.contains('hidden')) {
      renderAtlasContent();
    }
  }

  window.RaisinaContentV25 = { onInit, onPassiveTick, onEventTick, onRender };
})();