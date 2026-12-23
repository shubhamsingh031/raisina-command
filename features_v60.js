/* ==========================================================================
   RAISINA COMMAND v6.0 — STANDING-ORDERS AUTOPILOT & NATIONAL BROADSHEET
   - 8 Automated Executive Standing Orders (zero popups, ideal for 4x Blitz)
   - Dynamic Multi-Column "The Raisina Chronicle" National Newspaper + .txt Export
   - Cross-System Map Intelligence Enrichment
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 8 EXECUTIVE STANDING ORDERS ------------------------- */
  const AUTOPILOT_RULES = [
    {
      id: 'auto_budget', name: 'Auto-Balance Union Budget (100% Cap)', recommended: true,
      desc: 'Whenever budget sliders exceed 100%, automatically scales allocations back to 100% to stop unfunded deficit inflation.',
      exec: (s, B) => {
        const total = B.getBudgetTotal(s);
        if (total <= 100) return null;
        const keys = Object.keys(s.budget);
        let running = 0;
        keys.forEach((k, i) => {
          if (i === keys.length - 1) s.budget[k] = Math.max(4, 100 - running);
          else {
            const scaled = Math.max(4, Math.round((s.budget[k] / total) * 100));
            s.budget[k] = scaled;
            running += scaled;
          }
        });
        return `Balanced Union Budget from ${total}% back to 100%.`;
      }
    },
    {
      id: 'auto_cpi', name: 'RBI/FCI Inflation Shield (CPI >= 6.0%)', recommended: true,
      desc: 'Automatically executes FCI Open Market Grain Sales (-4 MT) or releases SPR oil when CPI breaches 6.0%.',
      exec: (s) => {
        if (s.economy.inflation < 6.0 || !s.realismV22) return null;
        const r = s.realismV22;
        if (r.fciStockMt >= 24 && !(s.actionCooldowns.fci_omss > 0)) {
          r.fciStockMt = clamp(r.fciStockMt - 4, 10, 85);
          s.economy.inflation = clamp(s.economy.inflation - 0.55, 1.2, 16.5);
          s.actionCooldowns.fci_omss = 3;
          return `Executed FCI OMSS (-4 MT) -> CPI cooled to ${s.economy.inflation.toFixed(1)}%.`;
        }
        if (r.sprDays >= 6 && r.sprShieldMonths === 0) {
          r.sprDays = clamp(r.sprDays - 4, 0, 30);
          r.sprShieldMonths = 3;
          s.economy.inflation = clamp(s.economy.inflation - 0.45, 1.2, 16.5);
          return `Released SPR oil reserves (-4d) -> CPI cooled to ${s.economy.inflation.toFixed(1)}%.`;
        }
        return null;
      }
    },
    {
      id: 'auto_coal', name: 'Thermal Coal Power Guard (< 10 Days)', recommended: true,
      desc: 'Dispatches priority Indian Railways coal rakes whenever power-plant reserves drop below 10 days.',
      exec: (s) => {
        if (!s.realismV22 || s.realismV22.coalDays >= 10 || s.actionCooldowns.coal_rakes > 0) return null;
        s.realismV22.coalDays = clamp(s.realismV22.coalDays + 6.5, 3, 28);
        s.economy.deficit = clamp(s.economy.deficit + 0.14, 1.5, 13.5);
        s.actionCooldowns.coal_rakes = 3;
        return `Dispatched priority Coal Rakes -> Plant stocks lifted to ${s.realismV22.coalDays.toFixed(1)} days.`;
      }
    },
    {
      id: 'auto_whip', name: 'Coalition Floor Whip (Stability < 55%)', recommended: true,
      desc: 'Automatically issues a Sansad Coalition Whip (-10 PC) whenever alliance stability slips below 55%.',
      exec: (s) => {
        if (s.parliament.coalitionStability >= 55 || s.parliament.politicalCapital < 14) return null;
        s.parliament.politicalCapital -= 10;
        s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 12, 10, 100);
        return `Issued Coalition Whip (-10 PC) -> Stability restored to ${Math.round(s.parliament.coalitionStability)}%.`;
      }
    },
    {
      id: 'auto_spy', name: 'IB/R&AW Counter-Intel Watchdog (>= 75%)', recommended: true,
      desc: 'Automatically raids any foreign intelligence cell that hits 75% sabotage progress using Intel Points or PC.',
      exec: (s) => {
        if (!s.v40 || !Array.isArray(s.v40.ciCells)) return null;
        const hot = s.v40.ciCells.find((c) => !c.flipped && c.progress >= 75);
        if (!hot) return null;
        if (s.opsV13 && s.opsV13.intelPoints >= 14) s.opsV13.intelPoints -= 14;
        else if (s.parliament.politicalCapital >= 5) s.parliament.politicalCapital -= 5;
        else return null;
        hot.progress = clamp(hot.progress - 55, 5, 100);
        s.home.stability = clamp(s.home.stability + 2, 10, 100);
        return `Counter-Intel neutralized "${hot.name}" before sabotage.`;
      }
    },
    {
      id: 'auto_niif', name: 'NIIF Surplus Forex Sweeper (> $720B)', recommended: false,
      desc: 'Sweeps $8B of excess Forex reserves above $720B into NIIF Deep-Tech Equity to earn compounding dividends.',
      exec: (s) => {
        if (!s.v50 || !s.v50.niif || s.economy.forex < 720) return null;
        s.economy.forex -= 8;
        s.v50.niif.niif_tech = (s.v50.niif.niif_tech || 0) + 8;
        return `Swept $8B surplus Forex into NIIF Deep-Tech Equity (Total $${s.v50.niif.niif_tech}B).`;
      }
    },
    {
      id: 'auto_wwr', name: 'WWR Munitions Auto-Restock (< 18 Days)', recommended: false,
      desc: 'Replenishes +12 days of War Wastage Reserves (-$4B Forex) whenever wartime ammo stocks drop below 18 days.',
      exec: (s) => {
        if (!s.v40 || !s.v40.wargame || s.v40.wargame.wwrDays >= 18 || s.economy.forex < 320) return null;
        s.economy.forex -= 4;
        s.economy.deficit = clamp(s.economy.deficit + 0.25, 1.5, 13.5);
        s.v40.wargame.wwrDays = clamp(s.v40.wargame.wwrDays + 12, 0, 45);
        return `Restocked War Wastage Reserves to ${Math.round(s.v40.wargame.wwrDays)} days.`;
      }
    },
    {
      id: 'auto_water', name: 'Inter-State Water Tribunal Guard (>= 68%)', recommended: false,
      desc: 'Convenes an Inter-State River Tribunal (-5 PC) whenever any river basin dispute exceeds 68%.',
      exec: (s) => {
        if (!s.v45 || !Array.isArray(s.v45.basins) || s.parliament.politicalCapital < 8) return null;
        const hot = s.v45.basins.some((b) => b.dispute >= 68);
        if (!hot) return null;
        s.parliament.politicalCapital -= 5;
        s.v45.basins.forEach((b) => { b.dispute = clamp(b.dispute - 16, 5, 95); });
        return 'Brokered Inter-State River Basin Accord (-16% water dispute).';
      }
    }
  ];

  function ensureV60State(s) {
    if (!s.v60) {
      s.v60 = {
        enabledRules: {},
        autoLog: []
      };
    }
    return s.v60;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV60State(s);

    AUTOPILOT_RULES.forEach((rule) => {
      if (!v.enabledRules[rule.id]) return;
      const result = rule.exec(s, B);
      if (result) {
        v.autoLog.unshift({ date: B.formatDate(s.month), rule: rule.name, msg: result });
        if (v.autoLog.length > 35) v.autoLog.pop();
        B.addTicker(s, `STANDING ORDER: ${result}`);
      }
    });
  }

  /* ------------------ AUTOPILOT MODAL RENDERING ------------------------- */
  function openAutopilotModal() {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    renderAutopilotModal();
    $('modal-v60-auto').classList.remove('hidden');
  }

  function renderAutopilotModal() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV60State(s);

    const activeCount = AUTOPILOT_RULES.filter((r) => v.enabledRules[r.id]).length;
    if ($('auto-active-chip')) $('auto-active-chip').textContent = `${activeCount} / ${AUTOPILOT_RULES.length} ACTIVE`;

    const grid = $('v60-rules-grid');
    if (grid) {
      grid.innerHTML = AUTOPILOT_RULES.map((r) => {
        const on = Boolean(v.enabledRules[r.id]);
        return `
          <div class="auto-rule-card ${on ? 'enabled' : ''}">
            <div class="item-top-row">
              <strong style="font-size:12.5px;">${B.esc(r.name)}</strong>
              <button type="button" class="auto-toggle-btn ${on ? 'on' : ''}" data-tog-rule="${r.id}">${on ? 'ON' : 'OFF'}</button>
            </div>
            <p class="small-muted">${B.esc(r.desc)}</p>
          </div>
        `;
      }).join('');

      grid.querySelectorAll('[data-tog-rule]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.togRule;
          v.enabledRules[id] = !v.enabledRules[id];
          B.AudioEngine.click();
          B.autoSave();
          renderAutopilotModal();
          updateAutopilotButtonBadge(v);
        });
      });
    }

    const logEl = $('v60-auto-log');
    if (logEl) {
      logEl.innerHTML = v.autoLog.length
        ? v.autoLog.map((l) => `
            <div class="alert-item sev-good">
              <div class="item-top-row"><span class="item-title">${B.esc(l.rule)}</span><span class="item-meta mono">${B.esc(l.date)}</span></div>
              <span class="item-body mono">${B.esc(l.msg)}</span>
            </div>
          `).join('')
        : '<div class="alert-item sev-good"><span class="item-body mono">Autopilot standing by. Enable Standing Orders above to automate routine governance.</span></div>';
    }
  }

  function updateAutopilotButtonBadge(v) {
    const btn = $('btn-v60-auto');
    if (!btn) return;
    const count = AUTOPILOT_RULES.filter((r) => v.enabledRules[r.id]).length;
    const keyHint = btn.querySelector('.dock-key-hint');
    btn.childNodes[0].textContent = count > 0 ? `🤖 AUTO (${count}) ` : '🤖 AUTOPILOT ';
    if (keyHint && !btn.contains(keyHint)) btn.appendChild(keyHint);
  }

  /* ------------------ DYNAMIC BROADSHEET NEWSPAPER ---------------------- */
  function buildNewspaperData(s, B) {
    const e = s.economy;
    const app = B.getApproval(s);
    const sec = B.getSecurityIndex(s);
    const dateStr = B.formatDate(s.month);
    const sensex = s.v14 ? s.v14.sensex.toLocaleString('en-IN') : '82,400';
    const brent = s.v14 ? s.v14.brent : 78;
    const monsoon = s.realismV22 ? s.realismV22.monsoonLpa : 99;
    const coal = s.realismV22 ? s.realismV22.coalDays.toFixed(1) : '16.5';
    const rsSeats = s.expansion ? s.expansion.rajyaSabha : 116;

    // Pick dynamic front-page headline based on most salient national story
    let headline, leadCopy;
    if (s.v15 && s.v15.activeCrisis) {
      headline = `SOUTH BLOCK ON HIGH ALERT: ${s.v15.activeCrisis.title.toUpperCase()}`;
      leadCopy = `Tri-Service headquarters and the National Security Advisor remain locked in round-the-clock consultations as escalation sits at Level ${s.v15.activeCrisis.escalation}/5. Markets watch closely as India maintains forward deterrence while holding diplomatic channels open.`;
    } else if (e.inflation >= 6.8) {
      headline = `HOUSEHOLD SQUEEZE AS CPI INFLATION CLIMBS TO ${e.inflation.toFixed(1)}%`;
      leadCopy = `Opposition parties have sharpened attacks over kitchen prices as retail inflation sits above the RBI tolerance ceiling. Economists urge North Block to balance Fiscal Deficit (${e.deficit.toFixed(1)}%) and release FCI grain buffers.`;
    } else if (e.gdpGrowth >= 7.5) {
      headline = `BHARAT SURGES: ${e.gdpGrowth.toFixed(1)}% REAL GROWTH LIFTS ECONOMY TO $${e.gdp.toFixed(2)}T`;
      leadCopy = `Dalal Street celebrated brisk industrial expansion with Sensex at ${sensex} and Forex reserves fortified at $${Math.round(e.forex)}B. Global funds cite India's infrastructure capex and deep-tech reforms as standout emerging-market anchors.`;
    } else if (s.parliament.seats < 276) {
      headline = `FLOOR ARITHMETIC TIGHTENS IN SANSAD BHAVAN AT ${s.parliament.seats} SEATS`;
      leadCopy = `With coalition stability standing at ${Math.round(s.parliament.coalitionStability)}% and Rajya Sabha at ${rsSeats}/245, floor managers are working overtime to keep regional allies aligned ahead of key legislative votes.`;
    } else {
      headline = `PM STEERS STEADY MANDATE: GDP AT $${e.gdp.toFixed(2)}T, APPROVAL HOLDS ${app.toFixed(1)}%`;
      leadCopy = `Addressing Cabinet Secretaries at Raisina Hill, the Prime Minister reviewed progress across ${s.projects.filter((p) => p.status === 'completed').length} completed Mega-Projects and ${s.parliament.passedBills.length} enacted Parliamentary Bills as Term ${s.term} advances.`;
    }

    const proOpEd = app >= 55
      ? `"Steady hands at South Block: With ${e.gdpGrowth.toFixed(1)}% growth, $${Math.round(e.forex)}B in reserves, and a ${Math.round(sec)}/100 Security Index, New Delhi is delivering structural transformation without losing macroeconomic discipline."`
      : `"Tough reforms take patience: While near-term approval (${app.toFixed(1)}%) faces headwinds, sustained infrastructure spending and indigenous defence modernization lay the groundwork for long-term sovereignty."`;

    const criticOpEd = e.inflation > 5.8 || s.parliament.coalitionStability < 60
      ? `"Warning bells cannot be ignored: Inflation at ${e.inflation.toFixed(1)}% and unemployment at ${e.economy.unemployment.toFixed(1)}% are testing voter patience. The PMO must prioritize price relief and federal consensus."`
      : `"Complacency is the real adversary: Even with calm headline metrics, sovereign debt (${e.debt.toFixed(1)}%) and geopolitical friction demand sharper fiscal consolidation before the next General Election."`;

    const secWire = `Northern LAC Tension: ${Math.round(s.defence.sectors.northern_border.tension)}% · Western Frontier: ${Math.round(s.defence.sectors.western_border.tension)}% · IOR Maritime Readiness: ${Math.round(s.defence.sectors.indian_ocean.readiness)}% · Indigenous Arms Share: ${Math.round(s.defence.indigenousRatio)}%.`;
    const econWire = `BSE Sensex: ${sensex} · INR/USD: ₹${e.rupee.toFixed(2)} · Brent Crude: $${brent}/bbl · Fiscal Deficit: ${e.deficit.toFixed(1)}% · IMD Monsoon: ${monsoon}% LPA · Thermal Coal Stock: ${coal} days.`;
    const polWire = `Lok Sabha Strength: ${s.parliament.seats}/543 · Rajya Sabha: ${rsSeats}/245 · Urban Approval: ${Math.round(s.demographics.urban)}% · Rural: ${Math.round(s.demographics.rural)}% · Youth: ${Math.round(s.demographics.youth)}% · Business: ${Math.round(s.demographics.business)}%.`;

    return { dateStr, headline, leadCopy, proOpEd, criticOpEd, secWire, econWire, polWire };
  }

  function openNewspaperModal() {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    renderNewspaperModal();
    $('modal-v60-news').classList.remove('hidden');
  }

  function renderNewspaperModal() {
    const B = window.RaisinaBridge;
    if (!B || !$('v60-broadsheet-body')) return;
    const s = B.getState();
    const d = buildNewspaperData(s, B);
    $('v60-broadsheet-body').innerHTML = `
      <div class="broadsheet-masthead">
        <h1>THE RAISINA CHRONICLE</h1>
        <div class="broadsheet-meta mono">
          <span>NEW DELHI · MUMBAI · BENGALURU · KOLKATA · CHENNAI</span>
          <span>${B.esc(d.dateStr)} · TERM ${s.term} · VOL. ${s.month + 1}</span>
          <span>PRICE: ₹5.00 · NATIONAL EDITION</span>
        </div>
      </div>
      <div class="broadsheet-lead">
        <h2>${B.esc(d.headline)}</h2>
        <p>${B.esc(d.leadCopy)}</p>
      </div>
      <div class="broadsheet-cols">
        <div class="broadsheet-col">
          <h4>North Block &amp; Dalal Street</h4>
          <p class="mono" style="font-size:11px;">${B.esc(d.econWire)}</p>
          <p>${B.esc(s.ticker[0] || 'Markets await upcoming RBI monetary policy review.')}</p>
        </div>
        <div class="broadsheet-col">
          <h4>South Block &amp; Strategic Wire</h4>
          <p class="mono" style="font-size:11px;">${B.esc(d.secWire)}</p>
          <p>${B.esc(s.memos[0] ? `${s.memos[0].from}: ${s.memos[0].text}` : 'Integrated Theatre Commands report nominal posture.')}</p>
        </div>
        <div class="broadsheet-col">
          <h4>Sansad Bhavan &amp; Editorial</h4>
          <p class="mono" style="font-size:11px;">${B.esc(d.polWire)}</p>
          <p><strong>Supporter View:</strong> ${B.esc(d.proOpEd)}</p>
          <p><strong>Critic View:</strong> ${B.esc(d.criticOpEd)}</p>
        </div>
      </div>
    `;
  }

  function exportBroadsheetTxt() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const d = buildNewspaperData(s, B);
    const lines = [
      '======================================================================',
      `THE RAISINA CHRONICLE — ${d.dateStr} (TERM ${s.term}, EDITION #${s.month + 1})`,
      '======================================================================',
      '',
      `LEAD HEADLINE: ${d.headline}`,
      d.leadCopy,
      '',
      '[NORTH BLOCK & MARKETS]', d.econWire,
      '',
      '[SOUTH BLOCK & DEFENCE]', d.secWire,
      '',
      '[SANSAD BHAVAN & VOTERS]', d.polWire,
      '',
      '[EDITORIAL — SUPPORTER]', d.proOpEd,
      '[EDITORIAL — CRITIC]', d.criticOpEd
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Raisina_Chronicle_${d.dateStr.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported National Broadsheet edition (.txt).', 'success');
  }

  /* ------------------ CROSS-SYSTEM MAP INTEL ENRICHMENT ----------------- */
  function enrichMapTooltips() {
    const B = window.RaisinaBridge;
    if (!B) return;
    document.querySelectorAll('#strategic-map [data-zone]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const s = B.getState();
        const met = $('tooltip-metrics');
        if (!met) return;
        const z = el.dataset.zone;
        const extras = [];
        if (z === 'northern_border' && s.realismV22) extras.push(`BRO TUNNELS: ${Math.round(s.realismV22.broProgress)}%`);
        if (z === 'northern_border' && s.v40) extras.push(`LADAKH CTRL: ${Math.round(s.v40.wargame.sectors[0].control)}%`);
        if (z === 'indian_ocean' && s.v40) extras.push(`MALACCA CTRL: ${Math.round(s.v40.wargame.sectors[4].control)}%`);
        if (z === 'heartland' && s.realismV22) extras.push(`COAL STOCK: ${s.realismV22.coalDays.toFixed(1)}d`);
        if (z === 'south_india' && s.v14) extras.push(`SENSEX: ${s.v14.sensex.toLocaleString('en-IN')}`);
        extras.forEach((txt) => {
          const sp = document.createElement('span');
          sp.textContent = txt;
          met.appendChild(sp);
        });
      });
    });
  }

  /* ------------------ MOVE NEW BUTTONS INTO EXEC DOCK ------------------- */
  function dockV60Buttons() {
    const slots = $('exec-dock-slots');
    if (!slots) return;
    [['btn-v60-auto', 'P'], ['btn-v60-news', 'N']].forEach(([id, key]) => {
      const btn = $(id);
      if (!btn || btn.parentElement === slots) return;
      if (!btn.querySelector('.dock-key-hint')) {
        const badge = document.createElement('span');
        badge.className = 'dock-key-hint mono';
        badge.textContent = key;
        btn.appendChild(badge);
      }
      slots.insertBefore(btn, slots.firstChild);
    });
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV60Buttons();
    enrichMapTooltips();

    if ($('btn-v60-auto')) $('btn-v60-auto').addEventListener('click', openAutopilotModal);
    if ($('btn-close-v60-auto')) $('btn-close-v60-auto').addEventListener('click', () => $('modal-v60-auto').classList.add('hidden'));
    if ($('btn-auto-enable-all')) {
      $('btn-auto-enable-all').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV60State(s);
        AUTOPILOT_RULES.forEach((r) => { if (r.recommended) v.enabledRules[r.id] = true; });
        B.AudioEngine.success();
        B.autoSave();
        renderAutopilotModal();
        updateAutopilotButtonBadge(v);
        B.showToast('Enabled 5 Recommended PMO Standing Orders!', 'success');
      });
    }
    if ($('btn-clear-auto-log')) {
      $('btn-clear-auto-log').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV60State(s);
        v.autoLog = [];
        renderAutopilotModal();
      });
    }

    if ($('btn-v60-news')) $('btn-v60-news').addEventListener('click', openNewspaperModal);
    if ($('btn-close-v60-news')) $('btn-close-v60-news').addEventListener('click', () => $('modal-v60-news').classList.add('hidden'));
    if ($('btn-export-broadsheet')) $('btn-export-broadsheet').addEventListener('click', exportBroadsheetTxt);

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const k = ev.key.toLowerCase();
      if (k === 'p') openAutopilotModal();
      else if (k === 'n') openNewspaperModal();
      else if (ev.key === 'Escape') {
        if ($('modal-v60-auto')) $('modal-v60-auto').classList.add('hidden');
        if ($('modal-v60-news')) $('modal-v60-news').classList.add('hidden');
      }
    });

    window.openRaisinaAutopilot = openAutopilotModal;
    window.openRaisinaPress = openNewspaperModal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const v = ensureV60State(B.getState());
    updateAutopilotButtonBadge(v);
    if ($('modal-v60-auto') && !$('modal-v60-auto').classList.contains('hidden')) renderAutopilotModal();
    if ($('modal-v60-news') && !$('modal-v60-news').classList.contains('hidden')) renderNewspaperModal();
  }

  window.RaisinaFeaturesV60 = { onInit, onPassiveTick, onRender };
})();