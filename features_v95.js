/* ==========================================================================
   RAISINA COMMAND v9.5 — SOVEREIGN GRAND DOCTRINES, $2T BILATERAL TRADE MATRIX,
   CABINET TABLETOP STRESS DRILLS & NATIONAL HONOURS REGISTRY
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 9 SOVEREIGN GRAND DOCTRINES (MAX 3 ACTIVE) ------- */
  const DOCTRINES = [
    {
      id: 'doc_viksit', name: 'Viksit Hyper-Growth Engine', category: 'ECONOMY',
      buff: '+0.07% GDP/mo, +0.35 Business/mo', tradeoff: '+0.04% CPI/mo',
      tick: (s) => { s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.07, -1.5, 11.5); s.demographics.business = clamp(s.demographics.business + 0.35, 5, 95); s.economy.inflation = clamp(s.economy.inflation + 0.04, 1.2, 16.5); }
    },
    {
      id: 'doc_atmanirbhar', name: 'Atmanirbhar Defence Fortress', category: 'DEFENCE',
      buff: '+0.35% Indig/mo, +0.4 Forces Mod/mo', tradeoff: '+0.04% Deficit/mo',
      tick: (s) => { s.defence.indigenousRatio = clamp(s.defence.indigenousRatio + 0.35, 25, 98); Object.values(s.defence.branches).forEach((b) => { b.modernization = clamp(b.modernization + 0.4, 20, 100); }); s.economy.deficit = clamp(s.economy.deficit + 0.04, 1.5, 13.5); }
    },
    {
      id: 'doc_chanakya', name: 'Chanakya Multipolar Realpolitik', category: 'DIPLOMACY',
      buff: '+0.45 Autonomy/mo, +0.35 Influence/mo', tradeoff: 'Slightly slower alliance swings',
      tick: (s) => { s.diplomacy.autonomy = clamp(s.diplomacy.autonomy + 0.45, 10, 100); s.diplomacy.influence = clamp(s.diplomacy.influence + 0.35, 10, 100); }
    },
    {
      id: 'doc_digital', name: 'Digital Sovereign & AI Hegemon', category: 'TECH',
      buff: '+0.45 Cyber/mo, +0.35 Youth/mo, +$0.8B Forex/mo', tradeoff: '+0.03% Deficit/mo',
      tick: (s) => { s.home.cyber = clamp(s.home.cyber + 0.45, 15, 100); s.demographics.youth = clamp(s.demographics.youth + 0.35, 5, 95); s.economy.forex = clamp(s.economy.forex + 0.8, 140, 1400); s.economy.deficit = clamp(s.economy.deficit + 0.03, 1.5, 13.5); }
    },
    {
      id: 'doc_green', name: 'Solar & Green Superpower', category: 'ENERGY',
      buff: '+0.35% Clean Grid/mo, -0.05% CPI/mo', tradeoff: '-0.15 Business/mo (transition cost)',
      tick: (s) => { s.economy.inflation = clamp(s.economy.inflation - 0.05, 1.2, 16.5); s.demographics.business = clamp(s.demographics.business - 0.15, 5, 95); if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 0.35, 38, 78); }
    },
    {
      id: 'doc_bluewater', name: 'Blue-Water IOR Deterrence', category: 'MARITIME',
      buff: '+0.55 IOR Ready/mo, -0.45 IOR Tension/mo', tradeoff: '+0.03% Deficit/mo',
      tick: (s) => { s.defence.sectors.indian_ocean.readiness = clamp(s.defence.sectors.indian_ocean.readiness + 0.55, 15, 100); s.defence.sectors.indian_ocean.tension = clamp(s.defence.sectors.indian_ocean.tension - 0.45, 8, 95); s.economy.deficit = clamp(s.economy.deficit + 0.03, 1.5, 13.5); }
    },
    {
      id: 'doc_federal', name: 'Cooperative Federalism Compact', category: 'POLITICS',
      buff: '+0.5 Coalition/mo, +0.5 Pol Cap/mo', tradeoff: '+0.03% Deficit/mo',
      tick: (s) => { s.parliament.coalitionStability = clamp(s.parliament.coalitionStability + 0.5, 10, 100); s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 0.5, 0, 100); s.economy.deficit = clamp(s.economy.deficit + 0.03, 1.5, 13.5); }
    },
    {
      id: 'doc_antyodaya', name: 'Antyodaya Inclusive Welfare Shield', category: 'WELFARE',
      buff: '+0.45 Rural/mo, +0.35 Urban/mo, +0.3 Stability/mo', tradeoff: '+0.06% Deficit/mo',
      tick: (s) => { s.demographics.rural = clamp(s.demographics.rural + 0.45, 5, 95); s.demographics.urban = clamp(s.demographics.urban + 0.35, 5, 95); s.home.stability = clamp(s.home.stability + 0.3, 10, 100); s.economy.deficit = clamp(s.economy.deficit + 0.06, 1.5, 13.5); }
    },
    {
      id: 'doc_space', name: 'Spacefaring Civilization 2047', category: 'ISRO',
      buff: '+0.5 Space Ready/mo, +0.35 Influence/mo, +0.3 Youth/mo', tradeoff: '+0.03% Deficit/mo',
      tick: (s) => { s.defence.sectors.cyber_space.readiness = clamp(s.defence.sectors.cyber_space.readiness + 0.5, 15, 100); s.diplomacy.influence = clamp(s.diplomacy.influence + 0.35, 10, 100); s.demographics.youth = clamp(s.demographics.youth + 0.3, 5, 95); s.economy.deficit = clamp(s.economy.deficit + 0.03, 1.5, 13.5); }
    }
  ];

  /* ---------------- 2. BASELINE EXPORT RATIOS PER BLOC ------------------ */
  // Ratio = fraction of bilateral trade that is Indian Exports (vs Imports)
  const BLOC_EXPORT_SHARE = {
    us: 0.64,         // Net Indian trade surplus (IT, pharma, electronics)
    eu: 0.56,         // Mild Indian surplus
    south_asia: 0.78, // Strong Indian surplus
    gulf: 0.42,       // Oil/LNG deficit offset by remittances & refined fuel
    asean: 0.40,      // Electronics/palm oil deficit
    japan: 0.36,      // High-tech capital goods imports
    russia: 0.14,     // Heavy discounted crude imports
    china: 0.16       // Heavy industrial/electronics deficit
  };

  /* ---------------- 3. 5 TABLETOP CRISIS STRESS DRILLS ------------------ */
  const STRESS_DRILLS = [
    {
      id: 'dr_hormuz', name: 'Tabletop Alpha: $130 Brent & Hormuz Closure', domain: 'ENERGY & FX',
      desc: 'Audits whether your SPR oil caverns, Forex reserves, Clean Grid %, and Inflation buffer can survive a 90-day Persian Gulf blockade.',
      evaluate: (s) => {
        const spr = s.realismV22 ? s.realismV22.sprDays : 9;
        const clean = s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
        const score = clamp(spr * 2.1 + (s.economy.forex - 320) * 0.08 + clean * 0.65 - Math.max(0, s.economy.inflation - 4.5) * 4.5, 12, 99);
        return { score: Math.round(score), note: `SPR ${spr.toFixed(1)}d · Forex $${Math.round(s.economy.forex)}B · Clean ${Math.round(clean)}%` };
      },
      rewardTxt: '+3 IOR Ready, +2 SPR Days, +2 Stability',
      onDrill: (s) => { s.defence.sectors.indian_ocean.readiness += 3; s.home.stability += 2; if (s.realismV22) s.realismV22.sprDays = clamp(s.realismV22.sprDays + 2, 0, 30); }
    },
    {
      id: 'dr_twofront', name: 'Tabletop Bravo: Two-Front Simultaneous Escalation', domain: 'DEFENCE',
      desc: 'Tests Army/IAF/Navy readiness, War Wastage Reserves (WWR), Indigenous Ratio, and BRO Himalayan tunnels under full dual-border strain.',
      evaluate: (s) => {
        const wwr = s.v40 && s.v40.wargame ? s.v40.wargame.wwrDays : 30;
        const bro = s.realismV22 ? s.realismV22.broProgress : 45;
        const avgR = (s.defence.sectors.northern_border.readiness + s.defence.sectors.western_border.readiness) / 2;
        const score = clamp(avgR * 0.55 + wwr * 0.75 + s.defence.indigenousRatio * 0.25 + bro * 0.14, 14, 99);
        return { score: Math.round(score), note: `Avg Frontier ${Math.round(avgR)}% · WWR ${Math.round(wwr)}d · BRO ${Math.round(bro)}%` };
      },
      rewardTxt: '+4 Northern/Western Ready, +3 WWR Days',
      onDrill: (s) => { s.defence.sectors.northern_border.readiness += 4; s.defence.sectors.western_border.readiness += 4; if (s.v40 && s.v40.wargame) s.v40.wargame.wwrDays = clamp(s.v40.wargame.wwrDays + 3, 0, 45); }
    },
    {
      id: 'dr_liquidity', name: 'Tabletop Charlie: Global Sovereign Liquidity Freeze', domain: 'MACRO & RBI',
      desc: 'Stress-tests Sovereign Debt, Fiscal Deficit, RBI Banking NPAs, and Forex cover against sudden Western capital flight.',
      evaluate: (s) => {
        const npa = s.v35 && s.v35.banking ? s.v35.banking.npaPct : 3.0;
        const score = clamp(92 - Math.max(0, s.economy.debt - 72) * 1.15 - Math.max(0, s.economy.deficit - 4.0) * 6.5 - npa * 3.5 + (s.economy.forex - 500) * 0.06, 12, 99);
        return { score: Math.round(score), note: `Debt ${s.economy.debt.toFixed(1)}% · Deficit ${s.economy.deficit.toFixed(1)}% · NPA ${npa.toFixed(1)}%` };
      },
      rewardTxt: '+$6B Forex Buffer, +3 Business Confidence',
      onDrill: (s) => { s.economy.forex += 6; s.demographics.business += 3; }
    },
    {
      id: 'dr_cybergrid', name: 'Tabletop Delta: Coordinated Cyber-Grid Blackout', domain: 'CYBER & GRID',
      desc: 'Measures CERT-In resilience, Power Grid Peak Reserve Margin, and UPI/DPI redundancy against state-sponsored grid malware.',
      evaluate: (s) => {
        const coal = s.realismV22 ? s.realismV22.coalDays : 15;
        const dpi = s.v80 && s.v80.dpi ? s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length : 60;
        const score = clamp(s.home.cyber * 0.62 + dpi * 0.28 + coal * 0.9, 15, 99);
        return { score: Math.round(score), note: `Cyber ${Math.round(s.home.cyber)}% · DPI ${Math.round(dpi)}% · Coal ${coal.toFixed(1)}d` };
      },
      rewardTxt: '+5 Cyber Shield, +3 Space/Cyber Readiness',
      onDrill: (s) => { s.home.cyber += 5; s.defence.sectors.cyber_space.readiness += 3; }
    },
    {
      id: 'dr_drought', name: 'Tabletop Echo: 78% LPA Severe El Niño Drought', domain: 'FOOD & WATER',
      desc: 'Audits FCI grain buffers, 4 River Basin reservoirs, Agri Self-Sufficiency, and NDMA disaster wings against back-to-back monsoon failure.',
      evaluate: (s) => {
        const fci = s.realismV22 ? s.realismV22.fciStockMt : 45;
        const water = s.v45 && s.v45.basins ? s.v45.basins.reduce((a, b) => a + b.level, 0) / s.v45.basins.length : 72;
        const score = clamp(fci * 0.72 + water * 0.42 + s.home.disaster * 0.34, 15, 99);
        return { score: Math.round(score), note: `FCI ${fci.toFixed(0)} MT · Basins ${Math.round(water)}% · NDMA ${Math.round(s.home.disaster)}%` };
      },
      rewardTxt: '+4 NDMA Disaster Prep, +3 Rural Approval',
      onDrill: (s) => { s.home.disaster += 4; s.demographics.rural += 3; }
    }
  ];

  /* ---------------- 4. 6 NATIONAL HONOURS & AWARDS ---------------------- */
  const HONOURS_CATALOG = [
    { id: 'hon_bharat_sci', name: 'Bharat Ratna — Science & Deep Tech', pc: 8, desc: 'Honours India’s pioneering semiconductor, AI & space scientists.', tags: ['+6 Youth', '+5 Brain Gain', '+4 Influence'], run: (s) => { s.demographics.youth += 6; s.diplomacy.influence += 4; if (s.v85) s.v85.rnd.brainGain = clamp(s.v85.rnd.brainGain + 5, 20, 99); } },
    { id: 'hon_gallantry',  name: 'National Gallantry & Tri-Service Citation', pc: 6, desc: 'Recognizes extraordinary valour along high-altitude & maritime frontiers.', tags: ['+4 All Forces Ready', '+4 Urban', '+3 Stability'], run: (s) => { Object.values(s.defence.branches).forEach((b) => { b.readiness += 4; }); s.demographics.urban += 4; s.home.stability += 3; } },
    { id: 'hon_startup',    name: 'PM National Startup & Export Grand Prize', pc: 6, desc: 'Celebrates breakthrough Indian deep-tech founders & global exporters.', tags: ['+6 Business', '+4 Youth', '+$6B Forex'], run: (s) => { s.demographics.business += 6; s.demographics.youth += 4; s.economy.forex += 6; } },
    { id: 'hon_kisan',      name: 'Kisan Ratna & Cooperative Excellence Award', pc: 6, desc: 'Honours high-yield precision farmers, FPOs & dairy cooperatives.', tags: ['+7 Rural', '+3 Stability', '-0.12% CPI'], run: (s) => { s.demographics.rural += 7; s.home.stability += 3; s.economy.inflation -= 0.12; } },
    { id: 'hon_green',      name: 'Vasudhaiva Green & Clean Grid Medal', pc: 5, desc: 'Spotlights solar engineers, mangrove guardians & green-steel pioneers.', tags: ['+4 Influence', '+3 Clean Grid', '+3 Urban'], run: (s) => { s.diplomacy.influence += 4; s.demographics.urban += 3; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 3, 38, 78); } },
    { id: 'hon_civic',      name: 'PM Civil Services & Institutional Excellence', pc: 6, desc: 'Rewards zero-leakage district governance & judicial digitization.', tags: ['+5 Coalition', '+4 Stability', '+5 SC Trust'], run: (s) => { s.parliament.coalitionStability += 5; s.home.stability += 4; if (s.v15) s.v15.institutions.sc = clamp(s.v15.institutions.sc + 5, 20, 100); } }
  ];

  let activeV95Tab = 'doctrines';

  function scoreToGrade(score) {
    if (score >= 88) return 'S';
    if (score >= 76) return 'A';
    if (score >= 64) return 'B';
    if (score >= 52) return 'C';
    if (score >= 40) return 'D';
    return 'F';
  }

  function ensureV95State(s) {
    if (!s.v95) {
      const stances = {};
      Object.keys(BLOC_EXPORT_SHARE).forEach((k) => { stances[k] = 'balanced'; });
      s.v95 = {
        activeDoctrines: ['doc_viksit'],
        tradeStances: stances,
        drillResults: {},
        honoursLog: []
      };
    }
    return s.v95;
  }

  function computeTradeMatrix(s, v) {
    const rows = [];
    let totalExports = 0, totalImports = 0;
    const gdpMult = clamp(s.economy.gdp / 4.28, 0.75, 4.0);

    Object.entries(s.diplomacy.nations).forEach(([key, n]) => {
      const stance = v.tradeStances[key] || 'balanced';
      const baseShare = BLOC_EXPORT_SHARE[key] || 0.45;
      const adjShare = clamp(baseShare + (stance === 'export_push' ? 0.08 : stance === 'anti_dump' ? 0.05 : 0), 0.10, 0.88);
      const volScale = (stance === 'export_push' ? 1.12 : stance === 'anti_dump' ? 0.90 : 1.0) * gdpMult;
      const totalVol = Math.round(n.trade * 1.45 * volScale);
      const exp = Math.round(totalVol * adjShare);
      const imp = Math.max(4, totalVol - exp);
      const bal = exp - imp;
      totalExports += exp;
      totalImports += imp;
      rows.push({ key, name: n.name, relation: Math.round(n.relation), stance, exp, imp, bal, totalVol });
    });

    // Add Services & IT global export backbone (~$360B scaled by GDP + DPI)
    const dpiBonus = s.v80 && s.v80.dpi ? (s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length - 60) * 2.5 : 0;
    const servicesExports = Math.round(355 * gdpMult + dpiBonus);
    const grandExports = totalExports + servicesExports;
    return { rows, merchExports: totalExports, merchImports: totalImports, servicesExports, grandExports, merchBalance: totalExports - totalImports };
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV95State(s);

    // 1. Apply up to 3 Active Grand Doctrines silently
    v.activeDoctrines.slice(0, 3).forEach((did) => {
      const doc = DOCTRINES.find((x) => x.id === did);
      if (doc) doc.tick(s);
    });

    // 2. Bilateral Trade Stance Monthly Effects
    let pushCount = 0, antiCount = 0;
    Object.entries(v.tradeStances).forEach(([key, stance]) => {
      const n = s.diplomacy.nations[key];
      if (!n) return;
      if (stance === 'export_push') {
        pushCount++;
        n.trade = clamp(n.trade + 0.35, 10, 500);
      } else if (stance === 'anti_dump') {
        antiCount++;
        n.relation = clamp(n.relation - 0.18, -100, 100);
      }
    });
    if (pushCount > 0) {
      s.economy.forex = clamp(s.economy.forex + pushCount * 0.38, 140, 1400);
      s.economy.deficit = clamp(s.economy.deficit + pushCount * 0.015, 1.5, 13.5);
    }
    if (antiCount > 0) {
      s.demographics.business = clamp(s.demographics.business + antiCount * 0.14, 5, 95);
      s.economy.forex = clamp(s.economy.forex + antiCount * 0.22, 140, 1400);
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV95Modal(tab = 'doctrines') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV95Tab(tab);
    $('modal-v95').classList.remove('hidden');
  }

  function switchV95Tab(tab) {
    activeV95Tab = tab;
    document.querySelectorAll('#v95-tabs [data-v95-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v95Tab === tab));
    ['doctrines', 'trade', 'drills', 'honours'].forEach((k) => {
      const el = $(`v95-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV95Content();
  }

  function renderV95Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV95State(s);

    if (activeV95Tab === 'doctrines') renderDoctrines(s, v, B);
    if (activeV95Tab === 'trade') renderTrade(s, v, B);
    if (activeV95Tab === 'drills') renderDrills(s, v, B);
    if (activeV95Tab === 'honours') renderHonours(s, v, B);
  }

  function renderDoctrines(s, v, B) {
    const activeObjs = v.activeDoctrines.map((id) => DOCTRINES.find((x) => x.id === id)).filter(Boolean);
    $('v95-doc-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE GRAND DOCTRINES</span><span class="metric-val mono val-good">${activeObjs.length} / 3</span><span class="metric-sub">Stack Monthly Passive Buffs</span></div>
      <div class="metric-box"><span class="metric-label">CURRENT STRATEGY MIX</span><span class="metric-val mono" style="font-size:12.5px;">${activeObjs.length ? B.esc(activeObjs.map((x) => x.category).join(' · ')) : 'NONE SELECTED'}</span><span class="metric-sub">Switch Anytime (0 Cost)</span></div>
      <div class="metric-box"><span class="metric-label">AVAILABLE CATALOG</span><span class="metric-val mono">9 Doctrines</span><span class="metric-sub">Tailor Your Premiership</span></div>
    `;

    $('v95-doc-grid').innerHTML = DOCTRINES.map((d) => {
      const on = v.activeDoctrines.includes(d.id);
      const full = v.activeDoctrines.length >= 3 && !on;
      return `
        <div class="v95-doctrine-card ${on ? 'active' : ''}">
          <div class="item-top-row">
            <span class="badge badge-blue mono">${B.esc(d.category)}</span>
            <span class="badge mono ${on ? 'badge-emerald' : 'badge-neutral'}">${on ? 'ACTIVE ✓' : 'INACTIVE'}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(d.name)}</strong>
          <span class="small-muted" style="color:#a7f3d0;"><strong>Gain:</strong> ${B.esc(d.buff)}</span>
          <span class="small-muted"><strong>Trade-off:</strong> ${B.esc(d.tradeoff)}</span>
          <button type="button" class="${on ? 'btn-ghost' : 'btn-primary'}" style="margin-top:auto;" data-tog-doc="${d.id}" ${full ? 'disabled' : ''}>
            ${on ? 'DEACTIVATE DOCTRINE' : full ? 'MAX 3 ACTIVE' : 'ACTIVATE DOCTRINE'}
          </button>
        </div>
      `;
    }).join('');

    $('v95-doc-grid').querySelectorAll('[data-tog-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.togDoc;
        if (v.activeDoctrines.includes(id)) {
          v.activeDoctrines = v.activeDoctrines.filter((x) => x !== id);
        } else if (v.activeDoctrines.length < 3) {
          v.activeDoctrines.push(id);
        }
        B.AudioEngine.click();
        B.autoSave();
        renderDoctrines(s, v, B);
      });
    });
  }

  function renderTrade(s, v, B) {
    const tm = computeTradeMatrix(s, v);
    const pct2T = Math.min(100, Math.round((tm.grandExports / 2000) * 100));
    $('v95-trade-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">TOTAL ANNUAL EXPORTS</span><span class="metric-val mono val-good">$${tm.grandExports.toLocaleString()}B</span><span class="metric-sub">${pct2T}% of $2T Export Goal</span></div>
      <div class="metric-box"><span class="metric-label">SERVICES &amp; IT EXPORTS</span><span class="metric-val mono val-good">$${tm.servicesExports.toLocaleString()}B</span><span class="metric-sub">Global GCC &amp; Software Engine</span></div>
      <div class="metric-box"><span class="metric-label">MERCHANDISE BALANCE</span><span class="metric-val mono ${tm.merchBalance >= -120 ? 'val-good' : 'val-warn'}">${tm.merchBalance >= 0 ? '+' : ''}$${tm.merchBalance}B</span><span class="metric-sub">Exp $${tm.merchExports}B / Imp $${tm.merchImports}B</span></div>
    `;

    $('v95-trade-list').innerHTML = tm.rows.map((r) => `
      <div class="v95-trade-row">
        <div style="min-width:210px;flex:1;">
          <div class="item-top-row" style="justify-content:flex-start;gap:8px;">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(r.name)}</strong>
            <span class="badge mono ${r.bal >= 0 ? 'badge-emerald' : 'badge-crimson'}">${r.bal >= 0 ? 'SURPLUS +' : 'DEFICIT '}$${r.bal}B</span>
          </div>
          <div class="small-muted mono">Exports: $${r.exp}B · Imports: $${r.imp}B · Relations: ${r.relation >= 0 ? '+' : ''}${r.relation}</div>
        </div>
        <div class="v95-stance-group">
          ${[['export_push','EXPORT PUSH'], ['balanced','BALANCED'], ['anti_dump','ANTI-DUMPING']].map(([stKey, stLbl]) => `
            <button type="button" class="v95-stance-btn ${r.stance === stKey ? 'active' : ''}" data-trade-stance="${r.key}:${stKey}">${stLbl}</button>
          `).join('')}
        </div>
      </div>
    `).join('');

    $('v95-trade-list').querySelectorAll('[data-trade-stance]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [nk, stKey] = btn.dataset.tradeStance.split(':');
        v.tradeStances[nk] = stKey;
        B.AudioEngine.click();
        B.autoSave();
        renderTrade(s, v, B);
      });
    });
  }

  function renderDrills(s, v, B) {
    const liveScores = STRESS_DRILLS.map((d) => ({ id: d.id, ...d.evaluate(s) }));
    const avgScore = Math.round(liveScores.reduce((a, x) => a + x.score, 0) / liveScores.length);
    const avgGrade = scoreToGrade(avgScore);
    const runCount = Object.keys(v.drillResults).length;

    $('v95-drills-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">OVERALL CRISIS RESILIENCE</span><span class="metric-val mono ${avgScore >= 72 ? 'val-good' : avgScore >= 55 ? 'val-warn' : 'val-danger'}">${avgScore}/100 (GRADE ${avgGrade})</span><span class="metric-sub">5 Extreme Shock Scenarios</span></div>
      <div class="metric-box"><span class="metric-label">DRILLS EXECUTED</span><span class="metric-val mono">${runCount} / ${STRESS_DRILLS.length}</span><span class="metric-sub">Tabletop Audits Logged</span></div>
      <div class="metric-box"><span class="metric-label">RISK EXPOSURE</span><span class="metric-val mono val-good">ZERO DAMAGE</span><span class="metric-sub">Safe Sandbox Verification</span></div>
    `;

    $('v95-drills-grid').innerHTML = STRESS_DRILLS.map((d) => {
      const ev = d.evaluate(s);
      const gr = scoreToGrade(ev.score);
      const cls = ev.score >= 76 ? 'grade-high' : ev.score >= 55 ? 'grade-mid' : '';
      const cd = s.actionCooldowns['drill_' + d.id] || 0;
      return `
        <div class="v95-drill-card ${cls}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${B.esc(d.domain)}</span>
            <span class="v95-drill-grade ${ev.score >= 76 ? 'val-good' : ev.score >= 55 ? 'val-warn' : 'val-danger'}">${gr} · ${ev.score}%</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(d.name)}</strong>
          <p class="small-muted">${B.esc(d.desc)}</p>
          <span class="small-muted mono" style="font-size:10.5px;">Live Audit: ${B.esc(ev.note)}</span>
          <span class="badge badge-neutral" style="align-self:flex-start;">Drill Buff: ${B.esc(d.rewardTxt)}</span>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-run-drill="${d.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `NEXT DRILL IN ${cd} MO` : 'RUN TABLETOP DRILL ▶'}
          </button>
        </div>
      `;
    }).join('');

    $('v95-drills-grid').querySelectorAll('[data-run-drill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = STRESS_DRILLS.find((x) => x.id === btn.dataset.runDrill);
        if (!d) return;
        const ev = d.evaluate(s);
        const gr = scoreToGrade(ev.score);
        d.onDrill(s);
        v.drillResults[d.id] = { score: ev.score, grade: gr, date: B.formatDate(s.month) };
        s.actionCooldowns['drill_' + d.id] = 4;
        B.clampAllState();
        B.addTicker(s, `CABINET TABLETOP DRILL: ${d.name} scored ${ev.score}/100 (Grade ${gr}) — preparedness boosted.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderDrills(s, v, B);
      });
    });
  }

  function renderHonours(s, v, B) {
    $('v95-honours-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">STATE HONOURS CONFERRED</span><span class="metric-val mono val-good">${v.honoursLog.length}</span><span class="metric-sub">Rashtrapati Bhavan Citations</span></div>
      <div class="metric-box"><span class="metric-label">POLITICAL CAPITAL</span><span class="metric-val mono">${Math.round(s.parliament.politicalCapital)} / 100</span><span class="metric-sub">Required for Investiture</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL APPROVAL</span><span class="metric-val mono">${B.getApproval(s).toFixed(1)}%</span><span class="metric-sub">Morale &amp; Civic Pride</span></div>
    `;
    $('v95-honours-count').textContent = `${v.honoursLog.length} CONFERRED`;

    $('v95-honours-grid').innerHTML = HONOURS_CATALOG.map((h) => {
      const cd = s.actionCooldowns['hon_' + h.id] || 0;
      return `
        <div class="v95-doctrine-card">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(h.name)}</strong>
            <span class="badge badge-saffron mono">-${h.pc} PC</span>
          </div>
          <p class="small-muted">${B.esc(h.desc)}</p>
          <div class="action-card-tags">${h.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" data-give-hon="${h.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `ANNUAL CYCLE (${cd} MO)` : `CONFER HONOUR (-${h.pc} PC)`}
          </button>
        </div>
      `;
    }).join('');

    $('v95-honours-grid').querySelectorAll('[data-give-hon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const h = HONOURS_CATALOG.find((x) => x.id === btn.dataset.giveHon);
        if (!h) return;
        if (s.parliament.politicalCapital < h.pc) return B.showToast(`Need ${h.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= h.pc;
        h.run(s);
        s.actionCooldowns['hon_' + h.id] = 10;
        v.honoursLog.unshift({ name: h.name, date: B.formatDate(s.month), tags: h.tags.join(' · ') });
        B.clampAllState();
        B.addTicker(s, `RASHTRAPATI BHAVAN INVESTITURE: Conferred "${h.name}"!`);
        B.addMilestone(s, `Conferred National Honour: ${h.name}.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderHonours(s, v, B);
      });
    });

    $('v95-honours-log').innerHTML = v.honoursLog.length
      ? v.honoursLog.map((rec) => `
          <div class="memo-item">
            <div class="item-top-row"><span class="item-title">${B.esc(rec.name)}</span><span class="item-meta mono">${B.esc(rec.date)}</span></div>
            <p class="item-body mono">${B.esc(rec.tags)}</p>
          </div>
        `).join('')
      : '<p class="small-muted">No national honours conferred yet this campaign.</p>';
  }

  function dockV95Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v95-doctrine');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'J';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    dockV95Button();

    if ($('btn-v95-doctrine')) $('btn-v95-doctrine').addEventListener('click', () => openV95Modal('doctrines'));
    if ($('btn-close-v95')) $('btn-close-v95').addEventListener('click', () => $('modal-v95').classList.add('hidden'));

    document.querySelectorAll('#v95-tabs [data-v95-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV95Tab(b.dataset.v95Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'j') openV95Modal('doctrines');
      else if (ev.key === 'Escape' && $('modal-v95')) $('modal-v95').classList.add('hidden');
    });

    window.openRaisinaDoctrine = openV95Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV95State(B.getState());
    if ($('modal-v95') && !$('modal-v95').classList.contains('hidden')) {
      renderV95Content();
    }
  }

  window.RaisinaFeaturesV95 = { onInit, onPassiveTick, onRender };
})();