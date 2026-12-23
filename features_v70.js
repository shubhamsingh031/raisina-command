/* ==========================================================================
   RAISINA COMMAND v7.0 — VIKSIT BHARAT 2047 MASTERPLAN SUITE
   1. 5-Tier Viksit Bharat National Transformation Ladder (Permanent Perks)
   2. Make-in-India Global Defence Export Marketplace (6 Partner Buyers)
   3. 6 Multi-Phase Strategic & Freight Corridors (DMIC, EDFC, IMEC, etc.)
   4. Day 1 vs Today Transformation Comparator & Interactive Era Timeline
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function getPerCapitaUSD(s) {
    const popB = 1.44 * (1 + s.month * 0.00055);
    return Math.round((s.economy.gdp * 1000) / popB);
  }

  function getHDI(s) {
    return s.v45 && s.v45.society ? s.v45.society.hdi : 0.672;
  }

  function getCleanPct(s) {
    return s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
  }

  /* ---------------- 1. 5-TIER VIKSIT BHARAT LADDER ---------------------- */
  const VIKSIT_TIERS = [
    {
      id: 'tier_1', num: 'TIER I', title: 'Emerging Major Economy (2026 Baseline)',
      perkTxt: 'Starting Mandate: $4.28T Foundation',
      check: () => true,
      reqs: () => ['GDP >= $4.0T ✓'],
      onUnlock: () => {}
    },
    {
      id: 'tier_2', num: 'TIER II', title: '$5.5T Industrial & Digital Anchor',
      perkTxt: 'Permanent: +0.15% GDP Growth, +$20B Forex, +10 Pol Cap',
      check: (s) => s.economy.gdp >= 5.5 && s.economy.forex >= 680 && s.diplomacy.influence >= 72,
      reqs: (s) => [`GDP $${s.economy.gdp.toFixed(2)}T / $5.50T`, `Forex $${Math.round(s.economy.forex)}B / $680B`, `Influence ${Math.round(s.diplomacy.influence)} / 72`],
      onUnlock: (s) => { s.modifiers.gdpGrowth += 0.15; s.economy.forex += 20; s.parliament.politicalCapital += 10; }
    },
    {
      id: 'tier_3', num: 'TIER III', title: '$7.5T Global Tech & Maritime Power',
      perkTxt: 'Permanent: -0.25% CPI, +8 Global Influence, +15 Pol Cap',
      check: (s, B) => s.economy.gdp >= 7.5 && B.getSecurityIndex(s) >= 80 && getCleanPct(s) >= 52,
      reqs: (s, B) => [`GDP $${s.economy.gdp.toFixed(2)}T / $7.50T`, `Security ${Math.round(B.getSecurityIndex(s))} / 80`, `Clean Grid ${Math.round(getCleanPct(s))}% / 52%`],
      onUnlock: (s) => { s.modifiers.inflation -= 0.25; s.diplomacy.influence += 8; s.parliament.politicalCapital += 15; }
    },
    {
      id: 'tier_4', num: 'TIER IV', title: '$10.5T High-Income Threshold',
      perkTxt: 'Permanent: +0.20% GDP, +$35B Forex, -2.5% Sovereign Debt',
      check: (s) => s.economy.gdp >= 10.5 && getPerCapitaUSD(s) >= 6800 && getHDI(s) >= 0.74,
      reqs: (s) => [`GDP $${s.economy.gdp.toFixed(2)}T / $10.50T`, `Per-Capita $${getPerCapitaUSD(s).toLocaleString()} / $6,800`, `HDI ${getHDI(s).toFixed(3)} / 0.740`],
      onUnlock: (s) => { s.modifiers.gdpGrowth += 0.20; s.economy.forex += 35; s.economy.debt -= 2.5; }
    },
    {
      id: 'tier_5', num: 'TIER V', title: 'Viksit Bharat 2047 Superpower ($14T+)',
      perkTxt: 'Sovereign Apex: +15 Influence, +10 Autonomy, +25 Pol Cap',
      check: (s) => s.economy.gdp >= 14.0 && s.diplomacy.influence >= 90 && getHDI(s) >= 0.80,
      reqs: (s) => [`GDP $${s.economy.gdp.toFixed(2)}T / $14.00T`, `Influence ${Math.round(s.diplomacy.influence)} / 90`, `HDI ${getHDI(s).toFixed(3)} / 0.800`],
      onUnlock: (s) => { s.diplomacy.influence += 15; s.diplomacy.autonomy += 10; s.parliament.politicalCapital += 25; }
    }
  ];

  /* ---------------- 2. MAKE-IN-INDIA DEFENCE EXPORTS -------------------- */
  const DEFENCE_EXPORTS = [
    {
      id: 'exp_phil', buyer: 'Philippines', system: 'BrahMos Coastal Anti-Ship Batteries (Batch-II)',
      valueB: 1.4, minIndig: 58, cd: 6, pc: 4,
      desc: 'Follow-on supersonic shore-defence batteries strengthening ASEAN maritime deterrence.',
      tags: ['+$6B Forex', '+7 ASEAN Rel', '+2 Indig', 'China -4'],
      run: (s) => { s.economy.forex += 6; s.diplomacy.nations.asean.relation += 7; s.defence.indigenousRatio += 2; s.diplomacy.nations.china.relation -= 4; }
    },
    {
      id: 'exp_arm', buyer: 'Armenia', system: 'Akash-1S SAM & Pinaka MBRL Package',
      valueB: 1.1, minIndig: 55, cd: 5, pc: 3,
      desc: 'Integrated Indian air-defence and precision rocket artillery sustaining Indian private factories.',
      tags: ['+$5B Forex', '+0.08% GDP', '+3 Influence', '+2 Indig'],
      run: (s) => { s.economy.forex += 5; s.economy.gdpGrowth += 0.08; s.diplomacy.influence += 3; s.defence.indigenousRatio += 2; }
    },
    {
      id: 'exp_viet', buyer: 'Vietnam', system: 'Offshore Patrol Vessels & BrahMos Air-Launch',
      valueB: 1.8, minIndig: 62, cd: 6, pc: 5,
      desc: 'Naval shipbuilding and cruise missile package deepening Act East maritime synergy.',
      tags: ['+$8B Forex', '+9 ASEAN Rel', '+3 Navy Mod', 'China -6'],
      run: (s) => { s.economy.forex += 8; s.diplomacy.nations.asean.relation += 9; s.defence.branches.navy.modernization += 3; s.diplomacy.nations.china.relation -= 6; }
    },
    {
      id: 'exp_egypt', buyer: 'Egypt / Middle East', system: 'Tejas Mk1A Light Combat Aircraft & Co-MRO Hub',
      valueB: 2.6, minIndig: 65, cd: 7, pc: 6,
      desc: 'Landmark HAL fighter export establishing an Indian aerospace assembly line on the Suez.',
      tags: ['+$11B Forex', '+6 Gulf Rel', '+0.12% GDP', '+4 Influence'],
      run: (s) => { s.economy.forex += 11; s.diplomacy.nations.gulf.relation += 6; s.economy.gdpGrowth += 0.12; s.diplomacy.influence += 4; s.defence.indigenousRatio += 2; }
    },
    {
      id: 'exp_gulf', buyer: 'UAE & Saudi Arabia', system: 'ATAGS 155mm Howitzers & Counter-Drone Radars',
      valueB: 1.9, minIndig: 60, cd: 6, pc: 4,
      desc: 'Desert-tested Indian artillery and BEL radar suites tailored for Gulf energy-site defence.',
      tags: ['+$9B Forex', '+8 Gulf Rel', '+3 Business'],
      run: (s) => { s.economy.forex += 9; s.diplomacy.nations.gulf.relation += 8; s.demographics.business += 3; }
    },
    {
      id: 'exp_latam', buyer: 'Argentina & Brazil', system: 'LCH Prachand Helicopters & Dhruv Maritime Fleet',
      valueB: 2.1, minIndig: 64, cd: 7, pc: 5,
      desc: 'High-altitude combat helicopters and naval utility craft opening South American markets.',
      tags: ['+$9B Forex', '+5 Influence', '+4 Autonomy', '+2 Indig'],
      run: (s) => { s.economy.forex += 9; s.diplomacy.influence += 5; s.diplomacy.autonomy += 4; s.defence.indigenousRatio += 2; }
    }
  ];

  /* ---------------- 3. 6 NATIONAL STRATEGIC CORRIDORS ------------------- */
  const CORRIDORS_BASE = [
    { id: 'cor_dmic',  name: 'Delhi–Mumbai Industrial Corridor (DMIC)',     region: 'North–West', progress: 45, buffTxt: '+0.20% GDP, +5 Business', onComplete: (s) => { s.modifiers.gdpGrowth += 0.20; s.demographics.business += 5; } },
    { id: 'cor_edfc',  name: 'Eastern Dedicated Freight (Ludhiana–Dankuni)',region: 'North–East', progress: 55, buffTxt: '-0.25% CPI, +0.18% GDP',  onComplete: (s) => { s.modifiers.inflation -= 0.25; s.modifiers.gdpGrowth += 0.18; } },
    { id: 'cor_imec',  name: 'IMEC Maritime–Rail Eurasia Corridor',         region: 'West–Gulf–EU',progress: 25, buffTxt: '+$20B Forex, +8 Gulf/EU', onComplete: (s) => { s.economy.forex += 20; s.diplomacy.nations.gulf.relation += 8; s.diplomacy.nations.eu.relation += 8; } },
    { id: 'cor_act',   name: 'Act East Trilateral Highway (NE–ASEAN)',      region: 'Northeast',  progress: 35, buffTxt: '+9 ASEAN Rel, +5 Stability', onComplete: (s) => { s.diplomacy.nations.asean.relation += 9; s.home.stability += 5; } },
    { id: 'cor_himal', name: 'Bharatmala Himalayan Frontier Ring',          region: 'LAC Arc',    progress: 40, buffTxt: '+9 Northern Ready, -6 Tens', onComplete: (s) => { s.defence.sectors.northern_border.readiness += 9; s.defence.sectors.northern_border.tension -= 6; } },
    { id: 'cor_sagar', name: 'Sagarmala Coastal & Inland Waterways',        region: 'Pan-Coast',  progress: 48, buffTxt: '-0.22% CPI, +$14B Forex', onComplete: (s) => { s.modifiers.inflation -= 0.22; s.economy.forex += 14; } }
  ];

  let activeV70Tab = 'ladder';

  function ensureV70State(s) {
    const B = window.RaisinaBridge;
    if (!s.v70) {
      s.v70 = {
        baseline: {
          date: B ? B.formatDate(s.month) : 'MAY 2026',
          gdp: s.economy.gdp,
          perCapita: getPerCapitaUSD(s),
          forex: s.economy.forex,
          debt: s.economy.debt,
          inflation: s.economy.inflation,
          security: B ? Math.round(B.getSecurityIndex(s)) : 72,
          influence: Math.round(s.diplomacy.influence),
          approval: B ? Number(B.getApproval(s).toFixed(1)) : 58.0
        },
        unlockedTiers: ['tier_1'],
        totalDefExportsB: 2.8,
        exportDealsCount: 0,
        corridors: CORRIDORS_BASE.map((c) => ({ id: c.id, progress: c.progress, done: false }))
      };
    }
    return s.v70;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV70State(s);

    // 1. Check Viksit Bharat Tier Unlocks silently (zero popups!)
    VIKSIT_TIERS.forEach((t) => {
      if (v.unlockedTiers.includes(t.id)) return;
      if (t.check(s, B)) {
        v.unlockedTiers.push(t.id);
        t.onUnlock(s);
        B.clampAllState();
        B.addTicker(s, `VIKSIT BHARAT MILESTONE: India advances to ${t.num} — ${t.title}!`);
        B.addMilestone(s, `Reached ${t.num}: ${t.title}.`);
      }
    });

    // Ongoing passive perk per unlocked tier above Tier 1
    const extraTiers = Math.max(0, v.unlockedTiers.length - 1);
    if (extraTiers > 0) {
      s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + extraTiers * 0.45, 0, 100);
      s.economy.forex = clamp(s.economy.forex + extraTiers * 0.9, 140, 1400);
    }

    // 2. Passive Corridor Construction Progress scaled by Infra Budget
    const infraRate = clamp(0.35 + (s.budget.infra - 18) * 0.08, 0.15, 2.0);
    v.corridors.forEach((cs) => {
      if (cs.done) return;
      cs.progress = clamp(cs.progress + infraRate, 0, 100);
      if (cs.progress >= 100) {
        cs.done = true;
        const spec = CORRIDORS_BASE.find((x) => x.id === cs.id);
        if (spec) {
          spec.onComplete(s);
          B.clampAllState();
          B.addTicker(s, `CORRIDOR DEDICATED TO NATION: "${spec.name}" 100% operational!`);
          B.addMilestone(s, `Completed Strategic Corridor: ${spec.name}.`);
        }
      }
    });
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV70Modal(tab = 'ladder') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV70Tab(tab);
    $('modal-v70').classList.remove('hidden');
  }

  function switchV70Tab(tab) {
    activeV70Tab = tab;
    document.querySelectorAll('#v70-tabs [data-v70-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v70Tab === tab));
    ['ladder', 'exports', 'corridors', 'timeline'].forEach((k) => {
      const el = $(`v70-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV70Content();
  }

  function renderV70Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV70State(s);

    if (activeV70Tab === 'ladder') renderLadder(s, v, B);
    if (activeV70Tab === 'exports') renderExports(s, v, B);
    if (activeV70Tab === 'corridors') renderCorridors(s, v, B);
    if (activeV70Tab === 'timeline') renderTimeline(s, v, B);
  }

  function renderLadder(s, v, B) {
    const pcUsd = getPerCapitaUSD(s);
    const tierIdx = v.unlockedTiers.length;
    $('v70-ladder-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CURRENT SOVEREIGN TIER</span><span class="metric-val mono val-good">TIER ${tierIdx} / 5</span><span class="metric-sub">+${((tierIdx - 1) * 0.45).toFixed(1)} PC &amp; +$${((tierIdx - 1) * 0.9).toFixed(1)}B/mo</span></div>
      <div class="metric-box"><span class="metric-label">NOMINAL GDP</span><span class="metric-val mono">$${s.economy.gdp.toFixed(2)}T</span><span class="metric-sub">2047 Target: $14T+</span></div>
      <div class="metric-box"><span class="metric-label">GDP PER CAPITA</span><span class="metric-val mono">$${pcUsd.toLocaleString()}</span><span class="metric-sub">Est. 1.44B+ Population</span></div>
      <div class="metric-box"><span class="metric-label">INDIA HDI / CLEAN GRID</span><span class="metric-val mono">${getHDI(s).toFixed(3)} · ${Math.round(getCleanPct(s))}%</span><span class="metric-sub">Human &amp; Green Capital</span></div>
    `;

    let nextMarked = false;
    $('v70-tiers-list').innerHTML = VIKSIT_TIERS.map((t) => {
      const unlocked = v.unlockedTiers.includes(t.id);
      const isNext = !unlocked && !nextMarked;
      if (isNext) nextMarked = true;
      return `
        <div class="tier-card ${unlocked ? 'unlocked' : isNext ? 'next-up' : ''}">
          <div class="item-top-row">
            <div>
              <span class="badge mono ${unlocked ? 'badge-emerald' : isNext ? 'badge-saffron' : 'badge-neutral'}">${t.num}</span>
              <strong style="margin-left:7px;font-size:14px;color:#f8f2e4;">${B.esc(t.title)}</strong>
            </div>
            <span class="badge mono ${unlocked ? 'badge-emerald' : 'badge-neutral'}">${unlocked ? '✓ ACHIEVED' : isNext ? 'NEXT TARGET' : 'LOCKED'}</span>
          </div>
          <span class="small-muted"><strong>Unlock Reward:</strong> ${B.esc(t.perkTxt)}</span>
          <div class="tier-req-row">${t.reqs(s, B).map((r) => `<span class="badge badge-neutral mono">${B.esc(r)}</span>`).join('')}</div>
        </div>
      `;
    }).join('');
  }

  function renderExports(s, v, B) {
    $('v70-exports-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CUMULATIVE DEFENCE EXPORTS</span><span class="metric-val mono val-good">$${v.totalDefExportsB.toFixed(1)}B</span><span class="metric-sub">Target: $10B+ Arms Hub</span></div>
      <div class="metric-box"><span class="metric-label">EXPORT CONTRACTS SIGNED</span><span class="metric-val mono">${v.exportDealsCount}</span><span class="metric-sub">Partner Nations Supplied</span></div>
      <div class="metric-box"><span class="metric-label">INDIGENOUS RATIO</span><span class="metric-val mono">${Math.round(s.defence.indigenousRatio)}%</span><span class="metric-sub">Unlocks High-Tier Deals</span></div>
    `;

    $('v70-exports-grid').innerHTML = DEFENCE_EXPORTS.map((d) => {
      const cd = s.actionCooldowns['defexp_' + d.id] || 0;
      const locked = s.defence.indigenousRatio < d.minIndig;
      return `
        <div class="v50-card">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(d.buyer)}</span>
            <span class="badge badge-emerald mono">$${d.valueB.toFixed(1)}B DEAL</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(d.system)}</strong>
          <p class="small-muted">${B.esc(d.desc)}</p>
          <div class="action-card-tags">${d.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" style="margin-top:auto;" data-def-export="${d.id}" ${cd > 0 || locked ? 'disabled' : ''}>
            ${locked ? `NEED ${d.minIndig}% INDIGENOUS` : cd > 0 ? `FACTORY BUSY (${cd} MO)` : `SIGN EXPORT DEAL (-${d.pc} PC)`}
          </button>
        </div>
      `;
    }).join('');

    $('v70-exports-grid').querySelectorAll('[data-def-export]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const deal = DEFENCE_EXPORTS.find((x) => x.id === btn.dataset.defExport);
        if (!deal) return;
        if (s.parliament.politicalCapital < deal.pc) return B.showToast(`Need ${deal.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= deal.pc;
        deal.run(s);
        v.totalDefExportsB = Number((v.totalDefExportsB + deal.valueB).toFixed(2));
        v.exportDealsCount += 1;
        s.actionCooldowns['defexp_' + deal.id] = deal.cd;
        B.clampAllState();
        B.addTicker(s, `MAKE IN INDIA ARMS EXPORT: ${deal.buyer} signs $${deal.valueB}B order for ${deal.system}!`);
        B.addMilestone(s, `Defence Export ($${deal.valueB}B): ${deal.system} to ${deal.buyer}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderExports(s, v, B);
      });
    });
  }

  function renderCorridors(s, v, B) {
    const doneN = v.corridors.filter((c) => c.done).length;
    const avgP = Math.round(v.corridors.reduce((a, c) => a + c.progress, 0) / v.corridors.length);
    $('v70-corridors-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CORRIDORS OPERATIONAL</span><span class="metric-val mono val-good">${doneN} / 6</span><span class="metric-sub">Permanent Logistics Buffs</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL CONNECTIVITY</span><span class="metric-val mono">${avgP}%</span><span class="metric-sub">Auto-Advances Monthly</span></div>
      <div class="metric-box"><span class="metric-label">INFRA BUDGET SHARE</span><span class="metric-val mono">${s.budget.infra}%</span><span class="metric-sub">Drives Build Velocity</span></div>
    `;

    $('v70-corridors-grid').innerHTML = CORRIDORS_BASE.map((spec) => {
      const cs = v.corridors.find((x) => x.id === spec.id);
      const pct = Math.round(cs.progress);
      const phase = pct >= 100 ? 'COMPLETE' : pct >= 67 ? 'PHASE 3' : pct >= 34 ? 'PHASE 2' : 'PHASE 1';
      const cd = s.actionCooldowns['cor_' + spec.id] || 0;
      return `
        <div class="v50-card ${cs.done ? 'passed' : ''}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${B.esc(spec.region)}</span>
            <span class="badge mono ${cs.done ? 'badge-emerald' : 'badge-saffron'}">${phase} · ${pct}%</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(spec.name)}</strong>
          <span class="small-muted">Completion Buff: <strong>${B.esc(spec.buffTxt)}</strong></span>
          <div class="progress-track"><div class="progress-fill ${cs.done ? 'fill-emerald' : 'fill-saffron'}" style="width:${pct}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-boost-cor="${spec.id}" ${cs.done || cd > 0 ? 'disabled' : ''}>
            ${cs.done ? 'OPERATIONAL ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'FAST-TRACK (+18% / +0.2% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v70-corridors-grid').querySelectorAll('[data-boost-cor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spec = CORRIDORS_BASE.find((x) => x.id === btn.dataset.boostCor);
        const cs = v.corridors.find((x) => x.id === btn.dataset.boostCor);
        if (!spec || !cs || cs.done) return;
        s.economy.deficit = clamp(s.economy.deficit + 0.2, 1.5, 13.5);
        cs.progress = clamp(cs.progress + 18, 0, 100);
        s.actionCooldowns['cor_' + spec.id] = 3;
        if (cs.progress >= 100) {
          cs.done = true;
          spec.onComplete(s);
          B.addTicker(s, `CORRIDOR DEDICATED: "${spec.name}" completed ahead of schedule!`);
          B.addMilestone(s, `Completed Strategic Corridor: ${spec.name}.`);
          B.AudioEngine.success();
        } else {
          B.AudioEngine.click();
        }
        B.clampAllState(); B.autoSave(); B.renderAll(); renderCorridors(s, v, B);
      });
    });
  }

  function renderTimeline(s, v, B) {
    const base = v.baseline;
    const nowPc = getPerCapitaUSD(s);
    const nowSec = Math.round(B.getSecurityIndex(s));
    const nowApp = Number(B.getApproval(s).toFixed(1));
    const card = (lbl, oldStr, newStr, diff, invert = false) => {
      const good = invert ? diff <= 0 : diff >= 0;
      const sign = diff > 0 ? '+' : '';
      return `
        <div class="compare-card">
          <span class="metric-label">${lbl}</span>
          <div class="compare-vals mono">
            <span class="small-muted">${oldStr} →</span>
            <span style="color:${good ? '#34d399' : '#f87171'};">${newStr}</span>
          </div>
          <span class="small-muted mono">Net Δ: ${sign}${typeof diff === 'number' ? diff.toFixed(1) : diff}</span>
        </div>
      `;
    };

    $('v70-compare-grid').innerHTML = [
      card('NOMINAL GDP', `$${base.gdp.toFixed(2)}T`, `$${s.economy.gdp.toFixed(2)}T`, s.economy.gdp - base.gdp),
      card('PER-CAPITA INCOME', `$${base.perCapita}`, `$${nowPc}`, nowPc - base.perCapita),
      card('FOREX RESERVES', `$${Math.round(base.forex)}B`, `$${Math.round(s.economy.forex)}B`, s.economy.forex - base.forex),
      card('SOVEREIGN DEBT', `${base.debt.toFixed(1)}%`, `${s.economy.debt.toFixed(1)}%`, s.economy.debt - base.debt, true),
      card('NAT. SECURITY', `${base.security}`, `${nowSec}`, nowSec - base.security),
      card('GLOBAL INFLUENCE', `${base.influence}`, `${Math.round(s.diplomacy.influence)}`, s.diplomacy.influence - base.influence),
      card('PUBLIC APPROVAL', `${base.approval}%`, `${nowApp}%`, nowApp - base.approval),
      card('DEFENCE EXPORTS', '$2.8B', `$${v.totalDefExportsB.toFixed(1)}B`, v.totalDefExportsB - 2.8)
    ].join('');

    const ms = [...s.milestones].reverse();
    $('v70-timeline-count').textContent = `${ms.length} MILESTONES`;
    $('v70-timeline-feed').innerHTML = ms.map((m) => `
      <div class="timeline-node">
        <span class="badge badge-saffron mono">${B.esc(m.date)}</span>
        <span>${B.esc(m.text)}</span>
      </div>
    `).join('');
  }

  function dockV70Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v70-masterplan');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'Y';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    dockV70Button();
    if ($('btn-v70-masterplan')) $('btn-v70-masterplan').addEventListener('click', () => openV70Modal('ladder'));
    if ($('btn-close-v70')) $('btn-close-v70').addEventListener('click', () => $('modal-v70').classList.add('hidden'));

    document.querySelectorAll('#v70-tabs [data-v70-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV70Tab(b.dataset.v70Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'y') openV70Modal('ladder');
      else if (ev.key === 'Escape' && $('modal-v70')) $('modal-v70').classList.add('hidden');
    });

    window.openViksit2047 = openV70Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV70State(B.getState());
    if ($('modal-v70') && !$('modal-v70').classList.contains('hidden')) {
      renderV70Content();
    }
  }

  window.RaisinaFeaturesV70 = { onInit, onPassiveTick, onRender };
})();