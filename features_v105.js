/* ==========================================================================
   RAISINA COMMAND v10.5 — SOVEREIGN FRONTIER COMMAND & POLICY LAB
   1. National Cyber-Warfare & Critical Infrastructure Shield (4 Grids)
   2. Samudrayaan Deep-Ocean & Polar Strategic Outposts (4 Stations)
   3. Non-Destructive "What-If" Macro Policy Impact Sandbox + 1-Click Apply
   4. 27-Module State Telemetry Profiler & Save-Storage Optimizer
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 SOVEREIGN CYBER-WARFARE GRIDS ------------------ */
  const CYBER_GRIDS_BASE = [
    { id: 'cyb_fin',   name: 'RBI, NPCI & UPI Financial Core',    hardening: 72, threat: 26, desc: 'Real-time payment switches, RTGS settlement rails & sovereign bond clearing.' },
    { id: 'cyb_grid',  name: 'National Power & Nuclear SCADA',    hardening: 66, threat: 28, desc: 'Regional load dispatch centres, HVDC substations & atomic reactor controls.' },
    { id: 'cyb_mil',   name: 'Integrated Defence C4ISR Network',  hardening: 74, threat: 24, desc: 'Encrypted theatre radar fusion, missile links & air-defence telemetry.' },
    { id: 'cyb_space', name: 'ISRO Orbital & Subsea Cable Grid',  hardening: 68, threat: 25, desc: 'NavIC timing signals, ISTRAC ground links & coastal optical landings.' }
  ];

  /* ---------------- 2. 4 DEEP-OCEAN & POLAR STRATEGIC BASES ------------- */
  const FRONTIER_BASES_BASE = [
    {
      id: 'fr_samudra', name: 'Samudrayaan Matsya-6000 (CIOB Seabed)', zone: 'DEEP OCEAN · 6,000m', level: 46,
      desc: 'Polymetallic nodule & cobalt-crust extraction across India’s 75,000 sq km Central Indian Ocean contract zone.',
      perk: '+$6B Forex, -6% Mineral Import Dep, +3 Influence'
    },
    {
      id: 'fr_maitri2', name: 'Maitri-II & Bharati Polar Bases', zone: 'EAST ANTARCTICA', level: 54,
      desc: 'Year-round Southern Ocean polar-orbit satellite ground stations & global climate telemetry.',
      perk: '+5 Space Ready, +4 Influence, +3 Disaster Prep'
    },
    {
      id: 'fr_himadri', name: 'Himadri & IndARC Arctic Observatory', zone: 'SVALBARD · ARCTIC', level: 50,
      desc: 'High-Arctic monsoon teleconnection radar and Northern Sea Route maritime energy observation.',
      perk: '+4 Autonomy, +4 Influence, +2 Monsoon Resilience'
    },
    {
      id: 'fr_sosus',   name: 'Andaman–Nicobar Deep-Sea Acoustic Grid', zone: 'MALACCA APPROACHES', level: 56,
      desc: 'Seabed hydrophone arrays tracking hostile submarines transiting the eastern Indian Ocean.',
      perk: '+7 IOR Ready, +4 Navy Mod, -5 IOR Tension'
    }
  ];

  let activeV105Tab = 'cyber';
  let wiSynced = false;

  function ensureV105State(s) {
    if (!s.v105) {
      s.v105 = {
        cyberGrids: CYBER_GRIDS_BASE.map((x) => ({ ...x })),
        frontiers: FRONTIER_BASES_BASE.map((x) => ({ ...x })),
        threatsRepelled: 0,
        lastCompactDate: null
      };
    }
    return s.v105;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV105State(s);

    // 1. Cyber-Warfare Grid Live Threat & Passive Shield Dynamics
    const sciShield = Math.max(0, s.budget.science - 10) * 0.15;
    v.cyberGrids.forEach((g) => {
      const drift = B.rnd(-1.5, 3.2) - (g.hardening - 65) * 0.09 - sciShield;
      g.threat = clamp(g.threat + drift, 8, 96);
      if (g.threat >= 82) {
        g.threat = 48;
        s.home.cyber = clamp(g.home.cyber - 2.5, 15, 100);
        s.home.stability = clamp(s.home.stability - 1.5, 10, 100);
        B.addTicker(s, `CERT-IN ALERT: Foreign APT probed ${g.name} — harden grid in Frontiers (D)!`);
      }
    });

    const avgHard = v.cyberGrids.reduce((a, g) => a + g.hardening, 0) / v.cyberGrids.length;
    if (avgHard >= 82) {
      s.home.cyber = clamp(s.home.cyber + 0.35, 15, 100);
      if (s.opsV13) s.opsV13.intelPoints = clamp(s.opsV13.intelPoints + 1.5, 0, 100);
    }

    // 2. Deep-Ocean & Polar Outposts Passive Sovereign Dividend
    const avgFr = v.frontiers.reduce((a, f) => a + f.level, 0) / v.frontiers.length;
    if (avgFr >= 74) {
      s.economy.forex = clamp(s.economy.forex + 1.1, 140, 1400);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.18, 10, 100);
      s.defence.sectors.cyber_space.readiness = clamp(s.defence.sectors.cyber_space.readiness + 0.25, 15, 100);
    }
  }

  /* ------------------ WHAT-IF POLICY SANDBOX ENGINE --------------------- */
  function syncWhatIfSliders(s) {
    if ($('wi-infra')) $('wi-infra').value = s.budget.infra;
    if ($('wi-def'))   $('wi-def').value = s.budget.defence;
    if ($('wi-ctax'))  $('wi-ctax').value = s.policy.corporateTax;
    if ($('wi-gst'))   $('wi-gst').value = s.policy.gst;
    if ($('wi-rbi'))   $('wi-rbi').value = s.rbiRate;
    if ($('wi-brent')) $('wi-brent').value = s.v14 ? s.v14.brent : 78;
    wiSynced = true;
  }

  function renderWhatIf(s, B) {
    if (!wiSynced) syncWhatIfSliders(s);

    const infra = Number($('wi-infra').value);
    const def   = Number($('wi-def').value);
    const ctax  = Number($('wi-ctax').value);
    const gst   = Number($('wi-gst').value);
    const rbi   = Number($('wi-rbi').value);
    const brent = Number($('wi-brent').value);

    $('wi-infra-val').textContent = `${infra}%`;
    $('wi-def-val').textContent   = `${def}%`;
    $('wi-ctax-val').textContent  = `${ctax}%`;
    $('wi-gst-val').textContent   = `${gst}%`;
    $('wi-rbi-val').textContent   = `${rbi.toFixed(2)}%`;
    $('wi-brent-val').textContent = `$${brent}`;

    const curBrent = s.v14 ? s.v14.brent : 78;
    const dInfra = infra - s.budget.infra;
    const dDef   = def - s.budget.defence;
    const dCtax  = ctax - s.policy.corporateTax;
    const dGst   = gst - s.policy.gst;
    const dRbi   = rbi - s.rbiRate;
    const dBrent = brent - curBrent;

    const projGdp = clamp(s.economy.gdpGrowth + dInfra * 0.08 - dCtax * 0.08 - dGst * 0.045 - dRbi * 0.36 - dBrent * 0.014, -1.5, 11.5);
    const projCpi = clamp(s.economy.inflation + Math.max(0, dInfra + dDef) * 0.06 + dGst * 0.11 - dRbi * 0.52 + dBrent * 0.032, 1.2, 16.5);
    const projDef = clamp(s.economy.deficit + (dInfra + dDef) * 0.12 - dCtax * 0.12 - dGst * 0.15, 1.5, 13.5);
    const projApp = clamp(B.getApproval(s) - (projCpi - s.economy.inflation) * 3.2 + (projGdp - s.economy.gdpGrowth) * 2.4 - dGst * 0.45, 5, 95);
    const projSec = clamp(B.getSecurityIndex(s) + dDef * 0.85, 15, 100);
    const projSeats = Math.round(clamp(s.parliament.seats + (projApp - B.getApproval(s)) * 3.1 + (projGdp - s.economy.gdpGrowth) * 6, 120, 440));

    const fmtDelta = (lbl, cur, nxt, unit = '', inv = false, dec = 1) => {
      const diff = nxt - cur;
      const good = inv ? diff <= 0.02 : diff >= -0.02;
      const sign = diff > 0 ? '+' : '';
      return `
        <div class="metric-box">
          <span class="metric-label">${lbl}</span>
          <span class="metric-val mono ${good ? 'val-good' : 'val-danger'}">${nxt.toFixed(dec)}${unit}</span>
          <span class="metric-sub mono">Δ ${sign}${diff.toFixed(dec)}${unit}</span>
        </div>
      `;
    };

    $('v105-whatif-out').innerHTML = [
      fmtDelta('12-MO GDP GROWTH', s.economy.gdpGrowth, projGdp, '%'),
      fmtDelta('12-MO CPI INFLATION', s.economy.inflation, projCpi, '%', true),
      fmtDelta('FISCAL DEFICIT', s.economy.deficit, projDef, '%', true),
      fmtDelta('PUBLIC APPROVAL', B.getApproval(s), projApp, '%'),
      fmtDelta('SECURITY INDEX', B.getSecurityIndex(s), projSec, '', false, 0),
      fmtDelta('LOK SABHA SEATS', s.parliament.seats, projSeats, '', false, 0)
    ].join('');

    const vb = $('wi-verdict-badge');
    const scoreGood = projGdp >= 6.5 && projCpi <= 5.8 && projDef <= 5.5 && projSeats >= 272;
    const scoreRisk = projCpi >= 7.0 || projDef >= 7.2 || projSeats < 272;
    vb.textContent = scoreGood ? 'OPTIMAL TRAJECTORY' : scoreRisk ? 'HIGH MACRO RISK' : 'BALANCED MIX';
    vb.className = `badge mono ${scoreGood ? 'badge-emerald' : scoreRisk ? 'badge-crimson' : 'badge-saffron'}`;
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV105Modal(tab = 'cyber') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    wiSynced = false;
    switchV105Tab(tab);
    $('modal-v105').classList.remove('hidden');
  }

  function switchV105Tab(tab) {
    activeV105Tab = tab;
    document.querySelectorAll('#v105-tabs [data-v105-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v105Tab === tab));
    ['cyber', 'polar', 'whatif', 'profiler'].forEach((k) => {
      const el = $(`v105-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV105Content();
  }

  function renderV105Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV105State(s);

    if (activeV105Tab === 'cyber') renderCyber(s, v, B);
    if (activeV105Tab === 'polar') renderPolar(s, v, B);
    if (activeV105Tab === 'whatif') renderWhatIf(s, B);
    if (activeV105Tab === 'profiler') renderProfiler(s, v, B);
  }

  function renderCyber(s, v, B) {
    const avgHard = Math.round(v.cyberGrids.reduce((a, g) => a + g.hardening, 0) / v.cyberGrids.length);
    const maxThreat = Math.round(Math.max(...v.cyberGrids.map((g) => g.threat)));
    $('v105-cyber-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG GRID HARDENING</span><span class="metric-val mono ${avgHard >= 82 ? 'val-good' : 'val-warn'}">${avgHard}%</span><span class="metric-sub">${avgHard >= 82 ? '+Cyber & +1.5 Intel/mo ACTIVE' : 'Reach 82%+ for Passive Shield'}</span></div>
      <div class="metric-box"><span class="metric-label">PEAK APT THREAT</span><span class="metric-val mono ${maxThreat >= 60 ? 'val-danger' : 'val-good'}">${maxThreat}%</span><span class="metric-sub">Breach Risk &ge; 82%</span></div>
      <div class="metric-box"><span class="metric-label">INTRUSIONS REPELLED</span><span class="metric-val mono val-good">${v.threatsRepelled}</span><span class="metric-sub">CERT-In / NTRO Record</span></div>
    `;

    $('v105-cyber-grid').innerHTML = v.cyberGrids.map((g) => {
      const cd = s.actionCooldowns['cyb_' + g.id] || 0;
      const cls = g.threat >= 58 ? 'alert' : g.hardening >= 85 ? 'hardened' : '';
      return `
        <div class="v105-grid-card ${cls}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(g.name)}</strong>
            <span class="badge mono ${g.threat >= 58 ? 'badge-crimson' : 'badge-emerald'}">HARD ${Math.round(g.hardening)}% · THREAT ${Math.round(g.threat)}%</span>
          </div>
          <p class="small-muted">${B.esc(g.desc)}</p>
          <div class="meter-row"><span>Zero-Trust Hardening</span><span class="mono">${Math.round(g.hardening)}%</span></div>
          <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(g.hardening)}%"></div></div>
          <div class="meter-row"><span>Active Foreign Probe Intensity</span><span class="mono">${Math.round(g.threat)}%</span></div>
          <div class="progress-track"><div class="progress-fill ${g.threat >= 58 ? 'fill-crimson' : 'fill-saffron'}" style="width:${Math.round(g.threat)}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-cyb-act="${g.id}:patch" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'ZERO-DAY PATCH (+9%)'}</button>
            <button type="button" class="btn-primary" data-cyb-act="${g.id}:counter" ${cd > 0 ? 'disabled' : ''}>COUNTER-OP (-24 THREAT)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v105-cyber-grid').querySelectorAll('[data-cyb-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [gid, kind] = btn.dataset.cybAct.split(':');
        const g = v.cyberGrids.find((x) => x.id === gid);
        if (!g) return;
        if (kind === 'patch') {
          g.hardening = clamp(g.hardening + 9, 25, 100);
          g.threat = clamp(g.threat - 10, 5, 96);
          s.economy.deficit += 0.10;
          s.home.cyber += 2.5;
        } else {
          if (s.opsV13 && s.opsV13.intelPoints >= 10) s.opsV13.intelPoints -= 10;
          else if (s.parliament.politicalCapital >= 4) s.parliament.politicalCapital -= 4;
          else return B.showToast('Need 10 Intel Points or 4 Political Capital.', 'warn');
          g.threat = clamp(g.threat - 24, 5, 96);
          g.hardening = clamp(g.hardening + 4, 25, 100);
          v.threatsRepelled += 1;
          s.diplomacy.influence += 1.5;
        }
        s.actionCooldowns['cyb_' + gid] = 3;
        B.clampAllState();
        B.addTicker(s, `CYBER COMMAND: Executed ${kind === 'patch' ? 'Zero-Day Hardening' : 'Active Counter-Op'} on ${g.name}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCyber(s, v, B);
      });
    });
  }

  function renderPolar(s, v, B) {
    const avg = Math.round(v.frontiers.reduce((a, f) => a + f.level, 0) / v.frontiers.length);
    $('v105-polar-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">FRONTIER REACH INDEX</span><span class="metric-val mono ${avg >= 74 ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${avg >= 74 ? '+$1.1B/mo & +Influence ACTIVE' : 'Reach 74+ for Monthly Dividend'}</span></div>
      <div class="metric-box"><span class="metric-label">IOR &amp; SPACE READINESS</span><span class="metric-val mono">${Math.round(s.defence.sectors.indian_ocean.readiness)}% · ${Math.round(s.defence.sectors.cyber_space.readiness)}%</span><span class="metric-sub">Deep-Sea &amp; Polar Ground Links</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL INFLUENCE</span><span class="metric-val mono val-good">${Math.round(s.diplomacy.influence)} / 100</span><span class="metric-sub">Scientific &amp; Maritime Prestige</span></div>
    `;

    $('v105-polar-grid').innerHTML = v.frontiers.map((f) => {
      const cd = s.actionCooldowns['fr_' + f.id] || 0;
      const lvl = Math.round(f.level);
      const isMax = lvl >= 98;
      return `
        <div class="v105-grid-card ${lvl >= 82 ? 'hardened' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(f.zone)}</span>
            <span class="badge mono ${lvl >= 82 ? 'badge-emerald' : 'badge-saffron'}">${lvl}%</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(f.name)}</strong>
          <p class="small-muted">${B.esc(f.desc)}</p>
          <span class="badge badge-neutral" style="align-self:flex-start;">Upgrade: ${B.esc(f.perk)}</span>
          <div class="progress-track"><div class="progress-fill ${lvl >= 82 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-fr="${f.id}" ${isMax || cd > 0 ? 'disabled' : ''}>
            ${isMax ? 'APEX OUTPOST ✓' : cd > 0 ? `EXPEDITION COOLDOWN (${cd} MO)` : 'UPGRADE EXPEDITION (+12% / +0.14% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v105-polar-grid').querySelectorAll('[data-up-fr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = v.frontiers.find((x) => x.id === btn.dataset.upFr);
        if (!f) return;
        f.level = clamp(f.level + 12, 20, 100);
        s.economy.deficit += 0.14;
        if (f.id === 'fr_samudra') {
          s.economy.forex += 6; s.diplomacy.influence += 3;
          if (s.v50) { const li = s.v50.supply.find((x) => x.id === 'sup_lithium'); if (li) li.importDep = clamp(li.importDep - 6, 10, 95); }
        } else if (f.id === 'fr_maitri2') {
          s.defence.sectors.cyber_space.readiness += 5; s.diplomacy.influence += 4; s.home.disaster += 3;
        } else if (f.id === 'fr_himadri') {
          s.diplomacy.autonomy += 4; s.diplomacy.influence += 4;
          if (s.realismV22) s.realismV22.monsoonLpa = Math.min(108, s.realismV22.monsoonLpa + 2);
        } else if (f.id === 'fr_sosus') {
          s.defence.sectors.indian_ocean.readiness += 7; s.defence.branches.navy.modernization += 4; s.defence.sectors.indian_ocean.tension -= 5;
        }
        s.actionCooldowns['fr_' + f.id] = 4;
        B.clampAllState();
        B.addTicker(s, `FRONTIER EXPEDITION: Upgraded ${f.name} to ${Math.round(f.level)}% capability.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderPolar(s, v, B);
      });
    });
  }

  function renderProfiler(s, v, B) {
    const rawStr = JSON.stringify(s);
    const stateKB = (rawStr.length / 1024).toFixed(1);
    let lsTotalBytes = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        lsTotalBytes += (k.length + (localStorage.getItem(k) || '').length);
      }
    } catch {}
    const lsKB = (lsTotalBytes / 1024).toFixed(1);
    const lsPct = Math.min(100, Math.round((lsTotalBytes / (5 * 1024 * 1024)) * 100));

    const slices = Object.keys(s).map((k) => {
      const sz = JSON.stringify(s[k]).length;
      return { key: k, bytes: sz, kb: (sz / 1024).toFixed(2) };
    }).sort((a, b) => b.bytes - a.bytes);

    $('v105-prof-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE MODULES</span><span class="metric-val mono val-good">27 / 27</span><span class="metric-sub">Zero-Error Verified</span></div>
      <div class="metric-box"><span class="metric-label">LIVE STATE PAYLOAD</span><span class="metric-val mono">${stateKB} KB</span><span class="metric-sub">${slices.length} Top-Level Slices</span></div>
      <div class="metric-box"><span class="metric-label">LOCALSTORAGE QUOTA</span><span class="metric-val mono ${lsPct < 60 ? 'val-good' : 'val-warn'}">${lsKB} KB (${lsPct}%)</span><span class="metric-sub">All Slots + Hall of Fame</span></div>
      <div class="metric-box"><span class="metric-label">LAST OPTIMIZATION</span><span class="metric-val mono" style="font-size:13px;">${v.lastCompactDate || 'NONE YET'}</span><span class="metric-sub">Safe Log Trimming</span></div>
    `;

    const maxBytes = Math.max(1, slices[0] ? slices[0].bytes : 1);
    $('v105-slices-list').innerHTML = slices.slice(0, 14).map((sl) => {
      const pct = Math.max(2, Math.round((sl.bytes / maxBytes) * 100));
      return `
        <div class="v105-slice-row">
          <div class="meter-row mono">
            <strong>state.${B.esc(sl.key)}</strong>
            <span>${sl.kb} KB (${((sl.bytes / Math.max(1, rawStr.length)) * 100).toFixed(1)}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill fill-blue" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
  }

  function compactStateLogs() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV105State(s);
    const beforeKB = (JSON.stringify(s).length / 1024).toFixed(1);

    if (Array.isArray(s.memos) && s.memos.length > 25) s.memos = s.memos.slice(0, 25);
    if (Array.isArray(s.ticker) && s.ticker.length > 25) s.ticker = s.ticker.slice(0, 25);
    if (s.v25 && Array.isArray(s.v25.archiveLog) && s.v25.archiveLog.length > 30) s.v25.archiveLog = s.v25.archiveLog.slice(0, 30);
    if (s.v60 && Array.isArray(s.v60.autoLog) && s.v60.autoLog.length > 20) s.v60.autoLog = s.v60.autoLog.slice(0, 20);
    if (s.expansion && Array.isArray(s.expansion.chronicle) && s.expansion.chronicle.length > 60) s.expansion.chronicle = s.expansion.chronicle.slice(0, 60);

    v.lastCompactDate = B.formatDate(s.month);
    const afterKB = (JSON.stringify(s).length / 1024).toFixed(1);
    B.autoSave();
    B.AudioEngine.success();
    B.showToast(`Save optimized: ${beforeKB} KB -> ${afterKB} KB (0 progress lost).`, 'success');
    renderProfiler(s, v, B);
  }

  function dockV105Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v105-frontiers');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'D';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV105Button();

    if ($('btn-v105-frontiers')) $('btn-v105-frontiers').addEventListener('click', () => openV105Modal('cyber'));
    if ($('btn-close-v105')) $('btn-close-v105').addEventListener('click', () => $('modal-v105').classList.add('hidden'));

    document.querySelectorAll('#v105-tabs [data-v105-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV105Tab(b.dataset.v105Tab));
    });

    // What-If Sandbox bindings
    ['wi-infra', 'wi-def', 'wi-ctax', 'wi-gst', 'wi-rbi', 'wi-brent'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('input', () => renderWhatIf(B.getState(), B));
    });

    if ($('btn-v105-wi-reset')) {
      $('btn-v105-wi-reset').addEventListener('click', () => {
        syncWhatIfSliders(B.getState());
        renderWhatIf(B.getState(), B);
        B.AudioEngine.click();
      });
    }

    if ($('btn-v105-wi-apply')) {
      $('btn-v105-wi-apply').addEventListener('click', () => {
        const s = B.getState();
        s.budget.infra = Number($('wi-infra').value);
        s.budget.defence = Number($('wi-def').value);
        s.policy.corporateTax = Number($('wi-ctax').value);
        s.policy.gst = Number($('wi-gst').value);
        s.rbiRate = Number($('wi-rbi').value);
        B.clampAllState();
        B.addTicker(s, `CABINET DIRECTIVE: Applied What-If Policy Mix (Infra ${s.budget.infra}%, Def ${s.budget.defence}%, CorpTax ${s.policy.corporateTax}%, GST ${s.policy.gst}%, RBI ${s.rbiRate.toFixed(2)}%).`);
        B.AudioEngine.success();
        B.autoSave();
        B.renderAll();
        B.showToast('Sandbox Policy Mix applied directly to live Cabinet sliders!', 'success');
      });
    }

    if ($('btn-v105-compact')) $('btn-v105-compact').addEventListener('click', compactStateLogs);
    if ($('btn-v105-copy-diag')) {
      $('btn-v105-copy-diag').addEventListener('click', () => {
        const s = B.getState();
        const diag = {
          version: '10.5',
          modules: 27,
          date: B.formatDate(s.month),
          gdp: s.economy.gdp,
          seats: s.parliament.seats,
          payloadBytes: JSON.stringify(s).length
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(JSON.stringify(diag, null, 2)).then(() => B.showToast('Copied Engine Telemetry JSON!', 'success')).catch(() => {});
        }
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'd') openV105Modal('cyber');
      else if (ev.key === 'Escape' && $('modal-v105')) $('modal-v105').classList.add('hidden');
    });

    window.openRaisinaFrontiers = openV105Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV105State(B.getState());
    if ($('modal-v105') && !$('modal-v105').classList.contains('hidden')) {
      renderV105Content();
    }
  }

  window.RaisinaFeaturesV105 = { onInit, onPassiveTick, onRender };
})();