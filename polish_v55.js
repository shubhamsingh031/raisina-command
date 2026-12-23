/* ==========================================================================
   RAISINA COMMAND v5.5 — EXECUTIVE UX OVERHAUL
   - Organized Executive Command Dock (declutters Top HUD completely)
   - 4x Blitz Speed Engine (450ms/mo with safe auto-pause)
   - Inline 1-Click Actionable Fix Buttons inside PMO Strategic Alerts
   - Live Color-Shifting Frontier Glow Lines on Strategic Map (LAC/LoC/IMEC)
   - 4 Visual Themes (Brass / DRDO Cyan / Sansad Mahogany / Daylight) + UI Scale
   - Upgraded Full-Spectrum Command Palette Search (All v1.0-v5.5 suites)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const THEME_KEY = 'raisina_theme_v55';
  const SCALE_KEY = 'raisina_scale_v55';

  let blitzTimer = null;

  /* ------------------ 1. ORGANIZE EXECUTIVE COMMAND DOCK ---------------- */
  function organizeExecutiveDock() {
    const slots = $('exec-dock-slots');
    if (!slots) return;

    const dockSpec = [
      ['btn-v45-hub',       'X'],
      ['btn-v35-suite',     'G'],
      ['btn-v40-warroom',   'W'],
      ['btn-v50-global',    'V'],
      ['btn-realism-desk',  'R'],
      ['btn-atlas-open',    'B'],
      ['btn-tech-open',     'T'],
      ['btn-seats543-open', 'C'],
      ['btn-analytics',     'A'],
      ['btn-chronicle',     null],
      ['btn-ost-toggle',    'M'],
      ['btn-cmd-palette',   '/']
    ];

    dockSpec.forEach(([id, key]) => {
      const btn = $(id);
      if (!btn || btn.parentElement === slots) return;
      if (key && !btn.querySelector('.dock-key-hint')) {
        const badge = document.createElement('span');
        badge.className = 'dock-key-hint mono';
        badge.textContent = key;
        btn.appendChild(badge);
      }
      slots.appendChild(btn);
    });
  }

  /* ---------------------- 2. 4X BLITZ SPEED ENGINE ---------------------- */
  function stopBlitz() {
    if (blitzTimer) {
      clearInterval(blitzTimer);
      blitzTimer = null;
    }
    const b4 = $('btn-speed-4x');
    if (b4) b4.classList.remove('active');
  }

  function startBlitz() {
    const B = window.RaisinaBridge;
    if (!B) return;
    B.setSpeed(0);
    stopBlitz();
    document.querySelectorAll('.time-controls [data-speed]').forEach((b) => {
      b.classList.toggle('active', b.id === 'btn-speed-4x');
    });
    blitzTimer = setInterval(() => {
      const s = B.getState();
      const anyModalOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.classList.contains('hidden'));
      if (!s || s.gameOver || s.pendingEvent || anyModalOpen) {
        stopBlitz();
        return;
      }
      if (typeof B.advanceMonth === 'function') B.advanceMonth();
      else if ($('btn-next-month')) $('btn-next-month').click();
    }, 450);
  }

  /* ------------- 3. INLINE ACTIONABLE QUICK-FIXES ON ALERTS ------------- */
  function enhanceActionableAlerts() {
    const B = window.RaisinaBridge;
    const container = $('pmo-alerts-list');
    if (!B || !container) return;

    const items = container.querySelectorAll('.alert-item');
    items.forEach((card) => {
      if (card.querySelector('.alert-quick-row')) return;
      const titleEl = card.querySelector('.item-title');
      if (!titleEl) return;
      const txt = titleEl.textContent || '';
      const actions = [];

      if (txt.includes('Unfunded Deficit Spending')) {
        actions.push({ label: 'AUTO-BALANCE 100%', fn: () => $('btn-autobalance-budget') && $('btn-autobalance-budget').click() });
      }
      if (txt.includes('Inflation Breach')) {
        actions.push({ label: 'RBI +50 BPS', fn: () => $('btn-rbi-rate-hike') && $('btn-rbi-rate-hike').click() });
        if (window.RaisinaRealismV22) actions.push({ label: 'OPEN REALISM (SPR/FCI)', fn: () => window.RaisinaRealismV22.openRealismModal() });
      }
      if (txt.includes('Sovereign Debt') || txt.includes('Forex Cushion')) {
        actions.push({ label: 'PSU DISINVESTMENT', fn: () => $('btn-disinvestment') && $('btn-disinvestment').click() });
        if (window.RaisinaFeaturesV35) actions.push({ label: 'RBI FX SWAP', fn: () => window.RaisinaFeaturesV35.openV35Modal('rbi') });
      }
      if (txt.includes('Border Flashpoint')) {
        if (window.openRaisinaWarRoom) actions.push({ label: 'OPEN WARGAME', fn: () => window.openRaisinaWarRoom('wargame') });
        if (window.RaisinaFeaturesV35) actions.push({ label: 'REASSIGN ORBAT', fn: () => window.RaisinaFeaturesV35.openV35Modal('orbat') });
      }
      if (txt.includes('Razor-Thin Majority')) {
        actions.push({ label: 'ISSUE WHIP (-10 PC)', fn: () => $('btn-party-whip') && $('btn-party-whip').click() });
      }

      if (!actions.length) return;
      const row = document.createElement('div');
      row.className = 'alert-quick-row';
      actions.forEach((act) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'alert-quick-btn';
        b.textContent = act.label;
        b.addEventListener('click', (ev) => {
          ev.stopPropagation();
          act.fn();
        });
        row.appendChild(b);
      });
      card.appendChild(row);
    });
  }

  /* ------------- 4. LIVE FRONTIER GLOW LINES ON SVG MAP ----------------- */
  function updateFrontierLines() {
    const B = window.RaisinaBridge;
    const svg = $('strategic-map');
    if (!B || !svg) return;
    const s = B.getState();

    let layer = $('map-frontiers-layer');
    if (!layer) {
      layer = document.createElementNS(SVG_NS, 'g');
      layer.id = 'map-frontiers-layer';
      layer.setAttribute('pointer-events', 'none');
      layer.innerHTML = `
        <path id="fline-lac" class="frontier-line lvl-calm" d="M 326 62 Q 375 94 420 135 T 598 158" />
        <path id="fline-loc" class="frontier-line lvl-calm" d="M 268 72 L 258 142 L 238 188 L 198 232" />
        <path id="fline-ior" class="frontier-line lvl-calm" d="M 268 404 Q 390 458 564 410" />
      `;
      const markers = $('map-markers');
      if (markers) svg.insertBefore(layer, markers);
      else svg.appendChild(layer);
    }

    const clsFor = (tens) => (tens >= 60 ? 'lvl-hot' : tens >= 40 ? 'lvl-warn' : 'lvl-calm');
    const sec = s.defence.sectors;
    const lac = $('fline-lac'), loc = $('fline-loc'), ior = $('fline-ior');
    if (lac) lac.setAttribute('class', `frontier-line ${clsFor(sec.northern_border.tension)}`);
    if (loc) loc.setAttribute('class', `frontier-line ${clsFor(sec.western_border.tension)}`);
    if (ior) ior.setAttribute('class', `frontier-line ${clsFor(sec.indian_ocean.tension)}`);
  }

  /* --------------- 5. THEME & INTERFACE SCALE ENGINE -------------------- */
  function applyTheme(themeId, persist = true) {
    document.documentElement.setAttribute('data-theme', themeId || 'brass');
    document.querySelectorAll('#theme-picker-grid [data-set-theme]').forEach((b) => {
      b.classList.toggle('active', b.dataset.setTheme === themeId);
    });
    if (persist) { try { localStorage.setItem(THEME_KEY, themeId); } catch {} }
  }

  function applyScale(scaleVal, persist = true) {
    const n = Number(scaleVal) || 1;
    document.documentElement.style.fontSize = `${Math.round(14 * n)}px`;
    document.querySelectorAll('#scale-picker-row [data-set-scale]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.setScale) === n);
    });
    if (persist) { try { localStorage.setItem(SCALE_KEY, String(n)); } catch {} }
  }

  /* -------------- 6. ENHANCED FULL-SPECTRUM COMMAND PALETTE ------------- */
  function upgradeCommandPalette() {
    const searchInput = $('cmd-search-input');
    const resultsEl = $('cmd-results-list');
    if (!searchInput || !resultsEl) return;

    const getAllCommands = () => {
      const B = window.RaisinaBridge;
      const tab = (k) => () => { const el = document.querySelector(`.nav-btn[data-tab="${k}"]`); if (el) el.click(); };
      return [
        { label: 'Tab 01 — PMO Overview & Strategic Map', key: '1', run: tab('pmo') },
        { label: 'Tab 02 — Ministry of Finance (Union Budget)', key: '2', run: tab('finance') },
        { label: 'Tab 03 — Ministry of Defence (Tri-Services)', key: '3', run: tab('defence') },
        { label: 'Tab 04 — Ministry of External Affairs', key: '4', run: tab('mea') },
        { label: 'Tab 05 — Home Affairs & Parliament', key: '5', run: tab('home') },
        { label: 'Tab 06 — Infrastructure, Tech & Space (ISRO)', key: '6', run: tab('infra') },
        { label: 'Tab 07 — Union Cabinet, States & GST Council', key: '7', run: tab('cabinet') },
        { label: 'Tab 08 — Intel, Media & Opposition AI', key: '8', run: tab('ops') },
        { label: 'Tab 09 — Global Markets, Ordinances & Vision 2030', key: '9', run: tab('vision') },
        { label: 'Tab 10 — Campaign HQ, 543 Polls & Courts', key: '0', run: tab('campaign') },
        { label: 'Open Chanakya AI Advisor & Ops Hub (ISRO / Tenders / SC)', key: 'X', run: () => window.openRaisinaOpsHub && window.openRaisinaOpsHub('chanakya') },
        { label: 'Open Deep Command Suite (OrBat / Treaties / Bill Crafter / Press)', key: 'G', run: () => window.RaisinaFeaturesV35 && window.RaisinaFeaturesV35.openV35Modal('orbat') },
        { label: 'Open Grand Strategy War Room (Wargame / Sensex / Spy Cells / Scenarios)', key: 'W', run: () => window.openRaisinaWarRoom && window.openRaisinaWarRoom('wargame') },
        { label: 'Open Global Command (UNSC Summits / Supply Chains / NIIF / Shadow Cabinet)', key: 'V', run: () => window.openRaisinaGlobal && window.openRaisinaGlobal('summits') },
        { label: 'Open Bharat Realism Desk (Monsoon / Coal / SPR / FCI / BRO / NCA)', key: 'R', run: () => window.RaisinaRealismV22 && window.RaisinaRealismV22.openRealismModal() },
        { label: 'Open Bharat 36-State Federal Atlas', key: 'B', run: () => window.openBharatAtlas && window.openBharatAtlas('states') },
        { label: 'Open 24-Program Strategic Tech Tree', key: 'T', run: () => window.openBharatAtlas && window.openBharatAtlas('tech') },
        { label: 'Open 543 Lok Sabha Constituencies & 100 National Schemes', key: 'C', run: () => $('btn-seats543-open') && $('btn-seats543-open').click() },
        { label: 'Open Executive Analytics & 60-Month Forecast', key: 'A', run: () => $('btn-analytics') && $('btn-analytics').click() },
        { label: 'Open Engine Lab & 500-Run Monte Carlo Simulator', key: 'E', run: () => $('btn-engine-diag') && $('btn-engine-diag').click() },
        { label: 'Open PM Field Manual & 8-Stop Guided Tour', key: 'H', run: () => window.openRaisinaGuide && window.openRaisinaGuide('quickstart') },
        { label: 'Toggle War Room Lossless Soundtrack Player (OST)', key: 'M', run: () => $('btn-ost-toggle') && $('btn-ost-toggle').click() },
        { label: 'Switch Visual Theme & UI Scale', key: 'UI', run: () => $('modal-theme') && $('modal-theme').classList.remove('hidden') },
        { label: 'Toggle 4x Blitz Speed', key: '4X', run: () => startBlitz() },
        { label: 'Undo Last Month Rollback', key: 'CTRL+Z', run: () => window.RaisinaEngineV20 && window.RaisinaEngineV20.performUndo() },
        { label: 'Auto-Balance Union Budget to 100%', key: 'FIN', run: () => $('btn-autobalance-budget') && $('btn-autobalance-budget').click() },
        { label: 'Open Save / Load & JSON Export', key: 'SAVE', run: () => $('btn-save-load') && $('btn-save-load').click() },
        { label: 'Pause Simulation', key: 'PAUSE', run: () => { stopBlitz(); B.setSpeed(0); } }
      ];
    };

    const renderFullCmds = () => {
      const B = window.RaisinaBridge;
      const q = (searchInput.value || '').trim().toLowerCase();
      const filtered = getAllCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.key.toLowerCase().includes(q));
      resultsEl.innerHTML = filtered.map((c, idx) => `
        <button type="button" class="cmd-item" data-v55-cmd="${idx}">
          <span>${B.esc(c.label)}</span>
          <span class="badge badge-neutral mono">${B.esc(c.key)}</span>
        </button>
      `).join('');
      resultsEl.querySelectorAll('[data-v55-cmd]').forEach((b) => {
        b.addEventListener('click', () => {
          const item = filtered[Number(b.dataset.v55Cmd)];
          $('modal-cmd').classList.add('hidden');
          if (item) item.run();
        });
      });
    };

    searchInput.addEventListener('input', renderFullCmds);
    const cmdBtn = $('btn-cmd-palette');
    if (cmdBtn) cmdBtn.addEventListener('click', () => setTimeout(renderFullCmds, 20));
    document.addEventListener('keydown', (ev) => {
      if (((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') || (ev.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName))) {
        setTimeout(renderFullCmds, 25);
      }
    });
  }

  /* ------------------ LIVE DOCK STATUS READOUT -------------------------- */
  function updateDockStatus() {
    const B = window.RaisinaBridge;
    const pill = $('dock-session-pill');
    if (!B || !pill) return;
    const s = B.getState();
    const pendingSC = s.v45 ? s.v45.activeCases.length : 0;
    const activeTech = s.v25 ? s.v25.tech.filter((t) => t.status === 'active').length : 0;
    const schemes = s.v30 ? s.v30.enactedSchemes.length : 0;
    pill.textContent = `TECH ${activeTech}/4 · SCHEMES ${schemes} · SC DOCKET ${pendingSC}`;
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    organizeExecutiveDock();
    upgradeCommandPalette();

    // Restore persisted theme & scale
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme) applyTheme(savedTheme, false);
      const savedScale = localStorage.getItem(SCALE_KEY);
      if (savedScale) applyScale(savedScale, false);
    } catch {}

    // 4x Blitz button bindings
    if ($('btn-speed-4x')) $('btn-speed-4x').addEventListener('click', () => { if (B) B.AudioEngine.click(); startBlitz(); });
    ['btn-pause', 'btn-speed-1x', 'btn-speed-2x', 'btn-next-month', 'btn-new-game', 'btn-save-load'].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener('click', stopBlitz);
    });

    // Theme Modal bindings
    if ($('btn-theme-menu')) {
      $('btn-theme-menu').addEventListener('click', () => {
        if (B) B.AudioEngine.click();
        $('modal-theme').classList.remove('hidden');
      });
    }
    if ($('btn-close-theme')) $('btn-close-theme').addEventListener('click', () => $('modal-theme').classList.add('hidden'));

    document.querySelectorAll('#theme-picker-grid [data-set-theme]').forEach((b) => {
      b.addEventListener('click', () => {
        applyTheme(b.dataset.setTheme, true);
        if (B) { B.AudioEngine.click(); B.showToast(`Theme switched: ${b.querySelector('strong').textContent}`, 'info'); }
      });
    });

    document.querySelectorAll('#scale-picker-row [data-set-scale]').forEach((b) => {
      b.addEventListener('click', () => {
        applyScale(b.dataset.setScale, true);
        if (B) B.AudioEngine.click();
      });
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && $('modal-theme')) $('modal-theme').classList.add('hidden');
    });
  }

  function onRender() {
    enhanceActionableAlerts();
    updateFrontierLines();
    updateDockStatus();
  }

  window.RaisinaPolishV55 = { onInit, onRender, applyTheme, startBlitz, stopBlitz };
})();