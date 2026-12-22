/* ==========================================================================
   RAISINA COMMAND v1.4 — GLOBAL MARKETS, ORDINANCES, ACHIEVEMENTS,
   LIVE FINANCE PROJECTION BAR, COMMAND PALETTE & MAP RADAR SWEEP
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const GLOBAL_CLIMATES = [
    { id: 'equilibrium', name: 'Global Equilibrium', chip: 'GLOBAL: EQUILIBRIUM', cls: 'chip-info', brent: 78, fed: 4.50, gdpMod: 0.0, infMod: 0.0, forexMod: 1.5, effect: 'Balanced trade, moderate energy bills.' },
    { id: 'supercycle', name: 'AI & Supply-Chain Supercycle', chip: 'GLOBAL: TECH BOOM', cls: 'chip-stable', brent: 74, fed: 4.00, gdpMod: 0.28, infMod: -0.10, forexMod: 5.5, effect: '+GDP tailwind, +$5.5B/mo FDI & exports.' },
    { id: 'oil_crunch', name: 'Middle East Energy Crunch', chip: 'GLOBAL: CRUDE SPIKE', cls: 'chip-danger', brent: 104, fed: 5.25, gdpMod: -0.12, infMod: 0.35, forexMod: -4.5, effect: 'High crude lifts CPI inflation & drains Forex.' },
    { id: 'fed_hawk', name: 'US Fed Tightening Cycle', chip: 'GLOBAL: FED HAWKISH', cls: 'chip-warn', brent: 82, fed: 5.75, gdpMod: -0.10, infMod: 0.12, forexMod: -3.5, effect: 'Strong USD pressures Rupee & portfolio flows.' },
    { id: 'slowdown', name: 'Western Trade Contraction', chip: 'GLOBAL: SLOWDOWN', cls: 'chip-warn', brent: 66, fed: 3.50, gdpMod: -0.26, infMod: -0.22, forexMod: -1.5, effect: 'Cooler oil prices, softer export demand.' }
  ];

  const ORDINANCES = [
    {
      id: 'ord_fiscal', name: 'Sovereign Bond & Tax Amnesty', badge: 'FINANCE',
      desc: 'Issue NRI Sovereign Bonds and one-time compliance amnesty to fortify reserves and trim debt.',
      tags: ['+$28B Forex', '-0.8% Deficit', '-1.6% Debt'],
      run: (s) => {
        s.economy.forex += 28;
        s.economy.deficit -= 0.8;
        s.economy.debt -= 1.6;
        s.economy.treasuryCr += 1.5;
      }
    },
    {
      id: 'ord_defence', name: 'Tri-Service War Reserve Activation', badge: 'DEFENCE',
      desc: 'Emergency theatre mobilization and fast-track spares across Army, Navy, and Air Force.',
      tags: ['All Forces +10 Ready', 'All Tensions -10', '+0.45% Deficit'],
      run: (s) => {
        Object.values(s.defence.branches).forEach((b) => { b.readiness += 10; b.modernization += 4; });
        Object.values(s.defence.sectors).forEach((sec) => { sec.readiness += 8; sec.tension -= 10; });
        s.economy.deficit += 0.45;
      }
    },
    {
      id: 'ord_summit', name: 'Raisina Grand Global Summit', badge: 'DIPLOMACY',
      desc: 'Convene heads of state from every major bloc in New Delhi to reset ties without rival friction.',
      tags: ['All 8 Blocs +8 Rel', '+8 Influence', '+7 Autonomy'],
      run: (s) => {
        Object.values(s.diplomacy.nations).forEach((n) => { n.relation += 8; n.trade += 6; });
        s.diplomacy.influence += 8;
        s.diplomacy.autonomy += 7;
      }
    },
    {
      id: 'ord_joint', name: 'Joint Sitting of Parliament', badge: 'SANSAD',
      desc: 'Address both Lok Sabha & Rajya Sabha to rally alliance discipline and consolidate floor support.',
      tags: ['+18 Coalition', '+18 Pol Cap', '+6 Lok Sabha Seats'],
      run: (s) => {
        s.parliament.coalitionStability += 18;
        s.parliament.politicalCapital += 18;
        s.parliament.seats += 6;
      }
    }
  ];

  const ACHIEVEMENTS = [
    { id: 'gdp_5t', title: '$5 Trillion Economy', desc: 'Grow nominal Indian GDP past $5.00T.', reward: 8, check: (s) => s.economy.gdp >= 5.0, prog: (s) => `${s.economy.gdp.toFixed(2)}T / 5.00T` },
    { id: 'gdp_6t', title: '$6 Trillion Powerhouse', desc: 'Cross $6.00T nominal GDP.', reward: 10, check: (s) => s.economy.gdp >= 6.0, prog: (s) => `${s.economy.gdp.toFixed(2)}T / 6.00T` },
    { id: 'growth_8', title: 'Tiger Growth Surge', desc: 'Achieve 8.0%+ annualized real GDP growth.', reward: 7, check: (s) => s.economy.gdpGrowth >= 8.0, prog: (s) => `${s.economy.gdpGrowth.toFixed(1)}% / 8.0%` },
    { id: 'inflation_tamer', title: 'RBI Inflation Tamer', desc: 'Hold CPI inflation at or below 3.8%.', reward: 6, check: (s) => s.economy.inflation <= 3.8, prog: (s) => `${s.economy.inflation.toFixed(1)}% (<= 3.8%)` },
    { id: 'forex_fortress', title: 'Trillion-Adjacent Fortress', desc: 'Build Forex reserves past $800B.', reward: 7, check: (s) => s.economy.forex >= 800, prog: (s) => `$${Math.round(s.economy.forex)}B / $800B` },
    { id: 'iron_shield', title: 'Iron Deterrence Shield', desc: 'Reach 85+ National Security Index.', reward: 8, check: (s, B) => B.getSecurityIndex(s) >= 85, prog: (s, B) => `${Math.round(B.getSecurityIndex(s))} / 85` },
    { id: 'atmanirbhar_75', title: 'Atmanirbhar Arsenal', desc: 'Push indigenous defence ratio to 72%+.', reward: 7, check: (s) => s.defence.indigenousRatio >= 72, prog: (s) => `${Math.round(s.defence.indigenousRatio)}% / 72%` },
    { id: 'vishwamitra', title: 'Vishwamitra (Global Clout)', desc: 'Reach 85+ Global Influence.', reward: 8, check: (s) => s.diplomacy.influence >= 85, prog: (s) => `${Math.round(s.diplomacy.influence)} / 85` },
    { id: 'reform_architect', title: 'Legislative Architect', desc: 'Enact at least 5 major Parliamentary Bills.', reward: 9, check: (s) => s.parliament.passedBills.length >= 5, prog: (s) => `${s.parliament.passedBills.length} / 5 Bills` },
    { id: 'infra_titan', title: 'Viksit Bharat Builder', desc: 'Complete 3 or more National Mega-Projects.', reward: 10, check: (s) => s.projects.filter((p) => p.status === 'completed').length >= 3, prog: (s) => `${s.projects.filter((p) => p.status === 'completed').length} / 3 Projects` },
    { id: 'mandate_wave', title: 'Unstoppable Public Wave', desc: 'Lift weighted National Approval past 70%.', reward: 8, check: (s, B) => B.getApproval(s) >= 70, prog: (s, B) => `${B.getApproval(s).toFixed(1)}% / 70%` },
    { id: 'term2_pm', title: 'Two-Term Statesman', desc: 'Win re-election and enter Term 2.', reward: 12, check: (s) => s.term >= 2, prog: (s) => `Term ${s.term} / 2` }
  ];

  function ensureV14State(s) {
    if (!s.v14) {
      s.v14 = {
        climateIdx: 0,
        nextClimateShift: 8,
        sensex: 82400,
        brent: 78,
        fedRate: 4.50,
        usedOrdinancesByTerm: {},
        unlockedAchievements: []
      };
    }
    return s.v14;
  }

  function getClimate(s) {
    const v = ensureV14State(s);
    return GLOBAL_CLIMATES[v.climateIdx] || GLOBAL_CLIMATES[0];
  }

  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV14State(s);

    // Shift global macro climate periodically
    if (s.month >= v.nextClimateShift) {
      const choices = GLOBAL_CLIMATES.map((_, i) => i).filter((i) => i !== v.climateIdx);
      v.climateIdx = choices[Math.floor(Math.random() * choices.length)];
      v.nextClimateShift = s.month + Math.floor(B.rnd(8, 13));
      const cl = getClimate(s);
      B.addTicker(s, `GLOBAL MARKETS SHIFT: World economy enters "${cl.name}" (Brent $${cl.brent}/bbl, US Fed ${cl.fed.toFixed(2)}%).`);
      B.addMemo(s, 'Chief Economic Adviser', `Global macro regime shifted to ${cl.name}. ${cl.effect}`);
      B.showToast(`Global Shift: ${cl.name}`, cl.cls === 'chip-danger' ? 'danger' : cl.cls === 'chip-stable' ? 'success' : 'warn');
    }

    const cl = getClimate(s);
    v.brent = Math.round(B.clamp(v.brent + (cl.brent - v.brent) * 0.35 + B.rnd(-2.2, 2.2), 48, 135));
    v.fedRate = Number(B.clamp(v.fedRate + (cl.fed - v.fedRate) * 0.3, 1.5, 7.25).toFixed(2));

    // Apply gentle global climate effects
    s.economy.gdpGrowth = B.clamp(s.economy.gdpGrowth + cl.gdpMod * 0.25, -1.5, 11.5);
    s.economy.inflation = B.clamp(s.economy.inflation + cl.infMod * 0.25, 1.2, 16.5);
    s.economy.forex = B.clamp(s.economy.forex + cl.forexMod, 140, 1400);

    // Sensex 30 live index tracking
    const targetSensex = 82400
      * (s.economy.gdp / 4.28)
      * (1 + (s.economy.gdpGrowth - 6.4) * 0.045)
      * (1 - Math.max(0, s.economy.inflation - 5.5) * 0.03)
      * (1 + (22 - s.policy.corporateTax) * 0.008)
      * (1 + cl.gdpMod * 0.15);
    v.sensex = Math.round(B.clamp(v.sensex + (targetSensex - v.sensex) * 0.22 + B.rnd(-650, 750), 42000, 240000));

    checkAchievements(s);
  }

  function checkAchievements(s) {
    const B = window.RaisinaBridge;
    const v = ensureV14State(s);
    let newlyUnlocked = 0;

    ACHIEVEMENTS.forEach((a) => {
      if (v.unlockedAchievements.includes(a.id)) return;
      if (a.check(s, B)) {
        v.unlockedAchievements.push(a.id);
        s.parliament.politicalCapital = B.clamp(s.parliament.politicalCapital + a.reward, 0, 100);
        B.addMilestone(s, `Achievement Unlocked: ${a.title} (+${a.reward} Pol Cap).`);
        B.addTicker(s, `LEGACY ACHIEVEMENT: "${a.title}" unlocked — ${a.desc}`);
        if (s.expansion && Array.isArray(s.expansion.chronicle)) {
          s.expansion.chronicle.unshift({ date: B.formatDate(s.month), cat: 'milestone', text: `Achievement Unlocked: ${a.title} (+${a.reward} Political Capital).` });
        }
        B.AudioEngine.success();
        B.showToast(`★ Achievement: ${a.title} (+${a.reward} PC)`, 'success');
        newlyUnlocked += 1;
      }
    });

    const badge = $('badge-vision');
    if (badge && newlyUnlocked > 0) badge.classList.remove('hidden');
  }

  /* ------------------ LIVE FINANCE PROJECTION BAR ----------------------- */
  function ensureFinanceProjectionBar() {
    if ($('finance-projection-bar')) return;
    const finTab = $('tab-finance');
    if (!finTab) return;
    const twoCol = finTab.querySelector('.two-col-grid');
    if (!twoCol) return;

    const bar = document.createElement('div');
    bar.id = 'finance-projection-bar';
    bar.className = 'finance-projection-bar';
    bar.innerHTML = `
      <span class="proj-title mono">LIVE POLICY PROJECTION (EST. EQUILIBRIUM)</span>
      <div class="proj-pills">
        <span class="proj-pill">GDP Growth: <strong id="proj-gdp">—</strong></span>
        <span class="proj-pill">CPI Inflation: <strong id="proj-inf">—</strong></span>
        <span class="proj-pill">Fiscal Deficit: <strong id="proj-def">—</strong></span>
        <span class="proj-pill">Global Drag/Boost: <strong id="proj-glob">—</strong></span>
      </div>
    `;
    finTab.insertBefore(bar, twoCol);
  }

  function updateFinanceProjection() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureFinanceProjectionBar();
    const s = B.getState();
    const cl = getClimate(s);
    const bud = s.budget;
    const pol = s.policy;
    const econ = s.economy;
    const overspend = Math.max(0, B.getBudgetTotal(s) - 100);
    const activeProjCount = s.projects.filter((p) => p.status === 'active').length;
    const projCost = activeProjCount * 0.16;

    const taxIndex = (pol.gst - 16) * 0.14 + (pol.corporateTax - 22) * 0.11 + (pol.incomeTax - 20) * 0.09 + (pol.importTariffs - 14) * 0.05;
    const subsidyDrag = (pol.subsidies - 15) * 0.13;
    const estDef = B.clamp(4.7 + overspend * 0.22 + subsidyDrag + projCost * 1.4 - taxIndex + s.modifiers.deficit, 1.5, 13.5);

    const avgPacts = Object.values(s.diplomacy.nations).reduce((a, n) => a + n.pacts.length, 0);
    const rbiDrag = (s.rbiRate - 6.25) * 0.35;
    const estGdp = B.clamp(
      6.4 + (bud.infra - 20) * 0.075 + (bud.science - 10) * 0.055 + (bud.health - 16) * 0.03
      - (pol.corporateTax - 22) * 0.075 - (pol.gst - 16) * 0.04 - (pol.importTariffs - 14) * 0.03
      - Math.max(0, econ.inflation - 6.2) * 0.35 - Math.max(0, econ.debt - 92) * 0.08 - rbiDrag
      + avgPacts * 0.09 + s.modifiers.gdpGrowth + cl.gdpMod,
      -1.5, 11.5
    );

    const estInf = B.clamp(
      4.3 + Math.max(0, estDef - 4.8) * 0.55 + overspend * 0.09 + (pol.gst - 16) * 0.09
      + (pol.importTariffs - 14) * 0.05 - (pol.subsidies - 15) * 0.07 - (bud.agri - 18) * 0.05
      - (s.rbiRate - 6.25) * 0.55 + s.modifiers.inflation + cl.infMod,
      1.2, 16.5
    );

    const pGdp = $('proj-gdp'), pInf = $('proj-inf'), pDef = $('proj-def'), pGlob = $('proj-glob');
    if (!pGdp) return;
    pGdp.textContent = `${estGdp.toFixed(1)}%`;
    pGdp.style.color = estGdp >= 6.5 ? '#34d399' : estGdp < 4.8 ? '#f87171' : '#fbbf24';

    pInf.textContent = `${estInf.toFixed(1)}%`;
    pInf.style.color = estInf <= 5.5 ? '#34d399' : estInf > 6.5 ? '#f87171' : '#fbbf24';

    pDef.textContent = `${estDef.toFixed(1)}%`;
    pDef.style.color = estDef <= 5.2 ? '#34d399' : estDef > 6.5 ? '#f87171' : '#fbbf24';

    pGlob.textContent = cl.name;
    pGlob.style.color = cl.cls === 'chip-stable' ? '#34d399' : cl.cls === 'chip-danger' ? '#f87171' : '#93c5fd';
  }

  /* ------------------ SVG MAP RADAR SWEEP ENHANCEMENT ------------------- */
  function injectMapRadarSweep() {
    const svg = $('strategic-map');
    if (!svg || $('map-radar-group')) return;

    const defs = svg.querySelector('defs');
    if (defs) {
      const grad = document.createElementNS(SVG_NS, 'linearGradient');
      grad.id = 'radar-beam-grad';
      grad.setAttribute('x1', '0%'); grad.setAttribute('y1', '0%');
      grad.setAttribute('x2', '100%'); grad.setAttribute('y2', '0%');
      grad.innerHTML = '<stop offset="0%" stop-color="rgba(56,189,248,0)" /><stop offset="100%" stop-color="rgba(56,189,248,0.16)" />';
      defs.appendChild(grad);
    }

    const g = document.createElementNS(SVG_NS, 'g');
    g.id = 'map-radar-group';
    g.setAttribute('pointer-events', 'none');
    g.innerHTML = `
      <circle cx="356" cy="268" r="140" fill="none" stroke="rgba(56,189,248,0.09)" stroke-width="1" stroke-dasharray="4 6" />
      <circle cx="356" cy="268" r="230" fill="none" stroke="rgba(56,189,248,0.06)" stroke-width="1" stroke-dasharray="3 8" />
      <path class="radar-sweep" d="M 356 268 L 356 38 A 230 230 0 0 1 465 65 Z" fill="url(#radar-beam-grad)" />
    `;
    const firstRegions = $('india-regions');
    if (firstRegions) svg.insertBefore(g, firstRegions);
    else svg.appendChild(g);
  }

  /* ---------------------- RENDER TAB 9: VISION -------------------------- */
  function renderVisionTab() {
    const B = window.RaisinaBridge;
    if (!B || !$('tab-vision')) return;
    const s = B.getState();
    const v = ensureV14State(s);
    const cl = getClimate(s);

    const clChip = $('vis-climate-chip');
    clChip.textContent = cl.chip;
    clChip.className = `status-chip mono ${cl.cls}`;
    $('vis-ach-count').textContent = `ACHIEVEMENTS: ${v.unlockedAchievements.length} / ${ACHIEVEMENTS.length}`;

    $('vis-sensex').textContent = v.sensex.toLocaleString('en-IN');
    $('vis-sensex-sub').textContent = v.sensex >= 95000 ? 'Bull Market Rally' : v.sensex >= 78000 ? 'Market Sentiment: Firm' : 'Cautious Trading';

    $('vis-brent').textContent = `$${v.brent} / bbl`;
    $('vis-brent').className = `metric-val mono ${v.brent <= 78 ? 'val-good' : v.brent >= 95 ? 'val-danger' : 'val-warn'}`;
    $('vis-brent-sub').textContent = v.brent >= 95 ? 'High Import Bill Stress' : 'Manageable Crude Costs';

    $('vis-fed').textContent = `${v.fedRate.toFixed(2)}%`;
    $('vis-climate-name').textContent = cl.name;
    $('vis-climate-effect').textContent = cl.effect;

    // Executive Ordinances (reset per term)
    const termKey = 'term_' + s.term;
    if (!v.usedOrdinancesByTerm[termKey]) v.usedOrdinancesByTerm[termKey] = [];
    const usedList = v.usedOrdinancesByTerm[termKey];
    $('vis-ord-status').textContent = `TERM ${s.term} · ${ORDINANCES.length - usedList.length} / ${ORDINANCES.length} AVAILABLE`;

    $('vis-ordinances-grid').innerHTML = ORDINANCES.map((ord) => {
      const used = usedList.includes(ord.id);
      return `
        <div class="ordinance-card ${used ? 'used' : ''}">
          <div class="item-top-row">
            <span class="badge badge-saffron mono">${B.esc(ord.badge)}</span>
            <span class="badge mono ${used ? 'badge-neutral' : 'badge-emerald'}">${used ? 'INVOKED' : 'READY'}</span>
          </div>
          <h4>${B.esc(ord.name)}</h4>
          <p>${B.esc(ord.desc)}</p>
          <div class="action-card-tags">${ord.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" data-invoke-ord="${ord.id}" ${used ? 'disabled' : ''}>
            ${used ? 'USED THIS TERM' : 'INVOKE ORDINANCE'}
          </button>
        </div>
      `;
    }).join('');

    $('vis-ordinances-grid').querySelectorAll('[data-invoke-ord]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ord = ORDINANCES.find((x) => x.id === btn.dataset.invokeOrd);
        if (!ord || usedList.includes(ord.id)) return;
        usedList.push(ord.id);
        ord.run(s);
        B.clampAllState();
        B.addTicker(s, `PMO ORDINANCE INVOKED: "${ord.name}" enacted by Union Cabinet.`);
        B.addMilestone(s, `Invoked Executive Ordinance: ${ord.name}.`);
        B.AudioEngine.election();
        B.showToast(`Executive Ordinance Invoked: ${ord.name}!`, 'success');
        B.autoSave();
        B.renderAll();
      });
    });

    // Achievements Grid
    $('vis-achievements-grid').innerHTML = ACHIEVEMENTS.map((a) => {
      const unlocked = v.unlockedAchievements.includes(a.id);
      return `
        <div class="ach-card ${unlocked ? 'unlocked' : ''}">
          <div class="ach-head">
            <span class="ach-title">${unlocked ? '★ ' : ''}${B.esc(a.title)}</span>
            <span class="badge mono ${unlocked ? 'badge-emerald' : 'badge-neutral'}">${unlocked ? 'UNLOCKED' : `+${a.reward} PC`}</span>
          </div>
          <p class="ach-desc">${B.esc(a.desc)}</p>
          <div class="meter-row"><span>Progress</span><span class="mono">${B.esc(a.prog(s, B))}</span></div>
        </div>
      `;
    }).join('');
  }

  /* ----------------------- COMMAND PALETTE ------------------------------ */
  function getCommandItems() {
    const B = window.RaisinaBridge;
    const jumpTab = (tab) => () => {
      const btn = document.querySelector(`.nav-btn[data-tab="${tab}"]`);
      if (btn) btn.click();
    };
    return [
      { label: 'Go to 01 — PMO Overview & Strategic Map', key: '1', run: jumpTab('pmo') },
      { label: 'Go to 02 — Ministry of Finance (Union Budget)', key: '2', run: jumpTab('finance') },
      { label: 'Go to 03 — Ministry of Defence (Tri-Services)', key: '3', run: jumpTab('defence') },
      { label: 'Go to 04 — Ministry of External Affairs', key: '4', run: jumpTab('mea') },
      { label: 'Go to 05 — Home Affairs & Parliament', key: '5', run: jumpTab('home') },
      { label: 'Go to 06 — Infrastructure, Tech & Space (ISRO)', key: '6', run: jumpTab('infra') },
      { label: 'Go to 07 — Union Cabinet & State Elections', key: '7', run: jumpTab('cabinet') },
      { label: 'Go to 08 — Intel, Media & Opposition War Room', key: '8', run: jumpTab('ops') },
      { label: 'Go to 09 — Global Markets, Ordinances & Vision 2030', key: '9', run: jumpTab('vision') },
      { label: 'Advance 1 Month', key: 'SPACE', run: () => $('btn-next-month').click() },
      { label: 'Auto-Balance Union Budget to 100%', key: 'FIN', run: () => $('btn-autobalance-budget').click() },
      { label: 'Open Save / Load Slots', key: 'SAVE', run: () => $('btn-save-load').click() },
      { label: 'Open PMO Historical Chronicle', key: 'LOG', run: () => { if ($('btn-chronicle')) $('btn-chronicle').click(); } },
      { label: 'Toggle War Room Audio', key: 'MUTE', run: () => $('btn-audio-toggle').click() },
      { label: 'Pause Simulation', key: 'PAUSE', run: () => B.setSpeed(0) }
    ];
  }

  function openCommandPalette() {
    const B = window.RaisinaBridge;
    B.setSpeed(0);
    const modal = $('modal-cmd');
    const input = $('cmd-search-input');
    input.value = '';
    renderCommandResults('');
    modal.classList.remove('hidden');
    setTimeout(() => input.focus(), 30);
    B.AudioEngine.click();
  }

  function renderCommandResults(q) {
    const B = window.RaisinaBridge;
    const query = q.trim().toLowerCase();
    const list = getCommandItems().filter((item) => !query || item.label.toLowerCase().includes(query) || item.key.toLowerCase().includes(query));
    const el = $('cmd-results-list');
    el.innerHTML = list.map((item, idx) => `
      <button type="button" class="cmd-item" data-cmd-idx="${idx}">
        <span>${B.esc(item.label)}</span>
        <span class="badge badge-neutral mono">${B.esc(item.key)}</span>
      </button>
    `).join('');

    el.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = list[Number(btn.dataset.cmdIdx)];
        $('modal-cmd').classList.add('hidden');
        if (chosen) chosen.run();
      });
    });
  }

  /* --------------------------- INIT & RENDER ---------------------------- */
  function onInit() {
    injectMapRadarSweep();
    ensureFinanceProjectionBar();

    const cmdBtn = $('btn-cmd-palette');
    if (cmdBtn) cmdBtn.addEventListener('click', openCommandPalette);
    const closeCmd = $('btn-close-cmd');
    if (closeCmd) closeCmd.addEventListener('click', () => $('modal-cmd').classList.add('hidden'));

    const searchInput = $('cmd-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => renderCommandResults(searchInput.value));
      searchInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') $('modal-cmd').classList.add('hidden');
        if (ev.key === 'Enter') {
          const first = $('cmd-results-list').querySelector('.cmd-item');
          if (first) first.click();
        }
      });
    }

    // Clear achievement badge when clicking Vision tab
    const visTabBtn = document.querySelector('.nav-btn[data-tab="vision"]');
    if (visTabBtn) {
      visTabBtn.addEventListener('click', () => {
        const b = $('badge-vision');
        if (b) b.classList.add('hidden');
      });
    }

    // Global shortcuts: 9 for Vision tab, / or Ctrl+K for Command Palette, Escape to close utility modals
    document.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        openCommandPalette();
        return;
      }
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '/') {
        ev.preventDefault();
        openCommandPalette();
      } else if (ev.key === '9') {
        const btn = document.querySelector('.nav-btn[data-tab="vision"]');
        if (btn) btn.click();
      } else if (ev.key === 'Escape') {
        ['modal-cmd', 'modal-saves', 'modal-chronicle'].forEach((id) => {
          const m = $(id);
          if (m) m.classList.add('hidden');
        });
      }
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    ensureV14State(s);
    checkAchievements(s);
    updateFinanceProjection();
    renderVisionTab();
  }

  window.RaisinaExpansionV14 = { onInit, onPassiveTick, onRender, updateFinanceProjection };
})();