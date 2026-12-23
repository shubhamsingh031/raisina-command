/* ==========================================================================
   RAISINA COMMAND v11.0 — SOVEREIGN CREDIT RATINGS, COALITION ALLIES,
   CRITICAL STRATEGIC STOCKPILES & SOVEREIGN CAMPAIGN GOALS
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. SOVEREIGN CREDIT RATING SCALE -------------------- */
  const RATING_TIERS = ['BB+', 'BBB-', 'BBB', 'BBB+', 'A-', 'A', 'A+', 'AA-'];

  function scoreToRatingIdx(score) {
    if (score >= 92) return 7; // AA-
    if (score >= 84) return 6; // A+
    if (score >= 76) return 5; // A
    if (score >= 68) return 4; // A-
    if (score >= 58) return 3; // BBB+
    if (score >= 48) return 2; // BBB
    if (score >= 36) return 1; // BBB-
    return 0;                  // BB+
  }

  function evaluateCreditAgencies(s, v) {
    const e = s.economy;
    const npa = s.v35 && s.v35.banking ? s.v35.banking.npaPct : 2.9;
    const inst = s.v15 && s.v15.institutions ? (s.v15.institutions.rbi + s.v15.institutions.sc) / 2 : 80;
    const roadBonus = v.ratingCredibility || 0;

    // S&P: Fiscal Deficit + Growth + Credibility
    const spScore = clamp(44 + (e.gdpGrowth - 5.5) * 6.5 - Math.max(0, e.deficit - 4.2) * 8.5 - Math.max(0, e.debt - 76) * 0.9 + (e.forex - 550) * 0.04 + roadBonus, 10, 99);
    // Moody's: Sovereign Debt + Institutional Depth + Stability
    const moodyScore = clamp(42 + (e.gdpGrowth - 5.5) * 5.0 - Math.max(0, e.debt - 74) * 1.15 + (inst - 70) * 0.6 + (s.home.stability - 65) * 0.35 + roadBonus, 10, 99);
    // Fitch: External Forex Cushion + Banking NPAs + Inflation Control
    const fitchScore = clamp(45 + (e.forex - 520) * 0.065 + (4.5 - npa) * 3.8 - Math.max(0, e.inflation - 4.8) * 5.5 - Math.max(0, e.deficit - 4.5) * 5.0 + roadBonus, 10, 99);

    const agencies = [
      { id: 'sp',    name: 'S&P Global Sovereign',  focus: 'Fiscal Glide-Path & Real GDP',    score: Math.round(spScore),    idx: scoreToRatingIdx(spScore) },
      { id: 'moody', name: "Moody's Investors",     focus: 'Debt-to-GDP & Institutions',      score: Math.round(moodyScore), idx: scoreToRatingIdx(moodyScore) },
      { id: 'fitch', name: 'Fitch Ratings',         focus: 'Forex Buffer, Banking & CPI',     score: Math.round(fitchScore), idx: scoreToRatingIdx(fitchScore) }
    ];
    const avgIdx = agencies.reduce((a, x) => a + x.idx, 0) / agencies.length;
    const consensusIdx = Math.round(avgIdx);
    return { agencies, avgIdx, consensusIdx, consensusLabel: RATING_TIERS[consensusIdx] || 'BBB-' };
  }

  /* ---------------- 2. 6 REGIONAL NDA COALITION ALLIES ------------------ */
  const ALLIES_BASE = [
    { id: 'al_east',  name: 'Eastern Heartland Front',      region: 'Bihar / East',   mps: 16, loyalty: 68, demand: 'Flood Control & Expressway Grants' },
    { id: 'al_dec',   name: 'Deccan Coastal Alliance',      region: 'AP / South',     mps: 18, loyalty: 66, demand: 'Capital City & Port Capex Package' },
    { id: 'al_west',  name: 'Western Maratha Coalition',    region: 'Maharashtra',    mps: 14, loyalty: 64, demand: 'Metro Rail & Industrial Corridors' },
    { id: 'al_kisan', name: 'Northern Kisan Lok Dal',       region: 'UP / Haryana',   mps: 9,  loyalty: 62, demand: 'MSP Procurement & Cane Pricing' },
    { id: 'al_ne',    name: 'Northeast Democratic Council', region: 'Assam / NE',     mps: 11, loyalty: 74, demand: 'Act East Rail & Border Security' },
    { id: 'al_south', name: 'Southern Industrial Front',    region: 'KA / TN',        mps: 8,  loyalty: 60, demand: '16th FC Tax Devolution & Tech Parks' }
  ];

  /* ---------------- 3. 6 SOVEREIGN CAMPAIGN GOALS ----------------------- */
  const CAMPAIGN_GOALS = [
    { id: 'g_gdp10',  name: 'The $10 Trillion Republic',        perkTxt: '+15 Pol Cap, +8 Influence', check: (s) => s.economy.gdp >= 10.0, cur: (s) => `$${s.economy.gdp.toFixed(2)}T / $10.0T`, pct: (s) => (s.economy.gdp / 10.0) * 100, reward: (s) => { s.parliament.politicalCapital += 15; s.diplomacy.influence += 8; } },
    { id: 'g_rateA',  name: 'A- Sovereign Credit Tier',         perkTxt: '+$25B Forex, -0.35% Deficit', check: (s, v) => evaluateCreditAgencies(s, v).consensusIdx >= 4, cur: (s, v) => `${evaluateCreditAgencies(s, v).consensusLabel} / A-`, pct: (s, v) => (evaluateCreditAgencies(s, v).avgIdx / 4) * 100, reward: (s) => { s.economy.forex += 25; s.economy.deficit -= 0.35; } },
    { id: 'g_seats4', name: '400+ Lok Sabha Supermajority',     perkTxt: '+20 Pol Cap, +10 Stability', check: (s) => s.parliament.seats >= 400, cur: (s) => `${s.parliament.seats} / 400 Seats`, pct: (s) => (s.parliament.seats / 400) * 100, reward: (s) => { s.parliament.politicalCapital += 20; s.home.stability += 10; } },
    { id: 'g_cpi4',   name: 'Goldilocks Stability (CPI <= 4%)', perkTxt: '+8 Urban, +8 Rural', check: (s) => s.economy.inflation <= 4.0 && s.economy.gdpGrowth >= 6.8, cur: (s) => `CPI ${s.economy.inflation.toFixed(1)}% · GDP ${s.economy.gdpGrowth.toFixed(1)}%`, pct: (s) => clamp(((7.5 - s.economy.inflation) / 3.5) * 100, 10, 100), reward: (s) => { s.demographics.urban += 8; s.demographics.rural += 8; } },
    { id: 'g_inf90',  name: 'Vishwamitra Pole (90+ Influence)', perkTxt: '+10 Autonomy, +$20B Forex', check: (s) => s.diplomacy.influence >= 90, cur: (s) => `${Math.round(s.diplomacy.influence)} / 90`, pct: (s) => (s.diplomacy.influence / 90) * 100, reward: (s) => { s.diplomacy.autonomy += 10; s.economy.forex += 20; } },
    { id: 'g_ind85',  name: 'Atmanirbhar Arsenal (85%+ Indig)', perkTxt: '+8 All Forces Mod, +6 Security', check: (s) => s.defence.indigenousRatio >= 85, cur: (s) => `${Math.round(s.defence.indigenousRatio)}% / 85%`, pct: (s) => (s.defence.indigenousRatio / 85) * 100, reward: (s) => { Object.values(s.defence.branches).forEach((b) => { b.modernization += 8; }); Object.values(s.defence.sectors).forEach((sec) => { sec.readiness += 6; }); } }
  ];

  let activeV110Tab = 'ratings';

  function ensureV110State(s) {
    if (!s.v110) {
      s.v110 = {
        ratingCredibility: 4,
        bondIndexWeightPct: 10.0,
        allies: ALLIES_BASE.map((a) => ({ ...a })),
        stockpiles: {
          rareEarthT: 420,   // Tonnes processed rare-earth / gallium
          waferK: 18,        // Thousand domestic wafers/month
          fertMT: 14.5,      // Million tonnes urea/DAP buffer
          portTurnHrs: 26.4  // Avg major port turnaround hours (lower = faster)
        },
        achievedGoals: []
      };
    }
    return s.v110;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV110State(s);

    // 1. Sovereign Credit Rating Passive Dividends
    const cr = evaluateCreditAgencies(s, v);
    if (cr.consensusIdx >= 4) {
      // A- or higher sovereign tier
      s.economy.forex = clamp(s.economy.forex + 1.6, 140, 1400);
      s.economy.deficit = clamp(s.economy.deficit - 0.03, 1.5, 13.5);
      if (s.v35 && s.v35.banking) {
        s.v35.banking.yield10y = Number(clamp(s.v35.banking.yield10y - 0.02, 5.2, 10.5).toFixed(2));
      }
    } else if (cr.consensusIdx === 0) {
      // Sub-investment grade penalty
      s.economy.forex = clamp(s.economy.forex - 1.5, 140, 1400);
    }

    // 2. Coalition Allies Monthly Loyalty Drift & Seat Support
    const app = B.getApproval(s);
    let loyalCount = 0, restlessCount = 0;
    v.allies.forEach((a) => {
      const drift = (app - 54) * 0.04 + (s.parliament.coalitionStability - 64) * 0.03 - Math.max(0, s.economy.inflation - 6.0) * 0.25;
      a.loyalty = clamp(a.loyalty + drift, 15, 100);
      if (a.loyalty >= 75) loyalCount++;
      if (a.loyalty < 35) restlessCount++;
    });
    if (loyalCount >= 3) {
      s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + loyalCount * 0.18, 0, 100);
    }
    if (restlessCount > 0) {
      s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - restlessCount * 0.45, 10, 100);
    }

    // 3. Critical Strategic Stockpiles & Port Logistics
    const st = v.stockpiles;
    const calM = ((4 + s.month) % 12 + 12) % 12;
    const sowingSeason = (calM === 5 || calM === 6 || calM === 9 || calM === 10);
    st.fertMT = Number(clamp(st.fertMT + (s.budget.agri >= 19 ? 0.45 : 0.15) - (sowingSeason ? 0.75 : 0.25), 3.0, 32.0).toFixed(1));
    st.waferK = Math.round(clamp(st.waferK + (s.budget.science >= 11 ? 0.8 : 0.2), 10, 220));
    st.rareEarthT = Math.round(clamp(st.rareEarthT + (s.budget.infra >= 22 ? 6 : 2) - 4, 100, 2400));

    if (st.fertMT < 8.0) {
      s.economy.inflation = clamp(s.economy.inflation + 0.08, 1.2, 16.5);
      s.demographics.rural = clamp(s.demographics.rural - 0.35, 5, 95);
    }
    if (st.portTurnHrs <= 18.0 && st.waferK >= 40) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      s.economy.forex = clamp(s.economy.forex + 1.0, 140, 1400);
    }

    // 4. Sovereign Campaign Goals Silent Unlock Check (Zero Popups!)
    CAMPAIGN_GOALS.forEach((g) => {
      if (v.achievedGoals.includes(g.id)) return;
      if (g.check(s, v)) {
        v.achievedGoals.push(g.id);
        g.reward(s);
        B.clampAllState();
        B.addTicker(s, `SOVEREIGN GOAL ACHIEVED: "${g.name}" unlocked (${g.perkTxt})!`);
        B.addMilestone(s, `Achieved Sovereign Goal: ${g.name}.`);
      }
    });
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV110Modal(tab = 'ratings') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV110Tab(tab);
    $('modal-v110').classList.remove('hidden');
  }

  function switchV110Tab(tab) {
    activeV110Tab = tab;
    document.querySelectorAll('#v110-tabs [data-v110-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v110Tab === tab));
    ['ratings', 'allies', 'stockpiles', 'goals'].forEach((k) => {
      const el = $(`v110-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV110Content();
  }

  function renderV110Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV110State(s);

    if (activeV110Tab === 'ratings') renderRatings(s, v, B);
    if (activeV110Tab === 'allies') renderAllies(s, v, B);
    if (activeV110Tab === 'stockpiles') renderStockpiles(s, v, B);
    if (activeV110Tab === 'goals') renderGoals(s, v, B);
  }

  function renderRatings(s, v, B) {
    const cr = evaluateCreditAgencies(s, v);
    const isTierA = cr.consensusIdx >= 4;
    $('v110-ratings-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CONSENSUS RATING</span><span class="metric-val mono ${isTierA ? 'val-good' : cr.consensusIdx === 0 ? 'val-danger' : 'val-warn'}">${cr.consensusLabel}</span><span class="metric-sub">${isTierA ? 'Tier-A Bonus ACTIVE (+$1.6B/mo)' : 'Reach A- for Passive Bond Inflows'}</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL BOND WEIGHT</span><span class="metric-val mono">${v.bondIndexWeightPct.toFixed(1)}%</span><span class="metric-sub">EM Bond Index Share</span></div>
      <div class="metric-box"><span class="metric-label">FISCAL / DEBT RATIO</span><span class="metric-val mono">${s.economy.deficit.toFixed(1)}% / ${s.economy.debt.toFixed(1)}%</span><span class="metric-sub">Key Upgrade Drivers</span></div>
      <div class="metric-box"><span class="metric-label">COMMITTEE CREDIBILITY</span><span class="metric-val mono">+${v.ratingCredibility} pts</span><span class="metric-sub">Roadshows &amp; Audits</span></div>
    `;

    const ob = $('v110-outlook-badge');
    ob.textContent = isTierA ? 'TIER-A SOVEREIGN' : s.economy.deficit <= 5.0 && s.economy.gdpGrowth >= 6.5 ? 'OUTLOOK: POSITIVE' : 'OUTLOOK: WATCH';
    ob.className = `badge mono ${isTierA ? 'badge-emerald' : s.economy.deficit <= 5.0 ? 'badge-blue' : 'badge-saffron'}`;

    $('v110-agencies-list').innerHTML = cr.agencies.map((a) => `
      <div class="v110-agency-card ${a.idx >= 4 ? 'grade-a' : ''}">
        <div class="item-top-row">
          <div>
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(a.name)}</strong>
            <div class="small-muted">${B.esc(a.focus)}</div>
          </div>
          <span class="v110-rating-pill">${RATING_TIERS[a.idx]}</span>
        </div>
        <div class="meter-row"><span>Composite Rating Score</span><span class="mono">${a.score} / 100</span></div>
        <div class="progress-track"><div class="progress-fill ${a.idx >= 4 ? 'fill-emerald' : a.idx >= 2 ? 'fill-blue' : 'fill-saffron'}" style="width:${a.score}%"></div></div>
      </div>
    `).join('');

    const actions = [
      { id: 'rat_roadshow', title: 'North Block Wall Street & London Rating Roadshow', sub: '+5 Credibility pts, +$8B Forex, +2 Business · -5 PC', pc: 5, run: () => { v.ratingCredibility = clamp(v.ratingCredibility + 5, 0, 24); s.economy.forex += 8; s.demographics.business += 2; } },
      { id: 'rat_bondidx',  title: 'Expand Global Sovereign Bond Index Weightage', sub: '+2.5% Bond Weight, +$12B Forex, -0.20% Deficit · -5 PC', pc: 5, run: () => { v.bondIndexWeightPct = clamp(v.bondIndexWeightPct + 2.5, 5, 25); s.economy.forex += 12; s.economy.deficit -= 0.20; } },
      { id: 'rat_audit',    title: 'Publish Transparent FRBM Debt-Path White Paper', sub: '+4 Credibility pts, -0.25% Yield, +3 Stability · -4 PC', pc: 4, run: () => { v.ratingCredibility = clamp(v.ratingCredibility + 4, 0, 24); s.home.stability += 3; if (s.v35 && s.v35.banking) s.v35.banking.yield10y = Number(clamp(s.v35.banking.yield10y - 0.25, 5.2, 10.5).toFixed(2)); } }
    ];

    $('v110-rating-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['v110_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-rat-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : `-${a.pc} PC`}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v110-rating-actions').querySelectorAll('[data-rat-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.ratAct);
        if (!act) return;
        if (s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['v110_' + act.id] = 5;
        B.clampAllState();
        B.addTicker(s, `SOVEREIGN CREDIT DESK: Executed "${act.title}" — consensus rating now ${evaluateCreditAgencies(s, v).consensusLabel}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderRatings(s, v, B);
      });
    });
  }

  function renderAllies(s, v, B) {
    const totalMps = v.allies.reduce((a, x) => a + x.mps, 0);
    const avgLoy = Math.round(v.allies.reduce((a, x) => a + x.loyalty, 0) / v.allies.length);
    const loyalN = v.allies.filter((x) => x.loyalty >= 75).length;

    $('v110-allies-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">REGIONAL ALLIANCE BLOCK</span><span class="metric-val mono">${totalMps} MPs</span><span class="metric-sub">6 Key Coalition Partners</span></div>
      <div class="metric-box"><span class="metric-label">AVG ALLY LOYALTY</span><span class="metric-val mono ${avgLoy >= 68 ? 'val-good' : avgLoy < 45 ? 'val-danger' : 'val-warn'}">${avgLoy}%</span><span class="metric-sub">${loyalN} Highly Loyal (&ge;75%)</span></div>
      <div class="metric-box"><span class="metric-label">COALITION STABILITY</span><span class="metric-val mono">${Math.round(s.parliament.coalitionStability)}%</span><span class="metric-sub">Lok Sabha: ${s.parliament.seats}/543</span></div>
    `;

    $('v110-allies-grid').innerHTML = v.allies.map((a) => {
      const cd = s.actionCooldowns['ally_' + a.id] || 0;
      const loy = Math.round(a.loyalty);
      const cls = loy >= 75 ? 'loyal' : loy < 38 ? 'restless' : '';
      return `
        <div class="v110-ally-card ${cls}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(a.region)} · ${a.mps} MPs</span>
            <span class="badge mono ${loy >= 75 ? 'badge-emerald' : loy < 38 ? 'badge-crimson' : 'badge-saffron'}">${loy}% LOYAL</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(a.name)}</strong>
          <span class="small-muted">Priority Demand: <strong>${B.esc(a.demand)}</strong></span>
          <div class="progress-track"><div class="progress-fill ${loy >= 75 ? 'fill-emerald' : loy < 38 ? 'fill-crimson' : 'fill-saffron'}" style="width:${loy}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-ally-act="${a.id}:grant" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'SPECIAL GRANT (+14%)'}</button>
            <button type="button" class="btn-ghost" data-ally-act="${a.id}:talks" ${cd > 0 ? 'disabled' : ''}>PM TALKS (-3 PC)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v110-allies-grid').querySelectorAll('[data-ally-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [aid, kind] = btn.dataset.allyAct.split(':');
        const a = v.allies.find((x) => x.id === aid);
        if (!a) return;
        if (kind === 'grant') {
          s.economy.deficit += 0.14;
          a.loyalty = clamp(a.loyalty + 14, 15, 100);
          s.parliament.coalitionStability += 3;
          s.demographics.rural += 1.5;
        } else {
          if (s.parliament.politicalCapital < 3) return B.showToast('Need 3 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 3;
          a.loyalty = clamp(a.loyalty + 11, 15, 100);
          s.parliament.coalitionStability += 2.5;
        }
        s.actionCooldowns['ally_' + aid] = 3;
        B.clampAllState();
        B.addTicker(s, `COALITION COORDINATION: Strengthened alliance ties with ${a.name} (${Math.round(a.loyalty)}% loyalty).`);
        B.AudioEngine.memo();
        B.autoSave(); B.renderAll(); renderAllies(s, v, B);
      });
    });
  }

  function renderStockpiles(s, v, B) {
    const st = v.stockpiles;
    const bonusOn = st.portTurnHrs <= 18.0 && st.waferK >= 40;
    $('v110-stock-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">PROCESSED RARE EARTHS</span><span class="metric-val mono">${st.rareEarthT} T</span><span class="metric-sub">EV &amp; Radar Magnets</span></div>
      <div class="metric-box"><span class="metric-label">DOMESTIC WAFER OUTPUT</span><span class="metric-val mono val-good">${st.waferK}K / mo</span><span class="metric-sub">Target &ge; 40K/mo</span></div>
      <div class="metric-box"><span class="metric-label">UREA / DAP BUFFER</span><span class="metric-val mono ${st.fertMT >= 10 ? 'val-good' : 'val-danger'}">${st.fertMT.toFixed(1)} MT</span><span class="metric-sub">Critical Below 8.0 MT</span></div>
      <div class="metric-box"><span class="metric-label">PORT TURNAROUND</span><span class="metric-val mono ${st.portTurnHrs <= 18 ? 'val-good' : 'val-warn'}">${st.portTurnHrs.toFixed(1)} hrs</span><span class="metric-sub">${bonusOn ? 'Export Bonus ACTIVE' : 'Target <= 18.0 hrs'}</span></div>
    `;

    const cards = [
      { id: 'st_re',    title: 'Expand Rare-Earth Refining Stockpile (+180 T)', val: `${st.rareEarthT} Tonnes`, pct: clamp((st.rareEarthT / 1200) * 100, 8, 100), sub: '+180 T Rare Earths, +3 Indig, -5% Mineral Dep · Deficit +0.14%', run: () => { st.rareEarthT += 180; s.defence.indigenousRatio += 3; s.economy.deficit += 0.14; if (s.v50) { const li = s.v50.supply.find((x) => x.id === 'sup_lithium'); if (li) li.importDep = clamp(li.importDep - 5, 10, 95); } } },
      { id: 'st_wafer', title: 'Scale Fab Wafer Lithography Lines (+14K/mo)',  val: `${st.waferK}K Wafers/mo`, pct: clamp((st.waferK / 100) * 100, 8, 100), sub: '+14K Wafers/mo, +0.12% GDP, +$6B Forex · Deficit +0.18%', run: () => { st.waferK += 14; s.economy.gdpGrowth += 0.12; s.economy.forex += 6; s.economy.deficit += 0.18; } },
      { id: 'st_fert',  title: 'Replenish Strategic Nano-Urea & DAP (+5.5 MT)', val: `${st.fertMT.toFixed(1)} MT`, pct: clamp((st.fertMT / 25) * 100, 8, 100), sub: '+5.5 MT Buffer, +3 Rural, -0.15% CPI · Deficit +0.12%', run: () => { st.fertMT = Number(clamp(st.fertMT + 5.5, 3, 32).toFixed(1)); s.demographics.rural += 3; s.economy.inflation -= 0.15; s.economy.deficit += 0.12; } },
      { id: 'st_port',  title: 'Automate Container Port Cranes (-2.6 hrs)',     val: `${st.portTurnHrs.toFixed(1)} hrs`, pct: clamp(((32 - st.portTurnHrs) / 20) * 100, 10, 100), sub: '-2.6 hrs Turnaround, +$7B Forex, +3 Business · Deficit +0.15%', run: () => { st.portTurnHrs = Number(clamp(st.portTurnHrs - 2.6, 11.5, 32).toFixed(1)); s.economy.forex += 7; s.demographics.business += 3; s.economy.deficit += 0.15; } }
    ];

    $('v110-stock-grid').innerHTML = cards.map((c) => {
      const cd = s.actionCooldowns['stk_' + c.id] || 0;
      return `
        <div class="v110-agency-card">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(c.title)}</strong>
            <span class="badge badge-blue mono">${B.esc(c.val)}</span>
          </div>
          <p class="small-muted">${B.esc(c.sub)}</p>
          <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(c.pct)}%"></div></div>
          <button type="button" class="btn-secondary" data-stk-act="${c.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `EXPANSION COOLDOWN (${cd} MO)` : 'EXECUTE LOGISTICS UPGRADE ▶'}
          </button>
        </div>
      `;
    }).join('');

    $('v110-stock-grid').querySelectorAll('[data-stk-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = cards.find((x) => x.id === btn.dataset.stkAct);
        if (!c) return;
        c.run();
        s.actionCooldowns['stk_' + c.id] = 3;
        B.clampAllState();
        B.addTicker(s, `STRATEGIC LOGISTICS: ${c.title} commissioned.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderStockpiles(s, v, B);
      });
    });
  }

  function renderGoals(s, v, B) {
    $('v110-goals-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">SOVEREIGN GOALS ACHIEVED</span><span class="metric-val mono val-good">${v.achievedGoals.length} / ${CAMPAIGN_GOALS.length}</span><span class="metric-sub">Historic Premiership Records</span></div>
      <div class="metric-box"><span class="metric-label">ENGINE INTEGRITY</span><span class="metric-val mono val-good">28 MODULES</span><span class="metric-sub">Zero-Popup Flow Active</span></div>
    `;

    $('v110-goals-grid').innerHTML = CAMPAIGN_GOALS.map((g) => {
      const done = v.achievedGoals.includes(g.id);
      const pct = done ? 100 : Math.round(clamp(g.pct(s, v), 0, 100));
      return `
        <div class="v110-goal-card ${done ? 'achieved' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(g.name)}</strong>
            <span class="badge mono ${done ? 'badge-emerald' : 'badge-saffron'}">${done ? 'ACHIEVED ✓' : `${pct}%`}</span>
          </div>
          <span class="small-muted mono">${B.esc(g.cur(s, v))}</span>
          <div class="progress-track"><div class="progress-fill ${done ? 'fill-emerald' : 'fill-saffron'}" style="width:${pct}%"></div></div>
          <span class="badge badge-neutral" style="align-self:flex-start;">Reward: ${B.esc(g.perkTxt)}</span>
        </div>
      `;
    }).join('');
  }

  function dockV110Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v110-sovereign');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'S';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    dockV110Button();

    if ($('btn-v110-sovereign')) $('btn-v110-sovereign').addEventListener('click', () => openV110Modal('ratings'));
    if ($('btn-close-v110')) $('btn-close-v110').addEventListener('click', () => $('modal-v110').classList.add('hidden'));

    document.querySelectorAll('#v110-tabs [data-v110-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV110Tab(b.dataset.v110Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 's') openV110Modal('ratings');
      else if (ev.key === 'Escape' && $('modal-v110')) $('modal-v110').classList.add('hidden');
    });

    window.openRaisinaSovereign = openV110Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV110State(B.getState());
    if ($('modal-v110') && !$('modal-v110').classList.contains('hidden')) {
      renderV110Content();
    }
  }

  window.RaisinaFeaturesV110 = { onInit, onPassiveTick, onRender };
})();