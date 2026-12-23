/* ==========================================================================
   RAISINA COMMAND v10.0 — CENTENARY SOVEREIGN EDITION (26-MODULE LANDMARK)
   1. Unified 26-Module Sovereign Apex Scorecard & Historical Title Engine
   2. Red Fort Independence Day Address Builder (12-Month National Mandate)
   3. NITI Aayog 5-Year National Vision Blueprints (4 Grand Charters)
   4. Centenary Premiership Biography Exporter (.md) & Dock Wheel-Glide UX
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. RED FORT ADDRESS PILLARS & TONES ----------------- */
  const RF_PILLARS = [
    {
      id: 'rf_econ', label: 'Atmanirbhar Economy & $10T Factory Push', tag: '+0.10% GDP, +4 Business',
      line: (s) => `Our economy now stands at $${s.economy.gdp.toFixed(2)} trillion growing at ${s.economy.gdpGrowth.toFixed(1)}%, powered by Indian factories, semiconductors, and $${Math.round(s.economy.forex)} billion in sovereign reserves.`,
      apply: (s) => { s.economy.gdpGrowth += 0.10; s.demographics.business += 4; }
    },
    {
      id: 'rf_sec', label: 'Border Deterrence & Tri-Service Pride', tag: '+4 All Readiness, +4 Stability',
      line: (s) => `From the snow peaks of Ladakh to the sea lanes of the Indian Ocean, our integrated forces stand vigilant at ${Math.round(s.defence.indigenousRatio)}% indigenous capability.`,
      apply: (s) => { Object.values(s.defence.branches).forEach((b) => { b.readiness += 4; }); s.home.stability += 4; }
    },
    {
      id: 'rf_youth', label: 'Yuva Shakti, Sovereign AI & ISRO Frontiers', tag: '+6 Youth, +3 Cyber, +3 Influence',
      line: (s) => `India's youth are no longer job-seekers alone — they are building sovereign AI compute, quantum links, and orbital missions from Sriharikota to Bengaluru.`,
      apply: (s) => { s.demographics.youth += 6; s.home.cyber += 3; s.diplomacy.influence += 3; }
    },
    {
      id: 'rf_rural', label: 'Antyodaya, Kisan Pride & Price Stability', tag: '+6 Rural, -0.20% CPI',
      line: (s) => `Every village, farmer cooperative, and district hospital sits at the centre of our governance, protecting households while building rural prosperity.`,
      apply: (s) => { s.demographics.rural += 6; s.economy.inflation -= 0.20; }
    },
    {
      id: 'rf_green', label: 'Clean Power Grid & Net-Zero Leadership', tag: '+3 Clean Grid, +4 Influence',
      line: (s) => `India proves that rapid industrialization and clean energy walk hand in hand, leading the Global South in solar grids, green hydrogen, and climate equity.`,
      apply: (s) => { s.diplomacy.influence += 4; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 3, 38, 78); }
    },
    {
      id: 'rf_fed', label: 'Cooperative Federalism & Constitutional Unity', tag: '+6 Coalition, +6 Pol Cap',
      line: (s) => `Team India — 28 States and 8 Union Territories working in harmony — remains the unshakable foundation of our democratic republic.`,
      apply: (s) => { s.parliament.coalitionStability += 6; s.parliament.politicalCapital += 6; }
    }
  ];

  const RF_TONES = [
    { id: 'tone_state', label: 'Statesman & Consensus Builder', note: '+4 Urban, +4 Coalition, +3 Influence', apply: (s) => { s.demographics.urban += 4; s.parliament.coalitionStability += 4; s.diplomacy.influence += 3; } },
    { id: 'tone_ref',   label: 'Bold Structural Reformer',      note: '+4 Business, +4 Youth, +5 Pol Cap',    apply: (s) => { s.demographics.business += 4; s.demographics.youth += 4; s.parliament.politicalCapital += 5; } },
    { id: 'tone_assert',label: 'Assertive Vishwamitra Resolve', note: '+5 Autonomy, +4 Security Morale, -5 Opp Mom', apply: (s) => { s.diplomacy.autonomy += 5; s.home.stability += 4; if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 5, 8, 95); } }
  ];

  /* ---------------- 2. NITI AAYOG 5-YEAR VISION BLUEPRINTS -------------- */
  const BLUEPRINTS = [
    {
      id: 'bp_mfg', name: 'Blueprint I — $10T Manufacturing & Export Colossus', focus: 'ECONOMY & TRADE',
      rewardTxt: 'Permanent: +0.22% GDP, +$30B Forex, +8 Business',
      targets: (s) => {
        const expB = s.v95 ? Math.round(Object.values(s.diplomacy.nations).reduce((a, n) => a + n.trade, 0) * 1.45) : 700;
        return [
          { label: 'Nominal GDP >= $7.50T', cur: s.economy.gdp, req: 7.5, fmt: (v) => `$${v.toFixed(2)}T` },
          { label: 'Forex Reserves >= $780B', cur: s.economy.forex, req: 780, fmt: (v) => `$${Math.round(v)}B` },
          { label: 'Bilateral Trade Base >= $1,100B', cur: expB, req: 1100, fmt: (v) => `$${Math.round(v)}B` }
        ];
      },
      onComplete: (s) => { s.modifiers.gdpGrowth += 0.22; s.economy.forex += 30; s.demographics.business += 8; }
    },
    {
      id: 'bp_sov', name: 'Blueprint II — Zero-Vulnerability Energy & Tech Shield', focus: 'ENERGY & CYBER',
      rewardTxt: 'Permanent: -0.30% CPI, +10 Cyber, +8 Autonomy',
      targets: (s) => {
        const clean = s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
        const dpi = s.v80 && s.v80.dpi ? s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length : 60;
        return [
          { label: 'Clean Power Share >= 58%', cur: clean, req: 58, fmt: (v) => `${Math.round(v)}%` },
          { label: 'National Cyber Resilience >= 84%', cur: s.home.cyber, req: 84, fmt: (v) => `${Math.round(v)}%` },
          { label: 'DPI 2.0 Maturity >= 82%', cur: dpi, req: 82, fmt: (v) => `${Math.round(v)}%` }
        ];
      },
      onComplete: (s) => { s.modifiers.inflation -= 0.30; s.home.cyber += 10; s.diplomacy.autonomy += 8; }
    },
    {
      id: 'bp_mil', name: 'Blueprint III — Integrated Deterrence & Space Supremacy', focus: 'DEFENCE & ISRO',
      rewardTxt: 'Permanent: +8 All Forces Mod, +10 Influence, +12 Pol Cap',
      targets: (s, B) => {
        const sec = B.getSecurityIndex(s);
        const isroDone = s.v45 ? s.v45.isroCompleted.length : 0;
        return [
          { label: 'National Security Index >= 84', cur: sec, req: 84, fmt: (v) => `${Math.round(v)}` },
          { label: 'Indigenous Defence Share >= 78%', cur: s.defence.indigenousRatio, req: 78, fmt: (v) => `${Math.round(v)}%` },
          { label: 'ISRO Missions Completed >= 3', cur: isroDone, req: 3, fmt: (v) => `${Math.round(v)} / 3` }
        ];
      },
      onComplete: (s) => { Object.values(s.defence.branches).forEach((b) => { b.modernization += 8; }); s.diplomacy.influence += 10; s.parliament.politicalCapital += 12; }
    },
    {
      id: 'bp_hdi', name: 'Blueprint IV — Universal High-HDI & Clean Megacities', focus: 'HUMAN CAPITAL',
      rewardTxt: 'Permanent: +8 Urban/Rural, +8 Youth, -0.25% Deficit',
      targets: (s) => {
        const hdi = s.v45 && s.v45.society ? s.v45.society.hdi : 0.672;
        const avgTransit = s.v65 && s.v65.metros ? s.v65.metros.reduce((a, m) => a + m.transit, 0) / s.v65.metros.length : 70;
        const rd = s.v85 && s.v85.rnd ? s.v85.rnd.rdPctGdp : 0.68;
        return [
          { label: 'India HDI Index >= 0.740', cur: hdi, req: 0.74, fmt: (v) => v.toFixed(3) },
          { label: '8-Metro Avg Transit >= 82%', cur: avgTransit, req: 82, fmt: (v) => `${Math.round(v)}%` },
          { label: 'R&D Spend >= 1.15% GDP', cur: rd, req: 1.15, fmt: (v) => `${v.toFixed(2)}%` }
        ];
      },
      onComplete: (s) => { s.demographics.urban += 8; s.demographics.rural += 8; s.demographics.youth += 8; s.modifiers.deficit -= 0.25; }
    }
  ];

  let activeV100Tab = 'scorecard';
  let selectedRfPillars = new Set(['rf_econ', 'rf_sec', 'rf_youth']);
  let selectedRfTone = 'tone_state';

  function ensureV100State(s) {
    if (!s.v100) {
      s.v100 = {
        activeBlueprintId: 'bp_mfg',
        completedBlueprints: [],
        redFortCooldown: 0,
        mandateMonthsLeft: 0,
        speechesDelivered: 0,
        lastSpeechDate: null
      };
    }
    return s.v100;
  }

  /* ---------------- LEGACY SCORE & 12-PILLAR AUDIT ---------------------- */
  function evaluateApexScorecard(s, B) {
    const v = ensureV100State(s);
    const e = s.economy;
    const app = B.getApproval(s);
    const sec = B.getSecurityIndex(s);
    const coalDays = s.realismV22 ? s.realismV22.coalDays : 16;
    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    const gridMargin = s.v80 ? (s.v80.grid.coalGW * 0.82 + s.v80.grid.nuclearGW * 0.9 + s.v80.grid.hydroGW * 0.62 + s.v80.grid.renewGW * 0.24 + s.v80.grid.bessGW * 0.85 - s.v80.grid.peakDemandGW) : 14;
    const dpiAvg = s.v80 && s.v80.dpi ? Math.round(s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length) : 60;
    const niifAum = s.v50 && s.v50.niif ? (Number(s.v50.niif.niif_tech || 0) + Number(s.v50.niif.niif_mine || 0) + Number(s.v50.niif.niif_port || 0) + Number(s.v50.niif.niif_gold || 0)) : 40;
    const viksitTier = s.v70 ? s.v70.unlockedTiers.length : 1;
    const reformsCount = s.v75 ? s.v75.passedAmendments.length + s.v75.enactedTax25.length : 0;
    const rdPct = s.v85 && s.v85.rnd ? s.v85.rnd.rdPctGdp : 0.68;
    const cnpPeak = s.v90 ? s.v90.peakCnp : 560;
    const docCount = s.v95 ? s.v95.activeDoctrines.length : 1;
    const techDone = s.v25 ? s.v25.tech.filter((t) => t.status === 'done').length : 0;

    const pillars = [
      { name: 'Macro & Growth', val: `$${e.gdp.toFixed(2)}T · ${e.gdpGrowth.toFixed(1)}%`, sub: `CPI ${e.inflation.toFixed(1)}% · Deficit ${e.deficit.toFixed(1)}%`, st: e.gdpGrowth >= 6.5 && e.inflation < 6 ? 'good' : e.inflation >= 6.8 ? 'bad' : 'warn', go: () => document.querySelector('.nav-btn[data-tab="finance"]')?.click() },
      { name: 'External & NIIF', val: `$${Math.round(e.forex)}B FX · $${niifAum}B NIIF`, sub: `Debt ${e.debt.toFixed(1)}% · INR ₹${e.rupee.toFixed(1)}`, st: e.forex >= 600 && e.debt < 88 ? 'good' : e.forex < 350 ? 'bad' : 'warn', go: () => $('btn-v50-global')?.click() },
      { name: 'Defence & Deterrence', val: `SEC ${Math.round(sec)} · ${Math.round(s.defence.indigenousRatio)}% Indig`, sub: `Northern Tens ${Math.round(s.defence.sectors.northern_border.tension)}%`, st: sec >= 75 ? 'good' : sec < 55 ? 'bad' : 'warn', go: () => $('btn-v40-warroom')?.click() },
      { name: 'Parliament & Voters', val: `${s.parliament.seats}/543 · ${app.toFixed(1)}% App`, sub: `Coalition ${Math.round(s.parliament.coalitionStability)}% · ${s.parliament.passedBills.length} Bills`, st: s.parliament.seats >= 272 && app >= 54 ? 'good' : s.parliament.seats < 272 ? 'bad' : 'warn', go: () => $('btn-seats543-open')?.click() },
      { name: 'Realism & Monsoon', val: `${monsoon}% LPA · ${coalDays.toFixed(1)}d Coal`, sub: `FCI ${s.realismV22 ? s.realismV22.fciStockMt.toFixed(0) : 48} MT`, st: coalDays >= 11 && monsoon >= 94 ? 'good' : coalDays < 8 ? 'bad' : 'warn', go: () => $('btn-realism-desk')?.click() },
      { name: 'Power Grid (GW)', val: `${gridMargin >= 0 ? '+' : ''}${gridMargin.toFixed(0)} GW Margin`, sub: `Tariff ₹${s.v80 ? s.v80.grid.tariffRs.toFixed(2) : '6.40'}/kWh`, st: gridMargin >= 8 ? 'good' : gridMargin < 0 ? 'bad' : 'warn', go: () => $('btn-v80-grid')?.click() },
      { name: 'DPI 2.0 & Tech Tree', val: `DPI ${dpiAvg}% · ${techDone}/24 Tech`, sub: `Cyber Shield ${Math.round(s.home.cyber)}%`, st: dpiAvg >= 72 || techDone >= 4 ? 'good' : 'warn', go: () => $('btn-tech-open')?.click() },
      { name: 'Viksit Bharat 2047', val: `TIER ${viksitTier} / 5`, sub: `Blueprints Done: ${v.completedBlueprints.length}/4`, st: viksitTier >= 2 ? 'good' : 'warn', go: () => $('btn-v70-masterplan')?.click() },
      { name: 'Reforms & Census', val: `${reformsCount} Reforms · ${s.v75 && s.v75.censusDone ? 'Census ✓' : `${Math.round(s.v75 ? s.v75.censusProgress : 18)}%`}`, sub: 'Constitution & Tax Act 2025', st: reformsCount >= 2 ? 'good' : 'warn', go: () => $('btn-v75-reforms')?.click() },
      { name: 'R&D & Carbon CCTS', val: `${rdPct.toFixed(2)}% R&D · ${s.v85 ? s.v85.carbon.creditsMT.toFixed(0) : 18} MT`, sub: `Brain Gain ${s.v85 ? Math.round(s.v85.rnd.brainGain) : 42}%`, st: rdPct >= 0.9 ? 'good' : 'warn', go: () => $('btn-v85-rnd')?.click() },
      { name: 'CNP Global Power', val: `PEAK ${cnpPeak} / 1000`, sub: `Influence ${Math.round(s.diplomacy.influence)} · Autonomy ${Math.round(s.diplomacy.autonomy)}`, st: cnpPeak >= 640 ? 'good' : 'warn', go: () => $('btn-v90-cnp')?.click() },
      { name: 'Grand Doctrines', val: `${docCount} / 3 Active`, sub: `Mandate: ${v.mandateMonthsLeft > 0 ? `${v.mandateMonthsLeft}m Boost` : 'Standby'}`, st: docCount >= 2 ? 'good' : 'warn', go: () => $('btn-v95-doctrine')?.click() }
    ];

    const legacyScore = Math.round(clamp(
      (e.gdp - 3.0) * 42 +
      app * 2.6 +
      sec * 2.1 +
      s.diplomacy.influence * 1.9 +
      (viksitTier - 1) * 55 +
      v.completedBlueprints.length * 45 +
      techDone * 8 +
      s.parliament.passedBills.length * 7 -
      Math.max(0, e.debt - 86) * 4,
      120, 1000
    ));

    let title = 'Pragmatic Prime Minister';
    if (legacyScore >= 860) title = 'Architect of Viksit Bharat 2047';
    else if (legacyScore >= 740) title = 'Sovereign Titan of Raisina Hill';
    else if (sec >= 84 && s.diplomacy.autonomy >= 82) title = 'Chanakya Iron Statesman';
    else if (e.gdpGrowth >= 7.5) title = 'Reformer Prime Minister';
    else if (s.parliament.seats < 276) title = 'Master Coalition Tightrope Walker';

    return { pillars, legacyScore, title };
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV100State(s);

    if (v.redFortCooldown > 0) v.redFortCooldown -= 1;

    // 1. Active 12-Month Red Fort National Mandate Buff
    if (v.mandateMonthsLeft > 0) {
      v.mandateMonthsLeft -= 1;
      s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 0.55, 0, 100);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.18, 10, 100);
      s.home.stability = clamp(s.home.stability + 0.20, 10, 100);
    }

    // 2. Check Active 5-Year Vision Blueprint Completion silently (Zero Popups!)
    if (v.activeBlueprintId && !v.completedBlueprints.includes(v.activeBlueprintId)) {
      const bp = BLUEPRINTS.find((x) => x.id === v.activeBlueprintId);
      if (bp) {
        const tgts = bp.targets(s, B);
        if (tgts.every((t) => t.cur >= t.req)) {
          v.completedBlueprints.push(bp.id);
          bp.onComplete(s);
          B.clampAllState();
          B.addTicker(s, `GOLDEN ERA BLUEPRINT COMPLETED: "${bp.name}" achieved — permanent buffs unlocked!`);
          B.addMilestone(s, `Completed 5-Year National Vision: ${bp.name}.`);
        }
      }
    }
  }

  /* ------------------ BIOGRAPHY GENERATOR (.MD EXPORT) ------------------ */
  function buildBiographyMarkdown(s, B) {
    const v = ensureV100State(s);
    const sc = evaluateApexScorecard(s, B);
    const e = s.economy;
    const dateStr = B.formatDate(s.month);
    const techDone = s.v25 ? s.v25.tech.filter((t) => t.status === 'done').length : 0;
    const schemes = s.v30 ? s.v30.enactedSchemes.length : 0;
    const honours = s.v95 ? s.v95.honoursLog.length : 0;

    return [
      `# RAISINA COMMAND v10.0 — CENTENARY PREMIERSHIP BIOGRAPHY`,
      ``,
      `- **Historical Title:** ${sc.title}`,
      `- **Legacy Score:** ${sc.legacyScore} / 1000`,
      `- **Date & Term:** ${dateStr} (Term ${s.term} · Month ${s.month})`,
      `- **Scenario:** ${s.v40 ? s.v40.scenarioName : '2026 Standard Mandate'}`,
      ``,
      `## National Vital Signs`,
      `- **Nominal GDP:** $${e.gdp.toFixed(2)}T (${e.gdpGrowth.toFixed(1)}% YoY)`,
      `- **CPI Inflation / Deficit / Debt:** ${e.inflation.toFixed(1)}% / ${e.deficit.toFixed(1)}% / ${e.debt.toFixed(1)}%`,
      `- **Forex Reserves / INR:** $${Math.round(e.forex)}B / ₹${e.rupee.toFixed(2)}`,
      `- **Lok Sabha Seats / Public Approval:** ${s.parliament.seats}/543 (${B.getApproval(s).toFixed(1)}%)`,
      `- **Security / Global Influence / Autonomy:** ${Math.round(B.getSecurityIndex(s))} / ${Math.round(s.diplomacy.influence)} / ${Math.round(s.diplomacy.autonomy)}`,
      ``,
      `## Sovereign Accomplishments`,
      `- **Acts Passed in Parliament:** ${s.parliament.passedBills.length}`,
      `- **Strategic Tech Programs Completed:** ${techDone} / 24`,
      `- **National Schemes Launched:** ${schemes} / 100`,
      `- **5-Year Vision Blueprints Achieved:** ${v.completedBlueprints.length} / ${BLUEPRINTS.length}`,
      `- **Red Fort Addresses Delivered:** ${v.speechesDelivered}`,
      `- **State Honours Conferred:** ${honours}`,
      ``,
      `## Major Milestones`,
      ...s.milestones.slice(-20).reverse().map((m) => `- **[${m.date}]** ${m.text}`)
    ].join('\n');
  }

  function exportBiographyFile() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const md = buildBiographyMarkdown(s, B);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_CENTENARY_BIOGRAPHY_${B.formatDate(s.month).replace(/\s+/g, '_')}.md`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported Centenary Premiership Biography (.md)!', 'success');
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV100Modal(tab = 'scorecard') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV100Tab(tab);
    $('modal-v100').classList.remove('hidden');
  }

  function switchV100Tab(tab) {
    activeV100Tab = tab;
    document.querySelectorAll('#v100-tabs [data-v100-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v100Tab === tab));
    ['scorecard', 'redfort', 'blueprints', 'legacy'].forEach((k) => {
      const el = $(`v100-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV100Content();
  }

  function renderV100Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV100State(s);

    if (activeV100Tab === 'scorecard') renderScorecard(s, v, B);
    if (activeV100Tab === 'redfort') renderRedFort(s, v, B);
    if (activeV100Tab === 'blueprints') renderBlueprints(s, v, B);
    if (activeV100Tab === 'legacy') renderLegacy(s, v, B);
  }

  function renderScorecard(s, v, B) {
    const sc = evaluateApexScorecard(s, B);
    $('v100-hero-banner').innerHTML = `
      <div>
        <span class="badge badge-saffron mono">RAISINA COMMAND v10.0 · 26 ACTIVE MODULES · ${B.esc(B.formatDate(s.month))}</span>
        <div class="v100-hero-title">${B.esc(sc.title)}</div>
        <span class="small-muted">Click any of the 12 Sovereign Pillars below to jump directly to its command deck.</span>
      </div>
      <div class="v100-legacy-badge mono">
        <span class="small-muted">PREMIERSHIP LEGACY SCORE</span>
        <span class="v100-legacy-num">${sc.legacyScore} / 1000</span>
      </div>
    `;

    const grid = $('v100-pillars-grid');
    grid.innerHTML = '';
    sc.pillars.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `v100-pillar-tile st-${p.st}`;
      btn.innerHTML = `
        <div class="item-top-row">
          <span class="small-muted mono" style="font-size:10px;">${B.esc(p.name.toUpperCase())}</span>
          <span class="badge mono ${p.st === 'good' ? 'badge-emerald' : p.st === 'bad' ? 'badge-crimson' : 'badge-saffron'}">${p.st === 'good' ? 'STRONG' : p.st === 'bad' ? 'ALERT' : 'WATCH'}</span>
        </div>
        <strong class="mono" style="font-size:13px;">${B.esc(p.val)}</strong>
        <span class="small-muted" style="font-size:11px;">${B.esc(p.sub)}</span>
      `;
      btn.addEventListener('click', () => {
        $('modal-v100').classList.add('hidden');
        if (p.go) p.go();
      });
      grid.appendChild(btn);
    });
  }

  function renderRedFort(s, v, B) {
    $('v100-rf-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ADDRESSES DELIVERED</span><span class="metric-val mono val-good">${v.speechesDelivered}</span><span class="metric-sub">${v.lastSpeechDate ? `Last: ${v.lastSpeechDate}` : 'Awaiting Inaugural Address'}</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL MANDATE BUFF</span><span class="metric-val mono ${v.mandateMonthsLeft > 0 ? 'val-good' : 'val-warn'}">${v.mandateMonthsLeft > 0 ? `${v.mandateMonthsLeft} MO ACTIVE` : 'INACTIVE'}</span><span class="metric-sub">+PC, +Influence, +Stability/mo</span></div>
      <div class="metric-box"><span class="metric-label">NEXT ADDRESS WINDOW</span><span class="metric-val mono">${v.redFortCooldown === 0 ? 'OPEN NOW' : `${v.redFortCooldown} MO`}</span><span class="metric-sub">Annual 12-Month Cycle</span></div>
    `;

    $('v100-rf-count').textContent = `${selectedRfPillars.size} / 3 SELECTED`;
    $('v100-rf-status').textContent = v.redFortCooldown === 0 ? 'READY TO DELIVER' : `COOLDOWN (${v.redFortCooldown} MO)`;
    $('v100-rf-status').className = `badge mono ${v.redFortCooldown === 0 ? 'badge-emerald' : 'badge-saffron'}`;

    $('v100-rf-pillars').innerHTML = RF_PILLARS.map((p) => `
      <button type="button" class="clause-opt ${selectedRfPillars.has(p.id) ? 'selected' : ''}" data-rf-pil="${p.id}">
        <span>${selectedRfPillars.has(p.id) ? '☑ ' : '☐ '}${B.esc(p.label)}</span>
        <span class="badge badge-neutral mono">${B.esc(p.tag)}</span>
      </button>
    `).join('');

    $('v100-rf-pillars').querySelectorAll('[data-rf-pil]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.rfPil;
        if (selectedRfPillars.has(id)) {
          if (selectedRfPillars.size > 1) selectedRfPillars.delete(id);
        } else {
          if (selectedRfPillars.size >= 3) selectedRfPillars.delete([...selectedRfPillars][0]);
          selectedRfPillars.add(id);
        }
        renderRedFort(s, v, B);
      });
    });

    $('v100-rf-tones').innerHTML = RF_TONES.map((t) => `
      <button type="button" class="clause-opt ${selectedRfTone === t.id ? 'selected' : ''}" data-rf-tone="${t.id}">
        <span>${selectedRfTone === t.id ? '◉ ' : '○ '}${B.esc(t.label)}</span>
        <span class="badge badge-neutral mono">${B.esc(t.note)}</span>
      </button>
    `).join('');

    $('v100-rf-tones').querySelectorAll('[data-rf-tone]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedRfTone = b.dataset.rfTone;
        renderRedFort(s, v, B);
      });
    });

    const chosen = RF_PILLARS.filter((p) => selectedRfPillars.has(p.id));
    $('v100-rf-preview').innerHTML = `
      <div><strong>“My dear 140 crore fellow citizens,</strong></div>
      ${chosen.map((p) => `<div>${B.esc(p.line(s))}</div>`).join('')}
      <div><strong>Together, we march toward a self-reliant, prosperous Viksit Bharat. Jai Hind!”</strong></div>
    `;

    const deliverBtn = $('btn-deliver-redfort');
    if (deliverBtn) {
      deliverBtn.disabled = v.redFortCooldown > 0 || selectedRfPillars.size !== 3;
      deliverBtn.textContent = v.redFortCooldown > 0 ? `NEXT ADDRESS IN ${v.redFortCooldown} MONTH(S)` : 'DELIVER RED FORT ADDRESS (12-MO MANDATE)';
    }
  }

  function renderBlueprints(s, v, B) {
    $('v100-bp-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BLUEPRINTS ACHIEVED</span><span class="metric-val mono val-good">${v.completedBlueprints.length} / ${BLUEPRINTS.length}</span><span class="metric-sub">Golden Era Milestones</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE CHARTER</span><span class="metric-val mono" style="font-size:13px;">${B.esc((BLUEPRINTS.find((x) => x.id === v.activeBlueprintId) || BLUEPRINTS[0]).focus)}</span><span class="metric-sub">Auto-Completes Silently</span></div>
    `;

    $('v100-bp-grid').innerHTML = BLUEPRINTS.map((bp) => {
      const done = v.completedBlueprints.includes(bp.id);
      const isAct = v.activeBlueprintId === bp.id && !done;
      const tgts = bp.targets(s, B);
      return `
        <div class="v100-bp-card ${done ? 'completed' : isAct ? 'active' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(bp.focus)}</span>
            <span class="badge mono ${done ? 'badge-emerald' : isAct ? 'badge-saffron' : 'badge-neutral'}">${done ? 'COMPLETED ✓' : isAct ? 'ACTIVE PLAN' : 'STANDBY'}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(bp.name)}</strong>
          <span class="small-muted" style="color:#a7f3d0;">${B.esc(bp.rewardTxt)}</span>
          <div class="meter-group">
            ${tgts.map((t) => {
              const pct = Math.min(100, Math.round((t.cur / Math.max(0.001, t.req)) * 100));
              return `
                <div class="meter-row"><span>${B.esc(t.label)}</span><span class="mono">${B.esc(t.fmt(t.cur))} (${pct}%)</span></div>
                <div class="progress-track"><div class="progress-fill ${pct >= 100 ? 'fill-emerald' : 'fill-blue'}" style="width:${pct}%"></div></div>
              `;
            }).join('')}
          </div>
          <button type="button" class="${isAct ? 'btn-ghost' : 'btn-primary'}" style="margin-top:auto;" data-pick-bp="${bp.id}" ${done || isAct ? 'disabled' : ''}>
            ${done ? 'PERMANENT BUFF ACTIVE ✓' : isAct ? 'CURRENTLY TRACKING' : 'SET AS ACTIVE 5-YEAR PLAN'}
          </button>
        </div>
      `;
    }).join('');

    $('v100-bp-grid').querySelectorAll('[data-pick-bp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        v.activeBlueprintId = btn.dataset.pickBp;
        B.AudioEngine.click();
        B.autoSave();
        renderBlueprints(s, v, B);
      });
    });
  }

  function renderLegacy(s, v, B) {
    const sc = evaluateApexScorecard(s, B);
    $('v100-leg-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">HISTORICAL TITLE</span><span class="metric-val mono val-good" style="font-size:13.5px;">${B.esc(sc.title)}</span><span class="metric-sub">Dynamic Assessment</span></div>
      <div class="metric-box"><span class="metric-label">LEGACY SCORE</span><span class="metric-val mono">${sc.legacyScore} / 1000</span><span class="metric-sub">Term ${s.term} · Month ${s.month}</span></div>
      <div class="metric-box"><span class="metric-label">MILESTONES RECORDED</span><span class="metric-val mono">${s.milestones.length}</span><span class="metric-sub">Ready for .MD Export</span></div>
    `;
    $('v100-bio-preview').textContent = buildBiographyMarkdown(s, B);
  }

  /* ------------------ DOCK BUTTON & HORIZONTAL WHEEL GLIDE -------------- */
  function dockV100ButtonAndGlide() {
    const dock = $('exec-command-dock');
    const slots = $('exec-dock-slots');
    const btn = $('btn-v100-apex');

    if (slots && btn && btn.parentElement !== slots) {
      if (!btn.querySelector('.dock-key-hint')) {
        const badge = document.createElement('span');
        badge.className = 'dock-key-hint mono';
        badge.textContent = 'F';
        btn.appendChild(badge);
      }
      slots.insertBefore(btn, slots.firstChild);
    }

    if (dock && !dock.dataset.wheelBound) {
      dock.dataset.wheelBound = '1';
      dock.addEventListener('wheel', (ev) => {
        if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
          dock.scrollLeft += ev.deltaY;
          ev.preventDefault();
        }
      }, { passive: false });
    }
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV100ButtonAndGlide();

    if ($('btn-v100-apex')) $('btn-v100-apex').addEventListener('click', () => openV100Modal('scorecard'));
    if ($('btn-close-v100')) $('btn-close-v100').addEventListener('click', () => $('modal-v100').classList.add('hidden'));
    if ($('btn-v100-export-bio')) $('btn-v100-export-bio').addEventListener('click', exportBiographyFile);

    if ($('btn-v100-copy-bio')) {
      $('btn-v100-copy-bio').addEventListener('click', () => {
        const md = buildBiographyMarkdown(B.getState(), B);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(md).then(() => B.showToast('Copied Premiership Biography to clipboard!', 'success')).catch(() => {});
        }
      });
    }

    document.querySelectorAll('#v100-tabs [data-v100-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV100Tab(b.dataset.v100Tab));
    });

    if ($('btn-deliver-redfort')) {
      $('btn-deliver-redfort').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV100State(s);
        if (v.redFortCooldown > 0 || selectedRfPillars.size !== 3) return;
        const chosen = RF_PILLARS.filter((p) => selectedRfPillars.has(p.id));
        const tone = RF_TONES.find((t) => t.id === selectedRfTone) || RF_TONES[0];
        chosen.forEach((p) => p.apply(s));
        tone.apply(s);
        v.speechesDelivered += 1;
        v.lastSpeechDate = B.formatDate(s.month);
        v.redFortCooldown = 12;
        v.mandateMonthsLeft = 12;
        B.clampAllState();
        B.addTicker(s, `RED FORT ADDRESS: PM delivers landmark speech (${chosen.map((c) => c.label.split(' ')[0]).join(', ')}) — 12-Month National Mandate active!`);
        B.addMilestone(s, `Delivered Red Fort Address (${tone.label}).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderRedFort(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'f') openV100Modal('scorecard');
      else if (ev.key === 'Escape' && $('modal-v100')) $('modal-v100').classList.add('hidden');
    });

    window.openRaisinaApex = openV100Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV100State(B.getState());
    if ($('modal-v100') && !$('modal-v100').classList.contains('hidden')) {
      renderV100Content();
    }
  }

  window.RaisinaFeaturesV100 = { onInit, onPassiveTick, onRender };
})();