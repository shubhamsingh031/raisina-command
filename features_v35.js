/* ==========================================================================
   RAISINA COMMAND v3.5 — DEEP COMMAND SUITE (PURE GAMEPLAY SYSTEMS)
   1. 12-Unit Integrated Theatre Commands Order of Battle (OrBat)
   2. World Leader Dossiers & Multi-Clause Custom Treaty Negotiator
   3. Custom Parliamentary Bill Crafter (Statute Book Builder)
   4. RBI Banking, Yield Curve, NPA & 16th Finance Commission Roadmap Desk
   5. Dynamic 3-Question PM Press Conference & Live Media Q&A Simulator
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* -------------------- 1. THEATRE ORBAT CATALOG ------------------------ */
  const ORBAT_CATALOG = [
    { id: 'u_17corps', name: '17 Mountain Strike Corps (Brahmastra)', branch: 'Army', power: 18, upkeep: 0.06, defaultTheatre: 'northern', role: 'High-altitude rapid offensive & ridge defence.' },
    { id: 'u_14corps', name: '14 Corps (Fire & Fury — Leh)', branch: 'Army', power: 16, upkeep: 0.05, defaultTheatre: 'northern', role: 'Eastern Ladakh & Siachen glacier shield.' },
    { id: 'u_1corps',  name: '1 Strike Corps (Mathura)', branch: 'Army', power: 17, upkeep: 0.05, defaultTheatre: 'western', role: 'Armoured mechanized plains spearhead.' },
    { id: 'u_21corps', name: '21 Strike Corps (Sudarshan Chakra)', branch: 'Army', power: 16, upkeep: 0.05, defaultTheatre: 'reserve', role: 'Flexible rapid-reaction strategic reserve.' },
    { id: 'u_raf_amb', name: '17 Sqn Golden Arrows (Rafale — Ambala)', branch: 'IAF', power: 19, upkeep: 0.06, defaultTheatre: 'western', role: 'Deep precision strike & Meteor BVR dominance.' },
    { id: 'u_raf_has', name: '101 Sqn Falcons (Rafale — Hasimara)', branch: 'IAF', power: 18, upkeep: 0.06, defaultTheatre: 'northern', role: 'Eastern LAC & Siliguri Corridor air superiority.' },
    { id: 'u_su30_jod',name: 'BrahMos-Equipped Su-30MKI Wing', branch: 'IAF', power: 16, upkeep: 0.05, defaultTheatre: 'western', role: 'Heavy multi-role standoff cruise missile strike.' },
    { id: 'u_vikrant', name: 'INS Vikrant Carrier Battle Group', branch: 'Navy', power: 20, upkeep: 0.07, defaultTheatre: 'maritime', role: 'Indigenous carrier air-wing & IOR power projection.' },
    { id: 'u_vikrama', name: 'INS Vikramaditya Carrier Group', branch: 'Navy', power: 17, upkeep: 0.06, defaultTheatre: 'maritime', role: 'Arabian Sea escort & blue-water deterrence.' },
    { id: 'u_p75sub',  name: 'Kalvari-Class Submarine Flotilla', branch: 'Navy', power: 16, upkeep: 0.05, defaultTheatre: 'maritime', role: 'Stealth sea-denial across Malacca & Hormuz.' },
    { id: 'u_s400',    name: 'S-400 Triumf & Kusha SAM Regiments', branch: 'IAF', power: 17, upkeep: 0.05, defaultTheatre: 'northern', role: '400-km area-denial integrated air shield.' },
    { id: 'u_cyber',   name: 'Defence Cyber & Space Command Wing', branch: 'Joint', power: 15, upkeep: 0.04, defaultTheatre: 'reserve', role: 'EW jamming, ISR satellites & grid counter-strike.' }
  ];

  /* -------------------- 2. WORLD LEADERS & TREATY CLAUSES --------------- */
  const LEADER_DOSSIERS = {
    us:         { leader: 'White House Administration', style: 'TRANSACT-ALLY', redLine: 'Russian arms sanctions & tariff reciprocity.', bonusNote: 'Values Indo-Pacific deterrence & open tech markets.' },
    russia:     { leader: 'Kremlin Strategic Desk', style: 'REALPOLITIK', redLine: 'Full alignment with Western sanctions.', bonusNote: 'Values Rupee energy deals & long-term defence continuity.' },
    china:      { leader: 'Zhongnanhai Politburo', style: 'RIVAL-PRAGMATIST', redLine: 'Forward LAC escalation & total tech bans.', bonusNote: 'Responds to balanced border talks & trade leverage.' },
    eu:         { leader: 'Brussels Commission & Council', style: 'REGULATORY', redLine: 'High industrial tariffs & carbon non-compliance.', bonusNote: 'Rewards green energy pacts & rules-based trade.' },
    japan:      { leader: 'Kantei (Tokyo)', style: 'TRUSTED-PARTNER', redLine: 'Weakening Quad maritime security.', bonusNote: 'Eager to co-fund rail, chips & lunar missions.' },
    gulf:       { leader: 'GCC Sovereign Councils', style: 'CAPITAL-ENERGY', redLine: 'Food export cutoffs & regional instability.', bonusNote: 'Eager for food security, IMEC ports & Indian equity.' },
    asean:      { leader: 'ASEAN Secretariat', style: 'CONSENSUS', redLine: 'Great-power bloc confrontation.', bonusNote: 'Welcomes Act East trade, BrahMos deterrence & UPI.' },
    south_asia: { leader: 'Regional Capitals Desk', style: 'NEIGHBOURHOOD', redLine: 'Abrupt grain/fuel curbed supplies.', bonusNote: 'High leverage from currency swaps & power grids.' }
  };

  const TREATY_OFFERS = [
    { id: 'off_tariff', label: 'Cut Selective Bilateral Tariffs (-3%)', weight: 22, costTxt: 'Business -2, Trade +12', apply: (s, n) => { s.demographics.business -= 2; n.trade += 12; } },
    { id: 'off_arms',   label: 'Commit $4B Defence Co-Production Order', weight: 26, costTxt: 'Forex -$4B, Mod +4', apply: (s, n) => { s.economy.forex -= 4; s.defence.branches.airforce.modernization += 4; n.relation += 4; } },
    { id: 'off_dpi',    label: 'Share India Stack / UPI Digital Rails', weight: 16, costTxt: 'Influence +3', apply: (s) => { s.diplomacy.influence += 3; } },
    { id: 'off_un',     label: 'Diplomatic Support in Global Forums', weight: 18, costTxt: 'Autonomy -3', apply: (s) => { s.diplomacy.autonomy -= 3; } },
    { id: 'off_green',  label: 'Joint Clean-Energy & Infra Co-Investment', weight: 20, costTxt: 'Deficit +0.2%', apply: (s) => { s.economy.deficit += 0.2; } }
  ];

  const TREATY_DEMANDS = [
    { id: 'dem_oil',    label: 'Discounted Crude / LNG Supply Corridor', weight: 24, gainTxt: 'CPI -0.45%, Forex +$10B', apply: (s) => { s.economy.inflation -= 0.45; s.economy.forex += 10; } },
    { id: 'dem_tech',   label: 'Critical Semiconductor / Jet Engine ToT', weight: 28, gainTxt: 'GDP +0.25%, Cyber +6, Mod +5', apply: (s) => { s.modifiers.gdpGrowth += 0.25; s.home.cyber += 6; s.defence.branches.navy.modernization += 5; } },
    { id: 'dem_fdi',    label: '$15B Sovereign Wealth & Factory Anchor', weight: 25, gainTxt: 'Forex +$16B, Unemp -0.4%', apply: (s) => { s.economy.forex += 16; s.economy.unemployment -= 0.4; } },
    { id: 'dem_border', label: 'Border / Maritime De-Escalation Protocol', weight: 26, gainTxt: 'All Tensions -10, Stability +4', apply: (s) => { Object.values(s.defence.sectors).forEach((sec) => { sec.tension -= 10; }); s.home.stability += 4; } },
    { id: 'dem_visa',   label: 'Skilled IT & Student Mobility Quotas', weight: 18, gainTxt: 'Youth +6, Urban +4', apply: (s) => { s.demographics.youth += 6; s.demographics.urban += 4; } }
  ];

  /* -------------------- 3. CUSTOM BILL CRAFTER CLAUSES ------------------ */
  const BILL_CLAUSES = {
    economy: [
      { id: 'c_ec1', label: 'Single-Window Factory & Environmental Clearance', diff: 0.08, tag: '+0.35% GDP, +6 Business', apply: (s) => { s.modifiers.gdpGrowth += 0.35; s.demographics.business += 6; } },
      { id: 'c_ec2', label: 'GST Slab Rationalization & Input Credit Auto-Refund', diff: 0.05, tag: '-0.25% CPI, +4 Urban', apply: (s) => { s.modifiers.inflation -= 0.25; s.demographics.urban += 4; } },
      { id: 'c_ec3', label: 'Strategic Disinvestment & Sovereign Wealth Fund', diff: 0.14, tag: '-0.5% Deficit, -1.2% Debt', apply: (s) => { s.economy.deficit -= 0.5; s.economy.debt -= 1.2; } },
      { id: 'c_ec4', label: 'Gig-Worker Social Security & Flexible Shift Norms', diff: 0.09, tag: '+6 Youth, -0.5% Unemp', apply: (s) => { s.demographics.youth += 6; s.economy.unemployment -= 0.5; } }
    ],
    tech: [
      { id: 'c_tc1', label: 'National Sovereign AI Compute & Open Dataset Mandate', diff: 0.04, tag: '+0.28% GDP, +7 Youth', apply: (s) => { s.modifiers.gdpGrowth += 0.28; s.demographics.youth += 7; } },
      { id: 'c_tc2', label: 'Critical Infrastructure Zero-Trust & Quantum Shield', diff: 0.05, tag: '+10 Cyber, +6 Space', apply: (s) => { s.home.cyber += 10; s.defence.sectors.cyber_space.readiness += 6; } },
      { id: 'c_tc3', label: 'Private Spaceport & Deep-Tech Patent Fast-Track', diff: 0.04, tag: '+6 Influence, +$12B Forex', apply: (s) => { s.diplomacy.influence += 6; s.economy.forex += 12; } },
      { id: 'c_tc4', label: 'Strict Algorithmic Transparency & Deepfake Penalties', diff: 0.06, tag: '+6 Stability, +4 Urban', apply: (s) => { s.home.stability += 6; s.demographics.urban += 4; } }
    ],
    welfare: [
      { id: 'c_wf1', label: 'Direct Climate-Resilient Crop Insurance & Cold-Chain', diff: 0.04, tag: '+8 Rural, -0.3% CPI', apply: (s) => { s.demographics.rural += 8; s.modifiers.inflation -= 0.3; } },
      { id: 'c_wf2', label: 'District Tele-ICU & Generic Medicine Expansion', diff: 0.03, tag: '+6 Urban, +5 Rural, +0.25% Def', apply: (s) => { s.demographics.urban += 6; s.demographics.rural += 5; s.modifiers.deficit += 0.25; } },
      { id: 'c_wf3', label: 'National Apprenticeship & Skill Stipend Guarantee', diff: 0.04, tag: '+8 Youth, -0.6% Unemp', apply: (s) => { s.demographics.youth += 8; s.economy.unemployment -= 0.6; } },
      { id: 'c_wf4', label: 'Urban Rental Housing & Clean Drinking Water Mission', diff: 0.05, tag: '+7 Urban, +4 Stability', apply: (s) => { s.demographics.urban += 7; s.home.stability += 4; } }
    ],
    defence: [
      { id: 'c_df1', label: 'Joint Theatre Command Statutory Authority Act', diff: 0.08, tag: 'All Forces +7 Ready, +4 Mod', apply: (s) => { Object.values(s.defence.branches).forEach((b) => { b.readiness += 7; b.modernization += 4; }); } },
      { id: 'c_df2', label: 'Mandatory 75% Indigenous Defence Capital Procurement', diff: 0.07, tag: '+6% Indig, +0.22% GDP', apply: (s) => { s.defence.indigenousRatio += 6; s.modifiers.gdpGrowth += 0.22; } },
      { id: 'c_df3', label: 'Border Drone-Wall & Smart Coastal Surveillance Act', diff: 0.05, tag: 'West/IOR +8 Ready, -6 Tens', apply: (s) => { s.defence.sectors.western_border.readiness += 8; s.defence.sectors.indian_ocean.readiness += 8; s.defence.sectors.western_border.tension -= 6; } },
      { id: 'c_df4', label: 'National Disaster Rapid Engineering Reserve', diff: 0.03, tag: '+10 NDMA, +5 Stability', apply: (s) => { s.home.disaster += 10; s.home.stability += 5; } }
    ],
    federal: [
      { id: 'c_fd1', label: '16th FC Local Bodies & Smart Municipality Grant Act', diff: 0.03, tag: '+7 Urban, +5 Coalition', apply: (s) => { s.demographics.urban += 7; s.parliament.coalitionStability += 5; } },
      { id: 'c_fd2', label: 'Inter-State Power Grid & DISCOM Debt SPV Reform', diff: 0.10, tag: '+0.32% GDP, -0.25% CPI', apply: (s) => { s.modifiers.gdpGrowth += 0.32; s.modifiers.inflation -= 0.25; } },
      { id: 'c_fd3', label: 'All-India Fast-Track Commercial & Land Tribunals', diff: 0.09, tag: '+7 Business, +12% Proj Speed', apply: (s) => { s.demographics.business += 7; s.modifiers.projectSpeed += 0.12; } },
      { id: 'c_fd4', label: 'Himalayan & Northeast 90:10 Infrastructure Compact', diff: 0.02, tag: '+6 Stability, +6 Northern Ready', apply: (s) => { s.home.stability += 6; s.defence.sectors.northern_border.readiness += 6; } }
    ]
  };

  const BILL_RIDERS = [
    { id: 'r_none',  label: 'No Compromise Rider (Pure Policy)', bonusOdds: 0, note: 'Zero extra fiscal cost', apply: () => {} },
    { id: 'r_state', label: 'State Revenue Protection Guarantee (+14% Odds)', bonusOdds: 0.14, note: 'Deficit +0.2%, Coalition +4', apply: (s) => { s.economy.deficit += 0.2; s.parliament.coalitionStability += 4; } },
    { id: 'r_msme',  label: 'Small Business & Farmer Exemption Shield (+12% Odds)', bonusOdds: 0.12, note: 'Rural +3, Business +2', apply: (s) => { s.demographics.rural += 3; s.demographics.business += 2; } },
    { id: 'r_sc',    label: 'Sunset Clause & Parliamentary Oversight (+10% Odds)', bonusOdds: 0.10, note: 'SC Trust +5', apply: (s) => { if (s.v15) s.v15.institutions.sc = Math.min(100, s.v15.institutions.sc + 5); } }
  ];

  /* -------------------- STATE & MODULE GLOBALS -------------------------- */
  let activeV35Tab = 'orbat';
  let summitPartner = 'us';
  let selectedOffers = new Set(['off_dpi']);
  let selectedDemands = new Set(['dem_tech']);
  let craftClauses = new Set(['c_ec1', 'c_ec2']);
  let craftRider = 'r_none';
  let pressSession = null;

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV35State(s) {
    if (!s.v35) {
      const assign = {};
      ORBAT_CATALOG.forEach((u) => { assign[u.id] = u.defaultTheatre; });
      s.v35 = {
        orbat: assign,
        customBills: [],
        signedTreaties: [],
        banking: {
          crr: 4.5,
          yield10y: 6.85,
          npaPct: 2.9,
          creditGrowth: 13.8
        },
        pressCooldown: 0
      };
    }
    return s.v35;
  }

  function computeTheatrePower(v35) {
    const sums = { northern: 0, western: 0, maritime: 0, reserve: 0, upkeep: 0 };
    ORBAT_CATALOG.forEach((u) => {
      const th = v35.orbat[u.id] || 'reserve';
      sums[th] = (sums[th] || 0) + u.power;
      if (th !== 'reserve') sums.upkeep += u.upkeep;
    });
    return sums;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v35 = ensureV35State(s);

    // 1. Theatre OrBat live combat power effects
    const tp = computeTheatrePower(v35);
    const applyTheatre = (sectorKey, power, req) => {
      const sec = s.defence.sectors[sectorKey];
      if (!sec) return;
      if (power >= req) {
        sec.readiness = clamp(sec.readiness + 0.45, 15, 100);
        sec.tension = clamp(sec.tension - 0.35, 8, 95);
      } else if (power < req * 0.65) {
        sec.readiness = clamp(sec.readiness - 0.65, 15, 100);
        sec.tension = clamp(sec.tension + 0.5, 8, 95);
      }
    };
    applyTheatre('northern_border', tp.northern, 48);
    applyTheatre('western_border', tp.western, 44);
    applyTheatre('indian_ocean', tp.maritime, 46);

    // Forward deployment accelerates active crisis resolution if well-garrisoned
    if (s.v15 && s.v15.activeCrisis) {
      const mapSec = { northern_border: 'northern', western_border: 'western', indian_ocean: 'maritime' };
      const tk = mapSec[s.v15.activeCrisis.sector];
      if (tk && tp[tk] >= 55) {
        s.v15.activeCrisis.progress = clamp(s.v15.activeCrisis.progress + 6, 0, 99);
      }
    }

    // 2. RBI Banking, 10-Year Bond Yield & 16th FC Glide Path
    const bk = v35.banking;
    const crrDiff = bk.crr - 4.5;
    s.economy.inflation = clamp(s.economy.inflation - crrDiff * 0.14, 1.2, 16.5);
    s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - crrDiff * 0.08, -1.5, 11.5);

    const targetYield = clamp(6.4 + (s.rbiRate - 6.25) * 0.55 + Math.max(0, s.economy.deficit - 4.5) * 0.35 + Math.max(0, s.economy.inflation - 5.0) * 0.25 + (s.economy.debt - 80) * 0.03, 5.2, 10.5);
    bk.yield10y = Number(clamp(bk.yield10y + (targetYield - bk.yield10y) * 0.22, 5.2, 10.5).toFixed(2));

    const targetCredit = clamp(14.5 - crrDiff * 1.4 - (s.rbiRate - 6.25) * 1.1 + (s.economy.gdpGrowth - 6.5) * 0.6, 5.0, 22.0);
    bk.creditGrowth = Number(clamp(bk.creditGrowth + (targetCredit - bk.creditGrowth) * 0.22, 5.0, 22.0).toFixed(1));

    const npaDrift = (s.economy.gdpGrowth < 5.0 ? 0.18 : -0.04) + (bk.yield10y > 8.2 ? 0.12 : 0) - crrDiff * 0.03;
    bk.npaPct = Number(clamp(bk.npaPct + npaDrift, 1.4, 11.5).toFixed(2));

    if (bk.npaPct >= 6.5) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 0.15, -1.5, 11.5);
      s.demographics.business = clamp(s.demographics.business - 0.8, 5, 95);
    } else if (bk.yield10y <= 6.7 && s.economy.deficit <= 4.5) {
      // 16th Finance Commission fiscal credibility reward
      s.economy.forex = clamp(s.economy.forex + 1.5, 140, 1400);
    }

    if (v35.pressCooldown > 0) v35.pressCooldown -= 1;
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV35Modal(tab = 'orbat') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV35Tab(tab);
    $('modal-v35').classList.remove('hidden');
  }

  function switchV35Tab(tab) {
    activeV35Tab = tab;
    document.querySelectorAll('#v35-tabs [data-v35-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v35Tab === tab));
    ['orbat', 'summit', 'crafter', 'rbi', 'press'].forEach((k) => {
      const el = $(`v35-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV35Content();
  }

  function renderV35Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v35 = ensureV35State(s);

    if (activeV35Tab === 'orbat') renderOrBat(s, v35, B);
    if (activeV35Tab === 'summit') renderSummit(s, v35, B);
    if (activeV35Tab === 'crafter') renderBillCrafter(s, v35, B);
    if (activeV35Tab === 'rbi') renderRBIDesk(s, v35, B);
    if (activeV35Tab === 'press') renderPressDesk(s, v35, B);
  }

  /* ---- 1. RENDER ORBAT ---- */
  function renderOrBat(s, v35, B) {
    const tp = computeTheatrePower(v35);
    $('orbat-theatres-summary').innerHTML = `
      <div class="metric-box"><span class="metric-label">NORTHERN THEATRE (ARMY-LED)</span><span class="metric-val mono ${tp.northern >= 48 ? 'val-good' : 'val-danger'}">${tp.northern} PWR</span><span class="metric-sub">LAC Req: 48+ · Tension ${Math.round(s.defence.sectors.northern_border.tension)}%</span></div>
      <div class="metric-box"><span class="metric-label">WESTERN THEATRE (JAIPUR · IAF)</span><span class="metric-val mono ${tp.western >= 44 ? 'val-good' : 'val-danger'}">${tp.western} PWR</span><span class="metric-sub">LoC Req: 44+ · Tension ${Math.round(s.defence.sectors.western_border.tension)}%</span></div>
      <div class="metric-box"><span class="metric-label">MARITIME THEATRE (TVM · NAVY)</span><span class="metric-val mono ${tp.maritime >= 46 ? 'val-good' : 'val-danger'}">${tp.maritime} PWR</span><span class="metric-sub">IOR Req: 46+ · Tension ${Math.round(s.defence.sectors.indian_ocean.tension)}%</span></div>
      <div class="metric-box"><span class="metric-label">STRATEGIC RESERVE</span><span class="metric-val mono">${tp.reserve} PWR</span><span class="metric-sub">Active Logistics: +${tp.upkeep.toFixed(2)}% Def</span></div>
    `;

    $('orbat-units-grid').innerHTML = ORBAT_CATALOG.map((u) => {
      const assigned = v35.orbat[u.id] || 'reserve';
      return `
        <div class="orbat-card theatre-${assigned}">
          <div class="item-top-row">
            <strong style="font-size:12px;">${B.esc(u.name)}</strong>
            <span class="badge badge-blue mono">${u.branch} · ${u.power}</span>
          </div>
          <span class="small-muted">${B.esc(u.role)}</span>
          <div class="orbat-assign-row">
            ${[['northern','NORTH'], ['western','WEST'], ['maritime','IOR'], ['reserve','RES']].map(([k, lbl]) => `
              <button type="button" class="orbat-assign-btn ${assigned === k ? 'active' : ''}" data-move-unit="${u.id}:${k}">${lbl}</button>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    $('orbat-units-grid').querySelectorAll('[data-move-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [uid, dest] = btn.dataset.moveUnit.split(':');
        v35.orbat[uid] = dest;
        B.AudioEngine.click();
        renderOrBat(s, v35, B);
      });
    });
  }

  /* ---- 2. RENDER BILATERAL TREATY NEGOTIATOR ---- */
  function renderSummit(s, v35, B) {
    $('sum-partner-pills').innerHTML = Object.entries(s.diplomacy.nations).map(([k, n]) => `
      <button type="button" class="layer-btn ${summitPartner === k ? 'active' : ''}" data-sum-partner="${k}">
        ${B.esc(n.name)} (${n.relation >= 0 ? '+' : ''}${Math.round(n.relation)})
      </button>
    `).join('');

    $('sum-partner-pills').querySelectorAll('[data-sum-partner]').forEach((b) => {
      b.addEventListener('click', () => {
        summitPartner = b.dataset.sumPartner;
        B.AudioEngine.click();
        renderSummit(s, v35, B);
      });
    });

    const n = s.diplomacy.nations[summitPartner];
    const dos = LEADER_DOSSIERS[summitPartner];
    $('sum-leader-mood').textContent = dos.style;
    $('sum-leader-card').innerHTML = `
      <h4>${B.esc(dos.leader)} — ${B.esc(n.name)}</h4>
      <p><strong>Red Line:</strong> ${B.esc(dos.redLine)}<br/><strong>Leverage:</strong> ${B.esc(dos.bonusNote)}</p>
    `;

    $('sum-offers-list').innerHTML = TREATY_OFFERS.map((o) => `
      <button type="button" class="clause-opt ${selectedOffers.has(o.id) ? 'selected' : ''}" data-tog-offer="${o.id}">
        <span>${selectedOffers.has(o.id) ? '☑ ' : '☐ '}${B.esc(o.label)}</span>
        <span class="badge badge-neutral mono">${B.esc(o.costTxt)}</span>
      </button>
    `).join('');

    $('sum-demands-list').innerHTML = TREATY_DEMANDS.map((d) => `
      <button type="button" class="clause-opt ${selectedDemands.has(d.id) ? 'selected' : ''}" data-tog-demand="${d.id}">
        <span>${selectedDemands.has(d.id) ? '☑ ' : '☐ '}${B.esc(d.label)}</span>
        <span class="badge badge-emerald mono">${B.esc(d.gainTxt)}</span>
      </button>
    `).join('');

    $('sum-offers-list').querySelectorAll('[data-tog-offer]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.togOffer;
        if (selectedOffers.has(id)) selectedOffers.delete(id); else selectedOffers.add(id);
        renderSummit(s, v35, B);
      });
    });
    $('sum-demands-list').querySelectorAll('[data-tog-demand]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.togDemand;
        if (selectedDemands.has(id)) selectedDemands.delete(id); else selectedDemands.add(id);
        renderSummit(s, v35, B);
      });
    });

    let offerW = 0, demW = 0;
    selectedOffers.forEach((id) => { const x = TREATY_OFFERS.find((o) => o.id === id); if (x) offerW += x.weight; });
    selectedDemands.forEach((id) => { const x = TREATY_DEMANDS.find((d) => d.id === id); if (x) demW += x.weight; });
    const odds = Math.round(clamp(46 + n.relation * 0.42 + offerW - demW * 1.05 + (s.diplomacy.influence - 60) * 0.3, 8, 96));

    $('sum-odds-badge').textContent = `ACCEPTANCE: ${odds}%`;
    $('sum-odds-badge').className = `badge mono ${odds >= 65 ? 'badge-emerald' : odds >= 42 ? 'badge-saffron' : 'badge-crimson'}`;
    $('sum-odds-val').textContent = `${odds}%`;
    $('sum-odds-bar').style.width = `${odds}%`;
    $('btn-sign-treaty').disabled = (selectedOffers.size === 0 || selectedDemands.size === 0 || (s.actionCooldowns['treaty_' + summitPartner] || 0) > 0);
    const cd = s.actionCooldowns['treaty_' + summitPartner] || 0;
    $('btn-sign-treaty').textContent = cd > 0 ? `BILATERAL COOLDOWN (${cd} MO)` : 'TABLE & SIGN CUSTOM TREATY (-7 PC)';
  }

  /* ---- 3. RENDER CUSTOM BILL CRAFTER ---- */
  function renderBillCrafter(s, v35, B) {
    const domain = $('craft-bill-domain') ? $('craft-bill-domain').value : 'economy';
    const clauses = BILL_CLAUSES[domain] || BILL_CLAUSES.economy;
    // Keep only valid clauses for active domain
    const validIds = new Set(clauses.map((c) => c.id));
    craftClauses = new Set([...craftClauses].filter((id) => validIds.has(id)));
    if (craftClauses.size === 0) { craftClauses.add(clauses[0].id); }

    $('craft-clauses-list').innerHTML = clauses.map((c) => `
      <button type="button" class="clause-opt ${craftClauses.has(c.id) ? 'selected' : ''}" data-tog-clause="${c.id}">
        <span>${craftClauses.has(c.id) ? '☑ ' : '☐ '}${B.esc(c.label)}</span>
        <span class="badge badge-blue mono">${B.esc(c.tag)}</span>
      </button>
    `).join('');

    $('craft-riders-list').innerHTML = BILL_RIDERS.map((r) => `
      <button type="button" class="clause-opt ${craftRider === r.id ? 'selected' : ''}" data-pick-rider="${r.id}">
        <span>${craftRider === r.id ? '◉ ' : '○ '}${B.esc(r.label)}</span>
        <span class="badge badge-neutral mono">${B.esc(r.note)}</span>
      </button>
    `).join('');

    $('craft-clauses-list').querySelectorAll('[data-tog-clause]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.togClause;
        if (craftClauses.has(id)) {
          if (craftClauses.size > 1) craftClauses.delete(id);
        } else {
          if (craftClauses.size >= 2) craftClauses.delete([...craftClauses][0]);
          craftClauses.add(id);
        }
        renderBillCrafter(s, v35, B);
      });
    });

    $('craft-riders-list').querySelectorAll('[data-pick-rider]').forEach((b) => {
      b.addEventListener('click', () => {
        craftRider = b.dataset.pickRider;
        renderBillCrafter(s, v35, B);
      });
    });

    const chosenClauses = clauses.filter((c) => craftClauses.has(c.id));
    const riderObj = BILL_RIDERS.find((r) => r.id === craftRider) || BILL_RIDERS[0];
    const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;
    const scTrust = s.v15 ? s.v15.institutions.sc : 78;
    const clauseDiff = chosenClauses.reduce((a, c) => a + c.diff, 0);
    const odds = Math.round(clamp((0.54 + (s.parliament.seats - 272) * 0.007 + (rsSeats - 115) * 0.004 + (s.parliament.coalitionStability - 60) * 0.005 + riderObj.bonusOdds - clauseDiff) * 100, 15, 96));

    $('bill-craft-odds').textContent = `PASS ODDS: ${odds}%`;
    $('bill-craft-odds').className = `badge mono ${odds >= 65 ? 'badge-emerald' : odds >= 45 ? 'badge-saffron' : 'badge-crimson'}`;
    $('craft-count-badge').textContent = `${v35.customBills.length} ACTS IN FORCE`;

    $('craft-live-summary').innerHTML = `
      <h4>Parliamentary &amp; Judicial Floor Check</h4>
      <p>Lok Sabha: <strong>${s.parliament.seats}/543</strong> · Rajya Sabha: <strong>${rsSeats}/245</strong> · Supreme Court Alignment: <strong>${Math.round(scTrust)}%</strong><br/>
      Selected Effects: ${chosenClauses.map((c) => `<span class="badge badge-neutral">${B.esc(c.tag)}</span>`).join(' ')}</p>
    `;

    $('craft-enacted-list').innerHTML = v35.customBills.length
      ? v35.customBills.map((b) => `
          <div class="memo-item">
            <div class="item-top-row"><span class="item-title">${B.esc(b.name)}</span><span class="item-meta mono">${B.esc(b.date)}</span></div>
            <p class="item-body">${B.esc(b.summary)}</p>
          </div>
        `).join('')
      : '<p class="small-muted">No custom Acts drafted yet. Assemble a Bill on the left to permanently shape India’s legal code.</p>';
  }

  /* ---- 4. RENDER RBI & 16TH FC DESK ---- */
  function renderRBIDesk(s, v35, B) {
    const bk = v35.banking;
    $('rbi-metrics-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">10-YR G-SEC YIELD</span><span class="metric-val mono ${bk.yield10y <= 7.2 ? 'val-good' : bk.yield10y >= 8.2 ? 'val-danger' : 'val-warn'}">${bk.yield10y.toFixed(2)}%</span><span class="metric-sub">Sovereign Borrowing Cost</span></div>
      <div class="metric-box"><span class="metric-label">BANKING GROSS NPA</span><span class="metric-val mono ${bk.npaPct <= 3.5 ? 'val-good' : bk.npaPct >= 6.0 ? 'val-danger' : 'val-warn'}">${bk.npaPct.toFixed(2)}%</span><span class="metric-sub">PSU &amp; Private Bank Health</span></div>
      <div class="metric-box"><span class="metric-label">PRIVATE CREDIT GROWTH</span><span class="metric-val mono">${bk.creditGrowth.toFixed(1)}%</span><span class="metric-sub">Industrial Lending Pulse</span></div>
      <div class="metric-box"><span class="metric-label">RBI REPO / CRR</span><span class="metric-val mono">${s.rbiRate.toFixed(2)}% / ${bk.crr.toFixed(2)}%</span><span class="metric-sub">Monetary Policy Stance</span></div>
    `;

    const sl = $('slider-rbi-crr');
    if (sl) sl.value = bk.crr;
    if ($('val-rbi-crr')) $('val-rbi-crr').textContent = `${bk.crr.toFixed(2)}%`;

    const hb = $('rbi-health-badge');
    hb.textContent = bk.npaPct <= 4.0 && bk.yield10y <= 7.6 ? 'BANKING: SOUND' : bk.npaPct >= 6.5 ? 'BANKING: STRESSED' : 'BANKING: WATCH';
    hb.className = `badge mono ${bk.npaPct <= 4.0 && bk.yield10y <= 7.6 ? 'badge-emerald' : bk.npaPct >= 6.5 ? 'badge-crimson' : 'badge-saffron'}`;

    $('rbi-bars-group').innerHTML = `
      <div class="meter-row"><span>Banking System Resilience</span><span class="mono">${Math.round(clamp(100 - bk.npaPct * 8, 20, 98))}%</span></div>
      <div class="progress-track"><div class="progress-fill ${bk.npaPct <= 4.5 ? 'fill-emerald' : 'fill-crimson'}" style="width:${Math.round(clamp(100 - bk.npaPct * 8, 20, 98))}%"></div></div>
    `;

    // 16th FC 2030-31 Fiscal Roadmap Compliance
    const defGap = s.economy.deficit - 3.5;
    const debtGap = s.economy.debt - 73.1;
    const onTrack = defGap <= 1.6 && debtGap <= 10;
    $('fc16-status-badge').textContent = onTrack ? 'ON GLIDE PATH' : 'FISCAL SLIPPAGE';
    $('fc16-status-badge').className = `badge mono ${onTrack ? 'badge-emerald' : 'badge-saffron'}`;

    const defProg = clamp(100 - Math.max(0, defGap) * 22, 10, 100);
    const debtProg = clamp(100 - Math.max(0, debtGap) * 3.5, 10, 100);
    $('fc16-targets-box').innerHTML = `
      <div class="meter-row"><span>Centre Fiscal Deficit (Current ${s.economy.deficit.toFixed(1)}% vs 3.5% Target)</span><span class="mono">${Math.round(defProg)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${defGap <= 1.5 ? 'fill-emerald' : 'fill-saffron'}" style="width:${Math.round(defProg)}%"></div></div>
      <div class="meter-row"><span>Debt-to-GDP Glide Path (Current ${s.economy.debt.toFixed(1)}% vs 73.1% Target)</span><span class="mono">${Math.round(debtProg)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${debtGap <= 10 ? 'fill-blue' : 'fill-crimson'}" style="width:${Math.round(debtProg)}%"></div></div>
    `;
  }

  /* ---- 5. LIVE PM PRESS CONFERENCE SIMULATOR ---- */
  function buildDynamicPressQuestions(s) {
    const qs = [];
    if (s.economy.inflation >= 5.5) {
      qs.push({ desk: 'FINANCIAL CORRESPONDENT', q: `Prime Minister, retail inflation stands at ${s.economy.inflation.toFixed(1)}%. Households say kitchen budgets are stretched—why hasn’t North Block brought prices down faster?` });
    } else {
      qs.push({ desk: 'FINANCIAL CORRESPONDENT', q: `GDP is growing at ${s.economy.gdpGrowth.toFixed(1)}% with inflation contained at ${s.economy.inflation.toFixed(1)}%. How will you ensure this growth translates into Tier-2 youth jobs?` });
    }
    const maxTens = Math.max(s.defence.sectors.northern_border.tension, s.defence.sectors.western_border.tension, s.defence.sectors.indian_ocean.tension);
    if (maxTens >= 42) {
      qs.push({ desk: 'DEFENCE & STRATEGIC DESK', q: `Satellite reports show elevated tension (${Math.round(maxTens)}%) across our strategic frontiers. Are India's Integrated Theatre Commands truly prepared for a two-front test?` });
    } else {
      qs.push({ desk: 'FOREIGN AFFAIRS DESK', q: `Global powers are pressuring New Delhi to pick sides on trade and defence. Can India sustain Strategic Autonomy (currently ${Math.round(s.diplomacy.autonomy)}) over the next decade?` });
    }
    if (s.parliament.seats < 285 || s.parliament.coalitionStability < 62) {
      qs.push({ desk: 'POLITICAL BUREAU', q: `With ${s.parliament.seats} seats in Lok Sabha and allies demanding concessions, how confident are you that your coalition will complete its full term?` });
    } else {
      qs.push({ desk: 'POLITICAL BUREAU', q: `Opposition parties accuse the PMO of centralizing fiscal power under the 16th Finance Commission framework. How do you answer Chief Ministers demanding a larger tax share?` });
    }
    return qs;
  }

  function renderPressDesk(s, v35, B) {
    const startBtn = $('btn-start-press');
    if (startBtn) {
      startBtn.disabled = v35.pressCooldown > 0 || Boolean(pressSession);
      startBtn.textContent = v35.pressCooldown > 0 ? `NEXT BRIEFING IN ${v35.pressCooldown} MO` : 'CONVENE PRESS BRIEFING ▶';
    }
    const stage = $('press-stage');
    if (!stage) return;

    if (!pressSession) {
      stage.innerHTML = `<p class="small-muted">${v35.pressCooldown > 0 ? `Your last national press conference is still shaping the news cycle. You can convene another briefing in ${v35.pressCooldown} month(s).` : 'Click <strong>CONVENE PRESS BRIEFING</strong> above to face 3 live questions from India’s Financial, Strategic, and Political press corps.'}</p>`;
      return;
    }

    const curQ = pressSession.questions[pressSession.idx];
    const stances = [
      { id: 'data', title: 'Hard Data & Audited White Paper', desc: 'Cite macro numbers, capex multipliers, and institutional discipline.', hints: ['Business +2', 'Media +4', 'Safe Roll'], run: () => { s.demographics.business += 2; if (s.opsV13) s.opsV13.media = clamp(s.opsV13.media + 4, 12, 94); return 'Financial analysts praise your calm command of the numbers.'; } },
      { id: 'vision', title: 'Bold Viksit Bharat Visionary Appeal', desc: 'Pivot directly to citizens, youth optimism, and mega-projects.', hints: ['Youth +3', 'Urban +2', 'Opp Mom -4'], run: () => { s.demographics.youth += 3; s.demographics.urban += 2; if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 4, 8, 95); return 'Prime-time anchors highlight your inspiring long-term pitch.'; } },
      { id: 'counter', title: 'Sharp Counter-Attack on Opposition Record', desc: 'Aggressive rhetorical counterpunch—high reward if approval > 54%, backfires if low.', hints: ['High Risk/Reward'], run: () => { if (B.getApproval(s) >= 54) { s.parliament.politicalCapital += 4; if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 8, 8, 95); return 'Your sharp rebuttal dominates evening headlines and puts the Opposition on the defensive!'; } else { s.demographics.urban -= 3; if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum + 4, 8, 95); return 'Critics call the answer evasive while voters wait for concrete relief.'; } } },
      { id: 'consensus', title: 'Bipartisan & Cooperative Federalism Tone', desc: 'Reassure allies, Chief Ministers, and institutions.', hints: ['Coalition +3', 'Stability +2', 'Pol Cap +2'], run: () => { s.parliament.coalitionStability += 3; s.home.stability += 2; s.parliament.politicalCapital += 2; return 'Editorial boards welcome your statesmanlike, consensus-building tone.'; } }
    ];

    stage.innerHTML = `
      <div class="item-top-row">
        <span class="badge badge-saffron mono">QUESTION ${pressSession.idx + 1} / 3 · ${B.esc(curQ.desk)}</span>
        <span class="mono small-muted">LIVE BROADCAST</span>
      </div>
      <blockquote class="press-quote">“${B.esc(curQ.q)}”</blockquote>
      ${pressSession.lastNote ? `<div class="tour-tip-box">${B.esc(pressSession.lastNote)}</div>` : ''}
      <div class="event-choices-stack" id="press-stances">
        ${stances.map((st) => `
          <button type="button" class="choice-btn" data-press-stance="${st.id}">
            <span class="choice-title">${B.esc(st.title)}</span>
            <span class="choice-desc">${B.esc(st.desc)}</span>
            <div class="choice-hints">${st.hints.map((h) => `<span class="badge badge-neutral">${B.esc(h)}</span>`).join('')}</div>
          </button>
        `).join('')}
      </div>
    `;

    stage.querySelectorAll('[data-press-stance]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = stances.find((x) => x.id === btn.dataset.pressStance);
        if (!st) return;
        const note = st.run();
        B.clampAllState();
        B.AudioEngine.memo();
        pressSession.idx += 1;
        pressSession.lastNote = note;
        if (pressSession.idx >= pressSession.questions.length) {
          pressSession = null;
          v35.pressCooldown = 4;
          B.addTicker(s, 'NATIONAL BRIEFING: Prime Minister concludes live Q&A with national press corps.');
          B.AudioEngine.success();
          B.showToast(`Press Conference concluded! ${note}`, 'success');
          B.autoSave();
          B.renderAll();
        } else {
          B.renderAll();
          renderPressDesk(s, v35, B);
        }
      });
    });
  }

  /* ------------------------- INIT & EVENT BINDING ----------------------- */
  function onInit() {
    const B = window.RaisinaBridge;

    if ($('btn-v35-suite')) $('btn-v35-suite').addEventListener('click', () => openV35Modal('orbat'));
    if ($('btn-close-v35')) $('btn-close-v35').addEventListener('click', () => $('modal-v35').classList.add('hidden'));

    document.querySelectorAll('#v35-tabs [data-v35-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV35Tab(b.dataset.v35Tab));
    });

    // Sign Custom Bilateral Treaty
    if ($('btn-sign-treaty')) {
      $('btn-sign-treaty').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (s.parliament.politicalCapital < 7) return B.showToast('Need 7 Political Capital to host a Bilateral Summit.', 'warn');
        const n = s.diplomacy.nations[summitPartner];
        let offerW = 0, demW = 0;
        selectedOffers.forEach((id) => { const x = TREATY_OFFERS.find((o) => o.id === id); if (x) offerW += x.weight; });
        selectedDemands.forEach((id) => { const x = TREATY_DEMANDS.find((d) => d.id === id); if (x) demW += x.weight; });
        const odds = clamp(46 + n.relation * 0.42 + offerW - demW * 1.05 + (s.diplomacy.influence - 60) * 0.3, 8, 96) / 100;

        s.parliament.politicalCapital -= 7;
        s.actionCooldowns['treaty_' + summitPartner] = 5;

        if (Math.random() <= odds) {
          selectedOffers.forEach((id) => { const x = TREATY_OFFERS.find((o) => o.id === id); if (x) x.apply(s, n); });
          selectedDemands.forEach((id) => { const x = TREATY_DEMANDS.find((d) => d.id === id); if (x) x.apply(s, n); });
          n.relation = clamp(n.relation + 8, -100, 100);
          v35.signedTreaties.push({ date: B.formatDate(s.month), partner: n.name });
          B.addTicker(s, `HISTORIC SUMMIT: India signs custom bilateral treaty with ${n.name}!`);
          B.addMilestone(s, `Signed Custom Bilateral Treaty with ${n.name}.`);
          B.AudioEngine.success();
          B.showToast(`Treaty Signed with ${n.name}! All clauses enacted.`, 'success');
        } else {
          n.relation = clamp(n.relation - 4, -100, 100);
          B.AudioEngine.crisis();
          B.showToast(`${n.name} rejected the treaty draft—add more concessions or raise relations first.`, 'danger');
        }
        B.clampAllState(); B.autoSave(); B.renderAll(); renderSummit(s, v35, B);
      });
    }

    // Domain switch & Custom Bill Enactment
    if ($('craft-bill-domain')) {
      $('craft-bill-domain').addEventListener('change', () => renderV35Content());
    }
    if ($('btn-enact-custom-bill')) {
      $('btn-enact-custom-bill').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (s.parliament.politicalCapital < 14) return B.showToast('Need 14 Political Capital to introduce a Custom Bill.', 'warn');
        if (s.parliament.seats < 272) return B.showToast('Need 272+ Lok Sabha seats to pass legislation!', 'danger');
        const domain = $('craft-bill-domain').value;
        const clauses = (BILL_CLAUSES[domain] || BILL_CLAUSES.economy).filter((c) => craftClauses.has(c.id));
        const riderObj = BILL_RIDERS.find((r) => r.id === craftRider) || BILL_RIDERS[0];
        const billName = ($('craft-bill-name').value || 'National Reform Act').trim();

        const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;
        const clauseDiff = clauses.reduce((a, c) => a + c.diff, 0);
        const prob = clamp(0.54 + (s.parliament.seats - 272) * 0.007 + (rsSeats - 115) * 0.004 + (s.parliament.coalitionStability - 60) * 0.005 + riderObj.bonusOdds - clauseDiff, 0.15, 0.96);

        s.parliament.politicalCapital -= 14;
        if (Math.random() <= prob) {
          clauses.forEach((c) => c.apply(s));
          riderObj.apply(s);
          v35.customBills.unshift({ name: billName, date: B.formatDate(s.month), summary: clauses.map((c) => c.tag).join(' · ') });
          s.parliament.passedBills.push('custom_' + Date.now());
          B.addTicker(s, `SANSAD ENACTMENT: Parliament passes PM's "${billName}" into law!`);
          B.addMilestone(s, `Drafted & Enacted Custom Law: ${billName}.`);
          B.AudioEngine.success();
          B.showToast(`Custom Act Passed: ${billName}!`, 'success');
        } else {
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 6, 10, 100);
          B.AudioEngine.crisis();
          B.showToast(`"${billName}" was referred to Select Committee! Try adding a Compromise Rider.`, 'danger');
        }
        B.clampAllState(); B.autoSave(); B.renderAll(); renderBillCrafter(s, v35, B);
      });
    }

    // RBI Desk Controls
    if ($('slider-rbi-crr')) {
      $('slider-rbi-crr').addEventListener('input', (ev) => {
        const s = B.getState(); const v35 = ensureV35State(s);
        v35.banking.crr = Number(ev.target.value);
        if ($('val-rbi-crr')) $('val-rbi-crr').textContent = `${v35.banking.crr.toFixed(2)}%`;
      });
    }
    if ($('btn-rbi-swap')) {
      $('btn-rbi-swap').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (s.actionCooldowns.rbi_swap) return B.showToast(`FX Swap cooldown: ${s.actionCooldowns.rbi_swap} mo.`, 'warn');
        s.economy.forex += 12; s.economy.rupee = clamp(s.economy.rupee - 0.65, 70, 120);
        s.actionCooldowns.rbi_swap = 5;
        B.AudioEngine.memo(); B.showToast('RBI Dollar Swap boosted Forex +$12B & stabilized Rupee.', 'success');
        B.renderAll(); renderRBIDesk(s, v35, B);
      });
    }
    if ($('btn-psu-recap')) {
      $('btn-psu-recap').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (s.actionCooldowns.psu_recap) return B.showToast(`Bank Recap cooldown: ${s.actionCooldowns.psu_recap} mo.`, 'warn');
        v35.banking.npaPct = Number(clamp(v35.banking.npaPct - 1.2, 1.4, 11.5).toFixed(2));
        s.economy.deficit += 0.3; s.demographics.business += 3;
        s.actionCooldowns.psu_recap = 6;
        B.AudioEngine.success(); B.showToast('PSU Bank Recapitalization cut Gross NPAs by 1.2%!', 'success');
        B.renderAll(); renderRBIDesk(s, v35, B);
      });
    }
    if ($('btn-omo-buy')) {
      $('btn-omo-buy').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (s.actionCooldowns.rbi_omo) return B.showToast(`OMO cooldown: ${s.actionCooldowns.rbi_omo} mo.`, 'warn');
        v35.banking.yield10y = Number(clamp(v35.banking.yield10y - 0.35, 5.2, 10.5).toFixed(2));
        s.economy.inflation += 0.15;
        s.actionCooldowns.rbi_omo = 4;
        B.AudioEngine.click(); B.showToast('RBI Open Market Operation cooled 10-Yr Bond Yields by 35 bps.', 'info');
        B.renderAll(); renderRBIDesk(s, v35, B);
      });
    }

    // Press Conference trigger
    if ($('btn-start-press')) {
      $('btn-start-press').addEventListener('click', () => {
        const s = B.getState(); const v35 = ensureV35State(s);
        if (v35.pressCooldown > 0) return;
        pressSession = { idx: 0, lastNote: '', questions: buildDynamicPressQuestions(s) };
        B.AudioEngine.click();
        renderPressDesk(s, v35, B);
      });
    }

    // Hotkey 'G' for Deep Command Suite
    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'g') openV35Modal('orbat');
      else if (ev.key === 'Escape' && $('modal-v35')) $('modal-v35').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV35State(B.getState());
    if ($('modal-v35') && !$('modal-v35').classList.contains('hidden')) {
      renderV35Content();
    }
  }

  window.RaisinaFeaturesV35 = { onInit, onPassiveTick, onRender, openV35Modal };
})();