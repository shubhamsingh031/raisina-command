/* ==========================================================================
   RAISINA COMMAND v7.5 — CONSTITUTIONAL REFORMS, CENSUS 2027,
   INCOME TAX ACT 2025, BLUE ECONOMY (₹70K CR) & 6 INDUSTRIAL CLUSTERS
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. CONSTITUTIONAL AMENDMENTS ------------------------ */
  const AMENDMENTS = [
    {
      id: 'am_132_delim', code: '132ND AMENDMENT', name: 'Proportional Delimitation & 33% Women’s Reservation',
      pc: 18, baseDiff: 0.14, needsStates: true,
      desc: 'Expands legislative strength proportionally while freezing states’ seat shares until 2051—protecting southern states while enacting 33% women’s reservation.',
      tags: ['+10 Urban / +8 Rural', '+8 Coalition', '+6 Influence'],
      onPass: (s) => { s.demographics.urban += 10; s.demographics.rural += 8; s.parliament.coalitionStability += 8; s.diplomacy.influence += 6; }
    },
    {
      id: 'am_onoe', code: 'ONOE AMENDMENT', name: 'One Nation, One Election Synchronization',
      pc: 20, baseDiff: 0.22, needsStates: true,
      desc: 'Synchronizes Lok Sabha and Vidhan Sabha election cycles to cut recurring Model Code of Conduct policy pauses and election expenditure.',
      tags: ['+0.30% GDP', '-0.35% Deficit', '+12 Pol Cap', 'State Friction'],
      onPass: (s) => { s.modifiers.gdpGrowth += 0.30; s.modifiers.deficit -= 0.35; s.parliament.politicalCapital += 12; if (s.v16 && s.v16.cms) s.v16.cms.forEach((c) => { c.alignment = clamp(c.alignment - 5, 15, 100); }); }
    },
    {
      id: 'am_labour4', code: 'STATUTORY CODE', name: 'Four Labour Codes & 125-Day Rural Guarantee',
      pc: 14, baseDiff: 0.08, needsStates: false,
      desc: 'Unifies industrial compliance under four labour codes alongside a 125-day guaranteed rural livelihood & asset-creation framework.',
      tags: ['+8 Rural', '+6 Business', '-0.7% Unemp', '+0.22% GDP'],
      onPass: (s) => { s.demographics.rural += 8; s.demographics.business += 6; s.economy.unemployment -= 0.7; s.modifiers.gdpGrowth += 0.22; }
    },
    {
      id: 'am_cer_urban', code: 'FEDERAL COMPACT', name: 'City Economic Regions (CER) Metropolitan Charter',
      pc: 14, baseDiff: 0.09, needsStates: false,
      desc: 'Grants metro regions unified transit, water, and municipal bond powers to scale India’s urban growth engines toward 2047.',
      tags: ['+7 Urban', '+0.25% GDP', '+6 Metro Transit'],
      onPass: (s) => { s.demographics.urban += 7; s.modifiers.gdpGrowth += 0.25; if (s.v65 && s.v65.metros) s.v65.metros.forEach((m) => { m.transit = clamp(m.transit + 6, 35, 99); }); }
    }
  ];

  /* ---------------- 2. INCOME TAX ACT 2025 REFORMS ---------------------- */
  const TAX25_REFORMS = [
    {
      id: 'tx_safe_harbour', name: '15.5% Unified IT & GCC Safe Harbour', pc: 5,
      desc: 'Clubs software, KPO, and contract R&D under one predictable 15.5% safe-harbour margin—ending transfer-pricing litigation for global tech centres.',
      tags: ['+$14B Forex', '+0.20% GDP', '+6 Business', '+5 Youth'],
      run: (s) => { s.economy.forex += 14; s.modifiers.gdpGrowth += 0.20; s.demographics.business += 6; s.demographics.youth += 5; }
    },
    {
      id: 'tx_mat14', name: '14% Final Minimum Alternate Tax (MAT) Reform', pc: 6,
      desc: 'Converts MAT into a clean 14% final tax under the new regime, simplifying corporate balance sheets and boosting domestic factory reinvestment.',
      tags: ['+7 Business', '+0.18% GDP', '+0.15% Deficit'],
      run: (s) => { s.demographics.business += 7; s.modifiers.gdpGrowth += 0.18; s.economy.deficit += 0.15; }
    },
    {
      id: 'tx_bonded_tool', name: '5-Year Bonded-Zone Capital Tooling Holiday', pc: 5,
      desc: 'Exempts foreign semiconductor, battery, and aerospace tooling suppliers in bonded zones from income tax for 5 years to accelerate high-tech factories.',
      tags: ['+$16B Forex', '+5 Cyber', '+0.22% GDP'],
      run: (s) => { s.economy.forex += 16; s.home.cyber += 5; s.modifiers.gdpGrowth += 0.22; }
    },
    {
      id: 'tx_dispute_amnesty', name: 'Simplified Forms & Stigma-Free Dispute Closure', pc: 4,
      desc: 'Replaces legacy 1961 clauses with plain-language returns and lets taxpayers close legacy disputes with a flat fee—boosting formal tax buoyancy.',
      tags: ['-0.35% Deficit', '+6 Urban', '+4 Stability'],
      run: (s) => { s.economy.deficit -= 0.35; s.demographics.urban += 6; s.home.stability += 4; }
    }
  ];

  /* ---------------- 3. BLUE ECONOMY & SHIPPING PILLARS ------------------ */
  const MARITIME_PILLARS = [
    { id: 'mar_yards',  name: 'Indigenous Shipbuilding Yards (₹70K Cr Push)', level: 48, desc: 'Upgrades Cochin, Mazagon & Visakhapatnam yards for commercial tankers and container ships.' },
    { id: 'mar_fleet',  name: 'Indian-Flagged Merchant Tonnage Share',        level: 42, desc: 'Cuts India’s $60B+ annual foreign shipping freight bill, retaining Forex inside India.' },
    { id: 'mar_fish',   name: 'Duty-Free Deep-Sea EEZ Fisheries Fleet',       level: 50, desc: 'Empowers coastal trawlers across the Exclusive Economic Zone & High Seas for seafood exports.' },
    { id: 'mar_cables', name: 'Subsea Optical Fibre & Energy Cable Shield',   level: 56, desc: 'Protects Mumbai, Chennai & Kochi undersea internet landings carrying 95% of India’s data.' }
  ];

  /* ---------------- 4. 6 LEGACY INDUSTRIAL CLUSTERS --------------------- */
  const CLUSTERS_BASE = [
    { id: 'cl_tiruppur', name: 'Tiruppur–Surat Tex-Eco & Samarth 2.0 Hub',    region: 'South / West', tier: 1, focus: 'Sustainable apparel exports & textile skilling',   perk: '+$8B Forex, -0.25% Unemp' },
    { id: 'cl_rare',     name: 'Odisha–Jharkhand Rare-Earth Magnet Corridor', region: 'East',         tier: 1, focus: 'Neodymium magnets for EV motors & AESA radars',     perk: '+4 Indig, -8% Mineral Dep' },
    { id: 'cl_sports',   name: 'Meerut–Jalandhar Precision & Sports Goods',   region: 'North',        tier: 1, focus: 'Global affordable sports equipment & composites',   perk: '+4 Youth, +$6B Forex' },
    { id: 'cl_evpump',   name: 'Coimbatore–Pune EV Drivetrain & Robotics',    region: 'South / West', tier: 1, focus: 'Champion MSME precision casting, motors & cells',   perk: '+0.15% GDP, +4 Business' },
    { id: 'cl_artisan',  name: 'Varanasi–Jaipur–Moradabad Craft & TULIP Hub', region: 'North',        tier: 1, focus: 'Direct digital e-commerce export for artisans',     perk: '+5 Rural, +$5B Forex' },
    { id: 'cl_battery',  name: 'Kutch–Kakinada Lithium-Ion & BESS Park',      region: 'West / South', tier: 1, focus: 'Duty-free capital goods for grid battery storage',  perk: '-0.18% CPI, +4 Clean Grid' }
  ];

  let activeV75Tab = 'const';

  function ensureV75State(s) {
    if (!s.v75) {
      s.v75 = {
        censusProgress: 18,
        censusDone: false,
        passedAmendments: [],
        enactedTax25: [],
        maritime: MARITIME_PILLARS.map((m) => ({ ...m })),
        clusters: CLUSTERS_BASE.map((c) => ({ ...c }))
      };
    }
    return s.v75;
  }

  function getAmendmentOdds(s, am) {
    const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;
    const avgCM = s.v16 && s.v16.cms ? s.v16.cms.reduce((a, c) => a + c.alignment, 0) / s.v16.cms.length : 60;
    const censusBonus = s.v75 && s.v75.censusDone ? 0.08 : 0;
    const lsFactor = (s.parliament.seats - 272) * 0.0055;
    const rsFactor = (rsSeats - 110) * 0.004;
    const stateFactor = am.needsStates ? (avgCM - 55) * 0.005 : 0.04;
    return Math.round(clamp((0.46 + lsFactor + rsFactor + stateFactor + censusBonus - am.baseDiff) * 100, 14, 95));
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV75State(s);

    // 1. Digital Census 2027 Passive Enumeration Progress
    if (!v.censusDone) {
      v.censusProgress = clamp(v.censusProgress + 2.8, 0, 100);
      if (v.censusProgress >= 100) {
        v.censusDone = true;
        s.modifiers.deficit -= 0.30;
        s.home.stability = clamp(s.home.stability + 5, 10, 100);
        s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 10, 0, 100);
        B.addTicker(s, 'HISTORIC MILESTONE: Digital Census 2027 published — welfare targeting efficiency permanently boosted!');
        B.addMilestone(s, 'Completed India Digital Census 2027 Enumeration.');
      }
    }

    // 2. Blue Economy Passive Freight Dividend (when avg maritime >= 68)
    const avgMar = v.maritime.reduce((a, m) => a + m.level, 0) / v.maritime.length;
    if (avgMar >= 68) {
      s.economy.forex = clamp(s.economy.forex + 1.4, 140, 1400);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.03, -1.5, 11.5);
    }

    // 3. Upgraded Industrial Clusters Passive MSME Dividend
    const totalTiers = v.clusters.reduce((a, c) => a + (c.tier - 1), 0);
    if (totalTiers >= 4) {
      s.economy.unemployment = clamp(s.economy.unemployment - 0.04, 3.0, 16.0);
      s.economy.forex = clamp(s.economy.forex + totalTiers * 0.22, 140, 1400);
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV75Modal(tab = 'const') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV75Tab(tab);
    $('modal-v75').classList.remove('hidden');
  }

  function switchV75Tab(tab) {
    activeV75Tab = tab;
    document.querySelectorAll('#v75-tabs [data-v75-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v75Tab === tab));
    ['const', 'tax25', 'maritime', 'clusters'].forEach((k) => {
      const el = $(`v75-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV75Content();
  }

  function renderV75Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV75State(s);

    if (activeV75Tab === 'const') renderConst(s, v, B);
    if (activeV75Tab === 'tax25') renderTax25(s, v, B);
    if (activeV75Tab === 'maritime') renderMaritime(s, v, B);
    if (activeV75Tab === 'clusters') renderClusters(s, v, B);
  }

  function renderConst(s, v, B) {
    const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;
    const avgCM = s.v16 && s.v16.cms ? Math.round(s.v16.cms.reduce((a, c) => a + c.alignment, 0) / s.v16.cms.length) : 60;
    $('v75-const-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AMENDMENTS ENACTED</span><span class="metric-val mono val-good">${v.passedAmendments.length} / ${AMENDMENTS.length}</span><span class="metric-sub">Constitutional Record</span></div>
      <div class="metric-box"><span class="metric-label">LOK / RAJYA SABHA</span><span class="metric-val mono">${s.parliament.seats} / ${rsSeats}</span><span class="metric-sub">Special Majority Clout</span></div>
      <div class="metric-box"><span class="metric-label">STATE RATIFICATION PULSE</span><span class="metric-val mono">${avgCM}%</span><span class="metric-sub">Chief Ministers Alignment</span></div>
    `;

    const cPct = Math.round(v.censusProgress);
    $('v75-census-badge').textContent = v.censusDone ? 'PUBLISHED ✓' : `${cPct}% ENUMERATED`;
    $('v75-census-badge').className = `badge mono ${v.censusDone ? 'badge-emerald' : 'badge-saffron'}`;
    $('v75-census-bar').style.width = `${cPct}%`;
    const pushBtn = $('btn-v75-census-push');
    if (pushBtn) {
      const cd = s.actionCooldowns.census_push || 0;
      pushBtn.disabled = v.censusDone || cd > 0;
      pushBtn.textContent = v.censusDone ? 'CENSUS PUBLISHED ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'ACCELERATE FIELDWORK (+18%)';
    }

    $('v75-amendments-grid').innerHTML = AMENDMENTS.map((am) => {
      const done = v.passedAmendments.includes(am.id);
      const odds = getAmendmentOdds(s, am);
      return `
        <div class="v75-card ${done ? 'enacted' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(am.code)}</span>
            <span class="badge mono ${done ? 'badge-emerald' : odds >= 60 ? 'badge-emerald' : 'badge-saffron'}">${done ? 'RATIFIED ✓' : `${odds}% PASS ODDS`}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(am.name)}</strong>
          <p class="small-muted">${B.esc(am.desc)}</p>
          <div class="action-card-tags">${am.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" style="margin-top:auto;" data-pass-amend="${am.id}" ${done ? 'disabled' : ''}>
            ${done ? 'PART OF CONSTITUTION' : `TABLE AMENDMENT (-${am.pc} PC)`}
          </button>
        </div>
      `;
    }).join('');

    $('v75-amendments-grid').querySelectorAll('[data-pass-amend]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const am = AMENDMENTS.find((x) => x.id === btn.dataset.passAmend);
        if (!am || v.passedAmendments.includes(am.id)) return;
        if (s.parliament.politicalCapital < am.pc) return B.showToast(`Need ${am.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= am.pc;
        const odds = getAmendmentOdds(s, am) / 100;
        if (Math.random() <= odds) {
          v.passedAmendments.push(am.id);
          am.onPass(s);
          B.clampAllState();
          B.addTicker(s, `HISTORIC CONSTITUTIONAL VOTE: Parliament passes "${am.name}"!`);
          B.addMilestone(s, `Enacted Constitutional Reform: ${am.name}.`);
          B.AudioEngine.success();
          B.showToast(`Amendment Ratified: ${am.name}!`, 'success');
        } else {
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 5, 10, 100);
          B.AudioEngine.crisis();
          B.showToast(`Vote fell short of special majority—boost Rajya Sabha, States, or Census 2027 first.`, 'danger');
        }
        B.autoSave(); B.renderAll(); renderConst(s, v, B);
      });
    });
  }

  function renderTax25(s, v, B) {
    $('v75-tax-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">TAX ACT 2025 CLAUSES</span><span class="metric-val mono val-good">${v.enactedTax25.length} / ${TAX25_REFORMS.length}</span><span class="metric-sub">Direct Tax Modernization</span></div>
      <div class="metric-box"><span class="metric-label">FISCAL DEFICIT</span><span class="metric-val mono">${s.economy.deficit.toFixed(1)}%</span><span class="metric-sub">Current Centre Deficit</span></div>
      <div class="metric-box"><span class="metric-label">BUSINESS CONFIDENCE</span><span class="metric-val mono">${Math.round(s.demographics.business)}%</span><span class="metric-sub">FDI &amp; Capex Appetite</span></div>
    `;

    $('v75-tax-grid').innerHTML = TAX25_REFORMS.map((tx) => {
      const done = v.enactedTax25.includes(tx.id);
      return `
        <div class="v75-card ${done ? 'enacted' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(tx.name)}</strong>
            <span class="badge mono ${done ? 'badge-emerald' : 'badge-saffron'}">${done ? 'IN FORCE' : `-${tx.pc} PC`}</span>
          </div>
          <p class="small-muted">${B.esc(tx.desc)}</p>
          <div class="action-card-tags">${tx.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" style="margin-top:auto;" data-enact-tax25="${tx.id}" ${done ? 'disabled' : ''}>
            ${done ? 'NOTIFIED BY CBDT ✓' : `NOTIFY REFORM (-${tx.pc} PC)`}
          </button>
        </div>
      `;
    }).join('');

    $('v75-tax-grid').querySelectorAll('[data-enact-tax25]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tx = TAX25_REFORMS.find((x) => x.id === btn.dataset.enactTax25);
        if (!tx || v.enactedTax25.includes(tx.id)) return;
        if (s.parliament.politicalCapital < tx.pc) return B.showToast(`Need ${tx.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= tx.pc;
        v.enactedTax25.push(tx.id);
        tx.run(s);
        B.clampAllState();
        B.addTicker(s, `INCOME TAX ACT 2025: CBDT notifies "${tx.name}" — markets cheer clarity.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderTax25(s, v, B);
      });
    });
  }

  function renderMaritime(s, v, B) {
    const avg = Math.round(v.maritime.reduce((a, m) => a + m.level, 0) / v.maritime.length);
    $('v75-maritime-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BLUE ECONOMY INDEX</span><span class="metric-val mono ${avg >= 68 ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${avg >= 68 ? '+$1.4B/mo Freight Savings ACTIVE' : 'Reach 68+ for Monthly Forex Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">IOR MARITIME READY</span><span class="metric-val mono">${Math.round(s.defence.sectors.indian_ocean.readiness)}%</span><span class="metric-sub">Shipping Lane Protection</span></div>
      <div class="metric-box"><span class="metric-label">FOREX RESERVES</span><span class="metric-val mono">$${Math.round(s.economy.forex)}B</span><span class="metric-sub">External Cushion</span></div>
    `;

    $('v75-maritime-grid').innerHTML = v.maritime.map((m) => {
      const cd = s.actionCooldowns['mar_' + m.id] || 0;
      const lvl = Math.round(m.level);
      return `
        <div class="v75-card ${lvl >= 85 ? 'enacted' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(m.name)}</strong>
            <span class="badge badge-blue mono">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(m.desc)}</p>
          <div class="progress-track"><div class="progress-fill fill-blue" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" data-up-mar="${m.id}" ${cd > 0 || lvl >= 98 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'WORLD-CLASS ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'INVEST PACKAGE (+12% / +0.16% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v75-maritime-grid').querySelectorAll('[data-up-mar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = v.maritime.find((x) => x.id === btn.dataset.upMar);
        if (!m) return;
        m.level = clamp(m.level + 12, 20, 100);
        s.economy.deficit += 0.16;
        s.economy.forex += 4;
        if (m.id === 'mar_cables') s.home.cyber += 4;
        if (m.id === 'mar_yards') s.defence.branches.navy.modernization += 3;
        if (m.id === 'mar_fish') s.demographics.rural += 3;
        s.actionCooldowns['mar_' + m.id] = 3;
        B.clampAllState();
        B.addTicker(s, `MARITIME PACKAGE: Upgraded "${m.name}" to ${Math.round(m.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderMaritime(s, v, B);
      });
    });
  }

  function renderClusters(s, v, B) {
    const maxed = v.clusters.filter((c) => c.tier >= 3).length;
    const totalUp = v.clusters.reduce((a, c) => a + (c.tier - 1), 0);
    $('v75-clusters-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">TIER-3 CHAMPION HUBS</span><span class="metric-val mono val-good">${maxed} / 6</span><span class="metric-sub">200-Cluster Modernization</span></div>
      <div class="metric-box"><span class="metric-label">CLUSTER UPGRADES</span><span class="metric-val mono">${totalUp} / 12</span><span class="metric-sub">${totalUp >= 4 ? 'Passive MSME Export Bonus ACTIVE' : '4+ Upgrades Unlock Passive Jobs'}</span></div>
      <div class="metric-box"><span class="metric-label">UNEMPLOYMENT RATE</span><span class="metric-val mono">${s.economy.unemployment.toFixed(1)}%</span><span class="metric-sub">National Average</span></div>
    `;

    $('v75-clusters-grid').innerHTML = v.clusters.map((c) => {
      const cd = s.actionCooldowns['cl_' + c.id] || 0;
      const isMax = c.tier >= 3;
      return `
        <div class="v75-card ${isMax ? 'tier-max' : ''}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${B.esc(c.region)}</span>
            <span class="badge mono ${isMax ? 'badge-emerald' : 'badge-saffron'}">TIER ${c.tier} / 3</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(c.name)}</strong>
          <p class="small-muted">${B.esc(c.focus)}</p>
          <span class="badge badge-neutral" style="align-self:flex-start;">Upgrade: ${B.esc(c.perk)}</span>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-cl="${c.id}" ${isMax || cd > 0 ? 'disabled' : ''}>
            ${isMax ? 'GLOBAL CHAMPION HUB ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : `UPGRADE TO TIER ${c.tier + 1} (+0.15% DEF)`}
          </button>
        </div>
      `;
    }).join('');

    $('v75-clusters-grid').querySelectorAll('[data-up-cl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = v.clusters.find((x) => x.id === btn.dataset.upCl);
        if (!c || c.tier >= 3) return;
        c.tier += 1;
        s.economy.deficit += 0.15;
        if (c.id === 'cl_tiruppur') { s.economy.forex += 8; s.economy.unemployment -= 0.25; }
        else if (c.id === 'cl_rare') { s.defence.indigenousRatio += 4; if (s.v50) { const li = s.v50.supply.find((x) => x.id === 'sup_lithium'); if (li) li.importDep = clamp(li.importDep - 8, 10, 95); } }
        else if (c.id === 'cl_sports') { s.demographics.youth += 4; s.economy.forex += 6; }
        else if (c.id === 'cl_evpump') { s.modifiers.gdpGrowth += 0.15; s.demographics.business += 4; }
        else if (c.id === 'cl_artisan') { s.demographics.rural += 5; s.economy.forex += 5; }
        else if (c.id === 'cl_battery') { s.modifiers.inflation -= 0.18; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 4, 38, 78); }
        s.actionCooldowns['cl_' + c.id] = 3;
        B.clampAllState();
        B.addTicker(s, `INDUSTRIAL CLUSTER: ${c.name} upgraded to Tier ${c.tier}!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderClusters(s, v, B);
      });
    });
  }

  function dockV75Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v75-reforms');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'K';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV75Button();

    if ($('btn-v75-reforms')) $('btn-v75-reforms').addEventListener('click', () => openV75Modal('const'));
    if ($('btn-close-v75')) $('btn-close-v75').addEventListener('click', () => $('modal-v75').classList.add('hidden'));

    document.querySelectorAll('#v75-tabs [data-v75-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV75Tab(b.dataset.v75Tab));
    });

    if ($('btn-v75-census-push')) {
      $('btn-v75-census-push').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV75State(s);
        if (v.censusDone || s.actionCooldowns.census_push > 0) return;
        v.censusProgress = clamp(v.censusProgress + 18, 0, 100);
        s.economy.deficit += 0.12;
        s.actionCooldowns.census_push = 3;
        if (v.censusProgress >= 100) {
          v.censusDone = true;
          s.modifiers.deficit -= 0.30;
          s.home.stability += 5;
          s.parliament.politicalCapital += 10;
          B.addMilestone(s, 'Completed India Digital Census 2027 Enumeration.');
          B.AudioEngine.success();
        } else {
          B.AudioEngine.click();
        }
        B.clampAllState(); B.autoSave(); B.renderAll(); renderConst(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'k') openV75Modal('const');
      else if (ev.key === 'Escape' && $('modal-v75')) $('modal-v75').classList.add('hidden');
    });

    window.openRaisinaReforms = openV75Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV75State(B.getState());
    if ($('modal-v75') && !$('modal-v75').classList.contains('hidden')) {
      renderV75Content();
    }
  }

  window.RaisinaFeaturesV75 = { onInit, onPassiveTick, onRender };
})();