/* ==========================================================================
   RAISINA COMMAND v18.5 — MODULE #41
   1. Autonomous 6-Zone Chief Ministers & Cooperative Federalism AI
   2. Dalal Street FII vs. DII Market Sentiment Neural Oscillator
   3. Live 5-Round AI PM vs. Opposition AI Televised Election Debate Arena
   4. 41-Module AI Ecosystem & Release Snapshot Inspector
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 6 REGIONAL CHIEF MINISTER AI BLOCS --------------- */
  const CM_BLOCS_BASE = [
    { id: 'cm_north', name: 'Northern Heartland CMs',   states: 'UP · MP · RJ · HR · DL', seats: 151, align: 68, focus: 'Expressways, MSP & Youth Jobs',     lastAct: 'Evaluating central infra capex & rural power rollout.' },
    { id: 'cm_west',  name: 'Western Industrial CMs',   states: 'MH · GJ · GA',           seats: 76,  align: 70, focus: 'FDI, Bullet Rail & Ports',          lastAct: 'Pitching global semiconductor & EV battery fabs.' },
    { id: 'cm_south', name: 'Southern Tech-Fiscal CMs', states: 'TN · KA · AP · TG · KL', seats: 129, align: 56, focus: '16th FC Tax Devolution & AI Hubs',  lastAct: 'Pressing North Block for higher vertical tax share.' },
    { id: 'cm_east',  name: 'Eastern Growth CMs',       states: 'WB · BR · OD · JH · CG', seats: 128, align: 58, focus: 'Flood Relief, Mining & Welfare',    lastAct: 'Seeking special eastern corridor & coal royalty grants.' },
    { id: 'cm_ne',    name: 'Northeast Frontier CMs',   states: 'AS · AR · MN · ML · TR', seats: 25,  align: 72, focus: 'Act East Rail & Border Stability',  lastAct: 'Coordinating Vibrant Villages & border road links.' },
    { id: 'cm_himal', name: 'Himalayan Border CMs',     states: 'JK · UK · HP · LA · PB', seats: 28,  align: 64, focus: 'Tourism, Hydro & LAC Logistics',    lastAct: 'Expanding clean hydro & tunnel connectivity.' }
  ];

  let activeV185Tab = 'cmai';

  function ensureV185State(s) {
    if (!s.v185) {
      s.v185 = {
        cmBlocs: CM_BLOCS_BASE.map((c) => ({ ...c })),
        cmLog: [],
        market: {
          fiiSentiment: 66,
          diiSentiment: 74,
          regime: 'BULLISH',
          summitsHosted: 0
        },
        debatesHeld: 0,
        debatesWon: 0,
        lastDebate: null
      };
    }
    return s.v185;
  }

  function regimeFor(avg) {
    if (avg >= 80) return 'EUPHORIA';
    if (avg >= 62) return 'BULLISH';
    if (avg >= 44) return 'CAUTIOUS';
    return 'RISK-OFF';
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV185State(s);
    const isAiPm = Boolean(s.v160 && s.v160.mode === 'auto');
    const devPct = s.v145 ? s.v145.devolutionPct : 41;

    // 1. 6-Zone Federal Chief Ministers AI Drift & Autonomous State Actions
    let alignedCount = 0;
    let frictionCount = 0;
    v.cmBlocs.forEach((c) => {
      let drift = (devPct - 41) * 0.45 + (s.budget.infra - 21) * 0.08 - Math.max(0, s.economy.inflation - 5.6) * 0.35;
      if (c.id === 'cm_south') drift += (devPct - 41) * 0.35 + (s.budget.science - 11) * 0.08;
      if (c.id === 'cm_east') drift += (s.budget.health - 17) * 0.08 + (s.budget.agri - 16) * 0.06;
      if (c.id === 'cm_west') drift += (23 - s.policy.corporateTax) * 0.12;
      if (c.id === 'cm_ne' || c.id === 'cm_himal') drift += (s.budget.defence - 17) * 0.06;
      c.align = Math.round(clamp(c.align + drift * 0.25 + B.rnd(-0.8, 0.9), 20, 99));
      if (c.align >= 72) alignedCount++;
      if (c.align < 45) frictionCount++;
    });

    if (alignedCount >= 3) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      s.economy.forex = clamp(s.economy.forex + 0.7, 140, 1400);
    }
    if (frictionCount > 0) {
      s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - frictionCount * 0.35, 10, 100);
    }

    // Quarterly CM AI Event (Zero Popups)
    if (s.month >= 2 && s.month % 4 === 2) {
      const sorted = [...v.cmBlocs].sort((a, b) => a.align - b.align);
      const low = sorted[0];
      const high = sorted[sorted.length - 1];
      const dateStr = B.formatDate(s.month);

      if (low && low.align < 48) {
        let msg = `${low.name} AI convened Fiscal Grievance Conclave over ${low.focus} (-2.5% Coalition).`;
        s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 2.5, 10, 100);
        if (isAiPm && s.parliament.politicalCapital >= 6) {
          s.parliament.politicalCapital -= 4;
          low.align = Math.round(clamp(low.align + 11, 20, 99));
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 3.5, 10, 100);
          msg += ' AI PM immediately brokered Cooperative Federalism Grant (+11% alignment).';
        }
        low.lastAct = msg;
        v.cmLog.unshift({ date: dateStr, sev: 'warn', bloc: low.name, msg });
      } else if (high && high.align >= 72) {
        v.market.summitsHosted += 1;
        s.economy.forex = clamp(s.economy.forex + 4.5, 140, 1400);
        s.demographics.business = clamp(s.demographics.business + 1.5, 5, 95);
        const msg = `${high.name} AI hosted Global Investors Summit (+$4.5B Forex, +1.5 Business).`;
        high.lastAct = msg;
        v.cmLog.unshift({ date: dateStr, sev: 'good', bloc: high.name, msg });
      }
      if (v.cmLog.length > 25) v.cmLog.pop();
    }

    // 2. Dalal Street FII vs. DII Market Sentiment AI
    const m = v.market;
    const avgExtP = s.v170 && Array.isArray(s.v170.rivals)
      ? s.v170.rivals.reduce((a, r) => a + r.pressure, 0) / s.v170.rivals.length
      : 40;
    const cgtAdj = s.v125 ? (s.v125.cgtStance === 'investor' ? 6 : s.v125.cgtStance === 'revenue' ? -5 : 0) : 0;

    const tgtFii = clamp(
      58 + (s.economy.gdpGrowth - 6.0) * 6.5 - Math.max(0, s.economy.deficit - 4.8) * 7.5 - Math.max(0, avgExtP - 45) * 0.45 + cgtAdj,
      18, 98
    );
    const sipBoost = s.v125 ? Math.min(14, (s.v125.monthlySipKCr - 20) * 0.25) : 4;
    const tgtDii = clamp(
      62 + (s.economy.gdpGrowth - 5.5) * 4.5 - Math.max(0, s.economy.inflation - 5.5) * 5.0 + sipBoost + (s.demographics.business - 55) * 0.25,
      25, 99
    );

    m.fiiSentiment = Math.round(clamp(m.fiiSentiment + (tgtFii - m.fiiSentiment) * 0.22 + B.rnd(-1.8, 1.8), 18, 98));
    m.diiSentiment = Math.round(clamp(m.diiSentiment + (tgtDii - m.diiSentiment) * 0.20 + B.rnd(-1.2, 1.2), 25, 99));
    const avgSent = (m.fiiSentiment + m.diiSentiment) / 2;
    m.regime = regimeFor(avgSent);

    if (avgSent >= 72) {
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
      if (s.v14) s.v14.sensex = Math.round(clamp(s.v14.sensex * 1.0035, 42000, 320000));
    } else if (avgSent < 44) {
      s.economy.forex = clamp(s.economy.forex - 1.2, 140, 1400);
      if (s.v14) s.v14.sensex = Math.round(clamp(s.v14.sensex * 0.996, 42000, 320000));
    }
  }

  /* ---------------- 3. LIVE 5-ROUND AI PM VS OPPOSITION DEBATE ---------- */
  function runNationalDebate(s, v, B) {
    if (s.actionCooldowns.v185_debate > 0) return null;
    const e = s.economy;
    const sec = Math.round(B.getSecurityIndex(s));
    const oppUnity = s.v180 ? s.v180.oppUnity : 54;
    const avgCm = Math.round(v.cmBlocs.reduce((a, c) => a + c.align, 0) / v.cmBlocs.length);
    const basMods = s.v140 && s.v140.bas ? s.v140.bas.modulesBuilt : 1;
    const aiLabel = s.v160 && s.v160.mode === 'auto' ? `AI PM (${s.v160.persona.toUpperCase()})` : 'Prime Minister';

    const roundsSpec = [
      {
        topic: 'Round 1 — GDP Growth, Factories & Jobs',
        pmScore: clamp(50 + (e.gdpGrowth - 5.5) * 11 - Math.max(0, e.unemployment - 5.8) * 6, 20, 98),
        oppScore: clamp(46 + oppUnity * 0.25 + Math.max(0, e.unemployment - 5.5) * 7, 20, 95),
        pmLine: `“${aiLabel} cited $${e.gdp.toFixed(2)}T GDP growing at ${e.gdpGrowth.toFixed(1)}% with $${Math.round(e.forex)}B in Forex reserves.”`,
        oppLine: `“Opposition AI pressed on ${e.unemployment.toFixed(1)}% unemployment and MSME credit costs.”`
      },
      {
        topic: 'Round 2 — Kitchen CPI, GST & Household Budgets',
        pmScore: clamp(82 - Math.max(0, e.inflation - 4.0) * 12 + (18 - s.policy.gst) * 2.5, 20, 98),
        oppScore: clamp(42 + Math.max(0, e.inflation - 4.2) * 11 + oppUnity * 0.22, 20, 95),
        pmLine: `“${aiLabel} highlighted ${e.inflation.toFixed(1)}% CPI containment, ${s.policy.gst}% GST, and FCI grain buffers.”`,
        oppLine: `“Opposition AI spotlighted urban living costs and fiscal deficit at ${e.deficit.toFixed(1)}%.”`
      },
      {
        topic: 'Round 3 — Border Deterrence & Indigenous Arsenal',
        pmScore: clamp(sec * 0.68 + s.defence.indigenousRatio * 0.34, 25, 98),
        oppScore: clamp(40 + Math.max(s.defence.sectors.northern_border.tension, s.defence.sectors.western_border.tension) * 0.45, 20, 92),
        pmLine: `“${aiLabel} underscored ${sec}/100 Security Index and ${Math.round(s.defence.indigenousRatio)}% Make-in-India defence share.”`,
        oppLine: `“Opposition AI questioned frontier tension along Northern & Western borders.”`
      },
      {
        topic: 'Round 4 — Cooperative Federalism & Regional States',
        pmScore: clamp(avgCm * 0.65 + s.parliament.coalitionStability * 0.35, 25, 98),
        oppScore: clamp(44 + oppUnity * 0.35 + Math.max(0, 65 - avgCm) * 0.55, 20, 95),
        pmLine: `“${aiLabel} pointed to ${avgCm}% regional CM alignment and active infrastructure corridors across all 6 zones.”`,
        oppLine: `“Opposition AI demanded higher unconditional state grants and federal autonomy.”`
      },
      {
        topic: 'Round 5 — Viksit Bharat 2047, Space & Quantum Future',
        pmScore: clamp(54 + s.diplomacy.influence * 0.32 + basMods * 3.5 + (s.home.cyber - 60) * 0.35, 25, 99),
        oppScore: clamp(46 + oppUnity * 0.28 + Math.max(0, 62 - s.demographics.youth) * 0.5, 20, 94),
        pmLine: `“${aiLabel} showcased ${basMods}/5 Bharatiya Antariksh Station modules, DPI 2.0, and ${Math.round(s.diplomacy.influence)}/100 global clout.”`,
        oppLine: `“Opposition AI argued social equity must keep pace with deep-tech ambition.”`
      }
    ];

    let pmWins = 0;
    const rounds = roundsSpec.map((r) => {
      const pm = Math.round(clamp(r.pmScore + B.rnd(-3, 3), 18, 99));
      const opp = Math.round(clamp(r.oppScore + B.rnd(-3, 3), 18, 99));
      const winner = pm >= opp ? 'PM' : 'OPP';
      if (winner === 'PM') pmWins++;
      return { topic: r.topic, pm, opp, winner, pmLine: r.pmLine, oppLine: r.oppLine };
    });

    const netWins = pmWins - (5 - pmWins);
    const swingPts = Number((netWins * 1.4).toFixed(1));
    const seatSwing = Math.round(netWins * 4);

    s.demographics.urban = clamp(s.demographics.urban + swingPts, 5, 95);
    s.demographics.youth = clamp(s.demographics.youth + swingPts, 5, 95);
    s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + netWins * 1.5, 10, 100);
    s.parliament.seats = Math.round(clamp(s.parliament.seats + seatSwing, 120, 440));
    if (s.v180) s.v180.oppUnity = Math.round(clamp(s.v180.oppUnity - netWins * 2.5, 22, 94));

    v.debatesHeld += 1;
    if (pmWins >= 3) v.debatesWon += 1;
    v.lastDebate = {
      date: B.formatDate(s.month),
      pmWins,
      oppWins: 5 - pmWins,
      swingPts,
      seatSwing,
      rounds
    };
    s.actionCooldowns.v185_debate = 6;

    B.clampAllState();
    B.addTicker(s, `NATIONAL DEBATE VERDICT: ${aiLabel} ${pmWins >= 3 ? 'WINS' : 'TRAILS'} ${pmWins}–${5 - pmWins} (${seatSwing >= 0 ? '+' : ''}${seatSwing} projected seats)!`);
    return v.lastDebate;
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV185Modal(tab = 'cmai') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV185Tab(tab);
    $('modal-v185').classList.remove('hidden');
  }

  function switchV185Tab(tab) {
    activeV185Tab = tab;
    document.querySelectorAll('#v185-tabs [data-v185-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v185Tab === tab));
    ['cmai', 'mktai', 'debate', 'release'].forEach((k) => {
      const el = $(`v185-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV185Content();
  }

  function renderV185Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV185State(s);

    if (activeV185Tab === 'cmai') renderCmAi(s, v, B);
    if (activeV185Tab === 'mktai') renderMktAi(s, v, B);
    if (activeV185Tab === 'debate') renderDebate(s, v, B);
    if (activeV185Tab === 'release') renderRelease(s, v, B);
  }

  function renderCmAi(s, v, B) {
    const avg = Math.round(v.cmBlocs.reduce((a, c) => a + c.align, 0) / v.cmBlocs.length);
    const alignedN = v.cmBlocs.filter((c) => c.align >= 72).length;
    const devPct = s.v145 ? s.v145.devolutionPct : 41;

    $('v185-cm-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">FEDERAL CM ALIGNMENT</span><span class="metric-val mono ${avg >= 66 ? 'val-good' : avg < 48 ? 'val-danger' : 'val-warn'}">${avg}%</span><span class="metric-sub">${alignedN} / 6 Zones in Summit Mode</span></div>
      <div class="metric-box"><span class="metric-label">STATE INVESTOR SUMMITS</span><span class="metric-val mono val-good">${v.market.summitsHosted}</span><span class="metric-sub">Autonomous FDI Drivers</span></div>
      <div class="metric-box"><span class="metric-label">16TH FC DEVOLUTION</span><span class="metric-val mono">${devPct}%</span><span class="metric-sub">Coalition: ${Math.round(s.parliament.coalitionStability)}%</span></div>
    `;

    $('v185-cm-grid').innerHTML = v.cmBlocs.map((c) => {
      const cd = s.actionCooldowns['cmai_' + c.id] || 0;
      const cls = c.align >= 72 ? 'aligned' : c.align < 45 ? 'friction' : '';
      return `
        <div class="v185-cm-card ${cls}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${c.seats} SEATS</span>
            <span class="badge mono ${c.align >= 72 ? 'badge-emerald' : c.align < 45 ? 'badge-crimson' : 'badge-saffron'}">${c.align}% ALIGN</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(c.name)}</strong>
          <span class="small-muted mono" style="font-size:10px;">${B.esc(c.states)}</span>
          <span class="small-muted">Focus: <strong>${B.esc(c.focus)}</strong></span>
          <div class="progress-track"><div class="progress-fill ${c.align >= 72 ? 'fill-emerald' : c.align < 45 ? 'fill-crimson' : 'fill-saffron'}" style="width:${c.align}%"></div></div>
          <div class="corp-actions-row" style="margin-top:auto;">
            <button type="button" class="btn-secondary" data-cm-act="${c.id}:grant" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'SPECIAL GRANT (+12%)'}</button>
            <button type="button" class="btn-ghost" data-cm-act="${c.id}:summit" ${cd > 0 ? 'disabled' : ''}>JOINT SUMMIT (-3 PC)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v185-cm-grid').querySelectorAll('[data-cm-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cid, kind] = btn.dataset.cmAct.split(':');
        const c = v.cmBlocs.find((x) => x.id === cid);
        if (!c) return;
        if (kind === 'grant') {
          c.align = Math.round(clamp(c.align + 12, 20, 99));
          s.economy.deficit += 0.14;
          s.parliament.coalitionStability += 3;
        } else {
          if (s.parliament.politicalCapital < 3) return B.showToast('Need 3 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 3;
          c.align = Math.round(clamp(c.align + 9, 20, 99));
          s.economy.forex += 5;
          s.demographics.business += 2;
          v.market.summitsHosted += 1;
        }
        s.actionCooldowns['cmai_' + cid] = 3;
        B.clampAllState();
        B.addTicker(s, `INTER-STATE COUNCIL: Boosted ${c.name} alignment to ${c.align}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCmAi(s, v, B);
      });
    });

    $('v185-cm-count').textContent = `${v.cmLog.length} DISPATCHES`;
    $('v185-cm-log').innerHTML = v.cmLog.length
      ? v.cmLog.map((l) => `
          <div class="alert-item ${l.sev === 'warn' ? 'sev-warn' : 'sev-good'}">
            <div class="item-top-row"><span class="item-title">${B.esc(l.bloc)}</span><span class="item-meta mono">${B.esc(l.date)}</span></div>
            <span class="item-body mono">${B.esc(l.msg)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">Inter-State Council monitoring all 6 regional CM blocs automatically.</span></div>';
  }

  function renderMktAi(s, v, B) {
    const m = v.market;
    const avg = Math.round((m.fiiSentiment + m.diiSentiment) / 2);
    const sensex = s.v14 ? s.v14.sensex.toLocaleString('en-IN') : '82,400';

    $('v185-mkt-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">MARKET AI REGIME</span><span class="metric-val mono ${avg >= 62 ? 'val-good' : avg < 44 ? 'val-danger' : 'val-warn'}">${m.regime}</span><span class="metric-sub">Composite Sentiment: ${avg}/100</span></div>
      <div class="metric-box"><span class="metric-label">FII / DII CONFIDENCE</span><span class="metric-val mono">${m.fiiSentiment}% · ${m.diiSentiment}%</span><span class="metric-sub">Foreign vs. Domestic SIP Flows</span></div>
      <div class="metric-box"><span class="metric-label">BSE SENSEX / FOREX</span><span class="metric-val mono val-good">${sensex} · $${Math.round(s.economy.forex)}B</span><span class="metric-sub">Live Capital Pulse</span></div>
    `;

    const mb = $('v185-mkt-badge');
    mb.textContent = m.regime;
    mb.className = `badge mono ${avg >= 62 ? 'badge-emerald' : avg < 44 ? 'badge-crimson' : 'badge-saffron'}`;

    $('v185-mkt-meters').innerHTML = `
      <div class="meter-row"><span>Global FII Risk Appetite (Wall St / Tokyo / London)</span><span class="mono">${m.fiiSentiment}%</span></div>
      <div class="progress-track"><div class="progress-fill ${m.fiiSentiment >= 65 ? 'fill-emerald' : m.fiiSentiment < 45 ? 'fill-crimson' : 'fill-saffron'}" style="width:${m.fiiSentiment}%"></div></div>
      <div class="meter-row"><span>Domestic DII &amp; Retail SIP Anchor</span><span class="mono">${m.diiSentiment}%</span></div>
      <div class="progress-track"><div class="progress-fill ${m.diiSentiment >= 65 ? 'fill-blue' : 'fill-saffron'}" style="width:${m.diiSentiment}%"></div></div>
    `;

    const acts = [
      { id: 'mk_rbi', title: 'RBI Governor Dovish Forward Guidance', sub: '+9 FII, +7 DII, +3 Business, +1.5% Sensex · -4 PC', pc: 4, run: () => { m.fiiSentiment = Math.round(clamp(m.fiiSentiment + 9, 18, 98)); m.diiSentiment = Math.round(clamp(m.diiSentiment + 7, 25, 99)); s.demographics.business += 3; if (s.v14) s.v14.sensex = Math.round(s.v14.sensex * 1.015); } },
      { id: 'mk_fii', title: 'Global Sovereign Wealth Fund Roadshow', sub: '+12 FII, +$9B Forex, +2 Influence · -4 PC', pc: 4, run: () => { m.fiiSentiment = Math.round(clamp(m.fiiSentiment + 12, 18, 98)); s.economy.forex += 9; s.diplomacy.influence += 2; } },
      { id: 'mk_dii', title: 'Expand EPFO & NPS Domestic Equity Cap (+3%)', sub: '+11 DII, +₹4K Cr Monthly SIPs, +2 Urban · -3 PC', pc: 3, run: () => { m.diiSentiment = Math.round(clamp(m.diiSentiment + 11, 25, 99)); s.demographics.urban += 2; if (s.v125) s.v125.monthlySipKCr = Number((s.v125.monthlySipKCr + 4).toFixed(1)); } }
    ];

    $('v185-mkt-actions').innerHTML = acts.map((a) => {
      const cd = s.actionCooldowns['v185mk_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-mktai-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : `-${a.pc} PC`}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v185-mkt-actions').querySelectorAll('[data-mktai-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = acts.find((x) => x.id === btn.dataset.mktaiAct);
        if (!act) return;
        if (s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= act.pc;
        act.run();
        m.regime = regimeFor((m.fiiSentiment + m.diiSentiment) / 2);
        s.actionCooldowns['v185mk_' + act.id] = 4;
        B.clampAllState();
        B.addTicker(s, `DALAL STREET AI: Executed "${act.title}" — Market Regime now ${m.regime}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderMktAi(s, v, B);
      });
    });
  }

  function renderDebate(s, v, B) {
    const cd = s.actionCooldowns.v185_debate || 0;
    const ld = v.lastDebate;

    $('v185-deb-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">DEBATE RECORD</span><span class="metric-val mono val-good">${v.debatesWon}W – ${v.debatesHeld - v.debatesWon}L</span><span class="metric-sub">${v.debatesHeld} National Debates Staged</span></div>
      <div class="metric-box"><span class="metric-label">LAST DEBATE SWING</span><span class="metric-val mono">${ld ? `${ld.seatSwing >= 0 ? '+' : ''}${ld.seatSwing} Seats (${ld.pmWins}–${ld.oppWins})` : 'NONE YET'}</span><span class="metric-sub">${ld ? ld.date : 'Ready to Broadcast'}</span></div>
      <div class="metric-box"><span class="metric-label">NEXT BROADCAST WINDOW</span><span class="metric-val mono">${cd === 0 ? 'LIVE READY' : `${cd} MO`}</span><span class="metric-sub">6-Month Election Debate Cycle</span></div>
    `;

    const dBtn = $('btn-v185-run-debate');
    if (dBtn) {
      dBtn.disabled = cd > 0;
      dBtn.textContent = cd > 0 ? `DEBATE COOLDOWN (${cd} MO)` : 'STAGE 5-ROUND NATIONAL DEBATE ▶';
    }

    const stage = $('v185-deb-stage');
    if (!ld) {
      stage.innerHTML = '<div class="alert-item sev-good"><span class="item-body">No televised national debate staged yet. Click "STAGE 5-ROUND NATIONAL DEBATE" above to pit your administration’s live numbers against the Autonomous Opposition AI.</span></div>';
      return;
    }

    stage.innerHTML = ld.rounds.map((r) => `
      <div class="v185-round-card ${r.winner === 'PM' ? 'pm-win' : 'opp-win'}">
        <div class="item-top-row">
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(r.topic)}</strong>
          <span class="badge mono ${r.winner === 'PM' ? 'badge-emerald' : 'badge-crimson'}">${r.winner === 'PM' ? 'PM WINS' : 'OPP WINS'} (${r.pm} vs ${r.opp})</span>
        </div>
        <span class="small-muted">${B.esc(r.pmLine)}</span>
        <span class="small-muted">${B.esc(r.oppLine)}</span>
      </div>
    `).join('');
  }

  function renderRelease(s, v, B) {
    const checks = [
      ['Core Supervisor (v15.0)', Boolean(window.RaisinaCore && window.RaisinaCoreV150)],
      ['Autonomous AI PM (v16.0)', Boolean(window.RaisinaAIPM)],
      ['4-Minister AI Council (v16.5)', Boolean(window.RaisinaAICabinetV165)],
      ['Foreign Leaders AI (v17.0)', Boolean(window.RaisinaAIGeoV170)],
      ['Opposition & 2047 AI (v18.0)', Boolean(window.RaisinaAIParlV180)],
      ['Federal & Market AI (v18.5)', Boolean(window.RaisinaAIFedV185)],
      ['543 Constituency DB', Array.isArray(window.RAISINA_CONSTITUENCIES_543) && window.RAISINA_CONSTITUENCIES_543.length === 543],
      ['Zero-Error Runtime Buffer', window.RaisinaCore ? window.RaisinaCore.getErrors().length === 0 : true]
    ];
    const okN = checks.filter((x) => x[1]).length;
    const kb = (JSON.stringify(s).length / 1024).toFixed(1);

    $('v185-rel-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ENGINE GENERATION</span><span class="metric-val mono val-good">v18.5 · 41 MODULES</span><span class="metric-sub">Full Multi-Agent AI Stack</span></div>
      <div class="metric-box"><span class="metric-label">AI ECOSYSTEM CHECKS</span><span class="metric-val mono val-good">${okN} / ${checks.length} GREEN</span><span class="metric-sub">Zero-Popup Verified</span></div>
      <div class="metric-box"><span class="metric-label">LIVE STATE FOOTPRINT</span><span class="metric-val mono">${kb} KB</span><span class="metric-sub">Portable Standalone Ready</span></div>
    `;

    $('v185-rel-checks').innerHTML = checks.map(([lbl, ok]) => `
      <div class="v120-audit-tile ${ok ? '' : 'miss'}">
        <span>${B.esc(lbl)}</span>
        <span class="badge mono ${ok ? 'badge-emerald' : 'badge-crimson'}">${ok ? 'ONLINE' : 'OFFLINE'}</span>
      </div>
    `).join('');
  }

  function exportTelemetrySnapshot() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const payload = {
      engine: 'RAISINA_COMMAND_v18.5_41_MODULES',
      exportedAt: new Date().toISOString(),
      telemetry: window.RaisinaCore ? window.RaisinaCore.getTelemetrySnapshot() : null,
      health: window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : null,
      aiMode: s.v160 ? s.v160.mode : 'off',
      aiPersona: s.v160 ? s.v160.persona : 'chanakya',
      federalBlocs: s.v185 ? s.v185.cmBlocs : [],
      marketAI: s.v185 ? s.v185.market : null
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_v185_SNAPSHOT_${B.formatDate(s.month).replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported 41-Module Sovereign AI Snapshot (.json)!', 'success');
  }

  function dockV185Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v185-fedai');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'F3';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV185Button();

    if ($('btn-v185-fedai')) $('btn-v185-fedai').addEventListener('click', () => openV185Modal('cmai'));
    if ($('btn-close-v185')) $('btn-close-v185').addEventListener('click', () => $('modal-v185').classList.add('hidden'));

    document.querySelectorAll('#v185-tabs [data-v185-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV185Tab(b.dataset.v185Tab));
    });

    if ($('btn-v185-run-debate')) {
      $('btn-v185-run-debate').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV185State(s);
        const res = runNationalDebate(s, v, B);
        if (!res) return;
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderDebate(s, v, B);
        B.showToast(`Debate complete: ${res.pmWins}–${res.oppWins} (${res.seatSwing >= 0 ? '+' : ''}${res.seatSwing} projected seats)!`, res.pmWins >= 3 ? 'success' : 'warn');
      });
    }

    if ($('btn-v185-export-snap')) $('btn-v185-export-snap').addEventListener('click', exportTelemetrySnapshot);

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F3') { ev.preventDefault(); openV185Modal('cmai'); }
      else if (ev.key === 'Escape' && $('modal-v185')) $('modal-v185').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV185State(B.getState());
    if ($('modal-v185') && !$('modal-v185').classList.contains('hidden')) {
      renderV185Content();
    }
  }

  window.RaisinaAIFedV185 = { onInit, onPassiveTick, onRender };
})();