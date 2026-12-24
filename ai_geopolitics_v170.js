/* ==========================================================================
   RAISINA COMMAND v17.0 — RIVAL FOREIGN LEADERS AI, 5-YEAR AI HORIZON,
   SELF-LEARNING POLICY MEMORY & HUMAN VS. AI PM SCORECARD (MODULE #39)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 AUTONOMOUS FOREIGN CAPITAL AIs ----------------- */
  const RIVALS_BASE = [
    {
      id: 'ai_beijing', capital: 'Beijing', doctrine: 'Dragon Containment & LAC Pressure', nationKey: 'china',
      posture: 'COMPETITIVE', pressure: 54, lastMove: 'Monitoring Indian manufacturing & Indo-Pacific patrols.',
      counterLabel: 'Deploy LAC Deterrence & Trade Shield (-4 PC)'
    },
    {
      id: 'ai_dc', capital: 'Washington D.C.', doctrine: 'Indo-Pacific Tech & Tariff Balancing', nationKey: 'us',
      posture: 'COOPERATIVE', pressure: 28, lastMove: 'Evaluating India semicon & jet-engine co-production.',
      counterLabel: 'Sign iCET Tech & Tariff Reciprocity Pact (-4 PC)'
    },
    {
      id: 'ai_moscow', capital: 'Moscow', doctrine: 'Eurasian Energy & Defence Corridor', nationKey: 'russia',
      posture: 'COOPERATIVE', pressure: 26, lastMove: 'Maintaining discounted crude & Sukhoi/S-400 logistics.',
      counterLabel: 'Lock Rupee-Vostro Energy & Spares Deal (-4 PC)'
    },
    {
      id: 'ai_westarc', capital: 'Western Arc / Proxy HQ', doctrine: 'Asymmetric Grey-Zone & Cyber Probes', nationKey: 'south_asia',
      posture: 'CONTAINMENT', pressure: 48, lastMove: 'Testing border anti-drone & cyber perimeters.',
      counterLabel: 'Authorize BSF/CERT-In Active Counter-Sweep (-4 PC)'
    }
  ];

  /* ---------------- 2. 4-PHASE 5-YEAR STRATEGIC HORIZON ----------------- */
  const HORIZON_PHASES = [
    {
      id: 'ph_1', range: 'YEAR 1 (MO 1–12)', name: 'Phase I: Macro & Coalition Stabilization',
      goal: 'Hold CPI <= 5.2%, Deficit <= 5.2%, Coalition >= 68%',
      check: (s) => s.economy.inflation <= 5.2 && s.economy.deficit <= 5.2 && s.parliament.coalitionStability >= 68,
      buffTxt: 'AI Bonus: +0.04% GDP & +0.3 Pol Cap/mo during Phase I',
      apply: (s) => { s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5); s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 0.3, 0, 100); }
    },
    {
      id: 'ph_2', range: 'YEARS 2–3 (MO 13–36)', name: 'Phase II: Capex, Grid & Deep-Tech Surge',
      goal: 'Reach GDP Growth >= 7.0%, Cyber >= 76%, Clean Grid >= 50%',
      check: (s) => s.economy.gdpGrowth >= 7.0 && s.home.cyber >= 76 && (s.realismV22 ? s.realismV22.cleanEnergyPct >= 50 : true),
      buffTxt: 'AI Bonus: +$0.8B Forex & +0.25 Cyber/mo during Phase II',
      apply: (s) => { s.economy.forex = clamp(s.economy.forex + 0.8, 140, 1400); s.home.cyber = clamp(s.home.cyber + 0.25, 15, 100); }
    },
    {
      id: 'ph_3', range: 'YEAR 4 (MO 37–48)', name: 'Phase III: Deterrence, Exports & Sovereign Apex',
      goal: 'Reach Security >= 80, Influence >= 78, Forex >= $740B',
      check: (s, B) => B.getSecurityIndex(s) >= 80 && s.diplomacy.influence >= 78 && s.economy.forex >= 740,
      buffTxt: 'AI Bonus: +0.25 Influence & +0.25 Indig/mo during Phase III',
      apply: (s) => { s.diplomacy.influence = clamp(s.diplomacy.influence + 0.25, 10, 100); s.defence.indigenousRatio = clamp(s.defence.indigenousRatio + 0.25, 25, 98); }
    },
    {
      id: 'ph_4', range: 'YEAR 5 (MO 49–60)', name: 'Phase IV: Pre-Election Mandate Consolidation',
      goal: 'Hold Approval >= 60%, Seats >= 300, CPI <= 4.8%',
      check: (s, B) => B.getApproval(s) >= 60 && s.parliament.seats >= 300 && s.economy.inflation <= 4.8,
      buffTxt: 'AI Bonus: +0.35 Urban/Rural & -0.05% CPI/mo during Phase IV',
      apply: (s) => { s.demographics.urban = clamp(s.demographics.urban + 0.35, 5, 95); s.demographics.rural = clamp(s.demographics.rural + 0.35, 5, 95); s.economy.inflation = clamp(s.economy.inflation - 0.05, 1.2, 16.5); }
    }
  ];

  const LEARN_DOMAINS = [
    ['CRISIS',    'Crisis Response & Buffers'],
    ['ECONOMY',   'Macro, Capex & Exports'],
    ['DEFENCE',   'Tri-Services & Borders'],
    ['TECH',      'DPI, Quantum & Space'],
    ['WELFARE',   'Voters, Water & Agri'],
    ['DIPLOMACY', 'Foreign Policy & Clout']
  ];

  let activeV170Tab = 'rivals';

  function makeSideStats() {
    return { months: 0, gdpDeltaSum: 0, cpiSum: 0, appSum: 0, secSum: 0, seatsSum: 0, directives: 0 };
  }

  function makeLearningMap() {
    const obj = {};
    LEARN_DOMAINS.forEach(([k]) => {
      obj[k] = { mult: 1.0, wins: 0, trials: 0 };
    });
    return obj;
  }

  function ensureV170State(s) {
    if (!s.v170) {
      s.v170 = {
        rivals: RIVALS_BASE.map((r) => ({ ...r })),
        wire: [],
        horizonEnabled: true,
        completedPhases: [],
        selfLearningEnabled: true,
        learning: makeLearningMap(),
        lastHealthScore: 70,
        lastGdp: s.economy.gdp,
        versus: {
          human: makeSideStats(),
          ai: makeSideStats()
        }
      };
    }
    return s.v170;
  }

  function getActivePhaseIdx(s) {
    const mInTerm = s.month % 60;
    if (mInTerm < 12) return 0;
    if (mInTerm < 36) return 1;
    if (mInTerm < 48) return 2;
    return 3;
  }

  function postureFor(pressure) {
    if (pressure >= 70) return 'AGGRESSIVE';
    if (pressure >= 50) return 'CONTAINMENT';
    if (pressure >= 34) return 'COMPETITIVE';
    return 'COOPERATIVE';
  }

  /* ---------------- 3. RIVAL FOREIGN AI MONTHLY ENGINE ------------------ */
  function tickForeignLeadersAI(s, v, B) {
    const isAiPm = Boolean(s.v160 && s.v160.mode === 'auto');
    const dateStr = B.formatDate(s.month);

    v.rivals.forEach((r) => {
      const nat = s.diplomacy.nations[r.nationKey];
      const rel = nat ? nat.relation : 40;

      // Dynamic pressure calculation based on live Indian trajectory
      let targetP = 50 - rel * 0.45;
      if (r.id === 'ai_beijing') {
        targetP += (s.economy.gdp - 4.2) * 2.2 + (s.diplomacy.nations.us ? Math.max(0, s.diplomacy.nations.us.relation - 65) * 0.35 : 0) - s.defence.indigenousRatio * 0.12;
      } else if (r.id === 'ai_dc') {
        targetP += (s.diplomacy.nations.russia ? Math.max(0, s.diplomacy.nations.russia.relation - 72) * 0.3 : 0) - (s.economy.gdpGrowth - 6.0) * 2.5;
      } else if (r.id === 'ai_moscow') {
        targetP -= (s.diplomacy.autonomy - 65) * 0.35;
      } else if (r.id === 'ai_westarc') {
        targetP += 12 - (B.getSecurityIndex(s) - 65) * 0.45;
      }

      r.pressure = Math.round(clamp(r.pressure + (targetP - r.pressure) * 0.16 + B.rnd(-2.5, 2.8), 10, 92));
      r.posture = postureFor(r.pressure);
    });

    // Every 3 months, one Foreign Capital AI executes an autonomous geopolitical action
    if (s.month < 2 || s.month % 3 !== 0) return;
    const actor = [...v.rivals].sort((a, b) => Math.abs(b.pressure - 42) - Math.abs(a.pressure - 42))[s.month % 2];
    if (!actor) return;

    let msg = '';
    if (actor.id === 'ai_beijing' && actor.pressure >= 56) {
      s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension + 4, 8, 95);
      msg = 'Beijing AI expanded dual-use Tibet logistics & probed LAC patrol points (+4% Northern Tension).';
      if (isAiPm && s.parliament.politicalCapital >= 6 && window.RaisinaCore) {
        window.RaisinaCore.dispatch('BORDER_DETERRENCE', { sectorKey: 'northern_border' });
        msg += ' AI PM countered immediately with forward LAC deterrence.';
      }
    } else if (actor.id === 'ai_dc' && actor.pressure <= 36) {
      s.economy.forex = clamp(s.economy.forex + 5, 140, 1400);
      s.demographics.business = clamp(s.demographics.business + 1.8, 5, 95);
      msg = 'Washington AI cleared US–India deep-tech & semiconductor export licences (+$5B Forex, +1.8 Business).';
    } else if (actor.id === 'ai_dc' && actor.pressure > 52) {
      s.economy.forex = clamp(s.economy.forex - 3, 140, 1400);
      msg = 'Washington AI floated reciprocal tariff review on Indian generics & steel (-$3B Forex).';
    } else if (actor.id === 'ai_moscow' && actor.pressure <= 38) {
      s.economy.inflation = clamp(s.economy.inflation - 0.18, 1.2, 16.5);
      s.diplomacy.autonomy = clamp(s.diplomacy.autonomy + 1.5, 10, 100);
      msg = 'Moscow AI extended discounted Urals crude & Rupee-Vostro settlement (-0.18% CPI, +1.5 Autonomy).';
    } else if (actor.id === 'ai_westarc' && actor.pressure >= 50) {
      s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension + 3.5, 8, 95);
      if (s.v105 && Array.isArray(s.v105.cyberGrids)) s.v105.cyberGrids[0].threat = clamp(s.v105.cyberGrids[0].threat + 6, 8, 96);
      msg = 'Western Arc Proxy AI launched cross-border drone & cyber probes (+3.5% Western Tension).';
      if (isAiPm && s.parliament.politicalCapital >= 6 && window.RaisinaCore) {
        window.RaisinaCore.dispatch('CYBER_SWEEP');
        msg += ' AI PM triggered automatic CERT-In counter-sweep.';
      }
    } else {
      s.diplomacy.influence = clamp(s.diplomacy.influence + 1.2, 10, 100);
      msg = `${actor.capital} AI dispatched senior trade envoys to New Delhi (+1.2 Global Influence).`;
    }

    actor.lastMove = msg;
    v.wire.unshift({ date: dateStr, capital: actor.capital, posture: actor.posture, msg });
    if (v.wire.length > 30) v.wire.pop();
    B.addTicker(s, `WORLD AI [${actor.capital}]: ${msg}`);
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV170State(s);

    // 1. Run Autonomous Foreign Leaders AI
    tickForeignLeadersAI(s, v, B);

    // 2. 5-Year AI Strategic Horizon Phase Progression
    if (v.horizonEnabled) {
      const pIdx = getActivePhaseIdx(s);
      const phase = HORIZON_PHASES[pIdx];
      if (phase) {
        if (s.v160 && s.v160.mode === 'auto') phase.apply(s);
        const key = `T${s.term}_${phase.id}`;
        if (!v.completedPhases.includes(key) && phase.check(s, B)) {
          v.completedPhases.push(key);
          s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 8, 0, 100);
          s.diplomacy.influence = clamp(s.diplomacy.influence + 3, 10, 100);
          B.addTicker(s, `5-YEAR HORIZON ACHIEVED: Completed "${phase.name}" (+8 PC, +3 Influence)!`);
        }
      }
    }

    // 3. Self-Learning Reinforcement Policy Memory (Evaluated Quarterly)
    const diag = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : null;
    if (v.selfLearningEnabled && diag && s.month > 0 && s.month % 3 === 0) {
      const deltaHealth = diag.composite - (v.lastHealthScore || diag.composite);
      const recentLogs = s.v160 && Array.isArray(s.v160.log) ? s.v160.log.slice(0, 4) : [];
      recentLogs.forEach((entry) => {
        const dom = String(entry.domain || '').toUpperCase();
        if (!v.learning[dom]) return;
        v.learning[dom].trials += 1;
        if (deltaHealth >= 0) {
          v.learning[dom].wins += 1;
          v.learning[dom].mult = Number(clamp(v.learning[dom].mult + 0.03, 0.75, 1.45).toFixed(2));
        } else {
          v.learning[dom].mult = Number(clamp(v.learning[dom].mult - 0.03, 0.75, 1.45).toFixed(2));
        }
      });
      v.lastHealthScore = diag.composite;

      // Sync learned strongest domain gently into v165 custom weights when auto-learning is active
      if (s.v165 && s.v165.customWeights && s.v160 && s.v160.mode === 'auto' && !s.v165.customWeightsEnabled) {
        Object.keys(v.learning).forEach((dom) => {
          const lk = dom.toLowerCase();
          if (typeof s.v165.customWeights[lk] === 'number') {
            s.v165.customWeights[lk] = v.learning[dom].mult;
          }
        });
      }
    }

    // 4. Update Human PM vs. Autonomous AI PM Head-to-Head Scorecard
    const isAi = Boolean(s.v160 && s.v160.mode === 'auto');
    const bucket = isAi ? v.versus.ai : v.versus.human;
    const gdpStep = Number.isFinite(v.lastGdp) ? (s.economy.gdp - v.lastGdp) : 0;
    bucket.months += 1;
    bucket.gdpDeltaSum += gdpStep;
    bucket.cpiSum += s.economy.inflation;
    bucket.appSum += B.getApproval(s);
    bucket.secSum += B.getSecurityIndex(s);
    bucket.seatsSum += s.parliament.seats;
    if (isAi && s.v160) bucket.directives = s.v160.decisionsTaken;
    v.lastGdp = s.economy.gdp;
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV170Modal(tab = 'rivals') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV170Tab(tab);
    $('modal-v170').classList.remove('hidden');
  }

  function switchV170Tab(tab) {
    activeV170Tab = tab;
    document.querySelectorAll('#v170-tabs [data-v170-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v170Tab === tab));
    ['rivals', 'horizon', 'learning', 'versus'].forEach((k) => {
      const el = $(`v170-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV170Content();
  }

  function renderV170Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV170State(s);

    if (activeV170Tab === 'rivals') renderRivals(s, v, B);
    if (activeV170Tab === 'horizon') renderHorizon(s, v, B);
    if (activeV170Tab === 'learning') renderLearning(s, v, B);
    if (activeV170Tab === 'versus') renderVersus(s, v, B);
  }

  function renderRivals(s, v, B) {
    const hostileN = v.rivals.filter((r) => r.posture === 'AGGRESSIVE' || r.posture === 'CONTAINMENT').length;
    const avgP = Math.round(v.rivals.reduce((a, r) => a + r.pressure, 0) / v.rivals.length);

    $('v170-riv-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE FOREIGN AIs</span><span class="metric-val mono val-good">4 CAPITALS</span><span class="metric-sub">Autonomous Geopolitical Agents</span></div>
      <div class="metric-box"><span class="metric-label">AVG EXTERNAL PRESSURE</span><span class="metric-val mono ${avgP >= 55 ? 'val-danger' : avgP >= 40 ? 'val-warn' : 'val-good'}">${avgP} / 100</span><span class="metric-sub">${hostileN} Hostile / Containment</span></div>
      <div class="metric-box"><span class="metric-label">INDIA AUTONOMY / CLOUT</span><span class="metric-val mono val-good">${Math.round(s.diplomacy.autonomy)} · ${Math.round(s.diplomacy.influence)}</span><span class="metric-sub">Vishwamitra Shield</span></div>
    `;

    $('v170-rivals-grid').innerHTML = v.rivals.map((r) => {
      const cd = s.actionCooldowns['riv_' + r.id] || 0;
      const pCls = `post-${r.posture.toLowerCase()}`;
      const bCls = r.posture === 'AGGRESSIVE' ? 'badge-crimson' : r.posture === 'CONTAINMENT' ? 'badge-saffron' : r.posture === 'COOPERATIVE' ? 'badge-emerald' : 'badge-blue';
      return `
        <div class="v170-rival-card ${pCls}">
          <div class="item-top-row">
            <div>
              <strong style="font-size:14px;color:#f8f2e4;">${B.esc(r.capital)} AI</strong>
              <div class="small-muted">${B.esc(r.doctrine)}</div>
            </div>
            <span class="badge mono ${bCls}">${B.esc(r.posture)} · ${r.pressure}%</span>
          </div>
          <div class="progress-track"><div class="progress-fill ${r.pressure >= 65 ? 'fill-crimson' : r.pressure >= 45 ? 'fill-saffron' : 'fill-emerald'}" style="width:${r.pressure}%"></div></div>
          <span class="small-muted mono" style="font-size:10.5px;">Latest Intel: ${B.esc(r.lastMove)}</span>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-counter-riv="${r.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `DIPLO COOLDOWN (${cd} MO)` : B.esc(r.counterLabel)}
          </button>
        </div>
      `;
    }).join('');

    $('v170-rivals-grid').querySelectorAll('[data-counter-riv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = v.rivals.find((x) => x.id === btn.dataset.counterRiv);
        if (!r) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        r.pressure = Math.round(clamp(r.pressure - 14, 10, 92));
        r.posture = postureFor(r.pressure);
        if (s.diplomacy.nations[r.nationKey]) s.diplomacy.nations[r.nationKey].relation = clamp(s.diplomacy.nations[r.nationKey].relation + 6, -100, 100);
        if (r.id === 'ai_beijing') s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 7, 8, 95);
        else if (r.id === 'ai_dc') { s.economy.forex += 6; s.demographics.business += 2; }
        else if (r.id === 'ai_moscow') { s.economy.inflation -= 0.2; s.diplomacy.autonomy += 3; }
        else if (r.id === 'ai_westarc') { s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension - 7, 8, 95); s.home.cyber += 3; }
        s.actionCooldowns['riv_' + r.id] = 4;
        r.lastMove = `New Delhi countered decisively — ${r.capital} posture cooled to ${r.posture}.`;
        B.clampAllState();
        B.addTicker(s, `MEA COUNTER-STRATEGY: Neutralized ${r.capital} AI pressure (${r.posture}).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderRivals(s, v, B);
      });
    });

    $('v170-wire-count').textContent = `${v.wire.length} INTERCEPTS`;
    $('v170-wire-log').innerHTML = v.wire.length
      ? v.wire.map((w) => `
          <div class="alert-item ${w.posture === 'AGGRESSIVE' ? 'sev-danger' : w.posture === 'COOPERATIVE' ? 'sev-good' : 'sev-warn'}">
            <div class="item-top-row"><span class="item-title">${B.esc(w.capital)} AI [${B.esc(w.posture)}]</span><span class="item-meta mono">${B.esc(w.date)}</span></div>
            <span class="item-body mono">${B.esc(w.msg)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">MEA &amp; R&amp;AW signals desk active — foreign capital AI moves appear here automatically every quarter.</span></div>';
  }

  function renderHorizon(s, v, B) {
    const activeIdx = getActivePhaseIdx(s);
    const curPhase = HORIZON_PHASES[activeIdx];
    const tog = $('btn-v170-hor-toggle');
    if (tog) {
      tog.classList.toggle('on', Boolean(v.horizonEnabled));
      tog.textContent = v.horizonEnabled ? 'HORIZON PLANNER ON' : 'HORIZON PLANNER OFF';
    }

    $('v170-hor-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CURRENT TERM PHASE</span><span class="metric-val mono val-good" style="font-size:13px;">${B.esc(curPhase.range)}</span><span class="metric-sub">Term ${s.term} · Month ${(s.month % 60) + 1}/60</span></div>
      <div class="metric-box"><span class="metric-label">PHASES ACHIEVED</span><span class="metric-val mono val-good">${v.completedPhases.length}</span><span class="metric-sub">Across Multi-Term Career</span></div>
      <div class="metric-box"><span class="metric-label">PLANNER STATUS</span><span class="metric-val mono">${v.horizonEnabled ? 'ACTIVE ✓' : 'PAUSED'}</span><span class="metric-sub">Guides AI PM Long-Range Focus</span></div>
    `;

    $('v170-phases-grid').innerHTML = HORIZON_PHASES.map((ph, idx) => {
      const doneKey = `T${s.term}_${ph.id}`;
      const done = v.completedPhases.includes(doneKey);
      const isAct = idx === activeIdx;
      return `
        <div class="v170-phase-card ${done ? 'done-phase' : isAct ? 'active-phase' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(ph.range)}</span>
            <span class="badge mono ${done ? 'badge-emerald' : isAct ? 'badge-saffron' : 'badge-neutral'}">${done ? 'ACHIEVED ✓' : isAct ? 'ACTIVE PHASE' : 'UPCOMING'}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(ph.name)}</strong>
          <span class="small-muted"><strong>Target:</strong> ${B.esc(ph.goal)}</span>
          <span class="small-muted" style="color:#a7f3d0;">${B.esc(ph.buffTxt)}</span>
        </div>
      `;
    }).join('');
  }

  function renderLearning(s, v, B) {
    const entries = LEARN_DOMAINS.map(([k, lbl]) => ({ k, lbl, ...(v.learning[k] || { mult: 1.0, wins: 0, trials: 0 }) }));
    const totalTrials = entries.reduce((a, x) => a + x.trials, 0);
    const totalWins = entries.reduce((a, x) => a + x.wins, 0);
    const winPct = totalTrials > 0 ? Math.round((totalWins / totalTrials) * 100) : 100;
    const topDom = [...entries].sort((a, b) => b.mult - a.mult)[0];

    const tog = $('btn-v170-lrn-toggle');
    if (tog) {
      tog.classList.toggle('on', Boolean(v.selfLearningEnabled));
      tog.textContent = v.selfLearningEnabled ? 'SELF-LEARNING ON' : 'SELF-LEARNING OFF';
    }

    $('v170-lrn-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">POLICY TRIALS AUDITED</span><span class="metric-val mono val-good">${totalTrials}</span><span class="metric-sub">Quarterly Health Feedback</span></div>
      <div class="metric-box"><span class="metric-label">POSITIVE OUTCOME RATE</span><span class="metric-val mono val-good">${winPct}%</span><span class="metric-sub">${totalWins} Reinforced Decisions</span></div>
      <div class="metric-box"><span class="metric-label">TOP LEARNED DOMAIN</span><span class="metric-val mono" style="font-size:13px;">${B.esc(topDom.k)} (${topDom.mult.toFixed(2)}x)</span><span class="metric-sub">Auto-Adapted Confidence</span></div>
    `;

    $('v170-lrn-grid').innerHTML = entries.map((e) => {
      const rate = e.trials > 0 ? Math.round((e.wins / e.trials) * 100) : 0;
      const barPct = Math.round(clamp(((e.mult - 0.75) / 0.70) * 100, 8, 100));
      return `
        <div class="v170-phase-card ${e.mult >= 1.15 ? 'done-phase' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(e.k)}</span>
            <span class="badge mono ${e.mult >= 1.05 ? 'badge-emerald' : e.mult < 0.95 ? 'badge-crimson' : 'badge-saffron'}">${e.mult.toFixed(2)}x</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(e.lbl)}</strong>
          <span class="small-muted mono">${e.trials} Audits · ${e.trials > 0 ? `${rate}% Positive Health Δ` : 'Awaiting AI Quarters'}</span>
          <div class="progress-track"><div class="progress-fill ${e.mult >= 1.05 ? 'fill-emerald' : 'fill-saffron'}" style="width:${barPct}%"></div></div>
        </div>
      `;
    }).join('');
  }

  function renderVersus(s, v, B) {
    const summarize = (b) => {
      const n = Math.max(1, b.months);
      const has = b.months > 0;
      const gdpMo = has ? (b.gdpDeltaSum / n) : 0;
      const avgCpi = has ? (b.cpiSum / n) : 0;
      const avgApp = has ? (b.appSum / n) : 0;
      const avgSec = has ? (b.secSum / n) : 0;
      const avgSeats = has ? Math.round(b.seatsSum / n) : 0;
      const eff = has ? Math.round(clamp(avgApp * 0.45 + avgSec * 0.35 + gdpMo * 420 - Math.max(0, avgCpi - 4.8) * 6, 10, 99)) : 0;
      return { has, months: b.months, gdpMo, avgCpi, avgApp, avgSec, avgSeats, eff };
    };

    const hu = summarize(v.versus.human);
    const ai = summarize(v.versus.ai);
    const leader = !hu.has && !ai.has ? 'PLAY MONTHS TO COMPARE' : hu.eff > ai.eff ? 'HUMAN PM LEADING' : ai.eff > hu.eff ? 'AUTONOMOUS AI LEADING' : 'DEAD HEAT';

    $('v170-vs-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CURRENT LEADER</span><span class="metric-val mono val-good" style="font-size:13px;">${leader}</span><span class="metric-sub">Live Efficiency Index</span></div>
      <div class="metric-box"><span class="metric-label">HUMAN PM MONTHS</span><span class="metric-val mono">${hu.months}</span><span class="metric-sub">Score: ${hu.has ? `${hu.eff}/99` : '--'}</span></div>
      <div class="metric-box"><span class="metric-label">AI PM MONTHS</span><span class="metric-val mono">${ai.months}</span><span class="metric-sub">Score: ${ai.has ? `${ai.eff}/99` : '--'}</span></div>
    `;

    const card = (title, badge, st, isLead) => `
      <div class="v170-vs-card ${isLead ? 'leading' : ''}">
        <div class="item-top-row">
          <strong style="font-size:15px;color:#f8f2e4;">${isLead ? '🏆 ' : ''}${title}</strong>
          <span class="badge mono ${isLead ? 'badge-emerald' : 'badge-blue'}">${badge}</span>
        </div>
        <div class="small-muted mono" style="font-size:12px;line-height:1.8;">
          Months Governed: <strong>${st.months}</strong><br/>
          Avg Monthly GDP Gain: <strong style="color:#34d399;">${st.has ? `${st.gdpMo >= 0 ? '+' : ''}$${st.gdpMo.toFixed(3)}T/mo` : '--'}</strong><br/>
          Avg CPI Inflation: <strong>${st.has ? `${st.avgCpi.toFixed(2)}%` : '--'}</strong><br/>
          Avg Public Approval: <strong>${st.has ? `${st.avgApp.toFixed(1)}%` : '--'}</strong><br/>
          Avg Security Index: <strong>${st.has ? Math.round(st.avgSec) : '--'}</strong> · Avg Seats: <strong>${st.has ? `${st.avgSeats}/543` : '--'}</strong>
        </div>
        <div class="meter-row"><span>Premiership Efficiency Score</span><span class="mono">${st.has ? `${st.eff} / 99` : 'N/A'}</span></div>
        <div class="progress-track"><div class="progress-fill ${isLead ? 'fill-emerald' : 'fill-blue'}" style="width:${st.has ? st.eff : 0}%"></div></div>
      </div>
    `;

    $('v170-vs-grid').innerHTML =
      card('Human Prime Minister (You)', 'MANUAL / CO-PILOT', hu, hu.has && hu.eff >= ai.eff) +
      card('Autonomous AI Prime Minister', 'SELF-GOVERNING AI', ai, ai.has && ai.eff > hu.eff);
  }

  function dockV170Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v170-worldai');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = String.fromCharCode(96);
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV170Button();

    if ($('btn-v170-worldai')) $('btn-v170-worldai').addEventListener('click', () => openV170Modal('rivals'));
    if ($('btn-close-v170')) $('btn-close-v170').addEventListener('click', () => $('modal-v170').classList.add('hidden'));

    document.querySelectorAll('#v170-tabs [data-v170-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV170Tab(b.dataset.v170Tab));
    });

    if ($('btn-v170-hor-toggle')) {
      $('btn-v170-hor-toggle').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV170State(s);
        v.horizonEnabled = !v.horizonEnabled;
        B.AudioEngine.click(); B.autoSave(); renderHorizon(s, v, B);
      });
    }
    if ($('btn-v170-lrn-toggle')) {
      $('btn-v170-lrn-toggle').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV170State(s);
        v.selfLearningEnabled = !v.selfLearningEnabled;
        B.AudioEngine.click(); B.autoSave(); renderLearning(s, v, B);
      });
    }
    if ($('btn-v170-lrn-reset')) {
      $('btn-v170-lrn-reset').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV170State(s);
        v.learning = makeLearningMap();
        B.AudioEngine.click(); B.autoSave(); renderLearning(s, v, B);
        B.showToast('AI Policy Learning Memory reset to baseline (1.00x).', 'info');
      });
    }
    if ($('btn-v170-vs-reset')) {
      $('btn-v170-vs-reset').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV170State(s);
        v.versus = { human: makeSideStats(), ai: makeSideStats() };
        B.AudioEngine.click(); B.autoSave(); renderVersus(s, v, B);
        B.showToast('Human vs. AI PM scorecard ledger cleared.', 'info');
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === String.fromCharCode(96)) openV170Modal('rivals');
      else if (ev.key === 'Escape' && $('modal-v170')) $('modal-v170').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV170State(B.getState());
    if ($('modal-v170') && !$('modal-v170').classList.contains('hidden')) {
      renderV170Content();
    }
  }

  window.RaisinaAIGeoV170 = { onInit, onPassiveTick, onRender };
})();