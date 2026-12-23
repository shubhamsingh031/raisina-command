/* ==========================================================================
   RAISINA COMMAND v12.5 — DALAL STREET CAPITAL MARKETS, BNS JUDICIAL REFORM,
   4-CLUSTER CABINET PERFORMANCE AUDIT & 8X HYPER-BLITZ ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 CAPITAL MARKET PILLARS ------------------------- */
  const MARKET_PILLARS_BASE = [
    { id: 'mk_sip',   name: 'Retail SIP & Mutual Fund Depth',       level: 68, desc: 'Domestic household equity flows insulating Dalal Street from foreign FPI exits.' },
    { id: 'mk_bond',  name: 'Corporate & Municipal Bond Liquidity', level: 54, desc: 'Deepens long-term rupee debt markets for highways, metros & green factories.' },
    { id: 'mk_gift',  name: 'GIFT City IFSC Global Derivatives',    level: 60, desc: 'Onshores international rupee trading, aircraft leasing & sovereign fund desks.' },
    { id: 'mk_sebi',  name: 'SEBI AI Surveillance & Investor Guard',level: 66, desc: 'Real-time algo-manipulation detection & T+0 instant settlement rails.' }
  ];

  /* ---------------- 2. 4 BNS JUDICIAL & POLICE PILLARS ------------------ */
  const JUSTICE_PILLARS_BASE = [
    { id: 'ju_efir',  name: 'BNS Zero-Paper e-FIR & CCTNS Police',  level: 62, desc: 'Digital evidence chains, audio-video search recording & inter-state crime lookup.' },
    { id: 'ju_nfsu',  name: 'NFSU Forensic Labs & Mobile Vans',     level: 56, desc: 'Mandatory scientific forensics boosting conviction accuracy and public trust.' },
    { id: 'ju_comm',  name: 'Fast-Track Commercial & IP Benches',   level: 54, desc: 'Slashes contract enforcement timelines for global and domestic investors.' },
    { id: 'ju_ai',    name: 'AI Case-Pendency Triage & Lok Adalats',level: 58, desc: 'Automated scheduling, e-summons & online mediation clearing legacy dockets.' }
  ];

  /* ---------------- 3. 4 CABINET CLUSTERS ------------------------------- */
  const CABINET_CLUSTERS = [
    {
      id: 'cab_fin', name: 'North Block — Finance & Markets', ministries: 'Union Budget, RBI, Credit & Trade',
      score: (s) => Math.round(clamp(54 + (s.economy.gdpGrowth - 5.5) * 7.5 - Math.max(0, s.economy.inflation - 4.8) * 7.5 - Math.max(0, s.economy.deficit - 4.5) * 6.5 + (s.economy.forex - 550) * 0.04, 15, 99)),
      focusTxt: '+0.06% GDP, -0.05% Deficit, +$0.8B Forex / mo',
      tick: (s) => { s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.06, -1.5, 11.5); s.economy.deficit = clamp(s.economy.deficit - 0.05, 1.5, 13.5); s.economy.forex = clamp(s.economy.forex + 0.8, 140, 1400); }
    },
    {
      id: 'cab_sec', name: 'South Block — Defence & External Affairs', ministries: 'Tri-Services, OrBat, MEA & Borders',
      score: (s, B) => Math.round(clamp(B.getSecurityIndex(s) * 0.55 + s.diplomacy.influence * 0.25 + s.diplomacy.autonomy * 0.20, 15, 99)),
      focusTxt: '+0.45 Forces Ready, +0.35 Influence, -0.35 Border Tension / mo',
      tick: (s) => {
        Object.values(s.defence.branches).forEach((b) => { b.readiness = clamp(b.readiness + 0.45, 20, 100); });
        s.diplomacy.influence = clamp(s.diplomacy.influence + 0.35, 10, 100);
        s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 0.35, 8, 95);
      }
    },
    {
      id: 'cab_inf', name: 'Udyog & Shastri Bhavan — Infra, Grid & Tech', ministries: 'Power Grid, Rail, DPI 2.0, ISRO & R&D',
      score: (s) => {
        const dpi = s.v80 && s.v80.dpi ? s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length : 60;
        const clean = s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
        return Math.round(clamp(dpi * 0.45 + s.home.cyber * 0.30 + clean * 0.45, 15, 99));
      },
      focusTxt: '+0.45 Cyber, +0.35 Youth, +0.06% GDP / mo',
      tick: (s) => { s.home.cyber = clamp(s.home.cyber + 0.45, 15, 100); s.demographics.youth = clamp(s.demographics.youth + 0.35, 5, 95); s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.06, -1.5, 11.5); }
    },
    {
      id: 'cab_pol', name: 'Sansad & MHA — Parliament, States & Justice', ministries: 'Coalition, CAPF, BNS Courts & Voters',
      score: (s, B) => Math.round(clamp(B.getApproval(s) * 0.42 + s.home.stability * 0.30 + s.parliament.coalitionStability * 0.28, 15, 99)),
      focusTxt: '+0.6 Pol Cap, +0.45 Coalition, +0.35 Stability / mo',
      tick: (s) => { s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 0.6, 0, 100); s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 0.45, 10, 100); s.home.stability = clamp(s.home.stability + 0.35, 10, 100); }
    }
  ];

  /* ---------------- 4. 8X HYPER-BLITZ SAFETY GUARDRAILS ----------------- */
  const BLITZ_GUARDS = [
    { id: 'gd_cpi',   name: 'Auto-Pause on CPI Spike (>= 7.0%)',     desc: 'Stops 8x Hyper-Blitz immediately if retail inflation hits 7.0% or higher.', check: (s) => s.economy.inflation >= 7.0 },
    { id: 'gd_forex', name: 'Auto-Pause on Low Forex (<= $280B)',    desc: 'Stops 8x Hyper-Blitz before sovereign reserve depletion risk escalates.', check: (s) => s.economy.forex <= 280 },
    { id: 'gd_seats', name: 'Auto-Pause on Minority Floor (< 272)',  desc: 'Stops 8x Hyper-Blitz immediately if Lok Sabha support slips under 272.',  check: (s) => s.parliament.seats < 272 },
    { id: 'gd_debt',  name: 'Auto-Pause on Debt Stress (>= 102%)',   desc: 'Stops 8x Hyper-Blitz if Debt-to-GDP breaches 102% warning mark.',         check: (s) => s.economy.debt >= 102 }
  ];

  let activeV125Tab = 'markets';
  let hyperTimer = null;

  function scoreToGrade(n) {
    if (n >= 88) return 'S';
    if (n >= 76) return 'A';
    if (n >= 64) return 'B';
    if (n >= 52) return 'C';
    if (n >= 40) return 'D';
    return 'F';
  }

  function ensureV125State(s) {
    if (!s.v125) {
      s.v125 = {
        markets: MARKET_PILLARS_BASE.map((m) => ({ ...m })),
        cgtStance: 'balanced', // investor | balanced | revenue
        monthlySipKCr: 26.5,   // ₹ Thousand Crore / month retail SIPs
        justice: JUSTICE_PILLARS_BASE.map((j) => ({ ...j })),
        backlogCr: 4.85,       // Pending cases across courts (Crores)
        contractDays: 780,     // Avg commercial contract resolution days
        activeFocus: null,     // { id, monthsLeft }
        blitzGuards: { gd_cpi: true, gd_forex: true, gd_seats: true, gd_debt: false }
      };
    }
    return s.v125;
  }

  /* ------------------ 8X HYPER-BLITZ ENGINE ----------------------------- */
  function stopHyperBlitz() {
    if (hyperTimer) {
      clearInterval(hyperTimer);
      hyperTimer = null;
    }
    const b8 = $('btn-speed-8x');
    if (b8) b8.classList.remove('active');
    updateBlitzStatus();
  }

  function startHyperBlitz() {
    const B = window.RaisinaBridge;
    if (!B) return;
    B.setSpeed(0);
    if (window.RaisinaPolishV55 && window.RaisinaPolishV55.stopBlitz) window.RaisinaPolishV55.stopBlitz();
    stopHyperBlitz();

    document.querySelectorAll('.time-controls [data-speed]').forEach((b) => {
      b.classList.toggle('active', b.id === 'btn-speed-8x');
    });

    hyperTimer = setInterval(() => {
      const s = B.getState();
      const v = ensureV125State(s);
      const anyModalOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.classList.contains('hidden'));
      if (!s || s.gameOver || s.pendingEvent || anyModalOpen) {
        stopHyperBlitz();
        return;
      }

      if (typeof B.advanceMonth === 'function') B.advanceMonth();
      else if ($('btn-next-month')) $('btn-next-month').click();

      // Check Safety Auto-Stop Guardrails after tick
      const post = B.getState();
      for (const g of BLITZ_GUARDS) {
        if (v.blitzGuards[g.id] && g.check(post)) {
          stopHyperBlitz();
          B.addTicker(post, `8X HYPER-BLITZ GUARD: Auto-paused — ${g.name}.`);
          break;
        }
      }
    }, 180);

    updateBlitzStatus();
  }

  function updateBlitzStatus() {
    const el = $('v125-blitz-state');
    if (el) {
      el.textContent = hyperTimer ? '8X RUNNING' : 'STANDBY';
      el.className = `metric-val mono ${hyperTimer ? 'val-good' : 'val-warn'}`;
    }
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV125State(s);

    // 1. Capital Markets & CGT Stance Effects
    const avgMkt = v.markets.reduce((a, m) => a + m.level, 0) / v.markets.length;
    v.monthlySipKCr = Number(clamp(v.monthlySipKCr * (1 + 0.008 + (s.economy.gdpGrowth - 5.5) * 0.003), 18, 140).toFixed(1));

    if (v.cgtStance === 'investor') {
      s.demographics.business = clamp(s.demographics.business + 0.25, 5, 95);
      s.economy.forex = clamp(s.economy.forex + 0.85, 140, 1400);
      s.economy.deficit = clamp(s.economy.deficit + 0.03, 1.5, 13.5);
      if (s.v14) s.v14.sensex = Math.round(clamp(s.v14.sensex * 1.004, 42000, 290000));
    } else if (v.cgtStance === 'revenue') {
      s.economy.deficit = clamp(s.economy.deficit - 0.05, 1.5, 13.5);
      s.demographics.business = clamp(s.demographics.business - 0.22, 5, 95);
    }

    if (avgMkt >= 78) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5);
      s.economy.forex = clamp(s.economy.forex + 0.75, 140, 1400);
    }

    // 2. BNS Judicial & Police Modernization Dynamics
    const avgJus = v.justice.reduce((a, j) => a + j.level, 0) / v.justice.length;
    const clearRate = (avgJus - 56) * 0.0045;
    v.backlogCr = Number(clamp(v.backlogCr - clearRate, 1.40, 6.50).toFixed(2));
    v.contractDays = Math.round(clamp(v.contractDays - (avgJus - 56) * 0.75, 240, 1100));

    if (v.backlogCr <= 4.0 && v.contractDays <= 550) {
      s.demographics.business = clamp(s.demographics.business + 0.28, 5, 95);
      s.home.stability = clamp(s.home.stability + 0.25, 10, 100);
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.03, -1.5, 11.5);
    }

    // 3. Active 6-Month Cabinet Priority Focus
    if (v.activeFocus && v.activeFocus.monthsLeft > 0) {
      const cl = CABINET_CLUSTERS.find((x) => x.id === v.activeFocus.id);
      if (cl) cl.tick(s);
      v.activeFocus.monthsLeft -= 1;
      if (v.activeFocus.monthsLeft <= 0) v.activeFocus = null;
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV125Modal(tab = 'markets') {
    const B = window.RaisinaBridge;
    stopHyperBlitz();
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV125Tab(tab);
    $('modal-v125').classList.remove('hidden');
  }

  function switchV125Tab(tab) {
    activeV125Tab = tab;
    document.querySelectorAll('#v125-tabs [data-v125-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v125Tab === tab));
    ['markets', 'justice', 'audit', 'blitz'].forEach((k) => {
      const el = $(`v125-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV125Content();
  }

  function renderV125Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV125State(s);

    if (activeV125Tab === 'markets') renderMarkets(s, v, B);
    if (activeV125Tab === 'justice') renderJustice(s, v, B);
    if (activeV125Tab === 'audit') renderCabinetAudit(s, v, B);
    if (activeV125Tab === 'blitz') renderBlitzPanel(s, v, B);
  }

  function renderMarkets(s, v, B) {
    const avg = Math.round(v.markets.reduce((a, m) => a + m.level, 0) / v.markets.length);
    const sensex = s.v14 ? s.v14.sensex.toLocaleString('en-IN') : '82,400';

    $('v125-mkt-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CAPITAL DEPTH INDEX</span><span class="metric-val mono ${avg >= 78 ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${avg >= 78 ? 'Domestic Capex Bonus ACTIVE' : 'Reach 78+ for Monthly Boost'}</span></div>
      <div class="metric-box"><span class="metric-label">MONTHLY RETAIL SIPs</span><span class="metric-val mono val-good">₹${v.monthlySipKCr.toFixed(1)}K Cr</span><span class="metric-sub">Household Equity Anchor</span></div>
      <div class="metric-box"><span class="metric-label">BSE SENSEX / BUSINESS</span><span class="metric-val mono">${sensex} · ${Math.round(s.demographics.business)}%</span><span class="metric-sub">CGT: ${v.cgtStance.toUpperCase()}</span></div>
    `;

    document.querySelectorAll('#v125-cgt-group [data-cgt-stance]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cgtStance === v.cgtStance);
    });

    const mBtn = $('btn-v125-masala');
    if (mBtn) {
      const cd = s.actionCooldowns.v125_masala || 0;
      mBtn.disabled = cd > 0;
      mBtn.textContent = cd > 0 ? `MASALA BOND COOLDOWN (${cd} MO)` : 'ISSUE MASALA BONDS (+$10B FX)';
    }

    $('v125-mkt-grid').innerHTML = v.markets.map((m) => {
      const cd = s.actionCooldowns['mk_' + m.id] || 0;
      const lvl = Math.round(m.level);
      return `
        <div class="v125-card ${lvl >= 84 ? 'elite' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(m.name)}</strong>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(m.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-mkt="${m.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'GLOBAL BENCHMARK ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'REFORM PILLAR (+10% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v125-mkt-grid').querySelectorAll('[data-up-mkt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = v.markets.find((x) => x.id === btn.dataset.upMkt);
        if (!m) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        m.level = clamp(m.level + 10, 20, 100);
        s.demographics.business += 2.5;
        s.economy.forex += 4;
        if (m.id === 'mk_sebi') s.home.cyber += 3;
        s.actionCooldowns['mk_' + m.id] = 3;
        B.clampAllState();
        B.addTicker(s, `SEBI & DEA REFORM: Upgraded "${m.name}" to ${Math.round(m.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderMarkets(s, v, B);
      });
    });
  }

  function renderJustice(s, v, B) {
    const avg = Math.round(v.justice.reduce((a, j) => a + j.level, 0) / v.justice.length);
    const fast = v.backlogCr <= 4.0 && v.contractDays <= 550;

    $('v125-jus-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BNS MODERNIZATION</span><span class="metric-val mono ${avg >= 78 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">Policing &amp; Courts Index</span></div>
      <div class="metric-box"><span class="metric-label">PENDING COURT BACKLOG</span><span class="metric-val mono ${v.backlogCr <= 4.0 ? 'val-good' : 'val-warn'}">${v.backlogCr.toFixed(2)} Cr</span><span class="metric-sub">Target &le; 4.00 Cr Cases</span></div>
      <div class="metric-box"><span class="metric-label">CONTRACT ENFORCEMENT</span><span class="metric-val mono ${v.contractDays <= 550 ? 'val-good' : 'val-warn'}">${v.contractDays} Days</span><span class="metric-sub">${fast ? 'EoDB Bonus ACTIVE' : 'Target <= 550 Days'}</span></div>
    `;

    $('v125-jus-grid').innerHTML = v.justice.map((j) => {
      const cd = s.actionCooldowns['ju_' + j.id] || 0;
      const lvl = Math.round(j.level);
      return `
        <div class="v125-card ${lvl >= 84 ? 'elite' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(j.name)}</strong>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-saffron'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(j.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-saffron'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-jus="${j.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'FULLY MODERNIZED ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'FUND UPGRADE (+10% / +0.12% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v125-jus-grid').querySelectorAll('[data-up-jus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const j = v.justice.find((x) => x.id === btn.dataset.upJus);
        if (!j) return;
        j.level = clamp(j.level + 10, 20, 100);
        s.economy.deficit += 0.12;
        s.home.stability += 2.5;
        v.backlogCr = Number(clamp(v.backlogCr - 0.18, 1.4, 6.5).toFixed(2));
        v.contractDays = Math.round(clamp(v.contractDays - 32, 240, 1100));
        if (s.v15 && s.v15.institutions) s.v15.institutions.sc = clamp(s.v15.institutions.sc + 2.5, 20, 100);
        s.actionCooldowns['ju_' + j.id] = 3;
        B.clampAllState();
        B.addTicker(s, `BNS JUSTICE REFORM: Expanded "${j.name}" — backlog trimmed to ${v.backlogCr.toFixed(2)} Cr.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderJustice(s, v, B);
      });
    });
  }

  function renderCabinetAudit(s, v, B) {
    const scored = CABINET_CLUSTERS.map((c) => {
      const sc = c.score(s, B);
      return { ...c, sc, grade: scoreToGrade(sc) };
    });
    const avg = Math.round(scored.reduce((a, x) => a + x.sc, 0) / scored.length);
    const activeObj = v.activeFocus ? CABINET_CLUSTERS.find((x) => x.id === v.activeFocus.id) : null;

    $('v125-cab-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">CABINET COMPOSITE GRADE</span><span class="metric-val mono val-good">${scoreToGrade(avg)} (${avg}/100)</span><span class="metric-sub">4 Ministerial Clusters</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE PMO FOCUS</span><span class="metric-val mono" style="font-size:13px;">${activeObj ? `${B.esc(activeObj.name.split('—')[0].trim())} (${v.activeFocus.monthsLeft}m)` : 'NONE ASSIGNED'}</span><span class="metric-sub">6-Month Execution Sprint</span></div>
      <div class="metric-box"><span class="metric-label">POLITICAL CAPITAL</span><span class="metric-val mono">${Math.round(s.parliament.politicalCapital)} / 100</span><span class="metric-sub">5 PC to Assign Focus</span></div>
    `;

    $('v125-cab-grid').innerHTML = scored.map((c) => {
      const isFoc = v.activeFocus && v.activeFocus.id === c.id;
      const gCol = c.sc >= 76 ? '#34d399' : c.sc >= 56 ? '#fbbf24' : '#f87171';
      return `
        <div class="v125-card ${isFoc ? 'focused' : c.sc >= 78 ? 'elite' : ''}">
          <div class="item-top-row">
            <div>
              <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(c.name)}</strong>
              <div class="small-muted">${B.esc(c.ministries)}</div>
            </div>
            <span class="v125-grade-box" style="color:${gCol};">${c.grade}</span>
          </div>
          <div class="meter-row"><span>Departmental Rating</span><span class="mono">${c.sc} / 100</span></div>
          <div class="progress-track"><div class="progress-fill ${c.sc >= 76 ? 'fill-emerald' : c.sc >= 56 ? 'fill-saffron' : 'fill-crimson'}" style="width:${c.sc}%"></div></div>
          <span class="small-muted">PMO Focus Buff: <strong>${B.esc(c.focusTxt)}</strong></span>
          <button type="button" class="${isFoc ? 'btn-ghost' : 'btn-primary'}" style="margin-top:auto;" data-cab-focus="${c.id}" ${isFoc ? 'disabled' : ''}>
            ${isFoc ? `PRIORITY ACTIVE (${v.activeFocus.monthsLeft} MO LEFT)` : 'SET 6-MO PMO PRIORITY (-5 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v125-cab-grid').querySelectorAll('[data-cab-focus]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.cabFocus;
        const cl = CABINET_CLUSTERS.find((x) => x.id === cid);
        if (!cl) return;
        if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 5;
        v.activeFocus = { id: cid, monthsLeft: 6 };
        B.addTicker(s, `PMO PRIORITY DIRECTIVE: 6-Month Executive Sprint assigned to ${cl.name}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCabinetAudit(s, v, B);
      });
    });
  }

  function renderBlitzPanel(s, v, B) {
    const activeGuards = BLITZ_GUARDS.filter((g) => v.blitzGuards[g.id]).length;
    $('v125-blitz-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">8X HYPER-BLITZ ENGINE</span><span id="v125-blitz-state" class="metric-val mono ${hyperTimer ? 'val-good' : 'val-warn'}">${hyperTimer ? '8X RUNNING' : 'STANDBY'}</span><span class="metric-sub">180ms / Month (~5.5 mo/sec)</span></div>
      <div class="metric-box"><span class="metric-label">SAFETY GUARDRAILS</span><span class="metric-val mono val-good">${activeGuards} / ${BLITZ_GUARDS.length} ON</span><span class="metric-sub">Auto-Pause Protection</span></div>
      <div class="metric-box"><span class="metric-label">ZERO-POPUP MODE</span><span class="metric-val mono val-good">ACTIVE</span><span class="metric-sub">Uninterrupted Long Runs</span></div>
    `;

    $('v125-guards-grid').innerHTML = BLITZ_GUARDS.map((g) => {
      const on = Boolean(v.blitzGuards[g.id]);
      return `
        <div class="auto-rule-card ${on ? 'enabled' : ''}">
          <div class="item-top-row">
            <strong style="font-size:12.5px;">${B.esc(g.name)}</strong>
            <button type="button" class="auto-toggle-btn ${on ? 'on' : ''}" data-tog-guard="${g.id}">${on ? 'ON' : 'OFF'}</button>
          </div>
          <p class="small-muted">${B.esc(g.desc)}</p>
        </div>
      `;
    }).join('');

    $('v125-guards-grid').querySelectorAll('[data-tog-guard]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.togGuard;
        v.blitzGuards[id] = !v.blitzGuards[id];
        B.AudioEngine.click();
        B.autoSave();
        renderBlitzPanel(s, v, B);
      });
    });
  }

  function dockV125Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v125-capital');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = '[';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV125Button();

    if ($('btn-v125-capital')) $('btn-v125-capital').addEventListener('click', () => openV125Modal('markets'));
    if ($('btn-close-v125')) $('btn-close-v125').addEventListener('click', () => $('modal-v125').classList.add('hidden'));

    document.querySelectorAll('#v125-tabs [data-v125-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV125Tab(b.dataset.v125Tab));
    });

    // CGT Stance buttons
    document.querySelectorAll('#v125-cgt-group [data-cgt-stance]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = B.getState(); const v = ensureV125State(s);
        v.cgtStance = b.dataset.cgtStance;
        B.AudioEngine.click();
        B.autoSave();
        renderMarkets(s, v, B);
      });
    });

    // Masala Bond Issuance
    if ($('btn-v125-masala')) {
      $('btn-v125-masala').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV125State(s);
        if (s.actionCooldowns.v125_masala > 0) return;
        s.economy.forex += 10;
        s.economy.deficit -= 0.22;
        s.diplomacy.autonomy += 2;
        s.actionCooldowns.v125_masala = 5;
        B.clampAllState();
        B.addTicker(s, 'GIFT CITY: Sovereign Rupee Masala Bonds oversubscribed 3.2x (+$10B Forex, -0.22% Deficit)!');
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderMarkets(s, v, B);
      });
    }

    // 8x Hyper-Blitz controls (HUD + Modal)
    if ($('btn-speed-8x')) $('btn-speed-8x').addEventListener('click', () => { if (B) B.AudioEngine.click(); startHyperBlitz(); });
    if ($('btn-v125-start-8x')) {
      $('btn-v125-start-8x').addEventListener('click', () => {
        $('modal-v125').classList.add('hidden');
        startHyperBlitz();
      });
    }
    if ($('btn-v125-stop-8x')) $('btn-v125-stop-8x').addEventListener('click', stopHyperBlitz);

    ['btn-pause', 'btn-speed-1x', 'btn-speed-2x', 'btn-speed-4x', 'btn-next-month', 'btn-new-game', 'btn-save-load'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('click', stopHyperBlitz);
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '[') openV125Modal('markets');
      else if (ev.key === 'Escape' && $('modal-v125')) $('modal-v125').classList.add('hidden');
    });

    window.openRaisinaCapital = openV125Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV125State(B.getState());
    if ($('modal-v125') && !$('modal-v125').classList.contains('hidden')) {
      renderV125Content();
    }
  }

  window.RaisinaFeaturesV125 = { onInit, onPassiveTick, onRender, startHyperBlitz, stopHyperBlitz };
})();