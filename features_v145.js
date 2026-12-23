/* ==========================================================================
   RAISINA COMMAND v14.5 — NATIONAL QUANTUM MISSION, 16TH FINANCE COMMISSION,
   STRATEGIC NARRATIVE COMMAND & IRON-PM CHALLENGE MUTATORS
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 NATIONAL QUANTUM MISSION PILLARS --------------- */
  const QUANTUM_BASE = [
    { id: 'qm_qubits', name: '1,000-Qubit Superconducting & Photonic Chips', role: 'IISc / TIFR / IIT Hubs', level: 48, desc: 'Indigenous logical qubit fabrication for cryptography, drug discovery & radar simulation.' },
    { id: 'qm_qkd',    name: '2,000km Satellite & Fibre QKD Network',        role: 'Hack-Proof Comms',      level: 54, desc: 'Entanglement-based quantum key links connecting South Block, Tri-Service HQs & RBI.' },
    { id: 'qm_pqc',    name: 'Post-Quantum Cryptography (PQC) Banking Lock', role: 'UPI & Sovereign Rails', level: 58, desc: 'Upgrades Indian banking, Aadhaar & defence ciphers against future quantum decryption.' },
    { id: 'qm_llm',    name: 'Sovereign Indic Foundation AI Foundry',        role: '22-Language Models',    level: 60, desc: 'Domestic open-weight multimodal AI powering governance, defence analytics & startups.' }
  ];

  /* ---------------- 2. 4 STRATEGIC NARRATIVE PILLARS -------------------- */
  const NARRATIVE_BASE = [
    { id: 'nr_dd',     name: 'DD India Global Multilingual Network',         level: 58, desc: '24x7 international newsroom projecting Indian perspectives across Asia, Africa & Europe.' },
    { id: 'nr_pib',    name: 'PIB AI Real-Time Fact-Check & Deepfake Grid',  level: 62, desc: 'Detects synthetic election deepfakes & financial rumours within minutes of upload.' },
    { id: 'nr_raisina',name: 'Raisina Dialogue & Global Think-Tank Track',   level: 68, desc: 'Convenes heads of state, naval chiefs & Nobel economists in New Delhi annually.' },
    { id: 'nr_coprod', name: 'International Cinema & Cultural Co-Productions',level: 60, desc: 'Expands Indian storytelling, documentaries & streaming exports across 90+ countries.' }
  ];

  /* ---------------- 3. 6 IRON-PM CHALLENGE MUTATORS --------------------- */
  const CHALLENGE_MUTATORS = [
    {
      id: 'ch_stagflation', name: 'Global Stagflation Headwind', mult: 0.25,
      desc: 'Persistent global supply inflation adds +0.14% CPI & -0.04% GDP drag every month.',
      tick: (s) => { s.economy.inflation = clamp(s.economy.inflation + 0.14, 1.2, 16.5); s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 0.04, -1.5, 11.5); }
    },
    {
      id: 'ch_twofront', name: 'Two-Front Grey-Zone Pressure', mult: 0.25,
      desc: 'Coordinated frontier probing raises Northern & Western border tensions +0.65%/mo.',
      tick: (s) => { s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension + 0.65, 8, 95); s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension + 0.65, 8, 95); }
    },
    {
      id: 'ch_frbm', name: 'Strict FRBM 4.8% Fiscal Discipline Rule', mult: 0.20,
      desc: 'Bond markets punish Fiscal Deficit above 4.8% with -$2.0B Forex & -0.35 Business/mo.',
      tick: (s) => { if (s.economy.deficit > 4.8) { s.economy.forex = clamp(s.economy.forex - 2.0, 140, 1400); s.demographics.business = clamp(s.demographics.business - 0.35, 5, 95); } }
    },
    {
      id: 'ch_elnino', name: 'El Niño Monsoon Volatility', mult: 0.15,
      desc: 'Climate swings tug IMD Monsoon LPA lower and add seasonal food price friction.',
      tick: (s, B) => { if (s.realismV22 && Math.random() < 0.35) s.realismV22.monsoonLpa = Math.round(clamp(s.realismV22.monsoonLpa - B.rnd(1, 3), 76, 112)); }
    },
    {
      id: 'ch_apt', name: 'Hostile State-APT Cyber Escalation', mult: 0.20,
      desc: 'State-backed hackers intensify probes (+1.4%/mo) across all 4 sovereign cyber grids.',
      tick: (s) => { if (s.v105 && Array.isArray(s.v105.cyberGrids)) s.v105.cyberGrids.forEach((g) => { g.threat = clamp(g.threat + 1.4, 8, 96); }); }
    },
    {
      id: 'ch_coalition', name: 'Restless Coalition Floor Politics', mult: 0.15,
      desc: 'Regional bargaining trims Coalition Stability by -0.45%/mo unless actively managed.',
      tick: (s) => { s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 0.45, 10, 100); }
    }
  ];

  let activeV145Tab = 'quantum';

  function ensureV145State(s) {
    if (!s.v145) {
      s.v145 = {
        quantum: QUANTUM_BASE.map((q) => ({ ...q })),
        logicalQubits: 64,
        devolutionPct: 41,
        gstSimplified: false,
        narrative: NARRATIVE_BASE.map((n) => ({ ...n })),
        disinfoHeat: 32,
        mutators: {}
      };
    }
    return s.v145;
  }

  function getChallengeMultiplier(v) {
    let m = 1.0;
    CHALLENGE_MUTATORS.forEach((c) => {
      if (v.mutators && v.mutators[c.id]) m += c.mult;
    });
    return Number(m.toFixed(2));
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV145State(s);

    // 1. National Quantum Mission Passive Dividend
    const avgQ = v.quantum.reduce((a, q) => a + q.level, 0) / v.quantum.length;
    v.logicalQubits = Math.round(clamp(32 + Math.pow(avgQ / 10, 2.2) * 6.5, 32, 1600));
    if (avgQ >= 80) {
      s.home.cyber = clamp(s.home.cyber + 0.35, 15, 100);
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      if (s.v85 && s.v85.rnd) s.v85.rnd.patentsK = Math.round(clamp(s.v85.rnd.patentsK + 1.5, 70, 600));
    }

    // 2. 16th Finance Commission Vertical Devolution Dynamics (baseline = 41%)
    const devDelta = v.devolutionPct - 41;
    if (devDelta !== 0) {
      s.economy.deficit = clamp(s.economy.deficit + devDelta * 0.018, 1.5, 13.5);
      s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + devDelta * 0.14, 10, 100);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + devDelta * 0.012, -1.5, 11.5);
      if (s.v16 && Array.isArray(s.v16.cms)) {
        s.v16.cms.forEach((c) => { c.alignment = clamp(c.alignment + devDelta * 0.12, 15, 100); });
      }
    }

    // 3. Strategic Narrative vs Disinformation Heat
    const avgNar = v.narrative.reduce((a, n) => a + n.level, 0) / v.narrative.length;
    v.disinfoHeat = Math.round(clamp(v.disinfoHeat + B.rnd(-3.0, 3.4) - (avgNar - 60) * 0.08, 12, 88));
    if (avgNar >= v.disinfoHeat + 18) {
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.16, 10, 100);
      if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 0.35, 8, 95);
    } else if (v.disinfoHeat > avgNar) {
      if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum + 0.45, 8, 95);
      s.home.stability = clamp(s.home.stability - 0.25, 10, 100);
    }

    // 4. Execute Active Iron-PM Challenge Mutators
    CHALLENGE_MUTATORS.forEach((c) => {
      if (v.mutators && v.mutators[c.id]) c.tick(s, B);
    });
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV145Modal(tab = 'quantum') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV145Tab(tab);
    $('modal-v145').classList.remove('hidden');
  }

  function switchV145Tab(tab) {
    activeV145Tab = tab;
    document.querySelectorAll('#v145-tabs [data-v145-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v145Tab === tab));
    ['quantum', 'fedfin', 'narrative', 'challenges'].forEach((k) => {
      const el = $(`v145-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV145Content();
  }

  function renderV145Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV145State(s);

    if (activeV145Tab === 'quantum') renderQuantum(s, v, B);
    if (activeV145Tab === 'fedfin') renderFedFin(s, v, B);
    if (activeV145Tab === 'narrative') renderNarrative(s, v, B);
    if (activeV145Tab === 'challenges') renderChallenges(s, v, B);
  }

  function renderQuantum(s, v, B) {
    const avg = Math.round(v.quantum.reduce((a, q) => a + q.level, 0) / v.quantum.length);
    const active = avg >= 80;

    $('v145-q-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">QUANTUM SOVEREIGNTY</span><span class="metric-val mono ${active ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${active ? 'Cyber, Patent & FX Bonus ACTIVE' : 'Reach 80%+ for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">LOGICAL QUBIT CAPACITY</span><span class="metric-val mono val-good">${v.logicalQubits} Qubits</span><span class="metric-sub">Target: 1,000+ Qubits</span></div>
      <div class="metric-box"><span class="metric-label">CYBER SHIELD / TECH</span><span class="metric-val mono">${Math.round(s.home.cyber)}%</span><span class="metric-sub">Post-Quantum Resilient</span></div>
    `;

    $('v145-q-grid').innerHTML = v.quantum.map((q) => {
      const cd = s.actionCooldowns['qm_' + q.id] || 0;
      const lvl = Math.round(q.level);
      return `
        <div class="v145-card ${lvl >= 84 ? 'apex' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(q.role)}</span>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-saffron'}">${lvl}%</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(q.name)}</strong>
          <p class="small-muted">${B.esc(q.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-qm="${q.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'GLOBAL QUANTUM APEX ✓' : cd > 0 ? `LAB CYCLE (${cd} MO)` : 'FUND BREAKTHROUGH (+11% / +0.14% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v145-q-grid').querySelectorAll('[data-up-qm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = v.quantum.find((x) => x.id === btn.dataset.upQm);
        if (!q) return;
        q.level = clamp(q.level + 11, 20, 100);
        s.economy.deficit += 0.14;
        s.home.cyber += 3;
        s.demographics.youth += 2.5;
        if (q.id === 'qm_llm') { s.economy.gdpGrowth += 0.08; s.economy.forex += 5; }
        if (q.id === 'qm_qkd') s.defence.sectors.cyber_space.readiness += 4;
        s.actionCooldowns['qm_' + q.id] = 3;
        B.clampAllState();
        B.addTicker(s, `NATIONAL QUANTUM MISSION: Advanced "${q.name}" to ${Math.round(q.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderQuantum(s, v, B);
      });
    });
  }

  function renderFedFin(s, v, B) {
    const avgCM = s.v16 && Array.isArray(s.v16.cms) ? Math.round(s.v16.cms.reduce((a, c) => a + c.alignment, 0) / s.v16.cms.length) : 62;
    const d = v.devolutionPct - 41;

    $('v145-fc-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">16TH FC DEVOLUTION</span><span class="metric-val mono val-good">${v.devolutionPct}%</span><span class="metric-sub">Baseline: 41% of Divisible Pool</span></div>
      <div class="metric-box"><span class="metric-label">CHIEF MINISTERS ALIGNMENT</span><span class="metric-val mono">${avgCM}%</span><span class="metric-sub">Coalition: ${Math.round(s.parliament.coalitionStability)}%</span></div>
      <div class="metric-box"><span class="metric-label">GST ARCHITECTURE</span><span class="metric-val mono ${v.gstSimplified ? 'val-good' : 'val-warn'}">${v.gstSimplified ? '3-SLAB SIMPLE ✓' : 'LEGACY 4-SLAB'}</span><span class="metric-sub">Effective GST: ${s.policy.gst}%</span></div>
    `;

    $('v145-dev-badge').textContent = `${v.devolutionPct}% TO STATES`;
    $('v145-dev-val').textContent = `${v.devolutionPct}%`;
    if ($('v145-dev-slider')) $('v145-dev-slider').value = v.devolutionPct;

    $('v145-dev-effects').innerHTML = `
      <h4>Live Monthly Devolution Impact (${v.devolutionPct}%)</h4>
      <p class="mono" style="font-size:11.5px;">
        Centre Deficit Δ: ${d >= 0 ? '+' : ''}${(d * 0.018).toFixed(3)}%/mo · Coalition Δ: ${d >= 0 ? '+' : ''}${(d * 0.14).toFixed(2)}%/mo<br/>
        State GDP Boost Δ: ${d >= 0 ? '+' : ''}${(d * 0.012).toFixed(3)}%/mo · CM Alignment Δ: ${d >= 0 ? '+' : ''}${(d * 0.12).toFixed(2)}%/mo
      </p>
    `;

    const actions = [
      { id: 'fc_gst3', title: 'Enact 3-Slab GST Council Rate Simplification', sub: 'One-time structural reform: +0.20% GDP, +6 Business, -0.25% CPI · -8 PC', pc: 8, disabled: v.gstSimplified, run: () => { v.gstSimplified = true; s.modifiers.gdpGrowth += 0.20; s.demographics.business += 6; s.economy.inflation -= 0.25; B.addMilestone(s, 'Enacted 3-Slab GST Council Simplification.'); } },
      { id: 'fc_green', title: 'Performance Grant: State Green-Grid & DISCOM Clean-Up', sub: '+3 Clean Grid, +5 Coalition, +4 CM Alignment · Def +0.16%', run: () => { s.economy.deficit += 0.16; s.parliament.coalitionStability += 5; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 3, 38, 78); if (s.v16 && s.v16.cms) s.v16.cms.forEach((c) => { c.alignment = clamp(c.alignment + 4, 15, 100); }); } },
      { id: 'fc_urban', title: 'Performance Grant: Municipal Bond & Urban Reform Bonus', sub: '+6 All Metro Transit, +4 Urban, +0.10% GDP · Def +0.15%', run: () => { s.economy.deficit += 0.15; s.demographics.urban += 4; s.economy.gdpGrowth += 0.10; if (s.v65 && s.v65.metros) s.v65.metros.forEach((m) => { m.transit = clamp(m.transit + 6, 35, 99); }); } },
      { id: 'fc_fisc',  title: 'State FRBM Debt-Discipline Matching Incentive', sub: '-0.30% Debt, -0.18% Deficit, +4 Stability · -4 PC', pc: 4, run: () => { s.economy.debt -= 0.30; s.economy.deficit -= 0.18; s.home.stability += 4; } }
    ];

    $('v145-fc-actions').innerHTML = actions.map((a) => {
      const cd = s.actionCooldowns['fc_' + a.id] || 0;
      const dis = cd > 0 || a.disabled;
      return `
        <button type="button" class="diplo-btn" data-fc-act="${a.id}" ${dis ? 'disabled' : ''}>
          <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${a.disabled ? 'ENACTED ✓' : cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'GRANT')}</span></span>
          <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
        </button>
      `;
    }).join('');

    $('v145-fc-actions').querySelectorAll('[data-fc-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.fcAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns['fc_' + act.id] = 4;
        B.clampAllState();
        B.addTicker(s, `16TH FINANCE COMMISSION: Executed "${act.title}".`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderFedFin(s, v, B);
      });
    });
  }

  function renderNarrative(s, v, B) {
    const avg = Math.round(v.narrative.reduce((a, n) => a + n.level, 0) / v.narrative.length);
    const winning = avg >= v.disinfoHeat + 18;

    $('v145-nar-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">NARRATIVE REACH</span><span class="metric-val mono ${winning ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${winning ? 'Soft-Power Edge ACTIVE' : 'Stay +18 Above Disinfo'}</span></div>
      <div class="metric-box"><span class="metric-label">DISINFO PRESSURE</span><span class="metric-val mono ${v.disinfoHeat >= 58 ? 'val-danger' : 'val-good'}">${v.disinfoHeat} / 100</span><span class="metric-sub">Deepfakes &amp; Rumour Heat</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL INFLUENCE</span><span class="metric-val mono val-good">${Math.round(s.diplomacy.influence)} / 100</span><span class="metric-sub">Public Approval: ${B.getApproval(s).toFixed(1)}%</span></div>
    `;

    const fBtn = $('btn-v145-factblitz');
    if (fBtn) {
      const cd = s.actionCooldowns.v145_fact || 0;
      fBtn.disabled = cd > 0;
      fBtn.textContent = cd > 0 ? `FACT-CHECK COOLDOWN (${cd} MO)` : 'LAUNCH PIB FACT-CHECK BLITZ (-4 PC)';
    }

    $('v145-nar-grid').innerHTML = v.narrative.map((n) => {
      const cd = s.actionCooldowns['nr_' + n.id] || 0;
      const lvl = Math.round(n.level);
      return `
        <div class="v145-card ${lvl >= 84 ? 'apex' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(n.name)}</strong>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(n.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-nar="${n.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'GLOBAL VOICE ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'EXPAND REACH (+10% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v145-nar-grid').querySelectorAll('[data-up-nar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = v.narrative.find((x) => x.id === btn.dataset.upNar);
        if (!n) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        n.level = clamp(n.level + 10, 20, 100);
        v.disinfoHeat = Math.round(clamp(v.disinfoHeat - 7, 12, 88));
        s.diplomacy.influence += 2.5;
        if (n.id === 'nr_pib') s.home.stability += 2.5;
        if (n.id === 'nr_coprod') { s.economy.forex += 4; s.demographics.youth += 2; }
        s.actionCooldowns['nr_' + n.id] = 3;
        B.clampAllState();
        B.addTicker(s, `STRATEGIC NARRATIVE: Upgraded "${n.name}" to ${Math.round(n.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderNarrative(s, v, B);
      });
    });
  }

  function renderChallenges(s, v, B) {
    const activeN = CHALLENGE_MUTATORS.filter((c) => v.mutators[c.id]).length;
    const mult = getChallengeMultiplier(v);
    const basePts = Math.round(s.economy.gdp * 70 + B.getApproval(s) * 2.5 + B.getSecurityIndex(s) * 2.0 + s.diplomacy.influence * 1.8);
    const prestigeScore = Math.round(basePts * mult);

    $('v145-ch-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE MUTATORS</span><span class="metric-val mono ${activeN > 0 ? 'val-danger' : 'val-good'}">${activeN} / ${CHALLENGE_MUTATORS.length}</span><span class="metric-sub">Toggle Anytime</span></div>
      <div class="metric-box"><span class="metric-label">SCORE MULTIPLIER</span><span class="metric-val mono val-good">${mult.toFixed(2)}x</span><span class="metric-sub">Up to 2.20x Iron-PM Tier</span></div>
      <div class="metric-box"><span class="metric-label">ADJUSTED PRESTIGE SCORE</span><span class="metric-val mono val-good">${prestigeScore.toLocaleString()}</span><span class="metric-sub">Base ${basePts.toLocaleString()} × ${mult.toFixed(2)}x</span></div>
    `;

    $('v145-ch-grid').innerHTML = CHALLENGE_MUTATORS.map((c) => {
      const on = Boolean(v.mutators[c.id]);
      return `
        <div class="v145-mutator-card ${on ? 'active' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;">${B.esc(c.name)}</strong>
            <span class="badge mono ${on ? 'badge-crimson' : 'badge-neutral'}">+${c.mult.toFixed(2)}x</span>
          </div>
          <p class="small-muted">${B.esc(c.desc)}</p>
          <button type="button" class="auto-toggle-btn ${on ? 'on' : ''}" style="align-self:flex-start;" data-tog-mut="${c.id}">
            ${on ? 'MUTATOR ACTIVE ✓' : 'ENABLE CHALLENGE'}
          </button>
        </div>
      `;
    }).join('');

    $('v145-ch-grid').querySelectorAll('[data-tog-mut]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.togMut;
        v.mutators[id] = !v.mutators[id];
        B.AudioEngine.click();
        B.autoSave();
        renderChallenges(s, v, B);
      });
    });
  }

  function dockV145Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v145-quantum');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = ',';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV145Button();

    if ($('btn-v145-quantum')) $('btn-v145-quantum').addEventListener('click', () => openV145Modal('quantum'));
    if ($('btn-close-v145')) $('btn-close-v145').addEventListener('click', () => $('modal-v145').classList.add('hidden'));

    document.querySelectorAll('#v145-tabs [data-v145-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV145Tab(b.dataset.v145Tab));
    });

    if ($('v145-dev-slider')) {
      $('v145-dev-slider').addEventListener('input', (ev) => {
        const s = B.getState(); const v = ensureV145State(s);
        v.devolutionPct = Number(ev.target.value);
        B.autoSave();
        renderFedFin(s, v, B);
      });
    }

    if ($('btn-v145-factblitz')) {
      $('btn-v145-factblitz').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV145State(s);
        if (s.actionCooldowns.v145_fact > 0) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        v.disinfoHeat = Math.round(clamp(v.disinfoHeat - 22, 12, 88));
        s.home.stability += 3;
        if (s.opsV13) s.opsV13.oppMomentum = clamp(s.opsV13.oppMomentum - 5, 8, 95);
        s.actionCooldowns.v145_fact = 4;
        B.clampAllState();
        B.addTicker(s, 'PIB FACT-CHECK BLITZ: Dismantled viral deepfake networks — Disinfo Heat slashed!');
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderNarrative(s, v, B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === ',') openV145Modal('quantum');
      else if (ev.key === 'Escape' && $('modal-v145')) $('modal-v145').classList.add('hidden');
    });

    window.openRaisinaQuantum = openV145Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV145State(B.getState());
    if ($('modal-v145') && !$('modal-v145').classList.contains('hidden')) {
      renderV145Content();
    }
  }

  window.RaisinaFeaturesV145 = { onInit, onPassiveTick, onRender };
})();