/* ==========================================================================
   RAISINA COMMAND v18.0 — 40-MODULE LANDMARK
   1. Autonomous Leader of Opposition (LoP) & Alliance AI
   2. Lok Sabha Floor Warfare, Confidence Divisions & Session Productivity
   3. Dynamic AI Prime Minister Speech & Press Briefing Synthesizer
   4. Non-Destructive Multi-Decade Viksit 2047 Autonomous AI Simulator
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  let activeV180Tab = 'opp';
  let activeSpeechType = 'lok_sabha';
  let lastSpeechText = '';
  let lastCenturyRun = null;

  function ensureV180State(s) {
    if (!s.v180) {
      s.v180 = {
        oppUnity: 54,
        sessionProductivity: 78,
        posture: 'ISSUE BLITZ',
        targetIssue: 'Kitchen CPI & Jobs',
        lastOppMove: 'Monitoring Union Budget & regional voter mood.',
        floorTestsWon: 0,
        oppLog: [],
        floorHistory: []
      };
    }
    return s.v180;
  }

  function detectVulnerability(s) {
    const e = s.economy;
    const issues = [
      { key: 'cpi',   score: (e.inflation - 4.5) * 18, label: `Retail Inflation (${e.inflation.toFixed(1)}%)`, bloc: 'urban' },
      { key: 'jobs',  score: (e.unemployment - 5.2) * 16, label: `Youth Unemployment (${e.unemployment.toFixed(1)}%)`, bloc: 'youth' },
      { key: 'rural', score: (62 - s.demographics.rural) * 1.4, label: `Rural Farm Distress (${Math.round(s.demographics.rural)}%)`, bloc: 'rural' },
      { key: 'floor', score: (68 - s.parliament.coalitionStability) * 1.5, label: `Coalition Friction (${Math.round(s.parliament.coalitionStability)}%)`, bloc: 'urban' },
      { key: 'debt',  score: (e.debt - 82) * 3.0, label: `Sovereign Debt (${e.debt.toFixed(1)}%)`, bloc: 'business' }
    ].sort((a, b) => b.score - a.score);
    return issues[0];
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV180State(s);
    const app = B.getApproval(s);
    const vuln = detectVulnerability(s);

    v.targetIssue = vuln.label;

    // Opposition Unity drifts dynamically with government vulnerability
    const unityDrift = (56 - app) * 0.14 + Math.max(0, s.economy.inflation - 5.5) * 0.55 - (s.parliament.seats - 272) * 0.012;
    v.oppUnity = Math.round(clamp(v.oppUnity + unityDrift, 22, 94));

    // Posture selection
    if (s.parliament.seats < 280 || s.parliament.coalitionStability < 52) v.posture = 'FLOOR CHALLENGE';
    else if (v.oppUnity >= 68 && vuln.score >= 22) v.posture = 'BHARAT YATRA';
    else if (v.oppUnity >= 58) v.posture = 'PARLIAMENT DISRUPTION';
    else v.posture = 'ISSUE BLITZ';

    // Session productivity responds to opposition posture & coalition stability
    const prodTgt = clamp(92 - v.oppUnity * 0.34 + (s.parliament.coalitionStability - 60) * 0.25, 34, 98);
    v.sessionProductivity = Math.round(clamp(v.sessionProductivity + (prodTgt - v.sessionProductivity) * 0.2, 34, 98));

    // Every 4 months, Opposition Leader AI launches an autonomous campaign/floor maneuver
    if (s.month >= 3 && s.month % 4 === 0) {
      const isAiPm = Boolean(s.v160 && s.v160.mode === 'auto');
      const dateStr = B.formatDate(s.month);
      let msg = '';

      if (v.posture === 'FLOOR CHALLENGE') {
        const margin = s.parliament.seats - 272;
        if (margin >= 0 && s.parliament.coalitionStability >= 42) {
          v.floorTestsWon += 1;
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 4, 10, 100);
          msg = `Opposition AI tabled a No-Confidence Motion — Government defeated it ${s.parliament.seats}–${543 - s.parliament.seats} on the floor!`;
          v.floorHistory.unshift({ date: dateStr, motion: 'No-Confidence Motion', result: `DEFEATED (${s.parliament.seats} Ayes)` });
        } else {
          s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 4, 10, 100);
          msg = `Opposition AI forced a tense Lok Sabha adjournment over ${v.targetIssue} (-4% Coalition Stability).`;
          v.floorHistory.unshift({ date: dateStr, motion: 'Adjournment Censure', result: 'FLOOR PRESSURE' });
        }
        if (v.floorHistory.length > 25) v.floorHistory.pop();
      } else if (v.posture === 'BHARAT YATRA') {
        s.demographics[vuln.bloc] = clamp(s.demographics[vuln.bloc] - 2.2, 5, 95);
        if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum + 3.5, 8, 95);
        msg = `Opposition AI launched cross-state Bharat Yatra spotlighting ${v.targetIssue} (-2.2% ${vuln.bloc} voters).`;
        if (isAiPm && s.parliament.politicalCapital >= 5) {
          s.parliament.politicalCapital -= 4;
          s.demographics[vuln.bloc] = clamp(s.demographics[vuln.bloc] + 2.8, 5, 95);
          v.oppUnity = Math.round(clamp(v.oppUnity - 5, 22, 94));
          msg += ' Autonomous AI PM countered with targeted town-hall blitz (+2.8% recovery).';
        }
      } else if (v.posture === 'PARLIAMENT DISRUPTION') {
        v.sessionProductivity = Math.round(clamp(v.sessionProductivity - 6, 34, 98));
        s.parliament.politicalCapital = clamp(s.parliament.politicalCapital - 2, 0, 100);
        msg = `Opposition AI staged Sansad walkout demanding JPC inquiry on ${v.targetIssue} (-6% Session Productivity).`;
      } else {
        if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum + 1.8, 8, 95);
        msg = `Opposition AI released Shadow White Paper attacking ${v.targetIssue}.`;
      }

      v.lastOppMove = msg;
      v.oppLog.unshift({ date: dateStr, posture: v.posture, msg });
      if (v.oppLog.length > 30) v.oppLog.pop();
      B.addTicker(s, `OPPOSITION AI [${v.posture}]: ${msg}`);
    }
  }

  /* ---------------- 3. DYNAMIC AI PM SPEECH SYNTHESIZER ----------------- */
  function synthesizeSpeech(s, v, type, B) {
    const e = s.economy;
    const app = B.getApproval(s).toFixed(1);
    const sec = Math.round(B.getSecurityIndex(s));
    const dateStr = B.formatDate(s.month);
    const aiName = s.v160 && s.v160.mode === 'auto' ? `AI Prime Minister (${s.v160.persona.toUpperCase()})` : 'Prime Minister of India';
    const recentForeign = s.v170 && s.v170.wire && s.v170.wire[0] ? s.v170.wire[0].msg : 'Our global partnerships remain anchored in strategic autonomy.';
    const basMods = s.v140 && s.v140.bas ? s.v140.bas.modulesBuilt : 1;
    const creditLbl = s.v110 ? (s.v110.ratingCredibility >= 12 ? 'A- / Investment Apex' : 'BBB+ Positive') : 'Investment Grade';

    if (type === 'lok_sabha') {
      return [
        `OFFICIAL TRANSCRIPT — LOK SABHA FLOOR REBUTTAL (${dateStr})`,
        `Speaker: ${aiName} | Session Productivity: ${v.sessionProductivity}% | House Strength: ${s.parliament.seats}/543`,
        `“Honourable Speaker Sir, the Leader of the Opposition has centred today's debate on ${v.targetIssue}. Let us place verified national numbers before this August House rather than slogans.”`,
        `“India's economy has expanded to $${e.gdp.toFixed(2)} trillion growing at ${e.gdpGrowth.toFixed(1)}% real GDP, backed by $${Math.round(e.forex)} billion in sovereign Forex reserves and a Fiscal Deficit managed at ${e.deficit.toFixed(1)}%. Retail inflation stands at ${e.inflation.toFixed(1)}%, and our Cabinet has already passed ${s.parliament.passedBills.length} Acts to modernize industry and welfare.”`,
        `“On national security, our integrated Deterrence Index stands at ${sec}/100 with ${Math.round(s.defence.indigenousRatio)}% indigenous defence production. Our ${s.parliament.seats}-MP mandate reflects ${app}% public trust across citizens. We welcome constructive debate in Select Committees, and we remain committed to delivering Viksit Bharat 2047.”`
      ];
    }
    if (type === 'press') {
      return [
        `PMO QUARTERLY NATIONAL PRESS BRIEFING — SOUTH BLOCK (${dateStr})`,
        `Briefing By: ${aiName} | Sovereign Credit Standing: ${creditLbl}`,
        `Q1 (Macro & Inflation): With GDP at $${e.gdp.toFixed(2)}T and CPI at ${e.inflation.toFixed(1)}%, what is North Block's priority?\nA: Our priority is disciplined growth — keeping RBI Repo at ${s.rbiRate.toFixed(2)}%, protecting household purchasing power, and compounding Infrastructure Capex (${s.budget.infra}% of Union Budget) alongside ${basMods}/5 Bharatiya Antariksh Station orbital modules.`,
        `Q2 (Opposition & Coalition): Opposition Unity stands at ${v.oppUnity}% with a "${v.posture}" stance. How stable is the alliance?\nA: Coalition stability holds at ${Math.round(s.parliament.coalitionStability)}% with ${s.parliament.seats} Lok Sabha seats. Every regional partner is consulted on infrastructure and 16th Finance Commission devolution.`,
        `Q3 (Global Flashpoints): Any comment on recent foreign capital moves?\nA: ${recentForeign} India engages every major pole with confidence, backed by $${Math.round(e.forex)}B in reserves and ${Math.round(s.diplomacy.autonomy)}/100 Strategic Autonomy.`
      ];
    }
    return [
      `GLOBAL SUMMIT KEYNOTE ADDRESS — VISHWAMITRA DOCTRINE (${dateStr})`,
      `Delivered By: ${aiName} | Global Influence: ${Math.round(s.diplomacy.influence)}/100 | Autonomy: ${Math.round(s.diplomacy.autonomy)}/100`,
      `“Excellencies, in an era of supply-chain fragmentation and geopolitical friction, the Republic of India stands as a stabilizing democratic anchor — a $${e.gdp.toFixed(2)} trillion growth engine growing at ${e.gdpGrowth.toFixed(1)}%.”`,
      `“Through Digital Public Infrastructure (DPI 2.0), Green Hydrogen, Quantum Science, and clean energy corridors, India is offering open-source prosperity to the Global South while safeguarding free and open Indo-Pacific sea lanes.”`,
      `“Whether in orbit with ${basMods}/5 Bharatiya Antariksh Station modules or across global trade corridors, India's rise is peaceful, resilient, and sovereign. Vasudhaiva Kutumbakam — One Earth, One Family, One Future.”`
    ];
  }

  /* ---------------- 4. MULTI-DECADE VIKSIT 2047 AI SIMULATOR ------------ */
  function runCenturySim(months, label) {
    const B = window.RaisinaBridge;
    if (!B) return;
    B.setSpeed(0);
    const origSnap = JSON.stringify(B.getState());
    const t0 = performance.now();
    const checkpoints = [];
    let summary = null;

    window.__RAISINA_HEADLESS = true;
    try {
      const s0 = B.getState();
      if (!s0.v160) s0.v160 = { mode: 'auto', persona: 'chanakya', maxActionsPerMonth: 2, deficitCap: 5.6, autoMacro: true, autoInbox: true, decisionsTaken: 0, inboxResolved: 0, log: [] };
      const activePersona = s0.v160.persona || 'chanakya';
      s0.v160.mode = 'auto';
      s0.v160.autoMacro = true;
      s0.v160.autoInbox = true;

      const snapRow = (st) => ({
        date: B.formatDate(st.month),
        term: st.term,
        gdp: st.economy.gdp.toFixed(2),
        growth: st.economy.gdpGrowth.toFixed(1),
        cpi: st.economy.inflation.toFixed(1),
        forex: Math.round(st.economy.forex),
        app: B.getApproval(st).toFixed(1),
        sec: Math.round(B.getSecurityIndex(st)),
        seats: st.parliament.seats
      });

      checkpoints.push(snapRow(s0));
      const stepEvery = months <= 120 ? 24 : 48;
      let ran = 0;

      for (let i = 1; i <= months; i++) {
        const cur = B.getState();
        if (cur.gameOver) break;
        if (typeof B.advanceMonth === 'function') B.advanceMonth();
        ran++;
        if (i % stepEvery === 0 || i === months) {
          checkpoints.push(snapRow(B.getState()));
        }
      }

      const end = B.getState();
      const endApp = Number(B.getApproval(end).toFixed(1));
      const endSec = Math.round(B.getSecurityIndex(end));
      const score = Math.round(clamp(
        end.economy.gdp * 6.5 + endApp * 0.45 + endSec * 0.35 + (end.economy.forex - 500) * 0.03 - Math.max(0, end.economy.inflation - 5.2) * 5,
        15, 99
      ));
      const grade = score >= 88 ? 'S' : score >= 76 ? 'A' : score >= 64 ? 'B' : score >= 52 ? 'C' : 'D';

      summary = {
        label,
        persona: activePersona.toUpperCase(),
        ranMonths: ran,
        elapsedMs: Math.round(performance.now() - t0),
        endDate: B.formatDate(end.month),
        endGdp: end.economy.gdp.toFixed(2),
        endSeats: end.parliament.seats,
        survived: !end.gameOver,
        score,
        grade,
        checkpoints
      };
    } finally {
      window.__RAISINA_HEADLESS = false;
      B.setState(JSON.parse(origSnap));
      if (window.RaisinaCore) window.RaisinaCore.sanitizeState(B.getState());
      B.clampAllState();
      B.renderAll();
    }

    lastCenturyRun = summary;
    B.AudioEngine.success();
    B.showToast(`${label} complete (${summary.ranMonths} mo in ${summary.elapsedMs}ms): $${summary.endGdp}T GDP, Grade ${summary.grade} — live save untouched!`, 'success');
    renderCentury(B.getState(), B);
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV180Modal(tab = 'opp') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV180Tab(tab);
    $('modal-v180').classList.remove('hidden');
  }

  function switchV180Tab(tab) {
    activeV180Tab = tab;
    document.querySelectorAll('#v180-tabs [data-v180-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v180Tab === tab));
    ['opp', 'floor', 'speech', 'century'].forEach((k) => {
      const el = $(`v180-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV180Content();
  }

  function renderV180Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV180State(s);

    if (activeV180Tab === 'opp') renderOpp(s, v, B);
    if (activeV180Tab === 'floor') renderFloor(s, v, B);
    if (activeV180Tab === 'speech') renderSpeech(s, v, B);
    if (activeV180Tab === 'century') renderCentury(s, B);
  }

  function renderOpp(s, v, B) {
    $('v180-opp-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OPPOSITION UNITY</span><span class="metric-val mono ${v.oppUnity >= 68 ? 'val-danger' : v.oppUnity >= 50 ? 'val-warn' : 'val-good'}">${v.oppUnity}%</span><span class="metric-sub">Posture: ${B.esc(v.posture)}</span></div>
      <div class="metric-box"><span class="metric-label">TARGETED VULNERABILITY</span><span class="metric-val mono" style="font-size:13px;">${B.esc(v.targetIssue)}</span><span class="metric-sub">Primary Attack Line</span></div>
      <div class="metric-box"><span class="metric-label">SESSION PRODUCTIVITY</span><span class="metric-val mono ${v.sessionProductivity >= 72 ? 'val-good' : 'val-warn'}">${v.sessionProductivity}%</span><span class="metric-sub">Floor Tests Won: ${v.floorTestsWon}</span></div>
    `;

    const pb = $('v180-opp-posture');
    pb.textContent = v.posture;
    pb.className = `badge mono ${v.posture === 'FLOOR CHALLENGE' ? 'badge-crimson' : v.posture === 'BHARAT YATRA' ? 'badge-saffron' : 'badge-blue'}`;

    $('v180-opp-card').innerHTML = `
      <div class="item-top-row">
        <strong style="font-size:14px;color:#f8f2e4;">Leader of Opposition AI (Combined Bloc)</strong>
        <span class="badge badge-neutral mono">${543 - s.parliament.seats} MPs</span>
      </div>
      <div class="meter-row"><span>Opposition Alliance Cohesion</span><span class="mono">${v.oppUnity}%</span></div>
      <div class="progress-track"><div class="progress-fill ${v.oppUnity >= 68 ? 'fill-crimson' : 'fill-saffron'}" style="width:${v.oppUnity}%"></div></div>
      <p class="small-muted"><strong>Active Focus:</strong> ${B.esc(v.targetIssue)}</p>
      <p class="small-muted mono" style="font-size:11px;">Latest Move: ${B.esc(v.lastOppMove)}</p>
    `;

    const counters = [
      { id: 'c_rebut', title: 'PM Data-Backed Lok Sabha Rebuttal', sub: '-10% Opp Unity, +8% Session Prod, +3 Urban · -4 PC', pc: 4, run: () => { v.oppUnity = Math.round(clamp(v.oppUnity - 10, 22, 94)); v.sessionProductivity = Math.round(clamp(v.sessionProductivity + 8, 34, 98)); s.demographics.urban += 3; } },
      { id: 'c_yatra', title: 'Launch Regional Vikas Counter-Yatra', sub: '+5 Weakest Voter Bloc, -6 Opp Momentum, -8% Opp Unity · -5 PC', pc: 5, run: () => { const low = Object.entries(s.demographics).sort((a, b) => a[1] - b[1])[0]; if (low) s.demographics[low[0]] += 5; if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 6, 8, 95); v.oppUnity = Math.round(clamp(v.oppUnity - 8, 22, 94)); } },
      { id: 'c_bipart', title: 'Convene All-Party Select Committee Accord', sub: '+14% Session Productivity, +6 Coalition, +3 Stability · -4 PC', pc: 4, run: () => { v.sessionProductivity = Math.round(clamp(v.sessionProductivity + 14, 34, 98)); s.parliament.coalitionStability += 6; s.home.stability += 3; } }
    ];

    $('v180-opp-counters').innerHTML = counters.map((c) => {
      const cd = s.actionCooldowns['v180_' + c.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-opp-act="${c.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(c.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : `-${c.pc} PC`}</span></span>
          <span class="diplo-btn-sub">${B.esc(c.sub)}</span>
        </button>
      `;
    }).join('');

    $('v180-opp-counters').querySelectorAll('[data-opp-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = counters.find((x) => x.id === btn.dataset.oppAct);
        if (!act) return;
        if (s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['v180_' + act.id] = 3;
        B.clampAllState();
        B.addTicker(s, `SANSAD COUNTER-MOVE: Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderOpp(s, v, B);
      });
    });

    $('v180-opp-count').textContent = `${v.oppLog.length} MOVES`;
    $('v180-opp-log').innerHTML = v.oppLog.length
      ? v.oppLog.map((l) => `
          <div class="alert-item ${l.posture === 'FLOOR CHALLENGE' ? 'sev-danger' : 'sev-warn'}">
            <div class="item-top-row"><span class="item-title">[${B.esc(l.posture)}]</span><span class="item-meta mono">${B.esc(l.date)}</span></div>
            <span class="item-body mono">${B.esc(l.msg)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">Sansad Floor Desk active — Opposition AI moves appear here automatically every 4 months.</span></div>';
  }

  function renderFloor(s, v, B) {
    const margin = s.parliament.seats - 272;
    const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;

    $('v180-fl-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">LOK SABHA MAJORITY MARGIN</span><span class="metric-val mono ${margin >= 15 ? 'val-good' : margin >= 0 ? 'val-warn' : 'val-danger'}">${margin >= 0 ? '+' : ''}${margin} Seats</span><span class="metric-sub">${s.parliament.seats} Govt vs ${543 - s.parliament.seats} Opp</span></div>
      <div class="metric-box"><span class="metric-label">RAJYA SABHA STRENGTH</span><span class="metric-val mono">${rsSeats} / 245</span><span class="metric-sub">Upper House Cushion</span></div>
      <div class="metric-box"><span class="metric-label">SESSION PRODUCTIVITY</span><span class="metric-val mono val-good">${v.sessionProductivity}%</span><span class="metric-sub">Bills Passed: ${s.parliament.passedBills.length}</span></div>
    `;

    const govPct = Math.round((s.parliament.seats / 543) * 100);
    $('v180-fl-bar').innerHTML = `
      <div class="meter-row"><span>Government Treasury Benches (${s.parliament.seats}/543)</span><span class="mono">${govPct}%</span></div>
      <div class="progress-track"><div class="progress-fill ${s.parliament.seats >= 272 ? 'fill-emerald' : 'fill-crimson'}" style="width:${govPct}%"></div></div>
      <div class="meter-row"><span>Parliamentary Session Productivity</span><span class="mono">${v.sessionProductivity}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${v.sessionProductivity}%"></div></div>
    `;

    const flActs = [
      { id: 'fl_conf', title: 'Call Voluntary Vote of Confidence (Show of Strength)', sub: 'If Seats >= 272: +10 Coalition, +8 PC, -10% Opp Unity · 6-mo CD', run: () => {
        if (s.parliament.seats >= 272) {
          v.floorTestsWon += 1;
          s.parliament.coalitionStability += 10; s.parliament.politicalCapital += 8;
          v.oppUnity = Math.round(clamp(v.oppUnity - 10, 22, 94));
          v.floorHistory.unshift({ date: B.formatDate(s.month), motion: 'Voluntary Confidence Vote', result: `WON (${s.parliament.seats}–${543 - s.parliament.seats})` });
        } else {
          s.parliament.coalitionStability -= 6;
          v.floorHistory.unshift({ date: B.formatDate(s.month), motion: 'Voluntary Confidence Vote', result: 'MINORITY STALL' });
        }
      }},
      { id: 'fl_thanks', title: 'Pass Motion of Thanks on President’s Address', sub: '+6 Coalition, +4 Urban/Rural, +10% Session Prod · -4 PC', pc: 4, run: () => {
        s.parliament.coalitionStability += 6; s.demographics.urban += 4; s.demographics.rural += 4;
        v.sessionProductivity = Math.round(clamp(v.sessionProductivity + 10, 34, 98));
        v.floorHistory.unshift({ date: B.formatDate(s.month), motion: 'Motion of Thanks', result: 'PASSED BY VOICE VOTE' });
      }}
    ];

    $('v180-fl-actions').innerHTML = flActs.map((a) => {
      const cd = s.actionCooldowns['v180fl_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-fl-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'FLOOR')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v180-fl-actions').querySelectorAll('[data-fl-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = flActs.find((x) => x.id === btn.dataset.flAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['v180fl_' + act.id] = 6;
        B.clampAllState(); B.AudioEngine.success(); B.autoSave(); B.renderAll(); renderFloor(s, v, B);
      });
    });

    $('v180-fl-history').innerHTML = v.floorHistory.length
      ? v.floorHistory.map((h) => `
          <div class="memo-item">
            <div class="item-top-row"><span class="item-title">${B.esc(h.motion)}</span><span class="item-meta mono">${B.esc(h.date)}</span></div>
            <p class="item-body mono">${B.esc(h.result)}</p>
          </div>
        `).join('')
      : '<p class="small-muted">No parliamentary confidence divisions recorded yet this term.</p>';
  }

  function renderSpeech(s, v, B) {
    document.querySelectorAll('#v180-sp-type-group [data-sp-type]').forEach((b) => {
      b.classList.toggle('active', b.dataset.spType === activeSpeechType);
    });
    const paras = synthesizeSpeech(s, v, activeSpeechType, B);
    lastSpeechText = paras.join('\n\n');
    $('v180-sp-output').innerHTML = paras.map((p, i) =>
      i < 2 ? `<div class="mono" style="font-size:11px;color:var(--brass-accent);">${B.esc(p)}</div>`
            : `<p style="white-space:pre-line;">${B.esc(p)}</p>`
    ).join('');
  }

  function renderCentury(s, B) {
    const activePersona = s.v160 ? s.v160.persona.toUpperCase() : 'CHANAKYA';
    $('v180-cen-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE AI ARCHETYPE</span><span class="metric-val mono val-good">${activePersona}</span><span class="metric-sub">Change in AI PM (\)</span></div>
      <div class="metric-box"><span class="metric-label">ENGINE STACK</span><span class="metric-val mono val-good">40 MODULES</span><span class="metric-sub">Zero-Popup Headless Ready</span></div>
      <div class="metric-box"><span class="metric-label">LATEST SIMULATION</span><span class="metric-val mono">${lastCenturyRun ? `GRADE ${lastCenturyRun.grade} ($${lastCenturyRun.endGdp}T)` : 'NOT RUN YET'}</span><span class="metric-sub">${lastCenturyRun ? `${lastCenturyRun.ranMonths} mo in ${lastCenturyRun.elapsedMs}ms` : 'Click Horizon Above'}</span></div>
    `;

    const box = $('v180-cen-output');
    if (!lastCenturyRun) {
      box.innerHTML = '<p class="small-muted">Launch a 10-Year, Viksit 2047 (252-Month), or 30-Year Autonomous AI simulation above to view decade-by-decade checkpoints from your exact current national baseline.</p>';
      return;
    }

    const r = lastCenturyRun;
    box.innerHTML = `
      <div class="item-top-row" style="margin-bottom:10px;">
        <strong>${B.esc(r.label)} — ${B.esc(r.persona)} AI PM (${r.ranMonths} Months simulated in ${r.elapsedMs}ms)</strong>
        <span class="badge mono ${r.survived ? 'badge-emerald' : 'badge-crimson'}">${r.survived ? `GRADE ${r.grade} · SCORE ${r.score}/99` : 'TERM ENDED EARLY'}</span>
      </div>
      <table class="v180-cen-table">
        <thead><tr><th>DATE</th><th>TERM</th><th>GDP ($T)</th><th>GROWTH</th><th>CPI</th><th>FOREX</th><th>APPROVAL</th><th>SEC</th><th>SEATS</th></tr></thead>
        <tbody>
          ${r.checkpoints.map((c) => `
            <tr>
              <td>${B.esc(c.date)}</td><td>T${c.term}</td><td style="color:#34d399;font-weight:700;">$${c.gdp}T</td>
              <td>${c.growth}%</td><td>${c.cpi}%</td><td>$${c.forex}B</td><td>${c.app}%</td><td>${c.sec}</td><td>${c.seats}/543</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  function dockV180Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v180-oppai');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'F2';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV180Button();

    if ($('btn-v180-oppai')) $('btn-v180-oppai').addEventListener('click', () => openV180Modal('opp'));
    if ($('btn-close-v180')) $('btn-close-v180').addEventListener('click', () => $('modal-v180').classList.add('hidden'));

    document.querySelectorAll('#v180-tabs [data-v180-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV180Tab(b.dataset.v180Tab));
    });

    document.querySelectorAll('#v180-sp-type-group [data-sp-type]').forEach((b) => {
      b.addEventListener('click', () => {
        activeSpeechType = b.dataset.spType;
        B.AudioEngine.click();
        renderSpeech(B.getState(), ensureV180State(B.getState()), B);
      });
    });

    if ($('btn-v180-sp-gen')) {
      $('btn-v180-sp-gen').addEventListener('click', () => {
        B.AudioEngine.memo();
        renderSpeech(B.getState(), ensureV180State(B.getState()), B);
        B.showToast('Synthesized fresh state-aware PM briefing!', 'success');
      });
    }
    if ($('btn-v180-sp-copy')) {
      $('btn-v180-sp-copy').addEventListener('click', () => {
        if (navigator.clipboard && navigator.clipboard.writeText && lastSpeechText) {
          navigator.clipboard.writeText(lastSpeechText).then(() => B.showToast('Copied PM briefing to clipboard!', 'success')).catch(() => {});
        }
      });
    }
    if ($('btn-v180-sp-export')) {
      $('btn-v180-sp-export').addEventListener('click', () => {
        const s = B.getState();
        const blob = new Blob([lastSpeechText || ''], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `RAISINA_PM_BRIEF_${B.formatDate(s.month).replace(/\s+/g, '_')}.txt`;
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
        B.AudioEngine.success();
      });
    }

    if ($('btn-v180-cen-10y')) $('btn-v180-cen-10y').addEventListener('click', () => runCenturySim(120, '10-Year Autonomous Forecast'));
    if ($('btn-v180-cen-2047')) $('btn-v180-cen-2047').addEventListener('click', () => runCenturySim(252, 'Viksit Bharat 2047 Forecast'));
    if ($('btn-v180-cen-50y')) $('btn-v180-cen-50y').addEventListener('click', () => runCenturySim(360, '30-Year Generational Forecast'));

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F2') { ev.preventDefault(); openV180Modal('opp'); }
      else if (ev.key === 'Escape' && $('modal-v180')) $('modal-v180').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV180State(B.getState());
    if ($('modal-v180') && !$('modal-v180').classList.contains('hidden')) {
      renderV180Content();
    }
  }

  window.RaisinaAIParlV180 = { onInit, onPassiveTick, onRender, runCenturySim };
})();