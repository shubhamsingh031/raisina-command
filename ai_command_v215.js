/* ==========================================================================
   RAISINA COMMAND v21.5 — MODULE #46
   ADVANCED AI PM COMMAND DECK (UPGRADES FLOATING LIVE OPERATIONS WINDOW)
   1. 4-Tab Floating PiP: LIVE FEED | 3-MO PLANNER | MINISTRIES | TELEMETRY
   2. 5 Goal-Seeking Objectives ($10T GDP, Fortress 90, 400 Seats, AA- Credit)
   3. Human-in-the-Loop Approval Gate (FULL AUTO vs APPROVAL GATE)
   4. Granular 6-Ministry Delegation Matrix + Manual Finance Lock
   5. Real Decision Undo / Veto (6-Month Blacklist) + 👍/👎 Self-Learning
   6. Live 24-Month SVG Sparklines & Inline Natural-Language Command Bar
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 5 STRATEGIC AI GOALS ----------------------------- */
  const GOALS = {
    balanced: {
      id: 'balanced', label: 'GOAL: Balanced Sovereign',
      targetTxt: 'Health >= 82 · GDP >= $7.5T · CPI <= 4.8%',
      progress: (s, B) => {
        const h = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics().composite : 70;
        return Math.round(clamp((h / 82) * 100, 5, 100));
      }
    },
    gdp10t: {
      id: 'gdp10t', label: 'GOAL: Race to $10T GDP',
      targetTxt: 'Nominal GDP >= $10.0T · Growth >= 7.5%',
      progress: (s) => Math.round(clamp((s.economy.gdp / 10.0) * 100, 5, 100))
    },
    fortress90: {
      id: 'fortress90', label: 'GOAL: Fortress 90+ Security',
      targetTxt: 'Security >= 90 · Indigenous Arms >= 85%',
      progress: (s, B) => Math.round(clamp(((B.getSecurityIndex(s) / 90) * 0.6 + (s.defence.indigenousRatio / 85) * 0.4) * 100, 5, 100))
    },
    seats400: {
      id: 'seats400', label: 'GOAL: 400+ Seat Landslide',
      targetTxt: 'Lok Sabha >= 400 Seats · Approval >= 68%',
      progress: (s) => Math.round(clamp((s.parliament.seats / 400) * 100, 5, 100))
    },
    credit_aa: {
      id: 'credit_aa', label: 'GOAL: AA- Sovereign Credit',
      targetTxt: 'Deficit <= 3.8% · Debt <= 74% · Forex >= $850B',
      progress: (s) => {
        const d1 = clamp(((6.5 - s.economy.deficit) / 2.7) * 100, 0, 100);
        const d2 = clamp(((s.economy.forex - 450) / 400) * 100, 0, 100);
        return Math.round((d1 + d2) / 2);
      }
    }
  };

  /* ---------------- 2. 6-MINISTRY DELEGATION DEFINITIONS ---------------- */
  const MINISTRIES = [
    { key: 'finance',   name: 'Finance & Tax',      sub: 'Budget, RBI, PSU Dividends, Bonds, GST' },
    { key: 'defence',   name: 'Defence & Borders',  sub: 'LAC/LoC, Triad, WWR, Bases, CAPF' },
    { key: 'infra',     name: 'Infra, Grid & Tech', sub: 'BESS, Bullet Rail, Space, Quantum, 6G' },
    { key: 'politics',  name: 'Parliament & Allies',sub: 'Whips, Regional Allies, CMs, Rallies' },
    { key: 'diplomacy', name: 'Diplomacy & Trade',  sub: 'Foreign AI Counters, Trade Matrix, Tours' },
    { key: 'crisis',    name: 'Crisis & Cyber',     sub: 'Coal Rakes, CPI Shield, CERT-In, Fert' }
  ];

  let activeTab = 'feed'; // feed | planner | ministries | telemetry
  let mounted = false;

  function ensureV215State(s) {
    if (!s.v215) {
      s.v215 = {
        goal: 'balanced',
        gateMode: 'auto', // auto | supervised
        delegation: { finance: true, defence: true, infra: true, politics: true, diplomacy: true, crisis: true },
        blockedActions: {},
        pendingProposals: [],
        undoStack: [],
        feedback: { up: 0, down: 0 },
        telemetryHistory: []
      };
    }
    return s.v215;
  }

  function snapshotMetrics(s) {
    return {
      gdpGrowth: s.economy.gdpGrowth,
      inflation: s.economy.inflation,
      deficit: s.economy.deficit,
      debt: s.economy.debt,
      forex: s.economy.forex,
      rupee: s.economy.rupee,
      unemployment: s.economy.unemployment,
      seats: s.parliament.seats,
      coalitionStability: s.parliament.coalitionStability,
      politicalCapital: s.parliament.politicalCapital,
      cyber: s.home.cyber,
      stability: s.home.stability,
      influence: s.diplomacy.influence,
      autonomy: s.diplomacy.autonomy,
      indigenousRatio: s.defence.indigenousRatio,
      demographics: { ...s.demographics }
    };
  }

  function restoreMetrics(s, snap) {
    s.economy.gdpGrowth = snap.gdpGrowth;
    s.economy.inflation = snap.inflation;
    s.economy.deficit = snap.deficit;
    s.economy.debt = snap.debt;
    s.economy.forex = snap.forex;
    s.economy.rupee = snap.rupee;
    s.economy.unemployment = snap.unemployment;
    s.parliament.seats = snap.seats;
    s.parliament.coalitionStability = snap.coalitionStability;
    s.parliament.politicalCapital = snap.politicalCapital;
    s.home.cyber = snap.cyber;
    s.home.stability = snap.stability;
    s.diplomacy.influence = snap.influence;
    s.diplomacy.autonomy = snap.autonomy;
    s.defence.indigenousRatio = snap.indigenousRatio;
    Object.assign(s.demographics, snap.demographics);
  }

  /* ---------------- 3. 3-MONTH PREDICTIVE LOOKAHEAD PLANNER ------------- */
  function buildLookaheadPlan(s, v, B) {
    const e = s.economy;
    const pc = s.parliament.politicalCapital;
    const sec = B.getSecurityIndex(s);
    const app = B.getApproval(s);
    const coal = s.realismV22 ? s.realismV22.coalDays : 16;
    const maxTens = Math.max(s.defence.sectors.northern_border.tension, s.defence.sectors.western_border.tension);
    const cd = s.actionCooldowns || {};
    const goal = v.goal || 'balanced';
    const plan = [];

    const pushItem = (id, ministry, domain, prio, conf, title, why, alt, impact, canRun, exec) => {
      const blockedMo = v.blockedActions[id] || 0;
      const delegated = v.delegation[ministry] !== false;
      plan.push({
        id, ministry, domain, prio, conf: Math.round(clamp(conf, 55, 99)),
        title, why, alt, impact,
        canRun: Boolean(canRun && blockedMo === 0 && delegated),
        blockedMo, delegated, exec
      });
    };

    // Crisis & Stabilization Candidates
    if (e.inflation >= 5.4 && !(cd.v215_cpi > 0)) {
      pushItem(
        'p_cpi_shield', 'crisis', 'CRISIS',
        95 + (e.inflation - 5.4) * 18 + (goal === 'seats400' ? 12 : 0),
        94,
        'Targeted Kitchen CPI & Supply-Chain Intervention',
        `Forecast CPI trending ${(e.inflation + 0.15).toFixed(1)}% — preempting voter & RBI stress.`,
        'Alternative: Hike RBI Repo +0.50% (rejected: slows GDP).',
        '-0.45% CPI · +2.5 Urban · +2.5 Rural',
        true,
        () => {
          s.economy.inflation = clamp(s.economy.inflation - 0.45, 1.2, 16.5);
          s.demographics.urban += 2.5; s.demographics.rural += 2.5;
          s.economy.deficit += 0.10;
          s.actionCooldowns.v215_cpi = 4;
        }
      );
    }

    if (coal < 12 && !(cd.coal_rakes > 0)) {
      pushItem(
        'p_coal_surge', 'crisis', 'CRISIS',
        104, 96,
        'Emergency Thermal Coal Freight Priority',
        `Coal inventory (${coal.toFixed(1)}d) risks power dispatch stress in M+1.`,
        'Alternative: Import spot coal (rejected: Forex drain).',
        '+6.5d Coal Stock · Grid Shielded',
        true,
        () => {
          if (window.RaisinaCore) window.RaisinaCore.dispatch('DISPATCH_COAL');
        }
      );
    }

    // Goal: Race to $10T GDP
    if (!(cd.v215_capex > 0)) {
      pushItem(
        'p_capex_blitz', 'infra', 'TECH / CAPEX',
        (goal === 'gdp10t' ? 92 : 70) + (e.gdpGrowth < 7.0 ? 10 : 0),
        89,
        'Fast-Track Industrial Corridor, Fab & Logistics Capex',
        `Accelerating real GDP velocity (currently ${e.gdpGrowth.toFixed(1)}%) toward $10T trajectory.`,
        'Alternative: Cut Corporate Tax (rejected: higher deficit drag).',
        '+0.16% GDP Growth · +$8B Forex · -0.2% Unemp',
        e.deficit <= 6.0,
        () => {
          s.economy.gdpGrowth += 0.16; s.economy.forex += 8; s.economy.unemployment -= 0.20;
          s.economy.deficit += 0.16; s.demographics.business += 2.5;
          if (s.v110 && s.v110.stockpiles) s.v110.stockpiles.waferK += 8;
          s.actionCooldowns.v215_capex = 4;
        }
      );
    }

    // Goal: Fortress 90+ Security
    if (!(cd.v215_fortress > 0)) {
      pushItem(
        'p_triad_surge', 'defence', 'DEFENCE',
        (goal === 'fortress90' ? 94 : 68) + (maxTens >= 55 ? 16 : 0),
        91,
        'Tri-Service Indigenous Arsenal & Frontier Deterrence',
        `Security Index ${Math.round(sec)}/100 · Peak Tension ${Math.round(maxTens)}% · Indig ${Math.round(s.defence.indigenousRatio)}%.`,
        'Alternative: Foreign emergency imports (rejected: lower self-reliance).',
        '+3.5% Indig · +4 Forces Ready · -6% Border Tension',
        pc >= 4,
        () => {
          s.parliament.politicalCapital -= 4;
          s.defence.indigenousRatio += 3.5;
          Object.values(s.defence.branches).forEach((b) => { b.readiness += 4; b.modernization += 2; });
          s.defence.sectors.northern_border.tension -= 6;
          s.defence.sectors.western_border.tension -= 6;
          s.actionCooldowns.v215_fortress = 4;
        }
      );
    }

    // Goal: 400+ Seat Landslide
    if (!(cd.v215_voters > 0)) {
      pushItem(
        'p_voter_surge', 'politics', 'POLITICS',
        (goal === 'seats400' ? 93 : 66) + (app < 58 ? 14 : 0),
        88,
        'Targeted Constituency Delivery & Alliance Unity Drive',
        `Projected ${s.parliament.seats}/543 seats · Approval ${app.toFixed(1)}% — lifting weakest voter bloc.`,
        'Alternative: Broad subsidy (rejected: raises CPI).',
        '+4.5 Weakest Bloc · +5 Coalition · +5 Seats Est.',
        pc >= 4,
        () => {
          s.parliament.politicalCapital -= 4;
          const low = Object.entries(s.demographics).sort((a, b) => a[1] - b[1])[0];
          if (low) s.demographics[low[0]] += 4.5;
          s.parliament.coalitionStability += 5;
          s.parliament.seats = Math.round(clamp(s.parliament.seats + 5, 120, 445));
          s.actionCooldowns.v215_voters = 4;
        }
      );
    }

    // Goal: AA- Sovereign Credit / Fiscal Prudence
    if (!(cd.v215_credit > 0)) {
      pushItem(
        'p_fiscal_apex', 'finance', 'ECONOMY',
        (goal === 'credit_aa' ? 95 : 69) + (e.deficit >= 5.2 ? 15 : 0),
        92,
        'Sovereign Debt-Glide Consolidation & Bond Index Push',
        `Deficit ${e.deficit.toFixed(1)}% · Debt ${e.debt.toFixed(1)}% — accelerating S&P/Moody’s/Fitch upgrade.`,
        'Alternative: Hike GST (rejected: hurts Urban/Rural approval).',
        '-0.34% Deficit · -0.7% Debt · +$11B Forex',
        pc >= 3,
        () => {
          s.parliament.politicalCapital -= 3;
          s.economy.deficit -= 0.34; s.economy.debt -= 0.7; s.economy.forex += 11;
          if (s.v110) s.v110.ratingCredibility = clamp((s.v110.ratingCredibility || 0) + 3, 0, 24);
          s.actionCooldowns.v215_credit = 4;
        }
      );
    }

    // Diplomacy & Global South Soft Power
    if (!(cd.v215_diplo > 0)) {
      pushItem(
        'p_vishwa_pact', 'diplomacy', 'DIPLOMACY',
        (goal === 'balanced' ? 74 : 64) + (s.diplomacy.influence < 78 ? 8 : 0),
        86,
        'Vishwamitra Tech, UPI & Energy Corridor Compact',
        `Strengthens Strategic Autonomy (${Math.round(s.diplomacy.autonomy)}) & cools Foreign AI friction.`,
        'Alternative: Bilateral tariff retaliation (rejected: hurts exports).',
        '+3.5 Influence · +3 Autonomy · +$7B Forex',
        pc >= 4,
        () => {
          s.parliament.politicalCapital -= 4;
          s.diplomacy.influence += 3.5; s.diplomacy.autonomy += 3; s.economy.forex += 7;
          if (s.v170 && Array.isArray(s.v170.rivals)) {
            s.v170.rivals.forEach((r) => { r.pressure = Math.round(clamp(r.pressure - 4, 10, 92)); });
          }
          s.actionCooldowns.v215_diplo = 4;
        }
      );
    }

    plan.sort((a, b) => b.prio - a.prio);
    plan.forEach((item, idx) => {
      item.horizon = idx === 0 ? 'NEXT MO (M+1)' : idx === 1 ? 'HORIZON (M+2)' : 'HORIZON (M+3)';
    });
    return plan;
  }

  /* ---------------- 4. EXECUTE OR QUEUE A PLANNED DIRECTIVE ------------- */
  function executePlanItem(s, v, item, B, sourceTag = 'GOAL AI') {
    if (!item || !item.exec) return false;
    const before = snapshotMetrics(s);
    item.exec();
    if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
    B.clampAllState();

    v.undoStack.unshift({
      id: item.id,
      date: B.formatDate(s.month),
      title: item.title,
      domain: item.domain,
      before
    });
    if (v.undoStack.length > 8) v.undoStack.pop();

    // Push into v210 liveFeed so it appears immediately inside the Live Choices stream
    if (s.v210 && Array.isArray(s.v210.liveFeed)) {
      s.v210.liveFeed.unshift({
        date: B.formatDate(s.month),
        month: s.month,
        domain: `${sourceTag} · ${item.conf}%`,
        cat: item.ministry === 'crisis' ? 'crisis' : item.ministry === 'finance' ? 'economy' : item.ministry === 'defence' ? 'defence' : item.ministry === 'infra' ? 'tech' : 'politics',
        title: item.title,
        why: `${item.why} (${item.alt})`,
        impact: item.impact,
        actionId: item.id
      });
      if (s.v210.liveFeed.length > 100) s.v210.liveFeed.pop();
      s.v210.lastFocusText = `[${sourceTag}] ${item.title} (${item.impact})`;
    }
    B.addTicker(s, `AI PM [${sourceTag}]: ${item.title} (${item.impact})`);
    return true;
  }

  function undoLastAiChoice(s, v, B) {
    const last = v.undoStack.shift();
    if (!last) {
      B.showToast('No reversible AI decision in Undo stack yet.', 'warn');
      return;
    }
    restoreMetrics(s, last.before);
    v.blockedActions[last.id] = 6; // Veto blocks re-execution for 6 months
    if (s.v210 && Array.isArray(s.v210.liveFeed)) {
      s.v210.liveFeed.unshift({
        date: B.formatDate(s.month),
        month: s.month,
        domain: 'PM VETO',
        cat: 'crisis',
        title: `VETOED & REVERTED: ${last.title}`,
        why: 'Human Prime Minister overrode AI directive and imposed a 6-month block.',
        impact: 'Metrics Restored · Blocked 6 Mo'
      });
    }
    B.clampAllState();
    B.autoSave();
    B.renderAll();
    B.AudioEngine.memo();
    B.showToast(`Vetoed "${last.title}" — restored state & blocked for 6 months.`, 'warn');
  }

  /* ---------------- 5. LIVE SVG SPARKLINE BUILDER ----------------------- */
  function buildSparkSvg(vals, color) {
    if (!vals || vals.length < 2) {
      return `<svg viewBox="0 0 180 36"><line x1="2" y1="18" x2="178" y2="18" stroke="${color}" stroke-opacity="0.35" stroke-dasharray="3 3" stroke-width="1.5" /></svg>`;
    }
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = Math.max(0.01, max - min);
    const pts = vals.map((val, i) => {
      const x = 4 + (i / (vals.length - 1)) * 172;
      const y = 32 - ((val - min) / span) * 26;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const lastX = 176;
    const lastY = 32 - ((vals[vals.length - 1] - min) / span) * 26;
    return `
      <svg viewBox="0 0 180 36">
        <polyline fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" points="${pts}" />
        <circle cx="${lastX}" cy="${lastY.toFixed(1)}" r="2.8" fill="${color}" />
      </svg>
    `;
  }

  /* ---------------- 6. MOUNT UPGRADED 4-TAB UI INTO #v210-ai-window ----- */
  function mountAdvancedUi() {
    if (mounted) return;
    const win = $('v210-ai-window');
    if (!win) return;
    const body = win.querySelector('.v210-pip-body');
    const hdrBtns = win.querySelector('.v210-pip-hdr-btns');
    const focusLine = $('v210-focus-line');
    const filters = $('v210-feed-filters');
    const footer = win.querySelector('.v210-pip-footer');
    if (!body || !focusLine || !filters || !footer) return;

    // 1. Add Wide/Compact Expand button in header
    if (hdrBtns && !$('btn-v215-expand')) {
      const expBtn = document.createElement('button');
      expBtn.type = 'button';
      expBtn.id = 'btn-v215-expand';
      expBtn.className = 'v210-icon-btn mono';
      expBtn.title = 'Toggle Wide / Compact Window';
      expBtn.textContent = '⇔';
      hdrBtns.insertBefore(expBtn, $('btn-v210-min'));
    }

    // 2. Goal Selector + Approval Gate + Undo bar right below focus line
    const topStrip = document.createElement('div');
    topStrip.className = 'v215-top-strip';
    topStrip.innerHTML = `
      <select id="v215-goal-sel" class="v215-goal-sel" title="AI Strategic Goal">
        <option value="balanced">GOAL: Balanced Sovereign</option>
        <option value="gdp10t">GOAL: Race to $10T GDP</option>
        <option value="fortress90">GOAL: Fortress 90+ Security</option>
        <option value="seats400">GOAL: 400+ Seat Landslide</option>
        <option value="credit_aa">GOAL: AA- Sovereign Credit</option>
      </select>
      <button type="button" id="btn-v215-gate-mode" class="v215-gate-btn mono" title="Switch between Full Auto and Human Approval Gate">AUTO EXEC</button>
      <button type="button" id="btn-v215-undo" class="v210-mini-btn mono" title="Undo &amp; Veto Last AI Goal Directive">↩ VETO</button>
    `;
    focusLine.insertAdjacentElement('afterend', topStrip);

    // 3. Supervised Approval Gate Queue Banner (hidden when empty)
    const gateBox = document.createElement('div');
    gateBox.id = 'v215-gate-box';
    gateBox.className = 'v215-gate-box hidden';
    topStrip.insertAdjacentElement('afterend', gateBox);

    // 4. 4-Tab Bar right above filters
    const tabsBar = document.createElement('div');
    tabsBar.id = 'v215-pip-tabs';
    tabsBar.className = 'v215-tabs-bar';
    tabsBar.innerHTML = `
      <button type="button" class="v215-tab-btn active" data-v215-tab="feed">LIVE FEED</button>
      <button type="button" class="v215-tab-btn" data-v215-tab="planner">PLANNER</button>
      <button type="button" class="v215-tab-btn" data-v215-tab="ministries">MINISTRIES</button>
      <button type="button" class="v215-tab-btn" data-v215-tab="telemetry">SPARKS</button>
    `;
    gateBox.insertAdjacentElement('afterend', tabsBar);

    // 5. Three New Sub-Panels inside the Floating Window
    const pPlan = document.createElement('div');
    pPlan.id = 'v215-panel-planner';
    pPlan.className = 'v215-panel-scroll hidden';
    pPlan.innerHTML = `<div id="v215-forecast-strip" class="v210-focus-line mono"></div><div id="v215-plan-list" class="action-card-list"></div>`;

    const pMin = document.createElement('div');
    pMin.id = 'v215-panel-ministries';
    pMin.className = 'v215-panel-scroll hidden';
    pMin.innerHTML = `<div class="small-muted" style="font-size:10.5px;">Toggle any Ministry between <strong>AI AUTO</strong> and <strong>MANUAL</strong>. Switching Finance to MANUAL protects your custom Budget/Tax/RBI sliders.</div><div id="v215-min-grid" class="v215-min-grid"></div>`;

    const pTel = document.createElement('div');
    pTel.id = 'v215-panel-telemetry';
    pTel.className = 'v215-panel-scroll hidden';
    pTel.innerHTML = `<div id="v215-goal-progress" class="v215-plan-card"></div><div id="v215-spark-grid" class="v215-spark-grid"></div><div id="v215-fb-stats" class="small-muted mono" style="font-size:10px;text-align:center;"></div>`;

    footer.insertAdjacentElement('beforebegin', pPlan);
    footer.insertAdjacentElement('beforebegin', pMin);
    footer.insertAdjacentElement('beforebegin', pTel);

    // 6. Inline Natural-Language Quick Command Input right above footer
    const cmdRow = document.createElement('div');
    cmdRow.className = 'v215-cmd-row';
    cmdRow.innerHTML = `
      <input type="text" id="v215-cmd-input" class="mono" placeholder="Order AI PM... ('race to 10T', 'crush inflation', 'fortress')" />
      <button type="button" id="btn-v215-cmd-send" class="v210-mini-btn mono">ORDER ▶</button>
    `;
    footer.insertAdjacentElement('beforebegin', cmdRow);

    mounted = true;
  }

  function switchPipTab(tab) {
    activeTab = tab;
    document.querySelectorAll('#v215-pip-tabs [data-v215-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.v215Tab === tab);
    });
    const isFeed = tab === 'feed';
    if ($('v210-feed-filters')) $('v210-feed-filters').classList.toggle('hidden', !isFeed);
    if ($('v210-choice-feed')) $('v210-choice-feed').classList.toggle('hidden', !isFeed);
    if ($('v215-panel-planner')) $('v215-panel-planner').classList.toggle('hidden', tab !== 'planner');
    if ($('v215-panel-ministries')) $('v215-panel-ministries').classList.toggle('hidden', tab !== 'ministries');
    if ($('v215-panel-telemetry')) $('v215-panel-telemetry').classList.toggle('hidden', tab !== 'telemetry');
    renderAdvancedUi();
  }

  /* ---------------- 7. ENHANCE LIVE FEED CARDS WITH 👍 / 👎 ------------- */
  function attachFeedbackButtons(s, v, B) {
    const feed = $('v210-choice-feed');
    if (!feed) return;
    const cards = feed.querySelectorAll('.v210-choice-card');
    cards.forEach((card, idx) => {
      if (card.querySelector('.v215-fb-row')) return;
      const item = s.v210 && s.v210.liveFeed ? s.v210.liveFeed[idx] : null;
      if (!item) return;
      const row = document.createElement('div');
      row.className = 'v215-fb-row mono';
      row.innerHTML = `
        <span class="small-muted" style="font-size:9px;">Train AI Brain:</span>
        <div style="display:flex;gap:4px;">
          <button type="button" class="v215-fb-btn" data-fb="up">👍 GOOD</button>
          <button type="button" class="v215-fb-btn" data-fb="down">👎 AVOID</button>
        </div>
      `;
      row.querySelectorAll('[data-fb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const isUp = btn.dataset.fb === 'up';
          const domKey = String(item.cat || 'economy').toUpperCase();
          const mapDom = domKey === 'POLITICS' ? 'WELFARE' : domKey;
          if (isUp) v.feedback.up += 1;
          else {
            v.feedback.down += 1;
            if (item.actionId) v.blockedActions[item.actionId] = 4;
          }
          if (s.v170 && s.v170.learning && s.v170.learning[mapDom]) {
            const rec = s.v170.learning[mapDom];
            rec.trials += 1;
            if (isUp) { rec.wins += 1; rec.mult = Number(clamp(rec.mult + 0.05, 0.75, 1.45).toFixed(2)); }
            else { rec.mult = Number(clamp(rec.mult - 0.06, 0.75, 1.45).toFixed(2)); }
          }
          B.AudioEngine.click();
          B.autoSave();
          B.showToast(isUp ? `Reinforced AI preference for ${mapDom} (+0.05x).` : `Dampened ${mapDom} (-0.06x) & muted move for 4 mo.`, isUp ? 'success' : 'info');
          row.innerHTML = `<span class="small-muted" style="font-size:9px;color:${isUp ? '#34d399' : '#f87171'};">${isUp ? '✓ Reinforced in Self-Learning AI' : '✕ Dampened in Self-Learning AI'}</span>`;
        });
      });
      card.appendChild(row);
    });
  }

  /* ---------------- 8. RENDER ALL v21.5 PANELS -------------------------- */
  function renderAdvancedUi() {
    if (window.__RAISINA_HEADLESS) return;
    const B = window.RaisinaBridge;
    if (!B || !mounted) return;
    const win = $('v210-ai-window');
    if (!win || win.classList.contains('hidden')) return;

    const s = B.getState();
    const v = ensureV215State(s);

    // Sync Goal selector & Gate Mode button
    const gSel = $('v215-goal-sel');
    if (gSel && gSel.value !== v.goal) gSel.value = v.goal;

    const gBtn = $('btn-v215-gate-mode');
    if (gBtn) {
      const isSup = v.gateMode === 'supervised';
      gBtn.classList.toggle('supervised', isSup);
      gBtn.textContent = isSup ? 'GATE: APPROVE' : 'AUTO EXEC';
    }

    const uBtn = $('btn-v215-undo');
    if (uBtn) {
      uBtn.disabled = !v.undoStack.length;
      uBtn.textContent = v.undoStack.length ? `↩ VETO (${v.undoStack.length})` : '↩ VETO';
    }

    // Render Approval Gate Proposals Banner
    const gateBox = $('v215-gate-box');
    if (gateBox) {
      if (v.gateMode === 'supervised' && v.pendingProposals.length) {
        gateBox.classList.remove('hidden');
        gateBox.innerHTML = `
          <div class="mono" style="font-size:9.5px;color:#fde68a;font-weight:800;">AWAITING PM SIGN-OFF (${v.pendingProposals.length} PROPOSAL${v.pendingProposals.length > 1 ? 'S' : ''})</div>
          ${v.pendingProposals.map((p, i) => `
            <div class="v215-prop-row">
              <div style="min-width:0;">
                <div style="font-size:11px;font-weight:700;color:#f8fafc;">${B.esc(p.title)}</div>
                <div class="small-muted mono" style="font-size:9.5px;">${B.esc(p.impact)}</div>
              </div>
              <div class="v215-prop-actions">
                <button type="button" class="v210-mini-btn mono" style="border-color:#10b981;color:#a7f3d0;" data-prop-ok="${i}">✓</button>
                <button type="button" class="v210-mini-btn danger mono" data-prop-no="${i}">✕</button>
              </div>
            </div>
          `).join('')}
        `;
        gateBox.querySelectorAll('[data-prop-ok]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.propOk);
            const prop = v.pendingProposals.splice(idx, 1)[0];
            if (!prop) return;
            const livePlan = buildLookaheadPlan(s, v, B);
            const match = livePlan.find((x) => x.id === prop.id);
            if (match && match.exec) {
              executePlanItem(s, v, match, B, 'PM APPROVED');
              B.AudioEngine.success();
              B.autoSave(); B.renderAll();
            }
          });
        });
        gateBox.querySelectorAll('[data-prop-no]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.propNo);
            const prop = v.pendingProposals.splice(idx, 1)[0];
            if (prop) v.blockedActions[prop.id] = 6;
            B.AudioEngine.click();
            B.autoSave();
            renderAdvancedUi();
          });
        });
      } else {
        gateBox.classList.add('hidden');
      }
    }

    if (activeTab === 'feed') {
      attachFeedbackButtons(s, v, B);
    } else if (activeTab === 'planner') {
      renderPlannerTab(s, v, B);
    } else if (activeTab === 'ministries') {
      renderMinistriesTab(s, v, B);
    } else if (activeTab === 'telemetry') {
      renderTelemetryTab(s, v, B);
    }
  }

  function renderPlannerTab(s, v, B) {
    const plan = buildLookaheadPlan(s, v, B);
    const e = s.economy;
    const projGdp = (e.gdp * Math.pow(1 + e.gdpGrowth / 1200, 3)).toFixed(2);
    const fStrip = $('v215-forecast-strip');
    if (fStrip) {
      fStrip.textContent = `3-MO FORECAST: GDP ~$${projGdp}T · CPI ~${e.inflation.toFixed(1)}% · Deficit ~${e.deficit.toFixed(1)}% · Goal: ${(GOALS[v.goal] || GOALS.balanced).label.replace('GOAL: ', '')}`;
    }

    const list = $('v215-plan-list');
    if (!list) return;
    list.innerHTML = plan.slice(0, 5).map((item, idx) => `
      <div class="v215-plan-card ${item.blockedMo > 0 || !item.delegated ? 'blocked' : ''}">
        <div class="v210-choice-top mono">
          <span class="badge badge-saffron">${B.esc(item.horizon)}</span>
          <span class="badge badge-blue">CONF ${item.conf}%</span>
        </div>
        <div class="v210-choice-title">${B.esc(item.title)}</div>
        <div class="v210-choice-why">${B.esc(item.why)}</div>
        <div class="small-muted" style="font-size:9.5px;font-style:italic;">${B.esc(item.alt)}</div>
        <div class="v210-choice-impact mono">↳ ${B.esc(item.impact)}</div>
        <div class="v215-fb-row">
          <span class="small-muted mono" style="font-size:9px;">${item.blockedMo > 0 ? `VETOED (${item.blockedMo}m)` : !item.delegated ? 'MINISTRY MANUAL' : `Ministry: ${item.ministry.toUpperCase()}`}</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="v215-fb-btn mono" data-plan-exec="${idx}" ${item.canRun ? '' : 'disabled'}>EXEC NOW</button>
            <button type="button" class="v215-fb-btn mono" data-plan-blk="${item.id}">${item.blockedMo > 0 ? 'UNBLOCK' : 'BLOCK 6M'}</button>
          </div>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('[data-plan-exec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = plan[Number(btn.dataset.planExec)];
        if (!item || !item.canRun) return;
        executePlanItem(s, v, item, B, 'PLANNER');
        B.AudioEngine.success();
        B.autoSave(); B.renderAll();
      });
    });

    list.querySelectorAll('[data-plan-blk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.planBlk;
        if (v.blockedActions[id] > 0) delete v.blockedActions[id];
        else v.blockedActions[id] = 6;
        B.AudioEngine.click();
        B.autoSave();
        renderPlannerTab(s, v, B);
      });
    });
  }

  function renderMinistriesTab(s, v, B) {
    const grid = $('v215-min-grid');
    if (!grid) return;
    grid.innerHTML = MINISTRIES.map((m) => {
      const isAuto = v.delegation[m.key] !== false;
      return `
        <div class="v215-min-tile ${isAuto ? '' : 'manual'}">
          <div class="item-top-row">
            <strong style="font-size:11.5px;">${B.esc(m.name)}</strong>
            <span class="badge mono ${isAuto ? 'badge-emerald' : 'badge-saffron'}">${isAuto ? 'AI AUTO' : 'MANUAL'}</span>
          </div>
          <span class="small-muted" style="font-size:9.5px;line-height:1.3;">${B.esc(m.sub)}</span>
          <button type="button" class="v210-mini-btn mono" style="margin-top:auto;" data-tog-min="${m.key}">
            ${isAuto ? 'TAKE MANUAL CONTROL' : 'DELEGATE TO AI'}
          </button>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-tog-min]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.togMin;
        v.delegation[k] = v.delegation[k] === false;
        // Sync Finance delegation directly with v160 autoMacro flag so human sliders stay untouched
        if (k === 'finance' && s.v160) {
          s.v160.autoMacro = Boolean(v.delegation.finance);
        }
        B.AudioEngine.click();
        B.autoSave();
        renderMinistriesTab(s, v, B);
      });
    });
  }

  function renderTelemetryTab(s, v, B) {
    const goalObj = GOALS[v.goal] || GOALS.balanced;
    const pct = goalObj.progress(s, B);
    const gp = $('v215-goal-progress');
    if (gp) {
      gp.innerHTML = `
        <div class="v210-choice-top mono">
          <strong style="color:#fde68a;">${B.esc(goalObj.label)}</strong>
          <span class="badge badge-emerald">${pct}%</span>
        </div>
        <span class="small-muted mono" style="font-size:9.5px;">${B.esc(goalObj.targetTxt)}</span>
        <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${pct}%"></div></div>
      `;
    }

    const hist = v.telemetryHistory || [];
    const cards = [
      { lbl: 'GDP ($T)', val: `$${s.economy.gdp.toFixed(2)}T`, col: '#34d399', arr: hist.map((x) => x.gdp) },
      { lbl: 'CPI (%)', val: `${s.economy.inflation.toFixed(1)}%`, col: '#f87171', arr: hist.map((x) => x.cpi) },
      { lbl: 'APPROVAL', val: `${B.getApproval(s).toFixed(1)}%`, col: '#fbbf24', arr: hist.map((x) => x.app) },
      { lbl: 'HEALTH', val: `${window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics().composite : 72}/100`, col: '#38bdf8', arr: hist.map((x) => x.health) }
    ];

    const sg = $('v215-spark-grid');
    if (sg) {
      sg.innerHTML = cards.map((c) => `
        <div class="v215-spark-card">
          <div class="v210-choice-top mono">
            <span class="small-muted">${c.lbl}</span>
            <strong style="color:${c.col};">${c.val}</strong>
          </div>
          ${buildSparkSvg(c.arr, c.col)}
        </div>
      `).join('');
    }

    const fb = $('v215-fb-stats');
    if (fb) {
      const blockedN = Object.keys(v.blockedActions).length;
      fb.textContent = `Reinforcement: 👍 ${v.feedback.up} · 👎 ${v.feedback.down} · Active Vetoes: ${blockedN} · Undo Depth: ${v.undoStack.length}`;
    }
  }

  /* ---------------- 9. INLINE NATURAL-LANGUAGE QUICK COMMAND ------------ */
  function runInlineCommand(raw) {
    const B = window.RaisinaBridge;
    const text = String(raw || '').trim();
    if (!B || !text) return;
    const s = B.getState();
    const v = ensureV215State(s);
    const q = text.toLowerCase();

    if (q.includes('10t') || q.includes('gdp')) v.goal = 'gdp10t';
    else if (q.includes('fortress') || q.includes('war') || q.includes('security')) v.goal = 'fortress90';
    else if (q.includes('400') || q.includes('seat') || q.includes('election')) v.goal = 'seats400';
    else if (q.includes('credit') || q.includes('deficit') || q.includes('aa')) v.goal = 'credit_aa';
    else if (q.includes('balance')) v.goal = 'balanced';

    if (window.RaisinaAICabinetV165 && typeof window.RaisinaAICabinetV165.executeNaturalOrder === 'function') {
      window.RaisinaAICabinetV165.executeNaturalOrder(text);
    }
    if (s.v210 && Array.isArray(s.v210.liveFeed)) {
      s.v210.liveFeed.unshift({
        date: B.formatDate(s.month),
        month: s.month,
        domain: 'PM ORDER',
        cat: 'politics',
        title: `Direct Order: "${text}"`,
        why: `AI PM updated strategic posture (${GOALS[v.goal].label}) and executed immediate ministry directives.`,
        impact: 'Order Applied Across Cabinet'
      });
    }
    B.autoSave();
    B.renderAll();
  }

  /* ------------------------- LIFECYCLE HOOKS ---------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV215State(s);

    // 1. Decay Veto/Block timers
    Object.keys(v.blockedActions).forEach((k) => {
      v.blockedActions[k] -= 1;
      if (v.blockedActions[k] <= 0) delete v.blockedActions[k];
    });

    // 2. Record 24-month sparkline telemetry
    const health = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics().composite : 72;
    v.telemetryHistory.push({
      m: s.month,
      gdp: Number(s.economy.gdp.toFixed(2)),
      cpi: Number(s.economy.inflation.toFixed(2)),
      app: Number(B.getApproval(s).toFixed(1)),
      health
    });
    if (v.telemetryHistory.length > 24) v.telemetryHistory.shift();

    // 3. Respect Finance Manual Lock cleanly
    if (v.delegation.finance === false && s.v160) {
      s.v160.autoMacro = false;
    }

    if (s.gameOver) return;
    const aiActive = Boolean(s.v160 && (s.v160.mode === 'auto' || (v.gateMode === 'supervised' && s.v160.mode === 'copilot')));
    if (!aiActive) return;

    // 4. Goal-Seeking Planner Execution or Approval-Gate Queueing
    const plan = buildLookaheadPlan(s, v, B);
    const best = plan.find((x) => x.canRun);
    if (!best) return;

    if (v.gateMode === 'supervised' && !window.__RAISINA_HEADLESS) {
      if (!v.pendingProposals.some((p) => p.id === best.id)) {
        v.pendingProposals.unshift({ id: best.id, title: best.title, impact: best.impact });
        if (v.pendingProposals.length > 3) v.pendingProposals.pop();
      }
    } else if (s.month % 2 === 1) {
      executePlanItem(s, v, best, B, 'GOAL AI');
    }
  }

  function onInit() {
    const B = window.RaisinaBridge;
    mountAdvancedUi();

    document.querySelectorAll('#v215-pip-tabs [data-v215-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        B.AudioEngine.click();
        switchPipTab(b.dataset.v215Tab);
      });
    });

    if ($('btn-v215-expand')) {
      $('btn-v215-expand').addEventListener('click', () => {
        const win = $('v210-ai-window');
        if (win) win.classList.toggle('v215-expanded');
        B.AudioEngine.click();
      });
    }

    if ($('v215-goal-sel')) {
      $('v215-goal-sel').addEventListener('change', (ev) => {
        const s = B.getState(); const v = ensureV215State(s);
        v.goal = ev.target.value;
        B.AudioEngine.click();
        B.autoSave();
        B.showToast(`AI Strategic Objective set -> ${GOALS[v.goal].label}`, 'success');
        renderAdvancedUi();
      });
    }

    if ($('btn-v215-gate-mode')) {
      $('btn-v215-gate-mode').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV215State(s);
        v.gateMode = v.gateMode === 'auto' ? 'supervised' : 'auto';
        if (v.gateMode === 'supervised') {
          if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('copilot');
          // Immediately populate 1 proposal so user sees Approval Gate working
          const top = buildLookaheadPlan(s, v, B).find((x) => x.canRun);
          if (top && !v.pendingProposals.some((p) => p.id === top.id)) {
            v.pendingProposals.unshift({ id: top.id, title: top.title, impact: top.impact });
          }
          B.showToast('Approval Gate ON — AI proposes moves for your 1-click ✓/✕ sign-off.', 'info');
        } else {
          v.pendingProposals = [];
          if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('auto');
          B.showToast('Full Auto Execution resumed — AI executes autonomously.', 'success');
        }
        B.AudioEngine.click();
        B.autoSave(); B.renderAll();
      });
    }

    if ($('btn-v215-undo')) {
      $('btn-v215-undo').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV215State(s);
        undoLastAiChoice(s, v, B);
      });
    }

    const sendCmd = () => {
      const inp = $('v215-cmd-input');
      if (!inp || !inp.value.trim()) return;
      runInlineCommand(inp.value);
      inp.value = '';
    };
    if ($('btn-v215-cmd-send')) $('btn-v215-cmd-send').addEventListener('click', sendCmd);
    if ($('v215-cmd-input')) $('v215-cmd-input').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') sendCmd(); });

    // Hotkey F8 opens the Floating AI Window straight onto the 3-Month Strategic Planner
    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F8') {
        ev.preventDefault();
        if (window.RaisinaAILiveOpsV210) window.RaisinaAILiveOpsV210.showFloatingWindow(true);
        switchPipTab('planner');
      }
    });

    if (B) {
      ensureV215State(B.getState());
      renderAdvancedUi();
    }
  }

  function onRender() {
    renderAdvancedUi();
  }

  window.RaisinaAICmdV215 = {
    onInit,
    onPassiveTick,
    onRender,
    switchPipTab,
    openPlanner: () => {
      if (window.RaisinaAILiveOpsV210) window.RaisinaAILiveOpsV210.showFloatingWindow(true);
      switchPipTab('planner');
    }
  };
})();