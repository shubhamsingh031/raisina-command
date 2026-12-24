/* ==========================================================================
   RAISINA COMMAND v16.5 — AI CABINET COUNCIL, LIVE THOUGHT RIBBON,
   OFFLINE NATURAL-LANGUAGE PM ORDERS & PRE-ELECTION WAR-ROOM AI (MODULE #38)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  let activeV165Tab = 'council';

  function ensureV165State(s) {
    if (!s.v165) {
      s.v165 = {
        electionAutoShift: true,
        customWeightsEnabled: false,
        customWeights: { crisis: 1.25, economy: 1.15, defence: 1.15, tech: 1.15, welfare: 1.10, diplomacy: 1.10 },
        nlLog: [],
        motionsApproved: 0
      };
    }
    return s.v165;
  }

  function getMonthsToElection(s) {
    const mod = s.month % 60;
    return mod === 0 && s.month > 0 ? 0 : 60 - mod;
  }

  function detectStrategicPhase(s, snap) {
    if (!snap) return 'STANDBY';
    const mToEl = getMonthsToElection(s);
    if (snap.macro.inflation >= 6.4 || snap.logistics.coalDays < 10 || snap.politics.coalitionStability < 52) {
      return 'CRISIS CONTAINMENT';
    }
    if (mToEl <= 12) return `PRE-ELECTION BLITZ (${mToEl}M)`;
    if (snap.security.maxBorderTension >= 60) return 'DETERRENCE ALERT';
    if (snap.macro.gdpGrowth >= 7.2) return 'VIKSIT HYPER-GROWTH';
    return 'STRATEGIC EXPANSION';
  }

  /* ---------------- 1. 4-MINISTER AI CABINET EVALUATION ----------------- */
  function buildMinisterBriefs(s, B) {
    const C = window.RaisinaCore;
    const snap = C ? C.getTelemetrySnapshot() : null;
    if (!snap) return [];

    const m = snap.macro, p = snap.politics, sec = snap.security, log = snap.logistics;
    const cd = s.actionCooldowns || {};

    // Minister 1: Finance Minister AI (North Block)
    let finSev = 'ok', finDiag = `Growth ${m.gdpGrowth.toFixed(1)}%, CPI ${m.inflation.toFixed(1)}%, Deficit ${m.deficit.toFixed(1)}%, Forex $${Math.round(m.forex)}B.`;
    let finMotion = { label: 'Issue Rupee Masala Bonds (+$10B FX, -0.22% Def)', ok: !(cd.v125_masala > 0), run: () => { s.economy.forex += 10; s.economy.deficit -= 0.22; s.diplomacy.autonomy += 2; s.actionCooldowns.v125_masala = 5; } };
    if (snap.budgetTotal > 100) {
      finSev = 'urgent';
      finDiag = `Unfunded Union Budget overspend (${snap.budgetTotal}%) is stoking inflation immediately.`;
      finMotion = { label: 'Auto-Balance Union Budget to 100%', ok: true, run: () => C.dispatch('BALANCE_BUDGET') };
    } else if (m.inflation >= 5.8) {
      finSev = 'urgent';
      finDiag = `Retail CPI (${m.inflation.toFixed(1)}%) threatens household approval and RBI stability.`;
      finMotion = { label: 'Execute FCI OMSS / RBI Inflation Shield', ok: !(cd.fci_omss > 0), run: () => C.dispatch('COOL_INFLATION') };
    } else if (m.deficit >= 5.6) {
      finSev = 'watch';
      finDiag = `Fiscal Deficit (${m.deficit.toFixed(1)}%) risks rating pressure — recommend non-debt auction.`;
      finMotion = { label: 'Hold 5G/6G Spectrum Auction (-0.32% Def, +$8B FX)', ok: !(cd.v135_auction > 0), run: () => { if (s.v135) s.v135.auctionsHeld += 1; s.economy.deficit -= 0.32; s.economy.forex += 8; s.actionCooldowns.v135_auction = 8; } };
    }

    // Minister 2: Defence & NSA AI (South Block)
    let defSev = 'ok', defDiag = `Security Index ${sec.index}, Indigenous ${Math.round(sec.indigenousRatio)}%, WWR ${sec.wwrDays}d, Max Tension ${sec.maxBorderTension}%.`;
    let defMotion = { label: 'Sign Indigenous Defence Export (+$7B FX, -4 PC)', ok: p.politicalCapital >= 4 && !(cd.ai_def_export > 0), run: () => { s.parliament.politicalCapital -= 4; s.economy.forex += 7; s.defence.indigenousRatio += 2; if (s.v70) { s.v70.totalDefExportsB = Number((s.v70.totalDefExportsB + 1.6).toFixed(2)); s.v70.exportDealsCount += 1; } s.actionCooldowns.ai_def_export = 6; } };
    if (sec.maxBorderTension >= 58) {
      defSev = 'urgent';
      const hotKey = s.defence.sectors.northern_border.tension >= s.defence.sectors.western_border.tension ? 'northern_border' : 'western_border';
      defDiag = `Frontier flashpoint at ${sec.maxBorderTension}% tension — forward deterrence needed now.`;
      defMotion = { label: `Reinforce ${hotKey === 'northern_border' ? 'Northern LAC' : 'Western Frontier'} (-4 PC)`, ok: p.politicalCapital >= 4, run: () => C.dispatch('BORDER_DETERRENCE', { sectorKey: hotKey }) };
    } else if (sec.wwrDays < 22) {
      defSev = 'watch';
      defDiag = `War Wastage Reserves dipped to ${sec.wwrDays} days — below 30-day combat cushion.`;
      defMotion = { label: 'Restock +12d WWR Munitions (-$4B FX)', ok: m.forex >= 280, run: () => C.dispatch('RESTOCK_WWR') };
    } else if (sec.maxCyberThreat >= 52) {
      defSev = 'watch';
      defDiag = `APT cyber probe intensity hit ${sec.maxCyberThreat}% on critical sovereign grids.`;
      defMotion = { label: 'Launch CERT-In Cyber Counter-Op (-4 PC)', ok: p.politicalCapital >= 4, run: () => C.dispatch('CYBER_SWEEP') };
    }

    // Minister 3: Infrastructure, Power & Deep-Tech AI (Udyog / ISRO)
    let infSev = 'ok', infDiag = `Power Peak Margin ${log.gridMarginGW} GW, Coal ${log.coalDays.toFixed(1)}d, Clean Grid ${Math.round(log.cleanPct)}%, Cyber ${Math.round(sec.cyber)}%.`;
    let infMotion = { label: 'Scale Sovereign DPI 2.0 & Quantum Stack (-4 PC)', ok: p.politicalCapital >= 4 && !(cd.cab_inf_boost > 0), run: () => { s.parliament.politicalCapital -= 4; s.home.cyber += 3; s.economy.gdpGrowth += 0.08; if (s.v80 && s.v80.dpi) s.v80.dpi[0].level = clamp(s.v80.dpi[0].level + 8, 20, 100); if (s.v145 && s.v145.quantum) s.v145.quantum[0].level = clamp(s.v145.quantum[0].level + 8, 20, 100); s.actionCooldowns.cab_inf_boost = 3; } };
    if (log.coalDays < 11) {
      infSev = 'urgent';
      infDiag = `Thermal coal stock dropped to ${log.coalDays.toFixed(1)} days — power plants risk load-shedding.`;
      infMotion = { label: 'Dispatch Priority Rail Coal Rakes (+6.5d)', ok: !(cd.coal_rakes > 0), run: () => C.dispatch('DISPATCH_COAL') };
    } else if (log.gridMarginGW < 8) {
      infSev = 'watch';
      infDiag = `Peak national power margin narrowed to ${log.gridMarginGW} GW — summer surge exposure.`;
      infMotion = { label: 'Commission +12 GW Grid Battery Storage (BESS)', ok: !(cd.grid_add_bess > 0), run: () => C.dispatch('BOOST_GRID_BESS') };
    }

    // Minister 4: Home & Parliamentary Affairs AI (Sansad Bhavan)
    const mToEl = getMonthsToElection(s);
    let polSev = 'ok', polDiag = `Lok Sabha ${p.seats}/543, Approval ${p.approval}%, Coalition ${Math.round(p.coalitionStability)}%, Election in ${mToEl} mo.`;
    let polMotion = { label: 'Convene NDA Regional Outreach (+6 Coalition, +3 Urban/Rural, -4 PC)', ok: p.politicalCapital >= 4 && !(cd.cab_pol_outreach > 0), run: () => { s.parliament.politicalCapital -= 4; s.parliament.coalitionStability += 6; s.demographics.urban += 3; s.demographics.rural += 3; s.actionCooldowns.cab_pol_outreach = 3; } };
    if (p.coalitionStability < 58 || p.seats < 276) {
      polSev = 'urgent';
      polDiag = `Floor arithmetic tight (${p.seats} seats · ${Math.round(p.coalitionStability)}% coalition) — risk of legislative stall.`;
      polMotion = { label: 'Issue Coalition Floor Whip (+12% Stability, -10 PC)', ok: p.politicalCapital >= 10, run: () => C.dispatch('ISSUE_WHIP') };
    } else if (log.fertMT < 10.5) {
      polSev = 'watch';
      polDiag = `Urea/DAP fertilizer buffer thin at ${log.fertMT.toFixed(1)} MT — rural discontent risk.`;
      polMotion = { label: 'Replenish +5.5 MT Nano-Urea & DAP', ok: !(cd.stk_st_fert > 0), run: () => C.dispatch('REPLENISH_FERT') };
    } else if (mToEl <= 12) {
      polSev = 'watch';
      polDiag = `General Election in ${mToEl} month(s) — lock in voter swing across Urban, Rural & Youth blocs.`;
      polMotion = { label: 'Launch Pre-Election Antyodaya Delivery Drive (-5 PC)', ok: p.politicalCapital >= 5 && !(cd.cab_el_drive > 0), run: () => { s.parliament.politicalCapital -= 5; s.demographics.urban += 4; s.demographics.rural += 4; s.demographics.youth += 4; s.economy.inflation -= 0.15; s.actionCooldowns.cab_el_drive = 4; } };
    }

    return [
      { id: 'min_fin', role: 'NORTH BLOCK', name: 'Finance Minister AI', sev: finSev, diag: finDiag, motion: finMotion },
      { id: 'min_def', role: 'SOUTH BLOCK', name: 'Defence & NSA AI',    sev: defSev, diag: defDiag, motion: defMotion },
      { id: 'min_inf', role: 'UDYOG / ISRO', name: 'Infra & Tech AI',    sev: infSev, diag: infDiag, motion: infMotion },
      { id: 'min_pol', role: 'SANSAD / MHA', name: 'Home & Floor AI',    sev: polSev, diag: polDiag, motion: polMotion }
    ];
  }

  /* ---------------- 2. OFFLINE NATURAL-LANGUAGE ORDER PARSER ------------ */
  function executeNaturalOrder(rawText) {
    const B = window.RaisinaBridge;
    const C = window.RaisinaCore;
    if (!B || !C) return;
    const text = String(rawText || '').trim();
    if (!text) return;
    const q = text.toLowerCase();
    const s = B.getState();
    const v = ensureV165State(s);
    const actionsTaken = [];

    // 1. Mode / Archetype switching commands
    if (q.includes('fortress') || q.includes('war') || q.includes('military') || q.includes('defence') || q.includes('defense') || q.includes('border')) {
      if (window.RaisinaAIPM) window.RaisinaAIPM.setPersona('fortress');
      C.dispatch('SET_BUDGET', { budget: { infra: 21, defence: 27, health: 14, agri: 14, science: 13, internal: 11 } });
      C.dispatch('BORDER_DETERRENCE', { sectorKey: 'northern_border' });
      C.dispatch('RESTOCK_WWR');
      actionsTaken.push('Switched AI PM to Fortress Nationalist, raised Defence budget to 27%, reinforced LAC & WWR');
    }
    if (q.includes('inflation') || q.includes('cpi') || q.includes('price')) {
      C.dispatch('COOL_INFLATION');
      C.dispatch('SET_POLICY', { gst: Math.max(13, s.policy.gst - 1), rbiRate: Math.min(7.5, s.rbiRate + 0.25) });
      actionsTaken.push(`Triggered FCI/RBI Inflation Shield, trimmed GST to ${s.policy.gst}% & set RBI Repo to ${s.rbiRate.toFixed(2)}%`);
    }
    if (q.includes('gdp') || q.includes('growth') || q.includes('factory') || q.includes('viksit') || q.includes('economy') || q.includes('tech')) {
      if (window.RaisinaAIPM) window.RaisinaAIPM.setPersona('viksit');
      C.dispatch('SET_BUDGET', { budget: { infra: 29, defence: 15, health: 15, agri: 14, science: 17, internal: 10 } });
      C.dispatch('SET_POLICY', { corporateTax: 19, gst: 15 });
      if (s.v95) s.v95.activeDoctrines = ['doc_viksit', 'doc_digital', 'doc_space'];
      actionsTaken.push('Activated Viksit Hyper-Reformer AI, cut Corp Tax to 19%, boosted Infra/Science capex & Growth Doctrines');
    }
    if (q.includes('election') || q.includes('vote') || q.includes('seat') || q.includes('approval') || q.includes('welfare') || q.includes('antyodaya')) {
      if (window.RaisinaAIPM) window.RaisinaAIPM.setPersona('antyodaya');
      C.dispatch('SET_BUDGET', { budget: { infra: 20, defence: 15, health: 23, agri: 21, science: 11, internal: 10 } });
      C.dispatch('SET_POLICY', { gst: 14 });
      if (s.parliament.politicalCapital >= 5) {
        s.parliament.politicalCapital -= 5;
        s.demographics.urban += 4; s.demographics.rural += 4; s.demographics.youth += 4;
      }
      actionsTaken.push('Switched to Antyodaya Consensus AI, lowered GST to 14%, boosted Health/Agri & launched voter outreach');
    }
    if (q.includes('deficit') || q.includes('debt') || q.includes('fiscal') || q.includes('rating')) {
      C.dispatch('BALANCE_BUDGET');
      if (s.v135 && !(s.actionCooldowns.v135_auction > 0)) {
        s.v135.auctionsHeld += 1; s.economy.deficit -= 0.32; s.economy.forex += 8; s.actionCooldowns.v135_auction = 8;
        actionsTaken.push('Balanced budget to 100% & ran 5G/6G Spectrum Auction (-0.32% Deficit, +$8B FX)');
      } else {
        s.economy.deficit = clamp(s.economy.deficit - 0.20, 1.5, 13.5);
        actionsTaken.push('Balanced budget to 100% & enacted fiscal consolidation sweep (-0.20% Deficit)');
      }
    }
    if (q.includes('cyber') || q.includes('hack')) {
      C.dispatch('CYBER_SWEEP');
      actionsTaken.push('Executed CERT-In Cyber Counter-Op on highest-threat sovereign grid');
    }
    if (q.includes('space') || q.includes('quantum') || q.includes('isro')) {
      if (s.v140 && s.v140.bas && s.v140.bas.modulesBuilt < 5 && s.parliament.politicalCapital >= 5) {
        s.parliament.politicalCapital -= 5; s.v140.bas.modulesBuilt += 1; s.economy.deficit += 0.18;
        actionsTaken.push(`Launched BAS-${s.v140.bas.modulesBuilt} Space Station module`);
      }
      if (s.v145 && Array.isArray(s.v145.quantum)) {
        s.v145.quantum[0].level = clamp(s.v145.quantum[0].level + 10, 20, 100);
        s.economy.deficit += 0.12;
        actionsTaken.push('Funded National Quantum Mission processor breakthrough (+10%)');
      }
    }
    if (q.includes('crisis') || q.includes('fix') || q.includes('sweep') || q.includes('emergency') || q.includes('stabilize')) {
      C.dispatch('BALANCE_BUDGET');
      C.dispatch('DISPATCH_COAL');
      C.dispatch('COOL_INFLATION');
      C.dispatch('BOOST_GRID_BESS');
      C.dispatch('REPLENISH_FERT');
      if (s.parliament.coalitionStability < 62) C.dispatch('ISSUE_WHIP');
      actionsTaken.push('Executed full cross-module Crisis Triage Sweep (Budget, Coal, CPI, Power BESS, Fertilizer, Floor)');
    }
    if (q.includes('auto') || q.includes('take over') || q.includes('play for me')) {
      if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('auto');
      actionsTaken.push('Engaged Autonomous AI PM Mode');
    } else if (q.includes('stop') || q.includes('manual') || q.includes('off')) {
      if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('off');
      actionsTaken.push('Returned control to Human PM (Manual Mode)');
    }

    if (!actionsTaken.length) {
      // Fallback: run one intelligent utility-scored AI PM cycle
      const n = window.RaisinaAIPM ? window.RaisinaAIPM.runDecisionCycle(true) : 0;
      actionsTaken.push(`Ran adaptive AI PM evaluation cycle (${n} top-scored directive(s) executed)`);
    }

    const summary = actionsTaken.join('; ');
    v.nlLog.unshift({ date: B.formatDate(s.month), cmd: text, result: summary });
    if (v.nlLog.length > 40) v.nlLog.pop();

    C.sanitizeState(s);
    B.clampAllState();
    B.addTicker(s, `PMO ORDER EXECUTED: "${text}" -> ${summary}`);
    B.AudioEngine.success();
    B.autoSave();
    B.renderAll();
    renderV165Content();
  }

  /* ---------------- 3. MONTHLY TICK: ELECTION AI & CUSTOM WEIGHTS ------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV165State(s);
    const ai = s.v160;

    if (!ai || ai.mode !== 'auto') return;

    // 1. Pre-Election Victory Mode Auto-Shift (final 12 months of each 60-mo term)
    const mToEl = getMonthsToElection(s);
    if (v.electionAutoShift && mToEl > 0 && mToEl <= 12) {
      // Gently shield voters from inflation & coalition turbulence heading into polling day
      if (s.economy.inflation >= 5.3 && window.RaisinaCore) {
        window.RaisinaCore.dispatch('COOL_INFLATION');
      }
      if (s.parliament.coalitionStability < 66 && s.parliament.politicalCapital >= 12 && window.RaisinaCore) {
        window.RaisinaCore.dispatch('ISSUE_WHIP');
      }
      if (s.policy.gst > 15 && s.month % 3 === 0) s.policy.gst -= 1;
      if (s.month % 4 === 0 && s.parliament.politicalCapital >= 6) {
        s.parliament.politicalCapital -= 4;
        // Target the lowest voter demographic block
        const demos = Object.entries(s.demographics).sort((a, b) => a[1] - b[1]);
        if (demos[0]) {
          s.demographics[demos[0][0]] = clamp(s.demographics[demos[0][0]] + 3.5, 5, 95);
          ai.decisionsTaken += 1;
          ai.log.unshift({
            date: B.formatDate(s.month),
            domain: 'ELECTION',
            score: 95,
            title: `Pre-Election Blitz: Targeted ${demos[0][0].toUpperCase()} Voters`,
            reason: `${mToEl} months to General Election — lifted weakest bloc to ${Math.round(s.demographics[demos[0][0]])}%.`
          });
        }
      }
    }

    // 2. Apply Custom 6-Axis AI Brain Focus Micro-Bonus if enabled
    if (v.customWeightsEnabled && v.customWeights) {
      const cw = v.customWeights;
      const topAxis = Object.entries(cw).sort((a, b) => b[1] - a[1])[0];
      if (topAxis && topAxis[1] >= 1.45) {
        const k = topAxis[0];
        if (k === 'economy') s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.03, -1.5, 11.5);
        else if (k === 'defence') s.defence.indigenousRatio = clamp(s.defence.indigenousRatio + 0.15, 25, 98);
        else if (k === 'tech') s.home.cyber = clamp(s.home.cyber + 0.20, 15, 100);
        else if (k === 'welfare') s.demographics.rural = clamp(s.demographics.rural + 0.20, 5, 95);
        else if (k === 'diplomacy') s.diplomacy.influence = clamp(s.diplomacy.influence + 0.15, 10, 100);
      }
    }
  }

  /* ---------------- 4. LIVE AI THOUGHT RIBBON UPDATER ------------------- */
  function updateLiveRibbon() {
    const B = window.RaisinaBridge;
    const rib = $('v165-ai-ribbon');
    const shell = document.querySelector('.war-room-shell');
    if (!B || !rib) return;
    const s = B.getState();
    const ai = s.v160;
    const show = Boolean(ai && ai.mode !== 'off');

    rib.classList.toggle('hidden', !show);
    if (shell) shell.classList.toggle('has-ai-ribbon', show);
    if (!show) return;

    const snap = window.RaisinaCore ? window.RaisinaCore.getTelemetrySnapshot() : null;
    const phase = detectStrategicPhase(s, snap);
    const latest = ai.log && ai.log[0] ? ai.log[0] : null;

    const modeBadge = $('v165-rib-mode');
    if (modeBadge) {
      modeBadge.textContent = ai.mode === 'auto' ? `AI AUTO · ${(ai.persona || 'chanakya').toUpperCase()}` : 'AI CO-PILOT';
      modeBadge.className = `badge mono ${ai.mode === 'auto' ? 'badge-emerald' : 'badge-blue'}`;
    }
    if ($('v165-rib-phase')) $('v165-rib-phase').textContent = phase;
    if ($('v165-rib-thought')) {
      $('v165-rib-thought').textContent = latest
        ? `[${latest.domain} · ${latest.score}] ${latest.title} — ${latest.reason}`
        : `Monitoring 38 modules · ${ai.decisionsTaken} total directives executed.`;
    }
    if ($('btn-v165-rib-toggle')) {
      $('btn-v165-rib-toggle').textContent = ai.mode === 'auto' ? 'PAUSE AI' : 'GO AUTO';
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV165Modal(tab = 'council') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV165Tab(tab);
    $('modal-v165').classList.remove('hidden');
  }

  function switchV165Tab(tab) {
    activeV165Tab = tab;
    document.querySelectorAll('#v165-tabs [data-v165-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v165Tab === tab));
    ['council', 'orders', 'election', 'custom'].forEach((k) => {
      const el = $(`v165-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV165Content();
  }

  function renderV165Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV165State(s);

    if (activeV165Tab === 'council') renderCouncil(s, v, B);
    if (activeV165Tab === 'orders') renderOrders(s, v, B);
    if (activeV165Tab === 'election') renderElection(s, v, B);
    if (activeV165Tab === 'custom') renderCustomWeights(s, v, B);
  }

  function renderCouncil(s, v, B) {
    const briefs = buildMinisterBriefs(s, B);
    const urgentN = briefs.filter((b) => b.sev === 'urgent').length;
    const readyN = briefs.filter((b) => b.motion.ok).length;

    $('v165-coun-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">URGENT MINISTRIES</span><span class="metric-val mono ${urgentN > 0 ? 'val-danger' : 'val-good'}">${urgentN} / 4</span><span class="metric-sub">Live 4-Minister Audit</span></div>
      <div class="metric-box"><span class="metric-label">ACTIONABLE MOTIONS</span><span class="metric-val mono val-good">${readyN} / 4</span><span class="metric-sub">Ready for PM Sign-Off</span></div>
      <div class="metric-box"><span class="metric-label">MOTIONS APPROVED</span><span class="metric-val mono">${v.motionsApproved}</span><span class="metric-sub">Cabinet Consensus Record</span></div>
    `;

    $('v165-ministers-grid').innerHTML = briefs.map((b, idx) => `
      <div class="v165-minister-card sev-${b.sev}">
        <div class="item-top-row">
          <div>
            <span class="badge badge-neutral mono">${B.esc(b.role)}</span>
            <strong style="margin-left:6px;font-size:13.5px;color:#f8f2e4;">${B.esc(b.name)}</strong>
          </div>
          <span class="badge mono ${b.sev === 'urgent' ? 'badge-crimson' : b.sev === 'watch' ? 'badge-saffron' : 'badge-emerald'}">${b.sev.toUpperCase()}</span>
        </div>
        <p class="small-muted">${B.esc(b.diag)}</p>
        <div class="guide-box" style="padding:8px 10px;">
          <span class="small-muted mono" style="font-size:10px;">PROPOSED MOTION</span>
          <div style="font-size:12px;font-weight:700;margin-top:2px;">${B.esc(b.motion.label)}</div>
        </div>
        <button type="button" class="btn-secondary" style="margin-top:auto;" data-min-motion="${idx}" ${b.motion.ok ? '' : 'disabled'}>
          ${b.motion.ok ? 'APPROVE MINISTER MOTION ▶' : 'COOLDOWN / LOW PC'}
        </button>
      </div>
    `).join('');

    $('v165-ministers-grid').querySelectorAll('[data-min-motion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = briefs[Number(btn.dataset.minMotion)];
        if (!b || !b.motion.ok) return;
        b.motion.run();
        v.motionsApproved += 1;
        if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
        B.clampAllState();
        B.addTicker(s, `AI CABINET COUNCIL: Approved ${b.name} motion — ${b.motion.label}`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCouncil(s, v, B);
      });
    });
  }

  function renderOrders(s, v, B) {
    $('v165-nl-count').textContent = `${v.nlLog.length} ORDERS`;
    const logEl = $('v165-nl-log');
    logEl.innerHTML = v.nlLog.length
      ? v.nlLog.map((l) => `
          <div class="alert-item sev-good">
            <div class="item-top-row"><span class="item-title">PM: "${B.esc(l.cmd)}"</span><span class="item-meta mono">${B.esc(l.date)}</span></div>
            <span class="item-body mono">AI PM: ${B.esc(l.result)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">AI Secretariat listening. Enter an order above or tap any preset chip.</span></div>';
  }

  function renderElection(s, v, B) {
    const mToEl = getMonthsToElection(s);
    const inWindow = mToEl <= 12;
    const app = B.getApproval(s);

    $('v165-el-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">NEXT LOK SABHA POLL</span><span class="metric-val mono ${inWindow ? 'val-warn' : 'val-good'}">${mToEl} Months</span><span class="metric-sub">${inWindow ? 'PRE-ELECTION BLITZ WINDOW' : 'Mid-Term Governance'}</span></div>
      <div class="metric-box"><span class="metric-label">PROJECTED SEATS</span><span class="metric-val mono ${s.parliament.seats >= 272 ? 'val-good' : 'val-danger'}">${s.parliament.seats} / 543</span><span class="metric-sub">Majority Line: 272</span></div>
      <div class="metric-box"><span class="metric-label">PUBLIC APPROVAL</span><span class="metric-val mono">${app.toFixed(1)}%</span><span class="metric-sub">Coalition: ${Math.round(s.parliament.coalitionStability)}%</span></div>
    `;

    const tog = $('btn-v165-el-toggle');
    if (tog) {
      tog.classList.toggle('on', Boolean(v.electionAutoShift));
      tog.textContent = v.electionAutoShift ? 'AUTO-SHIFT ON' : 'AUTO-SHIFT OFF';
    }
    if ($('v165-el-status')) {
      $('v165-el-status').textContent = inWindow ? 'POLL BLITZ ACTIVE' : `${mToEl} MO TO POLLS`;
      $('v165-el-status').className = `badge mono ${inWindow ? 'badge-crimson' : 'badge-saffron'}`;
    }

    $('v165-el-demographics').innerHTML = Object.entries(s.demographics).map(([k, val]) => `
      <div class="meter-row"><span>${k.toUpperCase()} Voters</span><span class="mono">${Math.round(val)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${val >= 60 ? 'fill-emerald' : val >= 45 ? 'fill-saffron' : 'fill-crimson'}" style="width:${Math.round(val)}%"></div></div>
    `).join('');

    const elActs = [
      { id: 'el_rally', title: 'AI-Targeted Weakest-Demographic Mega Rally', sub: '+6 to Lowest Voter Bloc, +3 Coalition · -5 PC', pc: 5, run: () => { const low = Object.entries(s.demographics).sort((a, b) => a[1] - b[1])[0]; if (low) s.demographics[low[0]] += 6; s.parliament.coalitionStability += 3; } },
      { id: 'el_price', title: 'Pre-Election Household Relief & GST Trim', sub: '-0.45% CPI, +4 Urban, +4 Rural · +0.18% Deficit', pc: 0, run: () => { s.economy.inflation -= 0.45; s.demographics.urban += 4; s.demographics.rural += 4; s.economy.deficit += 0.18; } },
      { id: 'el_allies', title: 'NDA Seat-Sharing Harmony Summit', sub: '+10 Coalition Stability, +8 All 6 Allies Loyalty · -5 PC', pc: 5, run: () => { s.parliament.coalitionStability += 10; if (s.v110 && Array.isArray(s.v110.allies)) s.v110.allies.forEach((a) => { a.loyalty = clamp(a.loyalty + 8, 15, 100); }); } }
    ];

    $('v165-el-actions').innerHTML = elActs.map((a) => {
      const cd = s.actionCooldowns['v165_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-el-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'RELIEF')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v165-el-actions').querySelectorAll('[data-el-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = elActs.find((x) => x.id === btn.dataset.elAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['v165_' + act.id] = 4;
        B.clampAllState();
        B.addTicker(s, `ELECTION WAR ROOM: Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderElection(s, v, B);
      });
    });
  }

  function renderCustomWeights(s, v, B) {
    const cw = v.customWeights;
    const tog = $('btn-v165-cw-toggle');
    if (tog) {
      tog.classList.toggle('on', Boolean(v.customWeightsEnabled));
      tog.textContent = v.customWeightsEnabled ? 'CUSTOM ON' : 'CUSTOM OFF';
    }
    $('v165-cw-badge').textContent = v.customWeightsEnabled ? 'CUSTOM BRAIN ACTIVE ✓' : 'ARCHETYPE DEFAULT';
    $('v165-cw-badge').className = `badge mono ${v.customWeightsEnabled ? 'badge-emerald' : 'badge-blue'}`;

    const labels = [
      ['crisis', 'Crisis Containment Priority'],
      ['economy', 'Economy, GDP & Exports'],
      ['defence', 'Defence, Borders & Triad'],
      ['tech', 'Deep Tech, DPI, Space & Quantum'],
      ['welfare', 'Welfare, CPI, Water & Voters'],
      ['diplomacy', 'Diplomacy & Global Influence']
    ];

    $('v165-cw-sliders').innerHTML = labels.map(([k, lbl]) => `
      <div class="slider-row">
        <div class="slider-head"><label>${lbl}</label><span class="mono">${Number(cw[k] || 1).toFixed(2)}x</span></div>
        <input type="range" data-cw-key="${k}" min="0.50" max="2.00" step="0.05" value="${Number(cw[k] || 1).toFixed(2)}" />
      </div>
    `).join('');

    $('v165-cw-sliders').querySelectorAll('[data-cw-key]').forEach((inp) => {
      inp.addEventListener('input', () => {
        cw[inp.dataset.cwKey] = Number(inp.value);
        B.autoSave();
        renderCustomWeights(s, v, B);
      });
    });

    const sorted = Object.entries(cw).sort((a, b) => b[1] - a[1]);
    $('v165-cw-summary').innerHTML = `
      <h4>Custom Brain Focus Profile</h4>
      <p><strong>Primary Focus:</strong> ${sorted[0][0].toUpperCase()} (${Number(sorted[0][1]).toFixed(2)}x)<br/>
      <strong>Secondary Focus:</strong> ${sorted[1][0].toUpperCase()} (${Number(sorted[1][1]).toFixed(2)}x)<br/>
      <strong>Passive Synergy:</strong> ${v.customWeightsEnabled && sorted[0][1] >= 1.45 ? `ACTIVE monthly micro-boost to ${sorted[0][0].toUpperCase()}.` : 'Set any axis >= 1.45x & toggle CUSTOM ON to activate.'}</p>
    `;
  }

  function dockV165Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v165-council');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = "'";
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV165Button();

    if ($('btn-v165-council')) $('btn-v165-council').addEventListener('click', () => openV165Modal('council'));
    if ($('btn-close-v165')) $('btn-close-v165').addEventListener('click', () => $('modal-v165').classList.add('hidden'));

    document.querySelectorAll('#v165-tabs [data-v165-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV165Tab(b.dataset.v165Tab));
    });

    // Live Ribbon Controls
    if ($('btn-v165-rib-step')) {
      $('btn-v165-rib-step').addEventListener('click', () => {
        if (!window.RaisinaAIPM) return;
        const n = window.RaisinaAIPM.runDecisionCycle(true);
        B.autoSave(); B.renderAll(); B.AudioEngine.click();
        B.showToast(`AI PM stepped 1 cycle (${n} directive(s) executed).`, 'info');
      });
    }
    if ($('btn-v165-rib-toggle')) {
      $('btn-v165-rib-toggle').addEventListener('click', () => {
        if (!window.RaisinaAIPM) return;
        const st = window.RaisinaAIPM.getStatus();
        window.RaisinaAIPM.setMode(st && st.mode === 'auto' ? 'copilot' : 'auto');
        B.AudioEngine.click(); B.renderAll();
      });
    }
    if ($('btn-v165-rib-open')) $('btn-v165-rib-open').addEventListener('click', () => openV165Modal('council'));

    // Approve all ready consensus motions
    if ($('btn-v165-approve-all')) {
      $('btn-v165-approve-all').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV165State(s);
        const briefs = buildMinisterBriefs(s, B);
        let ran = 0;
        briefs.forEach((b) => {
          if (b.motion.ok) { b.motion.run(); ran++; v.motionsApproved++; }
        });
        if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
        B.clampAllState(); B.autoSave(); B.renderAll();
        B.AudioEngine.success();
        B.showToast(`Approved ${ran} AI Cabinet consensus motion(s)!`, 'success');
        renderV165Content();
      });
    }

    // Natural-Language Console
    const runNl = () => {
      const inp = $('v165-nl-input');
      if (!inp || !inp.value.trim()) return;
      executeNaturalOrder(inp.value);
      inp.value = '';
    };
    if ($('btn-v165-nl-send')) $('btn-v165-nl-send').addEventListener('click', runNl);
    if ($('v165-nl-input')) $('v165-nl-input').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') runNl(); });
    document.querySelectorAll('#v165-quick-chips [data-nl-cmd]').forEach((chip) => {
      chip.addEventListener('click', () => executeNaturalOrder(chip.dataset.nlCmd));
    });

    // Election Auto-Shift & Custom Weights toggles
    if ($('btn-v165-el-toggle')) {
      $('btn-v165-el-toggle').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV165State(s);
        v.electionAutoShift = !v.electionAutoShift;
        B.AudioEngine.click(); B.autoSave(); renderElection(s, v, B);
      });
    }
    if ($('btn-v165-cw-toggle')) {
      $('btn-v165-cw-toggle').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV165State(s);
        v.customWeightsEnabled = !v.customWeightsEnabled;
        B.AudioEngine.click(); B.autoSave(); renderCustomWeights(s, v, B);
      });
    }
    if ($('btn-v165-cw-reset')) {
      $('btn-v165-cw-reset').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV165State(s);
        v.customWeights = { crisis: 1.0, economy: 1.0, defence: 1.0, tech: 1.0, welfare: 1.0, diplomacy: 1.0 };
        B.AudioEngine.click(); B.autoSave(); renderCustomWeights(s, v, B);
      });
    }
    if ($('btn-v165-open-v160')) {
      $('btn-v165-open-v160').addEventListener('click', () => {
        $('modal-v165').classList.add('hidden');
        if ($('btn-v160-aipm')) $('btn-v160-aipm').click();
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === "'") openV165Modal('council');
      else if (ev.key === 'Escape' && $('modal-v165')) $('modal-v165').classList.add('hidden');
    });

    updateLiveRibbon();
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV165State(B.getState());
    updateLiveRibbon();
    if ($('modal-v165') && !$('modal-v165').classList.contains('hidden')) {
      renderV165Content();
    }
  }

  window.RaisinaAICabinetV165 = { onInit, onPassiveTick, onRender, executeNaturalOrder };
})();