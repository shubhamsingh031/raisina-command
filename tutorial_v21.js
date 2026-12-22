/* ==========================================================================
   RAISINA COMMAND v2.1 — INTERACTIVE GUIDED WALKTHROUGH & PM'S FIELD MANUAL
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const TOUR_SEEN_KEY = 'raisina_cmd_tour_seen_v21';

  /* ---------------- 8-STOP LIVE SPOTLIGHT WALKTHROUGH ------------------- */
  const TOUR_STOPS = [
    {
      tab: 'pmo',
      selector: '.hud-controls',
      title: '1. The Clock, Speed & Turning Months',
      body: 'Every turn represents one month of your 5-year term (60 months from May 2026 to April 2031). Click "NEXT MONTH ▶" (or press Spacebar) to advance one month at a time, or use 1x / 2x auto-play.',
      tip: 'Beginner Tip: Play manually month-by-month with NEXT MONTH until you learn how your budget and diplomacy react. You can always press Ctrl+Z to Undo!'
    },
    {
      tab: 'pmo',
      selector: '.hud-kpis',
      title: '2. Your 6 National Vital Signs (Clickable!)',
      body: 'These 6 indicators track India’s health at a glance: GDP & Growth, Fiscal Deficit / Forex Reserves, Public Approval %, National Security, Global Influence, and Lok Sabha Seats (you must stay at 272+ for a majority).',
      tip: 'Shortcut: Click ANY of these 6 KPI pills to jump directly to the ministry that controls it.'
    },
    {
      tab: 'pmo',
      selector: '.panel-map',
      title: '3. Strategic Theatre Map & Live Intel',
      body: 'Green zones are stable, saffron zones are elevated, and pulsing crimson rings are active flashpoints. Hover any region or pin for live intelligence, switch between SECURITY / CORRIDORS / POLITICAL overlays, and use your mouse wheel to zoom.',
      tip: 'Click any region on the map to jump directly to Defence, External Affairs, or Home Affairs.'
    },
    {
      tab: 'finance',
      selector: '#tab-finance .two-col-grid',
      title: '4. Ministry of Finance — Union Budget & Taxes',
      body: 'Drag the 6 Union Budget sliders to fund Defence, Infrastructure, Health, Agriculture, Science, and Internal Security. Keep the total at 100% (or click AUTO-BALANCE) — spending over 100% creates deficit borrowing and drives inflation up.',
      tip: 'Try the one-click Fiscal Doctrine Presets above the sliders and watch the Live Policy Projection bar update before advancing the month.'
    },
    {
      tab: 'defence',
      selector: '#service-branches-grid',
      title: '5. Ministry of Defence — Deterrence & Procurement',
      body: 'Balance Army, Navy, and Air Force budget weights to keep readiness above 70%. Below that, order Atmanirbhar indigenous weapons (cheaper long-term, boosts GDP) or fast-track foreign imports (instant readiness boost, costs Forex).',
      tip: 'Warning: If frontier tension hits 65%+, an Active Multi-Turn Standoff Banner will lock across the top of your screen until you contain or de-escalate it.'
    },
    {
      tab: 'mea',
      selector: '#tab-mea .mea-layout',
      title: '6. External Affairs — Strategic Autonomy',
      body: 'Click any of the 8 global powers (US, Russia, China, EU, Japan, Gulf, ASEAN, South Asia) to send State Visits, sign Free Trade Agreements, or lock Energy Deals. Beware: aligning too closely with one rival creates friction with their opponent.',
      tip: 'Early-Game Move: Sign a Long-Term Energy Deal with the Gulf States or Russia to cool CPI inflation and boost Forex reserves.'
    },
    {
      tab: 'home',
      selector: '#tab-home .two-col-grid',
      title: '7. Parliament, Demographics & Political Capital',
      body: 'Passing landmark Bills permanently transforms India’s GDP, cyber resilience, and stability — but costs Political Capital (shown in the bottom-left rail) and needs 272+ Lok Sabha seats. Watch the 4 demographic bars carefully before passing controversial reforms.',
      tip: 'Check Tab 07 (Cabinet & States) for Rajya Sabha / State Elections and Tab 10 (Campaign HQ) for live 543-seat polling before 2031!'
    },
    {
      tab: 'infra',
      selector: '#megaprojects-grid',
      title: '8. Mega-Projects, Crises & Executive Tools',
      body: 'Launch up to 3 multi-year Mega-Projects at once (Semiconductors, High-Speed Rail, 500GW Grid, Gaganyaan) for massive permanent buffs. Major Crisis Events pause the clock and ask you to choose 1 of 3 policies — some trigger delayed follow-ups months later!',
      tip: 'You’re ready to govern! Press ? GUIDE (or H) anytime for the Field Manual, A for Analytics, E for the 500-Run Monte Carlo Lab, and / for Quick Command Search.'
    }
  ];

  let tourActive = false;
  let tourIndex = 0;

  /* ------------------ PM'S FIELD MANUAL CONTENT ------------------------- */
  const GUIDE_SECTIONS = {
    quickstart: `
      <p class="lead-text">New to grand-strategy games? Follow this <strong>First 5 Months Checklist</strong> to build an unstoppable foundation in Term 1:</p>
      <div class="guide-card-grid">
        <div class="guide-box">
          <h4>Month 1 — Stabilize the Budget (Tab 02)</h4>
          <p>Open <strong>02 Finance</strong>. Keep your Union Budget total at <strong>100%</strong> (use <em>Auto-Balance</em> or pick a <em>Fiscal Doctrine Preset</em> like <strong>Viksit Infra Blitz</strong>). Check the Live Policy Projection bar so CPI Inflation stays below <strong>5.5%</strong>.</p>
        </div>
        <div class="guide-box">
          <h4>Month 2 — Launch 2 Mega-Projects (Tab 06)</h4>
          <p>Open <strong>06 Infra, Tech &amp; Space</strong> and start <strong>500 GW Renewable Grid</strong> (lowers inflation &amp; adds Forex) plus either <strong>India Semiconductor Mission</strong> or <strong>Gaganyaan</strong>. Don’t start all 3 at once unless your deficit is under 5%.</p>
        </div>
        <div class="guide-box">
          <h4>Month 3 — Lock Energy &amp; Trade Deals (Tab 04)</h4>
          <p>Open <strong>04 External Affairs</strong>, select <strong>Gulf States</strong> or <strong>Japan</strong>, and execute an <strong>Energy Deal</strong> or <strong>Free Trade Pact</strong>. This lifts Forex reserves and cools consumer prices.</p>
        </div>
        <div class="guide-box">
          <h4>Month 4 — Commission Indigenous Arms (Tab 03)</h4>
          <p>Open <strong>03 Defence</strong> and commission 1–2 <strong>Atmanirbhar</strong> orders (e.g., <em>Zorawar Light Tanks</em> or <em>Tejas Mk2</em>) so border readiness rises steadily without draining foreign reserves.</p>
        </div>
        <div class="guide-box">
          <h4>Month 5 — Pass Your First Bill (Tab 05)</h4>
          <p>Once you have <strong>16+ Political Capital</strong>, open <strong>05 Home &amp; Parliament</strong> and pass an easy high-value law like <strong>Sovereign Digital Privacy Act</strong> or <strong>Integrated Theatre Commands</strong>.</p>
        </div>
        <div class="guide-box">
          <h4>Watch Out for Nov &amp; Feb Cycles</h4>
          <p>Every <strong>November</strong> brings State Assembly elections (shaping your 245-seat Rajya Sabha). Every <strong>February</strong> brings the Annual Union Budget presentation in Parliament!</p>
        </div>
      </div>
    `,
    ministries: `
      <div class="guide-card-grid">
        <div class="guide-box"><h4>01 · PMO Overview</h4><p>Interactive Strategic Map (zoomable), Live Alerts, Cabinet Memos, Last Tick Delta ribbon, and 4 real-time charts (GDP, CPI vs Approval, Budget, Lok Sabha arc).</p></div>
        <div class="guide-box"><h4>02 · Ministry of Finance</h4><p>Union Budget sliders, Tax/Tariff/Subsidy levers, Fiscal Doctrine Presets, RBI Repo Rate actions, PSU Disinvestment, and Live Equilibrium Projections.</p></div>
        <div class="guide-box"><h4>03 · Ministry of Defence</h4><p>Army, Navy, and IAF readiness/modernization, 4 strategic theatres (Northern, Western, IOR, Cyber/Space), and Indigenous vs Foreign arms procurement.</p></div>
        <div class="guide-box"><h4>04 · External Affairs</h4><p>8 global blocs/nations (-100 to +100), bilateral trade, pacts, and Strategic Autonomy balancing (aligning with one rival irritates the other).</p></div>
        <div class="guide-box"><h4>05 · Home &amp; Parliament</h4><p>Table and vote on 8 structural Bills, track 4 voter demographics (Urban, Rural, Youth, Business), issue Coalition Whips, and fund Cyber/Disaster readiness.</p></div>
        <div class="guide-box"><h4>06 · Infra, Tech &amp; Space</h4><p>Commission up to 3 multi-year Mega-Projects simultaneously for permanent national modifiers upon completion.</p></div>
        <div class="guide-box"><h4>07 · Cabinet &amp; States</h4><p>Manage 6 named Cabinet Ministers (Competence/Loyalty/Scandal Risk), Rajya Sabha (123 majority), State Assembly cycles, and the GST Council.</p></div>
        <div class="guide-box"><h4>08 · Intel, Media &amp; Ops</h4><p>Counter the dynamic Opposition Alliance AI, manage Media Narrative, run R&amp;AW/IB/NTRO covert operations, and launch Joint Tactical Exercises.</p></div>
        <div class="guide-box"><h4>09 · Markets &amp; Vision</h4><p>Monitor BSE Sensex 30, Brent Crude, US Fed Rate, invoke 4 Once-Per-Term Executive Ordinances, and unlock 12 Vision 2030 Achievements (+Political Capital).</p></div>
        <div class="guide-box"><h4>10 · Campaign &amp; Courts</h4><p>Track live 543-seat regional polling, hold PM Rallies, safeguard Supreme Court / RBI / Election Commission trust, and run Wargame Drills or System Audits.</p></div>
      </div>
    `,
    mechanics: `
      <p class="lead-text">Nothing in RAISINA COMMAND is cosmetic—every policy ripples across other ministries:</p>
      <div class="guide-chain">
        <span class="badge badge-crimson">Budget &gt; 100% or High Subsidies</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-saffron">Fiscal Deficit &amp; Debt Rise</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">CPI Inflation &gt; 6%</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Urban &amp; Rural Approval Drops</span>
      </div>
      <div class="guide-chain">
        <span class="badge badge-emerald">High Infra + Science Budget</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-emerald">Faster Mega-Projects &amp; GDP Growth</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-blue">Lower Unemployment &amp; Rising Sensex</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-emerald">Youth &amp; Business Approval Surge</span>
      </div>
      <div class="guide-chain">
        <span class="badge badge-saffron">Defence Budget Cut (&lt; 16%)</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Readiness Drops &lt; 65%</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Border Tension Spikes &gt; 65%</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Active Multi-Turn Standoff Triggered</span>
      </div>
      <div class="guide-chain">
        <span class="badge badge-blue">Win State Polls (Nov)</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-emerald">Rajya Sabha &ge; 123 Seats</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-emerald">+1.5 Political Capital / Month</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-blue">Pass Landmark Reforms &amp; Diplomatic Pacts</span>
      </div>
      <div class="guide-chain">
        <span class="badge badge-crimson">Weak KPI Ignored</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-saffron">Opposition AI Targets It</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Opp Momentum &ge; 74%</span>
        <span class="guide-arrow">→</span>
        <span class="badge badge-crimson">Parliament Censure Showdown</span>
      </div>
    `,
    winlose: `
      <div class="guide-card-grid">
        <div class="guide-box" style="border-left-color:var(--emerald);">
          <h4>How to Win (Month 60 — General Election)</h4>
          <p>At Month 60 (May 2031), the Election Commission counts all <strong>543 Lok Sabha seats</strong> across 5 regions based on your GDP growth, inflation control, national security, demographic approvals, and campaign swings. Win <strong>272+ seats</strong> to receive your S–F Premiership Grade and unlock <strong>Term 2 (2031–2036)</strong>!</p>
        </div>
        <div class="guide-box" style="border-left-color:var(--crimson);">
          <h4>Game Over 1 — Sovereign Debt / Forex Default</h4>
          <p>Triggered if <strong>Sovereign Debt reaches 115% of GDP</strong> OR <strong>Forex Reserves drop below $180B</strong>. Keep Fiscal Deficit near 4%–5.5% and avoid excessive foreign arms buying when Forex is low.</p>
        </div>
        <div class="guide-box" style="border-left-color:var(--crimson);">
          <h4>Game Over 2 — No-Confidence Motion</h4>
          <p>Triggered if Lok Sabha seats fall below <strong>272</strong> while <strong>Coalition Stability drops below 42%</strong>. Issue a Coalition Whip in Tab 05 or use the Joint Sitting Ordinance in Tab 09 if alliance morale weakens.</p>
        </div>
        <div class="guide-box" style="border-left-color:var(--crimson);">
          <h4>Game Over 3 — Security / Domestic Collapse</h4>
          <p>Triggered if <strong>National Security Index falls below 28</strong> OR <strong>Domestic Stability drops below 22</strong>. Maintain Internal Security &amp; Defence funding and resolve Active Standoffs promptly.</p>
        </div>
      </div>
    `,
    shortcuts: `
      <div class="hotkey-grid">
        <div class="hotkey-row"><span>Advance 1 Month</span><span class="kbd">SPACE</span></div>
        <div class="hotkey-row"><span>Switch Ministries (Tabs 01–09)</span><span class="kbd">1 – 9</span></div>
        <div class="hotkey-row"><span>Open Tab 10 (Campaign HQ)</span><span class="kbd">0</span></div>
        <div class="hotkey-row"><span>Undo Last Month (12 Steps)</span><span class="kbd">CTRL + Z</span></div>
        <div class="hotkey-row"><span>Quick Command Palette</span><span class="kbd">/ or CTRL+K</span></div>
        <div class="hotkey-row"><span>Open Executive Analytics</span><span class="kbd">A</span></div>
        <div class="hotkey-row"><span>Open Engine &amp; 500-Run Monte Carlo</span><span class="kbd">E</span></div>
        <div class="hotkey-row"><span>Open PM's Field Manual</span><span class="kbd">H</span></div>
        <div class="hotkey-row"><span>Close Open Utility Modals</span><span class="kbd">ESC</span></div>
        <div class="hotkey-row"><span>Zoom &amp; Pan Strategic Map</span><span class="kbd">WHEEL + DRAG</span></div>
      </div>
    `
  };

  /* -------------------- GUIDE MODAL LOGIC ------------------------------- */
  function renderGuideTab(tabKey) {
    const content = $('guide-content');
    if (!content) return;
    content.innerHTML = GUIDE_SECTIONS[tabKey] || GUIDE_SECTIONS.quickstart;
    document.querySelectorAll('#guide-tabs [data-guide-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.guideTab === tabKey);
    });
  }

  function openGuideModal(initialTab = 'quickstart') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    renderGuideTab(initialTab);
    $('modal-guide').classList.remove('hidden');
  }

  /* ------------------ LIVE SPOTLIGHT TOUR ENGINE ------------------------ */
  function startTour(startAt = 0) {
    const B = window.RaisinaBridge;
    if (B) B.setSpeed(0);
    $('modal-guide').classList.add('hidden');
    $('modal-onboarding').classList.add('hidden');
    tourActive = true;
    tourIndex = startAt;
    $('tour-layer').classList.remove('hidden');
    showTourStop(tourIndex);
  }

  function endTour(markSeen = true) {
    tourActive = false;
    $('tour-layer').classList.add('hidden');
    if (markSeen) {
      try { localStorage.setItem(TOUR_SEEN_KEY, '1'); } catch {}
    }
    // Return gently to PMO Overview
    const pmoBtn = document.querySelector('.nav-btn[data-tab="pmo"]');
    if (pmoBtn) pmoBtn.click();
  }

  function showTourStop(idx) {
    const B = window.RaisinaBridge;
    const stop = TOUR_STOPS[idx];
    if (!stop) return endTour(true);

    // Switch to required ministry tab first
    const navBtn = document.querySelector(`.nav-btn[data-tab="${stop.tab}"]`);
    if (navBtn && !navBtn.classList.contains('active')) navBtn.click();

    $('tour-step-badge').textContent = `STOP ${idx + 1} / ${TOUR_STOPS.length}`;
    $('tour-step-title').textContent = stop.title;
    $('tour-step-body').textContent = stop.body;
    $('tour-tip-box').textContent = stop.tip;
    $('btn-tour-prev').disabled = idx === 0;
    $('btn-tour-next').textContent = idx === TOUR_STOPS.length - 1 ? 'START GOVERNING ▶' : 'NEXT →';

    $('tour-dots').innerHTML = TOUR_STOPS.map((_, i) => `<span class="tour-dot ${i === idx ? 'active' : ''}"></span>`).join('');

    requestAnimationFrame(() => {
      const target = document.querySelector(stop.selector);
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'nearest' });
      }
      requestAnimationFrame(() => positionTourOverlay(target));
    });
    if (B) B.AudioEngine.click();
  }

  function positionTourOverlay(target) {
    const spot = $('tour-spotlight');
    const pop = $('tour-popover');
    if (!spot || !pop) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 8;

    let rect = target ? target.getBoundingClientRect() : null;
    if (!rect || rect.width < 10 || rect.height < 10) {
      rect = { left: vw * 0.25, top: vh * 0.25, width: vw * 0.5, height: 140, right: vw * 0.75, bottom: vh * 0.25 + 140 };
    }

    const sLeft = Math.max(6, rect.left - pad);
    const sTop = Math.max(6, rect.top - pad);
    const sW = Math.min(vw - sLeft - 6, rect.width + pad * 2);
    const sH = Math.min(vh - sTop - 6, rect.height + pad * 2);

    spot.style.left = `${sLeft}px`;
    spot.style.top = `${sTop}px`;
    spot.style.width = `${sW}px`;
    spot.style.height = `${sH}px`;

    // Measure popover and clamp cleanly inside viewport
    const pRect = pop.getBoundingClientRect();
    const pW = pRect.width || 420;
    const pH = pRect.height || 240;

    let top = sTop + sH + 14;
    if (top + pH > vh - 16) {
      top = sTop - pH - 14;
    }
    if (top < 14) {
      top = Math.max(14, Math.min(vh - pH - 14, (vh - pH) / 2));
    }

    let left = sLeft + (sW - pW) / 2;
    left = Math.max(14, Math.min(vw - pW - 14, left));

    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  }

  /* ------------------ ENHANCE ONBOARDING WITH TOUR OPT-IN --------------- */
  function injectOnboardingTourCheckbox() {
    const step3 = document.querySelector('.onboard-step[data-step="3"]');
    if (!step3 || $('chk-launch-tour')) return;

    const label = document.createElement('label');
    label.className = 'tour-opt-row';
    label.innerHTML = `
      <input type="checkbox" id="chk-launch-tour" checked />
      <span><strong>Launch 8-Stop Interactive Guided Walkthrough</strong> right after assuming office (Recommended for first-time players)</span>
    `;
    step3.appendChild(label);

    const startBtn = $('btn-onboard-start');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        const chk = $('chk-launch-tour');
        if (chk && chk.checked) {
          setTimeout(() => startTour(0), 160);
        }
      });
    }
  }

  /* --------------------------- INITIALIZE ------------------------------- */
  function onInit() {
    injectOnboardingTourCheckbox();

    // Guide modal triggers
    if ($('btn-guide-manual')) $('btn-guide-manual').addEventListener('click', () => openGuideModal('quickstart'));
    if ($('btn-close-guide')) $('btn-close-guide').addEventListener('click', () => $('modal-guide').classList.add('hidden'));
    if ($('btn-launch-live-tour')) $('btn-launch-live-tour').addEventListener('click', () => startTour(0));

    document.querySelectorAll('#guide-tabs [data-guide-tab]').forEach((btn) => {
      btn.addEventListener('click', () => renderGuideTab(btn.dataset.guideTab));
    });

    // Spotlight Tour controls
    if ($('btn-tour-prev')) {
      $('btn-tour-prev').addEventListener('click', () => {
        if (tourIndex > 0) { tourIndex -= 1; showTourStop(tourIndex); }
      });
    }
    if ($('btn-tour-next')) {
      $('btn-tour-next').addEventListener('click', () => {
        if (tourIndex < TOUR_STOPS.length - 1) { tourIndex += 1; showTourStop(tourIndex); }
        else { endTour(true); window.RaisinaBridge.showToast('Guided Tour complete! Press NEXT MONTH (or Spacebar) to begin.', 'success'); }
      });
    }
    if ($('btn-tour-skip')) $('btn-tour-skip').addEventListener('click', () => endTour(true));
    if ($('btn-tour-manual')) {
      $('btn-tour-manual').addEventListener('click', () => {
        endTour(false);
        openGuideModal('quickstart');
      });
    }

    // Re-position spotlight smoothly on window resize
    window.addEventListener('resize', () => {
      if (tourActive) {
        const stop = TOUR_STOPS[tourIndex];
        if (stop) positionTourOverlay(document.querySelector(stop.selector));
      }
    });

    // Keyboard shortcuts: H for Guide, Escape to exit Guide/Tour
    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'h' && !tourActive) {
        openGuideModal('quickstart');
      } else if (ev.key === 'Escape') {
        if (tourActive) endTour(true);
        if ($('modal-guide')) $('modal-guide').classList.add('hidden');
      }
    });

    // Register in Command Palette if available via global helper
    window.openRaisinaGuide = openGuideModal;
    window.startRaisinaTour = () => startTour(0);
  }

  window.RaisinaTutorialV21 = { onInit, openGuideModal, startTour };
})();