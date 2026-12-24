/* ==========================================================================
   RAISINA COMMAND v21.0 — MODULE #45
   FULL-OPERATIONAL AUTONOMOUS AI PM & FLOATING LIVE OPERATIONS WINDOW (PiP)
   - Automatically pops open a non-blocking draggable window when AI PM is AUTO
   - Streams every AI choice with Domain, Reasoning & Exact Impact Deltas
   - Extends Full Operational AI to PSUs, CGT, Trade Matrix, Bullet Rail,
     ISRO Deep-Space, CAPF, BNS Courts, Bio-Shield, 6G, R&AW/IB & CM Blocs
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  let activeFilter = 'all';
  let userHidWindow = false;
  let lastKnownAiMode = 'off';
  let lastSyncedV160Count = 0;

  function ensureV210State(s) {
    if (!s.v210) {
      s.v210 = {
        liveFeed: [],
        totalFullOpsChoices: 0,
        lastFocusText: 'Monitoring all 45 modules — ready for Full Operational Control.'
      };
    }
    return s.v210;
  }

  function mapCategory(dom) {
    const d = String(dom || '').toUpperCase();
    if (d.includes('CRISIS') || d.includes('INBOX') || d.includes('CYBER')) return 'crisis';
    if (d.includes('ECON') || d.includes('MACRO') || d.includes('FISCAL') || d.includes('PSU') || d.includes('TRADE') || d.includes('MARKET')) return 'economy';
    if (d.includes('DEF') || d.includes('BORDER') || d.includes('CAPF') || d.includes('INTEL')) return 'defence';
    if (d.includes('TECH') || d.includes('SPACE') || d.includes('RAIL') || d.includes('6G') || d.includes('GRID')) return 'tech';
    return 'politics';
  }

  function recordLiveChoice(s, v, domain, title, why, impact) {
    const B = window.RaisinaBridge;
    v.liveFeed.unshift({
      date: B ? B.formatDate(s.month) : `M${s.month}`,
      month: s.month,
      domain,
      cat: mapCategory(domain),
      title,
      why,
      impact
    });
    if (v.liveFeed.length > 100) v.liveFeed.pop();
    v.totalFullOpsChoices += 1;
    v.lastFocusText = `[${domain}] ${title} (${impact})`;
  }

  /* -------- 1. SYNC DECISIONS MADE BY ai_pm_v160.js INTO LIVE WINDOW ---- */
  function syncCoreAiChoices(s, v) {
    if (!s.v160 || !Array.isArray(s.v160.log)) return;
    const curTotal = s.v160.decisionsTaken || 0;
    if (curTotal <= lastSyncedV160Count) {
      if (curTotal < lastSyncedV160Count) lastSyncedV160Count = curTotal;
      return;
    }
    const diff = Math.min(6, curTotal - lastSyncedV160Count);
    const recent = s.v160.log.slice(0, diff).reverse();
    recent.forEach((entry) => {
      v.liveFeed.unshift({
        date: entry.date,
        month: s.month,
        domain: entry.domain,
        cat: mapCategory(entry.domain),
        title: entry.title,
        why: entry.reason,
        impact: `AI Utility Score ${entry.score} · Executed`
      });
    });
    if (v.liveFeed.length > 100) v.liveFeed.pop();
    if (recent.length) {
      const top = recent[recent.length - 1];
      v.lastFocusText = `[${top.domain}] ${top.title}`;
    }
    lastSyncedV160Count = curTotal;
  }

  /* -------- 2. FULL-CABINET AUTONOMOUS PASS (EXTENDS v160 TO ALL 45 MODS) */
  function runFullCabinetOperationalPass(s, v, B) {
    if (!s.v160 || s.v160.mode !== 'auto' || s.gameOver) return;
    const persona = s.v160.persona || 'chanakya';
    const defCap = Number(s.v160.deficitCap || 5.6);
    const defRoom = s.economy.deficit <= defCap;
    const pc = s.parliament.politicalCapital;
    const cd = s.actionCooldowns || {};

    // A. Dynamic Maharatna PSU Dividend vs Capex Steering (v115)
    if (s.v115 && Array.isArray(s.v115.psus) && s.month % 3 === 0) {
      const wantDiv = s.economy.deficit > defCap - 0.1;
      const targetMode = wantDiv ? 'dividend' : 'capex';
      const candidate = s.v115.psus.find((p) => p.mode !== targetMode);
      if (candidate) {
        candidate.mode = targetMode;
        recordLiveChoice(
          s, v, 'PSU BOARD',
          `Switched ${candidate.name} to ${targetMode.toUpperCase()}`,
          wantDiv ? `Fiscal Deficit (${s.economy.deficit.toFixed(1)}%) near cap — prioritizing treasury dividends.` : `Deficit (${s.economy.deficit.toFixed(1)}%) healthy — reinvesting PSU surplus into growth.`,
          wantDiv ? '-0.025% Deficit/mo' : candidate.capexTxt
        );
      }
    }

    // B. Dynamic Dalal Street CGT Stance & Bilateral Trade Posture (v125 & v95)
    if (s.v125 && s.month % 4 === 1) {
      const desiredCgt = s.economy.deficit > defCap + 0.2 ? 'revenue' : (persona === 'viksit' || s.economy.gdpGrowth < 6.8 ? 'investor' : 'balanced');
      if (s.v125.cgtStance !== desiredCgt) {
        s.v125.cgtStance = desiredCgt;
        recordLiveChoice(
          s, v, 'MARKET AI',
          `Set Capital Gains Tax Stance -> ${desiredCgt.toUpperCase()}`,
          desiredCgt === 'revenue' ? 'Tightening fiscal balance to defend sovereign credit rating.' : 'Attracting FII & domestic equity capital into Indian factories.',
          desiredCgt === 'investor' ? '+FDI · +Business · +Sensex' : desiredCgt === 'revenue' ? '-0.05% Deficit/mo' : 'Balanced Capital Flow'
        );
      }
    }
    if (s.v95 && s.v95.tradeStances && s.month % 6 === 2) {
      const changed = [];
      if (s.v95.tradeStances.us !== 'export_push') { s.v95.tradeStances.us = 'export_push'; changed.push('US -> Export Push'); }
      if (s.v95.tradeStances.eu !== 'export_push') { s.v95.tradeStances.eu = 'export_push'; changed.push('EU -> Export Push'); }
      if (s.v95.tradeStances.china !== 'anti_dump' && (persona === 'fortress' || persona === 'viksit')) { s.v95.tradeStances.china = 'anti_dump'; changed.push('China -> Anti-Dumping'); }
      if (changed.length) {
        recordLiveChoice(s, v, 'TRADE MATRIX', `Realigned Bilateral Trade Stances`, changed.join(' · '), '+Forex Exports · Domestic Factory Shield');
      }
    }

    // C. Execute 1 Deep-Cabinet Upgrade per month across specialized ministries
    // Priority 1: ISRO Deep-Space Flagships when BAS modules unlock them (v140)
    if (s.v140 && s.v140.bas && !(cd.bas_mis > 0) && defRoom && pc >= 6) {
      const basM = s.v140.bas.modulesBuilt;
      const done = s.v140.bas.completedMissions || [];
      const specs = [
        { id: 'mis_gagan',  name: 'Gaganyaan-H1 Crewed Flight',     min: 1, pc: 5, def: 0.14, run: () => { s.demographics.youth += 6; s.diplomacy.influence += 6; s.defence.sectors.cyber_space.readiness += 5; }, imp: '+6 Youth · +6 Influence · +5 Space' },
        { id: 'mis_cy4',    name: 'Chandrayaan-4 Sample Return',    min: 2, pc: 6, def: 0.16, run: () => { s.defence.sectors.cyber_space.readiness += 5; s.diplomacy.influence += 5; }, imp: '+5 Space · +5 Influence' },
        { id: 'mis_shukra', name: 'Shukrayaan-1 Venus Orbiter',     min: 3, pc: 5, def: 0.14, run: () => { s.diplomacy.influence += 5; s.diplomacy.autonomy += 4; s.demographics.youth += 4; }, imp: '+5 Influence · +4 Autonomy' },
        { id: 'mis_lunar40',name: 'Bharatiya Crewed Lunar Outpost', min: 5, pc: 10,def: 0.24, run: () => { s.diplomacy.influence += 12; s.demographics.youth += 10; s.economy.forex += 15; }, imp: '+12 Influence · +$15B FX' }
      ];
      const nextMis = specs.find((m) => basM >= m.min && !done.includes(m.id) && pc >= m.pc);
      if (nextMis) {
        s.parliament.politicalCapital -= nextMis.pc;
        s.economy.deficit += nextMis.def;
        nextMis.run();
        done.push(nextMis.id);
        s.actionCooldowns.bas_mis = 4;
        B.addMilestone(s, `AI PM launched ISRO Mission: ${nextMis.name}.`);
        recordLiveChoice(s, v, 'SPACE / ISRO', `Launched ${nextMis.name}`, `BAS-${basM} orbital readiness met — executing flagship deep-space milestone.`, nextMis.imp);
        return;
      }
    }

    // Priority 2: Fast-track Priority Bullet Rail Corridor (v140)
    if (s.v140 && Array.isArray(s.v140.hsr) && defRoom && (persona === 'viksit' || persona === 'chanakya')) {
      const hsr = s.v140.hsr.find((c) => !c.done && !(cd['hsr_' + c.id] > 0));
      if (hsr && s.month % 2 === 0) {
        hsr.progress = clamp(hsr.progress + 18, 0, 100);
        s.economy.deficit += 0.18;
        s.actionCooldowns['hsr_' + hsr.id] = 3;
        recordLiveChoice(s, v, 'BULLET RAIL', `Fast-Tracked HSR Corridor (${hsr.id.toUpperCase()})`, `Accelerating 320 km/h high-speed rail completion (${Math.round(hsr.progress)}%).`, '+18% Viaduct · +GDP on Flag-Off');
        return;
      }
    }

    // Priority 3: Wafer Fabs & Container Port Automation (v110)
    if (s.v110 && s.v110.stockpiles && defRoom) {
      const st = s.v110.stockpiles;
      if (st.portTurnHrs > 17.5 && !(cd.stk_st_port > 0)) {
        st.portTurnHrs = Number(clamp(st.portTurnHrs - 2.6, 11.5, 32).toFixed(1));
        s.economy.forex += 7; s.demographics.business += 3; s.economy.deficit += 0.15;
        s.actionCooldowns.stk_st_port = 3;
        recordLiveChoice(s, v, 'ECONOMY', 'Automated Major Port Container Cranes', `Cutting turnaround time to ${st.portTurnHrs} hrs to unlock export velocity bonus.`, '-2.6 hrs Port · +$7B FX · +3 Biz');
        return;
      }
      if (st.waferK < 60 && !(cd.stk_st_wafer > 0)) {
        st.waferK += 14; s.economy.gdpGrowth += 0.12; s.economy.forex += 6; s.economy.deficit += 0.18;
        s.actionCooldowns.stk_st_wafer = 3;
        recordLiveChoice(s, v, 'TECH / FAB', 'Scaled Domestic Semiconductor Wafer Lines', `Raising national wafer output to ${st.waferK}K/mo for chip sovereignty.`, '+14K Wafers/mo · +0.12% GDP · +$6B FX');
        return;
      }
    }

    // Priority 4: CAPF Internal Security, BNS Judicial Backlog, 6G, Bio-Shield & R&AW Intel
    if (s.v90 && Array.isArray(s.v90.capf) && defRoom) {
      const lowCapf = [...s.v90.capf].filter((c) => c.level < 84 && !(cd['capf_' + c.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowCapf && (persona === 'fortress' || s.home.stability < 78)) {
        lowCapf.level = clamp(lowCapf.level + 10, 30, 100);
        s.economy.deficit += 0.12; s.home.stability += 2.5;
        s.actionCooldowns['capf_' + lowCapf.id] = 3;
        recordLiveChoice(s, v, 'CAPF SEC', `Modernized ${lowCapf.name}`, `Pushing internal security readiness toward 80%+ passive stability shield.`, '+10% Wing · +2.5 Stability');
        return;
      }
    }

    if (s.v125 && Array.isArray(s.v125.justice) && defRoom && s.v125.backlogCr > 3.9) {
      const lowJ = [...s.v125.justice].filter((j) => j.level < 86 && !(cd['ju_' + j.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowJ) {
        lowJ.level = clamp(lowJ.level + 10, 20, 100);
        s.economy.deficit += 0.12; s.home.stability += 2;
        s.v125.backlogCr = Number(clamp(s.v125.backlogCr - 0.18, 1.4, 6.5).toFixed(2));
        s.v125.contractDays = Math.round(clamp(s.v125.contractDays - 32, 240, 1100));
        s.actionCooldowns['ju_' + lowJ.id] = 3;
        recordLiveChoice(s, v, 'JUSTICE', `Expanded ${lowJ.name}`, `Clearing court backlog (${s.v125.backlogCr.toFixed(2)} Cr) & accelerating contract enforcement.`, '-0.18 Cr Backlog · -32 Contract Days');
        return;
      }
    }

    if (s.v135 && Array.isArray(s.v135.telecom) && pc >= 6) {
      const lowTel = [...s.v135.telecom].filter((t) => t.level < 85 && !(cd['tl_' + t.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowTel) {
        s.parliament.politicalCapital -= 4;
        lowTel.level = clamp(lowTel.level + 11, 20, 100);
        s.home.cyber += 2.5; s.demographics.youth += 2;
        s.actionCooldowns['tl_' + lowTel.id] = 3;
        recordLiveChoice(s, v, '6G / TELECOM', `Scaled ${lowTel.name}`, `Building sovereign digital backbone toward 78%+ passive productivity bonus.`, '+11% Network · +2.5 Cyber · +2 Youth');
        return;
      }
    }

    if (s.v190 && Array.isArray(s.v190.cells) && pc >= 6) {
      const lowIc = [...s.v190.cells].filter((c) => c.coverage < 82 && !(cd['ic_' + c.id] > 0)).sort((a, b) => a.coverage - b.coverage)[0];
      if (lowIc) {
        s.parliament.politicalCapital -= 4;
        lowIc.coverage = clamp(lowIc.coverage + 10, 25, 100);
        s.home.stability += 2;
        s.actionCooldowns['ic_' + lowIc.id] = 3;
        recordLiveChoice(s, v, 'INTEL AI', `Expanded ${lowIc.name}`, `Raising JIC coverage toward 78%+ passive intel & rival deterrence shield.`, '+10% Coverage · +2 Stability');
        return;
      }
    }

    if (s.v185 && Array.isArray(s.v185.cmBlocs) && pc >= 5) {
      const lowCm = [...s.v185.cmBlocs].filter((c) => c.align < 68 && !(cd['cmai_' + c.id] > 0)).sort((a, b) => a.align - b.align)[0];
      if (lowCm) {
        s.parliament.politicalCapital -= 3;
        lowCm.align = Math.round(clamp(lowCm.align + 10, 20, 99));
        s.economy.forex += 4;
        s.actionCooldowns['cmai_' + lowCm.id] = 3;
        recordLiveChoice(s, v, 'POLITICS', `Hosted Joint Summit with ${lowCm.name}`, `Strengthening Cooperative Federalism alignment (${lowCm.align}%).`, '+10% CM Align · +$4B FX');
      }
    }
  }

  /* ---------------- 3. DRAGGABLE WINDOW ENGINE -------------------------- */
  function installDragBehavior() {
    const win = $('v210-ai-window');
    const handle = $('v210-drag-handle');
    if (!win || !handle || handle.dataset.dragBound) return;
    handle.dataset.dragBound = '1';

    let dragging = false, offX = 0, offY = 0;

    handle.addEventListener('mousedown', (ev) => {
      if (ev.target.closest('button, select, option')) return;
      dragging = true;
      const rect = win.getBoundingClientRect();
      offX = ev.clientX - rect.left;
      offY = ev.clientY - rect.top;
      win.style.right = 'auto';
      win.style.bottom = 'auto';
      win.style.left = `${rect.left}px`;
      win.style.top = `${rect.top}px`;
      ev.preventDefault();
    });

    window.addEventListener('mousemove', (ev) => {
      if (!dragging) return;
      const maxX = Math.max(8, window.innerWidth - win.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - win.offsetHeight - 8);
      const nx = clamp(ev.clientX - offX, 8, maxX);
      const ny = clamp(ev.clientY - offY, 8, maxY);
      win.style.left = `${nx}px`;
      win.style.top = `${ny}px`;
    });

    window.addEventListener('mouseup', () => { dragging = false; });
  }

  /* ---------------- 4. FLOATING WINDOW VISIBILITY & RENDER -------------- */
  function showFloatingWindow(expand = true) {
    const win = $('v210-ai-window');
    if (!win) return;
    userHidWindow = false;
    win.classList.remove('hidden');
    if (expand) win.classList.remove('minimized');
    renderLiveWindow();
  }

  function enableFullOperationalAI(autoStartSpeed = true) {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV210State(s);

    if (window.RaisinaAIPM) {
      window.RaisinaAIPM.setMode('auto');
      // Run an immediate executive cycle so the user sees live choices right away!
      window.RaisinaAIPM.runDecisionCycle(true);
    }
    syncCoreAiChoices(s, v);
    runFullCabinetOperationalPass(s, v, B);
    B.clampAllState();
    B.autoSave();
    showFloatingWindow(true);
    B.AudioEngine.success();
    B.showToast('Full Operational Control handed to AI PM — Live Operations Window active!', 'success');
    B.renderAll();

    if (autoStartSpeed && s.speed === 0) {
      B.setSpeed(1);
    }
  }

  function renderLiveWindow() {
    if (window.__RAISINA_HEADLESS) return;
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV210State(s);
    const aiMode = s.v160 ? s.v160.mode : 'off';
    const isAuto = aiMode === 'auto';

    // Auto-open floating small window whenever Full Operational Mode turns ON!
    if (isAuto && lastKnownAiMode !== 'auto' && !userHidWindow) {
      const win = $('v210-ai-window');
      if (win) {
        win.classList.remove('hidden');
        win.classList.remove('minimized');
      }
    }
    lastKnownAiMode = aiMode;

    // Update top-HUD button styling
    const hudBtn = $('btn-v210-liveops');
    if (hudBtn) {
      hudBtn.classList.toggle('ops-live', isAuto);
      hudBtn.textContent = isAuto ? '🤖 AI LIVE OPS' : '🤖 FULL AI OPS';
    }

    const win = $('v210-ai-window');
    if (!win || win.classList.contains('hidden')) return;

    const dot = $('v210-live-dot');
    if (dot) dot.classList.toggle('live', isAuto);

    const sel = $('v210-persona-sel');
    if (sel && s.v160 && sel.value !== s.v160.persona) sel.value = s.v160.persona;

    const opsBtn = $('btn-v210-toggle-ops');
    if (opsBtn) {
      opsBtn.classList.toggle('active', isAuto);
      opsBtn.textContent = isAuto ? 'FULL OPS: ON' : 'FULL OPS: OFF';
    }

    const e = s.economy;
    const app = B.getApproval(s).toFixed(1);
    $('v210-kpi-strip').innerHTML = `
      <div class="v210-kpi-cell"><span class="v210-kpi-lbl">GDP (${B.esc(B.formatDate(s.month))})</span><span class="v210-kpi-val" style="color:#34d399;">$${e.gdp.toFixed(2)}T · ${e.gdpGrowth.toFixed(1)}%</span></div>
      <div class="v210-kpi-cell"><span class="v210-kpi-lbl">CPI / DEFICIT</span><span class="v210-kpi-val">${e.inflation.toFixed(1)}% / ${e.deficit.toFixed(1)}%</span></div>
      <div class="v210-kpi-cell"><span class="v210-kpi-lbl">FOREX / SEC</span><span class="v210-kpi-val">$${Math.round(e.forex)}B · ${Math.round(B.getSecurityIndex(s))}</span></div>
      <div class="v210-kpi-cell"><span class="v210-kpi-lbl">SEATS / APP</span><span class="v210-kpi-val">${s.parliament.seats} · ${app}%</span></div>
    `;

    $('v210-focus-line').textContent = isAuto
      ? `LIVE: ${v.lastFocusText}`
      : 'AI PAUSED — Click "FULL OPS: OFF" to resume autonomous government.';

    document.querySelectorAll('#v210-feed-filters [data-v210-filt]').forEach((b) => {
      b.classList.toggle('active', b.dataset.v210Filt === activeFilter);
    });

    const filtered = activeFilter === 'all'
      ? v.liveFeed
      : v.liveFeed.filter((item) => item.cat === activeFilter);

    $('v210-choice-count').textContent = `${v.liveFeed.length} choices logged`;

    const feed = $('v210-choice-feed');
    if (!filtered.length) {
      feed.innerHTML = '<div class="v210-empty mono">No AI choices in this category yet. Click 1x, 2x, 4x, or +1M above to watch the AI govern live.</div>';
      return;
    }

    feed.innerHTML = filtered.slice(0, 30).map((c) => `
      <div class="v210-choice-card cat-${c.cat}">
        <div class="v210-choice-top mono">
          <span class="badge badge-blue">${B.esc(c.domain)}</span>
          <span class="small-muted">${B.esc(c.date)}</span>
        </div>
        <div class="v210-choice-title">${B.esc(c.title)}</div>
        <div class="v210-choice-why">${B.esc(c.why)}</div>
        <div class="v210-choice-impact mono">↳ ${B.esc(c.impact)}</div>
      </div>
    `).join('');
  }

  function exportChoiceLog() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV210State(s);
    const lines = [
      '======================================================================',
      `RAISINA COMMAND v21.0 — AI PRIME MINISTER LIVE CHOICES LOG`,
      `Date: ${B.formatDate(s.month)} | Archetype: ${s.v160 ? s.v160.persona : 'chanakya'} | Total Choices: ${v.liveFeed.length}`,
      '======================================================================',
      '',
      ...v.liveFeed.map((c) => `[${c.date}] [${c.domain}] ${c.title}\n   Why: ${c.why}\n   Impact: ${c.impact}`)
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_AI_LIVE_CHOICES_${B.formatDate(s.month).replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported Live AI Choices Log (.txt)!', 'success');
  }

  /* ------------------------- LIFECYCLE HOOKS ---------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV210State(s);
    if (s.v160 && s.v160.mode === 'auto') {
      syncCoreAiChoices(s, v);
      runFullCabinetOperationalPass(s, v, B);
    }
  }

  function onInit() {
    const B = window.RaisinaBridge;
    installDragBehavior();

    // Top-HUD 1-Click Full AI Operational Control Button
    if ($('btn-v210-liveops')) {
      $('btn-v210-liveops').addEventListener('click', () => {
        const s = B.getState();
        const isAuto = Boolean(s.v160 && s.v160.mode === 'auto');
        const win = $('v210-ai-window');
        if (!isAuto) {
          enableFullOperationalAI(true);
        } else if (win && (win.classList.contains('hidden') || win.classList.contains('minimized'))) {
          showFloatingWindow(true);
          B.AudioEngine.click();
        } else {
          // Already open & active -> flash focus
          showFloatingWindow(true);
          B.AudioEngine.click();
        }
      });
    }

    if ($('btn-v210-min')) {
      $('btn-v210-min').addEventListener('click', () => {
        const win = $('v210-ai-window');
        if (!win) return;
        win.classList.toggle('minimized');
        $('btn-v210-min').textContent = win.classList.contains('minimized') ? '▢' : '—';
      });
    }

    if ($('btn-v210-close')) {
      $('btn-v210-close').addEventListener('click', () => {
        userHidWindow = true;
        if ($('v210-ai-window')) $('v210-ai-window').classList.add('hidden');
      });
    }

    if ($('v210-persona-sel')) {
      $('v210-persona-sel').addEventListener('change', (ev) => {
        if (window.RaisinaAIPM) window.RaisinaAIPM.setPersona(ev.target.value);
        B.AudioEngine.click();
        B.renderAll();
      });
    }

    if ($('btn-v210-toggle-ops')) {
      $('btn-v210-toggle-ops').addEventListener('click', () => {
        const s = B.getState();
        const isAuto = Boolean(s.v160 && s.v160.mode === 'auto');
        if (isAuto) {
          if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('off');
          B.setSpeed(0);
          B.showToast('Full Operational AI paused — you are back in manual command.', 'info');
        } else {
          enableFullOperationalAI(false);
        }
        B.renderAll();
      });
    }

    // Inline playback controls inside the floating AI window
    if ($('btn-v210-sp-0')) $('btn-v210-sp-0').addEventListener('click', () => { B.setSpeed(0); B.AudioEngine.click(); });
    if ($('btn-v210-sp-1')) $('btn-v210-sp-1').addEventListener('click', () => { B.setSpeed(1); B.AudioEngine.click(); });
    if ($('btn-v210-sp-2')) $('btn-v210-sp-2').addEventListener('click', () => { B.setSpeed(2); B.AudioEngine.click(); });
    if ($('btn-v210-sp-4')) $('btn-v210-sp-4').addEventListener('click', () => {
      if (window.RaisinaPolishV55 && window.RaisinaPolishV55.startBlitz) window.RaisinaPolishV55.startBlitz();
      else B.setSpeed(2);
    });
    if ($('btn-v210-sp-8')) $('btn-v210-sp-8').addEventListener('click', () => {
      if (window.RaisinaFeaturesV125 && window.RaisinaFeaturesV125.startHyperBlitz) window.RaisinaFeaturesV125.startHyperBlitz();
      else B.setSpeed(2);
    });
    if ($('btn-v210-step')) $('btn-v210-step').addEventListener('click', () => {
      B.setSpeed(0);
      if (typeof B.advanceMonth === 'function') B.advanceMonth();
      else if ($('btn-next-month')) $('btn-next-month').click();
    });

    document.querySelectorAll('#v210-feed-filters [data-v210-filt]').forEach((b) => {
      b.addEventListener('click', () => {
        activeFilter = b.dataset.v210Filt;
        renderLiveWindow();
      });
    });

    if ($('btn-v210-export')) $('btn-v210-export').addEventListener('click', exportChoiceLog);
    if ($('btn-v210-handback')) {
      $('btn-v210-handback').addEventListener('click', () => {
        if (window.RaisinaAIPM) window.RaisinaAIPM.setMode('off');
        B.setSpeed(0);
        userHidWindow = true;
        if ($('v210-ai-window')) $('v210-ai-window').classList.add('hidden');
        B.AudioEngine.click();
        B.renderAll();
        B.showToast('You have resumed manual command as Prime Minister.', 'info');
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F7') {
        ev.preventDefault();
        const win = $('v210-ai-window');
        if (win && !win.classList.contains('hidden')) {
          userHidWindow = true;
          win.classList.add('hidden');
        } else {
          enableFullOperationalAI(false);
        }
      }
    });

    renderLiveWindow();
  }

  function onRender() {
    renderLiveWindow();
  }

  window.RaisinaAILiveOpsV210 = {
    onInit,
    onPassiveTick,
    onRender,
    enableFullOperationalAI,
    showFloatingWindow
  };
})();