/* ==========================================================================
   RAISINA COMMAND v20.0 — SOVEREIGN AI-OS LANDMARK (MODULE #43)
   1. Live 8-Agent Multi-AI Neural Topology SVG Graph
   2. Autonomous World Arc Director (Zero-Popup Dynamic Storylines)
   3. Extreme 24-Month AI Crisis Gauntlet (4 Catastrophic Shock Sandboxes)
   4. Printable 43-Module PMO Sovereign Executive Dossier (.HTML)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. WORLD ARC DIRECTOR CATALOG (5 ARCS) -------------- */
  const WORLD_ARCS = [
    {
      id: 'arc_china1', title: 'Indo-Pacific China+1 Supply Chain Surge', tag: 'TRADE BOOM',
      desc: 'Global electronics & EV titans shift $24B assembly lines into Tamil Nadu, Gujarat & UP.',
      fxTxt: '+0.18% GDP, +$12B Forex, +4 Business, -0.25% Unemp',
      apply: (s) => { s.economy.gdpGrowth += 0.18; s.economy.forex += 12; s.demographics.business += 4; s.economy.unemployment -= 0.25; }
    },
    {
      id: 'arc_chip', title: 'Sovereign 2nm–28nm Fab & AI Compute Breakthrough', tag: 'DEEP TECH',
      desc: 'Dholera & Assam fabs hit commercial yield while Indic AI compute exports surge.',
      fxTxt: '+5 Youth, +4 Cyber, +$9B Forex, +3 Influence',
      apply: (s) => { s.demographics.youth += 5; s.home.cyber += 4; s.economy.forex += 9; s.diplomacy.influence += 3; }
    },
    {
      id: 'arc_rupee', title: 'Global South Rupee–UPI Sovereign Clearing Compact', tag: 'DIPLOMACY',
      desc: '14 emerging economies integrate instant UPI & Rupee-Vostro settlement corridors.',
      fxTxt: '+5 Autonomy, +5 Influence, +$8B Forex, -₹0.45 INR',
      apply: (s) => { s.diplomacy.autonomy += 5; s.diplomacy.influence += 5; s.economy.forex += 8; s.economy.rupee -= 0.45; }
    },
    {
      id: 'arc_green', title: 'Himalayan Hydro & Kutch Green-Hydrogen Export Wave', tag: 'CLEAN GRID',
      desc: 'Record solar+storage commissioning slashes thermal peak strain and imported oil.',
      fxTxt: '+3 Clean Grid, -0.28% CPI, +4 Urban, +$7B Forex',
      apply: (s) => { s.economy.inflation -= 0.28; s.demographics.urban += 4; s.economy.forex += 7; if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 3, 38, 78); }
    },
    {
      id: 'arc_shock', title: 'Global Commodity & Red Sea Freight Turbulence', tag: 'STRESS TEST',
      desc: 'Maritime insurance spikes briefly pressure crude and trade lanes — testing sovereign buffers.',
      fxTxt: '+0.42% CPI, -$8B Forex, +5 IOR Tension (Cooled by SPR/Bases)',
      apply: (s) => {
        const spr = s.realismV22 ? s.realismV22.sprDays : 9;
        const cushion = spr >= 16 ? 0.55 : 1.0;
        s.economy.inflation += 0.42 * cushion;
        s.economy.forex -= 8 * cushion;
        s.defence.sectors.indian_ocean.tension += 5 * cushion;
      }
    }
  ];

  /* ---------------- 2. EXTREME 24-MONTH AI CRISIS GAUNTLETS ------------- */
  const GAUNTLETS = [
    {
      id: 'gau_hormuz', name: 'Gauntlet I — $135 Hormuz Oil & FX Blockade', domain: 'ENERGY / CPI',
      shockTxt: 'Injects +2.4% CPI, -$75B Forex, +₹5.5 INR crash, and +22% IOR Tension on Day 1.',
      inject: (s) => {
        s.economy.inflation = clamp(s.economy.inflation + 2.4, 1.2, 16.5);
        s.economy.forex = clamp(s.economy.forex - 75, 140, 1400);
        s.economy.rupee = clamp(s.economy.rupee + 5.5, 70, 120);
        s.defence.sectors.indian_ocean.tension = clamp(s.defence.sectors.indian_ocean.tension + 22, 8, 95);
        if (s.v14) s.v14.brent = 135;
      }
    },
    {
      id: 'gau_twofront', name: 'Gauntlet II — Dual-Front LAC/LoC + Cyber Blackout', domain: 'DEFENCE / CYBER',
      shockTxt: 'Injects +26% Northern & Western Tension, -12d WWR, -14% Cyber Shield & +35% APT Threat.',
      inject: (s) => {
        s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension + 26, 8, 95);
        s.defence.sectors.western_border.tension = clamp(s.defence.sectors.western_border.tension + 26, 8, 95);
        s.home.cyber = clamp(s.home.cyber - 14, 15, 100);
        if (s.v40 && s.v40.wargame) s.v40.wargame.wwrDays = clamp(s.v40.wargame.wwrDays - 12, 4, 45);
        if (s.v105 && Array.isArray(s.v105.cyberGrids)) s.v105.cyberGrids.forEach((g) => { g.threat = clamp(g.threat + 35, 8, 96); });
      }
    },
    {
      id: 'gau_liquidity', name: 'Gauntlet III — Global Sovereign Liquidity Freeze', domain: 'MACRO / FISCAL',
      shockTxt: 'Injects -2.2% GDP Growth, +1.8% Fiscal Deficit, +6% Debt, -$65B Forex & FII Risk-Off.',
      inject: (s) => {
        s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 2.2, -1.5, 11.5);
        s.economy.deficit = clamp(s.economy.deficit + 1.8, 1.5, 13.5);
        s.economy.debt = clamp(s.economy.debt + 6.0, 55, 118);
        s.economy.forex = clamp(s.economy.forex - 65, 140, 1400);
        if (s.v185 && s.v185.market) s.v185.market.fiiSentiment = 24;
      }
    },
    {
      id: 'gau_drought', name: 'Gauntlet IV — Double El Niño Drought & Coalition Revolt', domain: 'POLITICS / AGRI',
      shockTxt: 'Injects 78% LPA Drought, +2.0% Food CPI, -22% Coalition Stability & -18 Lok Sabha Seats.',
      inject: (s) => {
        if (s.realismV22) s.realismV22.monsoonLpa = 78;
        s.economy.inflation = clamp(s.economy.inflation + 2.0, 1.2, 16.5);
        s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 22, 10, 100);
        s.parliament.seats = Math.round(clamp(s.parliament.seats - 18, 120, 440));
        s.demographics.rural = clamp(s.demographics.rural - 10, 5, 95);
      }
    }
  ];

  let activeV200Tab = 'topology';
  let gauntletResults = {};

  function ensureV200State(s) {
    if (!s.v200) {
      s.v200 = {
        directorMode: 'balanced', // off | balanced | cinematic
        arcsTriggered: 0,
        lastArcId: null,
        directorLog: []
      };
    }
    return s.v200;
  }

  function triggerWorldArc(s, v, B, forcedArcId = null) {
    const arc = forcedArcId
      ? WORLD_ARCS.find((a) => a.id === forcedArcId)
      : WORLD_ARCS[(v.arcsTriggered + s.month) % WORLD_ARCS.length];
    if (!arc) return null;

    arc.apply(s);
    v.arcsTriggered += 1;
    v.lastArcId = arc.id;
    const rec = { date: B.formatDate(s.month), tag: arc.tag, title: arc.title, fx: arc.fxTxt };
    v.directorLog.unshift(rec);
    if (v.directorLog.length > 30) v.directorLog.pop();

    if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
    B.clampAllState();
    B.addTicker(s, `WORLD DIRECTOR [${arc.tag}]: ${arc.title} (${arc.fxTxt})`);
    return arc;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV200State(s);

    if (v.directorMode === 'off') return;
    const cadence = v.directorMode === 'cinematic' ? 3 : 6;
    if (s.month >= 3 && s.month % cadence === 0) {
      triggerWorldArc(s, v, B);
    }
  }

  /* ---------------- 3. 8-AGENT SVG TOPOLOGY RENDERER -------------------- */
  function getAgentNodes(s, B) {
    const aiMode = s.v160 ? s.v160.mode.toUpperCase() : 'OFF';
    const avgExt = s.v170 && Array.isArray(s.v170.rivals) ? Math.round(s.v170.rivals.reduce((a, r) => a + r.pressure, 0) / s.v170.rivals.length) : 40;
    const oppU = s.v180 ? s.v180.oppUnity : 54;
    const avgCm = s.v185 && Array.isArray(s.v185.cmBlocs) ? Math.round(s.v185.cmBlocs.reduce((a, c) => a + c.align, 0) / s.v185.cmBlocs.length) : 64;
    const mktAvg = s.v185 && s.v185.market ? Math.round((s.v185.market.fiiSentiment + s.v185.market.diiSentiment) / 2) : 70;
    const intelCov = s.v190 && Array.isArray(s.v190.cells) ? Math.round(s.v190.cells.reduce((a, c) => a + c.coverage, 0) / s.v190.cells.length) : 67;
    const medPulse = s.v190 && Array.isArray(s.v190.media) ? Math.round(s.v190.media.reduce((a, m) => a + m.sentiment, 0) / s.v190.media.length) : 61;
    const diag = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : null;
    const health = diag ? diag.composite : 72;

    return {
      hub: {
        id: 'hub_pm', label: 'AI PM', sub: aiMode === 'AUTO' ? (s.v160.persona || 'CHANAKYA').toUpperCase() : aiMode,
        status: aiMode === 'AUTO' ? 'good' : 'warn', metric: `Health ${health}/100`, btnId: 'btn-v160-aipm'
      },
      satellites: [
        { id: 'sat_cab',   label: '4-MIN COUNCIL', sub: `${s.v165 ? s.v165.motionsApproved : 0} Motions`, status: health >= 68 ? 'good' : 'warn', btnId: 'btn-v165-council' },
        { id: 'sat_world', label: 'FOREIGN AI',    sub: `Press ${avgExt}%`, status: avgExt >= 58 ? 'bad' : avgExt >= 44 ? 'warn' : 'good', btnId: 'btn-v170-worldai' },
        { id: 'sat_opp',   label: 'OPP FLOOR AI',  sub: `Unity ${oppU}%`,   status: oppU >= 68 ? 'bad' : oppU >= 54 ? 'warn' : 'good', btnId: 'btn-v180-oppai' },
        { id: 'sat_cm',    label: '6-ZONE CM AI',  sub: `Align ${avgCm}%`,  status: avgCm >= 65 ? 'good' : avgCm < 48 ? 'bad' : 'warn', btnId: 'btn-v185-fedai' },
        { id: 'sat_mkt',   label: 'FII/DII AI',    sub: `Sent ${mktAvg}%`,  status: mktAvg >= 65 ? 'good' : mktAvg < 46 ? 'bad' : 'warn', btnId: 'btn-v185-fedai' },
        { id: 'sat_intel', label: 'R&AW / IB AI',  sub: `Cov ${intelCov}%`, status: intelCov >= 74 ? 'good' : 'warn', btnId: 'btn-v190-intelai' },
        { id: 'sat_media', label: 'MEDIA AI',      sub: `Pulse ${medPulse}%`, status: medPulse >= 66 ? 'good' : medPulse < 46 ? 'bad' : 'warn', btnId: 'btn-v190-intelai' }
      ]
    };
  }

  function buildTopologySvg(nodes) {
    const cx = 220, cy = 158, R = 114;
    const colFor = (st) => (st === 'good' ? '#34d399' : st === 'bad' ? '#f87171' : '#fbbf24');

    const lines = [];
    const circles = [];
    nodes.satellites.forEach((sat, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / nodes.satellites.length;
      const x = cx + Math.cos(ang) * R;
      const y = cy + Math.sin(ang) * R;
      const col = colFor(sat.status);
      lines.push(`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="4 3" />`);
      circles.push(`
        <g class="v200-svg-node" data-jump-btn="${sat.btnId}">
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="26" fill="#0d1522" stroke="${col}" stroke-width="2.4" />
          <text x="${x.toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle" fill="#f8f2e4" font-family="monospace" font-size="7.8" font-weight="700">${sat.label}</text>
          <text x="${x.toFixed(1)}" y="${(y + 10).toFixed(1)}" text-anchor="middle" fill="${col}" font-family="monospace" font-size="8">${sat.sub}</text>
        </g>
      `);
    });

    const hubCol = colFor(nodes.hub.status);
    return `
      <svg viewBox="0 0 440 316" role="img" aria-label="8-Agent Multi-AI Command Topology">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1" />
        ${lines.join('')}
        ${circles.join('')}
        <g class="v200-svg-node" data-jump-btn="${nodes.hub.btnId}">
          <circle cx="${cx}" cy="${cy}" r="38" fill="#121e31" stroke="${hubCol}" stroke-width="3.2" />
          <text x="${cx}" y="${cy - 8}" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10" font-weight="800">${nodes.hub.label}</text>
          <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="${hubCol}" font-family="monospace" font-size="8.5" font-weight="700">${nodes.hub.sub}</text>
          <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#9fb0c7" font-family="monospace" font-size="7.5">${nodes.hub.metric}</text>
        </g>
      </svg>
    `;
  }

  /* ---------------- 4. EXTREME 24-MONTH AI GAUNTLET RUNNER -------------- */
  function runSingleGauntlet(gauId) {
    const B = window.RaisinaBridge;
    const g = GAUNTLETS.find((x) => x.id === gauId);
    if (!B || !g) return null;

    B.setSpeed(0);
    const origSnap = JSON.stringify(B.getState());
    const t0 = performance.now();
    let res = null;

    window.__RAISINA_HEADLESS = true;
    try {
      const s0 = B.getState();
      if (!s0.v160) s0.v160 = { mode: 'auto', persona: 'chanakya', maxActionsPerMonth: 3, deficitCap: 5.8, autoMacro: true, autoInbox: true, decisionsTaken: 0, inboxResolved: 0, log: [] };
      const persona = (s0.v160.persona || 'chanakya').toUpperCase();
      s0.v160.mode = 'auto';
      s0.v160.maxActionsPerMonth = 3;
      s0.v160.autoMacro = true;
      s0.v160.autoInbox = true;

      // Inject catastrophe on Day 1
      g.inject(s0);
      B.clampAllState();

      let ran = 0;
      for (let i = 0; i < 24; i++) {
        if (B.getState().gameOver) break;
        if (typeof B.advanceMonth === 'function') B.advanceMonth();
        ran++;
      }

      const end = B.getState();
      const survived = !end.gameOver && end.parliament.seats >= 250 && end.economy.forex >= 200;
      const app = Number(B.getApproval(end).toFixed(1));
      const sec = Math.round(B.getSecurityIndex(end));
      const score = Math.round(clamp(
        (survived ? 35 : 5) +
        end.economy.gdpGrowth * 4.5 +
        app * 0.35 +
        sec * 0.30 -
        Math.max(0, end.economy.inflation - 5.2) * 5.5 -
        Math.max(0, end.economy.deficit - 5.8) * 5,
        10, 99
      ));
      const grade = score >= 88 ? 'S' : score >= 76 ? 'A' : score >= 64 ? 'B' : score >= 52 ? 'C' : score >= 40 ? 'D' : 'F';

      res = {
        id: g.id, name: g.name, persona, ran, ms: Math.round(performance.now() - t0),
        survived, score, grade,
        endGdp: end.economy.gdp.toFixed(2), endCpi: end.economy.inflation.toFixed(1),
        endFx: Math.round(end.economy.forex), endSeats: end.parliament.seats, endApp: app.toFixed(1), endSec: sec
      };
    } finally {
      window.__RAISINA_HEADLESS = false;
      B.setState(JSON.parse(origSnap));
      if (window.RaisinaCore) window.RaisinaCore.sanitizeState(B.getState());
      B.clampAllState();
      B.renderAll();
    }

    gauntletResults[g.id] = res;
    return res;
  }

  /* ---------------- 5. CENTENARY 43-MODULE HTML DOSSIER ----------------- */
  function buildDossierHtml(s, v, B) {
    const e = s.economy;
    const app = B.getApproval(s).toFixed(1);
    const sec = Math.round(B.getSecurityIndex(s));
    const dateStr = B.formatDate(s.month);
    const diag = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : { composite: 72 };
    const basMods = s.v140 && s.v140.bas ? s.v140.bas.modulesBuilt : 1;
    const qubits = s.v145 ? s.v145.logicalQubits : 64;
    const aiMode = s.v160 ? `${s.v160.mode.toUpperCase()} (${s.v160.persona.toUpperCase()})` : 'OFF';
    const aiDec = s.v160 ? s.v160.decisionsTaken : 0;
    const huM = s.v170 && s.v170.versus ? s.v170.versus.human.months : 0;
    const aiM = s.v170 && s.v170.versus ? s.v170.versus.ai.months : 0;

    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Raisina Command v20.0 — PMO Sovereign Dossier (${dateStr})</title>
<style>
  body { font-family: Georgia, serif; background: #0b1220; color: #f1f5f9; margin: 0; padding: 32px; line-height: 1.6; }
  .wrap { max-width: 920px; margin: 0 auto; background: #111b2e; border: 1px solid #d97706; border-radius: 10px; padding: 28px 34px; }
  h1 { color: #fde68a; margin: 0 0 6px; font-size: 26px; }
  h2 { color: #34d399; border-bottom: 1px solid rgba(255,255,255,0.14); padding-bottom: 5px; margin-top: 24px; font-size: 16px; letter-spacing: 0.04em; text-transform: uppercase; font-family: monospace; }
  .meta { font-family: monospace; font-size: 12px; color: #94a3b8; }
  .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 12px; }
  .kpi { background: #0b1220; border: 1px solid rgba(148,163,184,0.22); border-radius: 6px; padding: 10px 12px; }
  .kpi .lbl { font-family: monospace; font-size: 10px; color: #94a3b8; display: block; }
  .kpi .val { font-family: monospace; font-size: 17px; font-weight: 700; color: #f8fafc; }
  ul { padding-left: 18px; }
  li { margin-bottom: 5px; font-size: 13.5px; }
</style>
</head>
<body>
<div class="wrap">
  <div class="meta">REPUBLIC OF INDIA · PRIME MINISTER'S OFFICE · RAISINA COMMAND v20.0 (43 MODULES)</div>
  <h1>Sovereign Executive Dossier — ${B.esc(dateStr)}</h1>
  <div class="meta">Term ${s.term} · Month ${s.month} · National Health ${diag.composite}/100 · AI PM: ${B.esc(aiMode)} (${aiDec} Directives)</div>
  <h2>1. National Vital Telemetry</h2>
  <div class="grid">
    <div class="kpi"><span class="lbl">NOMINAL GDP</span><span class="val">$${e.gdp.toFixed(2)}T (${e.gdpGrowth.toFixed(1)}%)</span></div>
    <div class="kpi"><span class="lbl">CPI / DEFICIT / DEBT</span><span class="val">${e.inflation.toFixed(1)}% / ${e.deficit.toFixed(1)}% / ${e.debt.toFixed(1)}%</span></div>
    <div class="kpi"><span class="lbl">FOREX / INR</span><span class="val">$${Math.round(e.forex)}B / ₹${e.rupee.toFixed(1)}</span></div>
    <div class="kpi"><span class="lbl">SEATS / APPROVAL</span><span class="val">${s.parliament.seats}/543 (${app}%)</span></div>
  </div>
  <h2>2. Strategic Sovereignty &amp; Frontier Stack</h2>
  <ul>
    <li><strong>Defence &amp; Deterrence:</strong> National Security Index ${sec}/100 · Indigenous Arms ${Math.round(s.defence.indigenousRatio)}% · Global Influence ${Math.round(s.diplomacy.influence)}/100 · Autonomy ${Math.round(s.diplomacy.autonomy)}/100.</li>
    <li><strong>Space &amp; Deep Tech:</strong> Bharatiya Antariksh Station ${basMods}/5 Orbital Modules · National Quantum Mission ${qubits} Logical Qubits · Cyber Shield ${Math.round(s.home.cyber)}%.</li>
    <li><strong>Multi-Agent AI Record:</strong> Human PM Months: ${huM} | Autonomous AI PM Months: ${aiM} | World Director Arcs Triggered: ${v.arcsTriggered}.</li>
  </ul>
  <h2>3. Recent Sovereign Milestones</h2>
  <ul>
    ${(s.milestones || []).slice(-12).reverse().map((m) => `<li><strong>[${B.esc(m.date)}]</strong> ${B.esc(m.text)}</li>`).join('') || '<li>Campaign active — advance months to log milestones.</li>'}
  </ul>
</div>
</body>
</html>`;
  }

  function downloadDossierHtml() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV200State(s);
    const doc = buildDossierHtml(s, v, B);
    const blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_v20_DOSSIER_${B.formatDate(s.month).replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Downloaded printable 43-Module PMO Executive Dossier (.html)!', 'success');
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV200Modal(tab = 'topology') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV200Tab(tab);
    $('modal-v200').classList.remove('hidden');
  }

  function switchV200Tab(tab) {
    activeV200Tab = tab;
    document.querySelectorAll('#v200-tabs [data-v200-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v200Tab === tab));
    ['topology', 'director', 'gauntlet', 'dossier'].forEach((k) => {
      const el = $(`v200-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV200Content();
  }

  function renderV200Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV200State(s);

    if (activeV200Tab === 'topology') renderTopology(s, v, B);
    if (activeV200Tab === 'director') renderDirector(s, v, B);
    if (activeV200Tab === 'gauntlet') renderGauntlet(s, v, B);
    if (activeV200Tab === 'dossier') renderDossier(s, v, B);
  }

  function renderTopology(s, v, B) {
    const nodes = getAgentNodes(s, B);
    const greenN = nodes.satellites.filter((x) => x.status === 'good').length + (nodes.hub.status === 'good' ? 1 : 0);

    $('v200-top-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ACTIVE ENGINE STACK</span><span class="metric-val mono val-good">43 MODULES</span><span class="metric-sub">v20.0 Sovereign AI-OS</span></div>
      <div class="metric-box"><span class="metric-label">AI AGENTS OPTIMAL</span><span class="metric-val mono ${greenN >= 6 ? 'val-good' : 'val-warn'}">${greenN} / 8 GREEN</span><span class="metric-sub">Hub + 7 Autonomous Agents</span></div>
      <div class="metric-box"><span class="metric-label">WORLD ARC DIRECTOR</span><span class="metric-val mono">${v.directorMode.toUpperCase()}</span><span class="metric-sub">${v.arcsTriggered} Story Arc(s) Fired</span></div>
    `;

    const svgBox = $('v200-svg-graph');
    svgBox.innerHTML = buildTopologySvg(nodes);
    svgBox.querySelectorAll('[data-jump-btn]').forEach((el) => {
      el.addEventListener('click', () => {
        const targetId = el.getAttribute('data-jump-btn');
        $('modal-v200').classList.add('hidden');
        if (targetId && $(targetId)) $(targetId).click();
      });
    });

    $('v200-top-feed').innerHTML = [nodes.hub, ...nodes.satellites].map((n) => `
      <div class="v120-audit-tile ${n.status === 'bad' ? 'miss' : ''}">
        <div>
          <strong>${B.esc(n.label)}</strong>
          <span class="small-muted mono" style="margin-left:6px;">${B.esc(n.sub)}</span>
        </div>
        <span class="badge mono ${n.status === 'good' ? 'badge-emerald' : n.status === 'bad' ? 'badge-crimson' : 'badge-saffron'}">${n.status === 'good' ? 'OPTIMAL' : n.status === 'bad' ? 'STRESS' : 'WATCH'}</span>
      </div>
    `).join('');
  }

  function renderDirector(s, v, B) {
    document.querySelectorAll('#v200-dir-mode [data-dir-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.dirMode === v.directorMode);
    });

    $('v200-dir-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">DIRECTOR CADENCE</span><span class="metric-val mono val-good">${v.directorMode.toUpperCase()}</span><span class="metric-sub">Zero-Popup Story Engine</span></div>
      <div class="metric-box"><span class="metric-label">WORLD ARCS FIRED</span><span class="metric-val mono">${v.arcsTriggered}</span><span class="metric-sub">Live Geopolitical Ripples</span></div>
      <div class="metric-box"><span class="metric-label">LATEST STORY ARC</span><span class="metric-val mono" style="font-size:12.5px;">${v.directorLog[0] ? B.esc(v.directorLog[0].tag) : 'STANDBY'}</span><span class="metric-sub">${v.directorLog[0] ? v.directorLog[0].date : 'Click Trigger Above'}</span></div>
    `;

    $('v200-dir-arcs').innerHTML = WORLD_ARCS.map((a) => `
      <div class="v190-card ${v.lastArcId === a.id ? 'elite' : ''}">
        <div class="item-top-row">
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(a.title)}</strong>
          <span class="badge badge-blue mono">${B.esc(a.tag)}</span>
        </div>
        <span class="small-muted">${B.esc(a.desc)}</span>
        <span class="small-muted mono" style="font-size:10.5px;color:#a7f3d0;">Impact: ${B.esc(a.fxTxt)}</span>
      </div>
    `).join('');

    $('v200-dir-log').innerHTML = v.directorLog.length
      ? v.directorLog.map((l) => `
          <div class="alert-item ${l.tag === 'STRESS TEST' ? 'sev-warn' : 'sev-good'}">
            <div class="item-top-row"><span class="item-title">[${B.esc(l.tag)}] ${B.esc(l.title)}</span><span class="item-meta mono">${B.esc(l.date)}</span></div>
            <span class="item-body mono">${B.esc(l.fx)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">World Arc Director ready. Advance months or click "TRIGGER WORLD ARC NOW".</span></div>';
  }

  function renderGauntlet(s, v, B) {
    const doneList = Object.values(gauntletResults);
    const passN = doneList.filter((r) => r.survived).length;
    const avgSc = doneList.length ? Math.round(doneList.reduce((a, r) => a + r.score, 0) / doneList.length) : 0;

    $('v200-gau-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">GAUNTLETS TESTED</span><span class="metric-val mono">${doneList.length} / 4</span><span class="metric-sub">24-Mo Shock Simulations</span></div>
      <div class="metric-box"><span class="metric-label">AI SURVIVAL RATE</span><span class="metric-val mono val-good">${doneList.length ? `${passN} / ${doneList.length} PASSED` : 'NOT RUN'}</span><span class="metric-sub">Zero Live-Save Risk</span></div>
      <div class="metric-box"><span class="metric-label">AVG CRISIS GRADE</span><span class="metric-val mono val-good">${doneList.length ? `${avgSc} / 99` : '--'}</span><span class="metric-sub">Active AI: ${(s.v160 ? s.v160.persona : 'chanakya').toUpperCase()}</span></div>
    `;

    $('v200-gau-grid').innerHTML = GAUNTLETS.map((g) => {
      const r = gauntletResults[g.id];
      return `
        <div class="v200-gau-card ${r && r.survived ? 'passed' : ''}">
          <div class="item-top-row">
            <span class="badge badge-crimson mono">${B.esc(g.domain)}</span>
            <span class="badge mono ${r ? (r.survived ? 'badge-emerald' : 'badge-crimson') : 'badge-neutral'}">${r ? `GRADE ${r.grade} (${r.score}/99)` : 'READY'}</span>
          </div>
          <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(g.name)}</strong>
          <p class="small-muted">${B.esc(g.shockTxt)}</p>
          ${r ? `<span class="small-muted mono" style="font-size:11px;color:#a7f3d0;">After 24m (${r.ms}ms): $${r.endGdp}T GDP · CPI ${r.endCpi}% · FX $${r.endFx}B · Seats ${r.endSeats}</span>` : ''}
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-run-gau="${g.id}">TEST AI PM SURVIVAL (24 MO) ▶</button>
        </div>
      `;
    }).join('');

    $('v200-gau-grid').querySelectorAll('[data-run-gau]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const r = runSingleGauntlet(btn.dataset.runGau);
        if (!r) return;
        B.AudioEngine.success();
        B.showToast(`${r.name}: ${r.persona} AI scored Grade ${r.grade} (${r.score}/99) in ${r.ms}ms!`, r.survived ? 'success' : 'warn');
        renderGauntlet(B.getState(), ensureV200State(B.getState()), B);
      });
    });

    $('v200-gau-results').innerHTML = doneList.length
      ? `<div class="alert-item sev-good"><span class="item-body mono">Sandbox verified: ${passN}/${doneList.length} extreme shocks survived by AI PM. Live campaign state restored 100% intact.</span></div>`
      : '';
  }

  function renderDossier(s, v, B) {
    const e = s.economy;
    const diag = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : { composite: 72 };
    $('v200-dos-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">DOSSIER VERSION</span><span class="metric-val mono val-good">v20.0 · 43 MODULES</span><span class="metric-sub">Centenary Edition Export</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL HEALTH</span><span class="metric-val mono val-good">${diag.composite} / 100</span><span class="metric-sub">GDP $${e.gdp.toFixed(2)}T · ${s.parliament.seats} Seats</span></div>
      <div class="metric-box"><span class="metric-label">FORMAT</span><span class="metric-val mono">STANDALONE .HTML</span><span class="metric-sub">Print-to-PDF Ready</span></div>
    `;

    $('v200-dos-preview').innerHTML = `
      <div class="mono" style="color:var(--brass-accent);margin-bottom:6px;">PMO SOVEREIGN EXECUTIVE DOSSIER · ${B.esc(B.formatDate(s.month))} · TERM ${s.term}</div>
      <p><strong>Macro Economy:</strong> Nominal GDP $${e.gdp.toFixed(2)}T (${e.gdpGrowth.toFixed(1)}% YoY) | CPI ${e.inflation.toFixed(1)}% | Deficit ${e.deficit.toFixed(1)}% | Debt ${e.debt.toFixed(1)}% | Forex $${Math.round(e.forex)}B | INR ₹${e.rupee.toFixed(2)}.</p>
      <p><strong>Governance &amp; Parliament:</strong> Lok Sabha ${s.parliament.seats}/543 | Public Approval ${B.getApproval(s).toFixed(1)}% | Coalition Stability ${Math.round(s.parliament.coalitionStability)}% | Acts Enacted: ${s.parliament.passedBills.length}.</p>
      <p><strong>Deterrence &amp; Frontier Stack:</strong> Security Index ${Math.round(B.getSecurityIndex(s))}/100 | Indigenous Arms ${Math.round(s.defence.indigenousRatio)}% | BAS Orbital Station ${s.v140 && s.v140.bas ? s.v140.bas.modulesBuilt : 1}/5 | Quantum ${s.v145 ? s.v145.logicalQubits : 64} Qubits.</p>
      <p><strong>Multi-Agent AI Ecosystem:</strong> AI PM Mode: ${s.v160 ? s.v160.mode.toUpperCase() : 'OFF'} | Directives Executed: ${s.v160 ? s.v160.decisionsTaken : 0} | World Director Arcs: ${v.arcsTriggered}.</p>
    `;
  }

  function dockV200Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v200-sovereign');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'F6';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV200Button();

    if ($('btn-v200-sovereign')) $('btn-v200-sovereign').addEventListener('click', () => openV200Modal('topology'));
    if ($('btn-close-v200')) $('btn-close-v200').addEventListener('click', () => $('modal-v200').classList.add('hidden'));
    if ($('btn-v200-export-dossier')) $('btn-v200-export-dossier').addEventListener('click', downloadDossierHtml);
    if ($('btn-v200-dos-dl')) $('btn-v200-dos-dl').addEventListener('click', downloadDossierHtml);

    document.querySelectorAll('#v200-tabs [data-v200-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV200Tab(b.dataset.v200Tab));
    });

    document.querySelectorAll('#v200-dir-mode [data-dir-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = B.getState(); const v = ensureV200State(s);
        v.directorMode = b.dataset.dirMode;
        B.AudioEngine.click(); B.autoSave(); renderDirector(s, v, B);
      });
    });

    if ($('btn-v200-dir-pulse')) {
      $('btn-v200-dir-pulse').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV200State(s);
        const arc = triggerWorldArc(s, v, B);
        if (!arc) return;
        B.AudioEngine.success(); B.autoSave(); B.renderAll(); renderDirector(s, v, B);
        B.showToast(`World Arc Triggered: ${arc.title}!`, 'success');
      });
    }

    if ($('btn-v200-gau-all')) {
      $('btn-v200-gau-all').addEventListener('click', () => {
        GAUNTLETS.forEach((g) => runSingleGauntlet(g.id));
        const all = Object.values(gauntletResults);
        const wins = all.filter((r) => r.survived).length;
        B.AudioEngine.success();
        B.showToast(`All 4 Extreme Shock Gauntlets complete: AI PM survived ${wins}/4!`, wins >= 3 ? 'success' : 'warn');
        renderGauntlet(B.getState(), ensureV200State(B.getState()), B);
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === 'F6') { ev.preventDefault(); openV200Modal('topology'); }
      else if (ev.key === 'Escape' && $('modal-v200')) $('modal-v200').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV200State(B.getState());
    if ($('modal-v200') && !$('modal-v200').classList.contains('hidden')) {
      renderV200Content();
    }
  }

  window.RaisinaAISovV200 = { onInit, onPassiveTick, onRender };
})();