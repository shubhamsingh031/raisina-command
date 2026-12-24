/* ==========================================================================
   RAISINA COMMAND v16.0 — AUTONOMOUS AI PRIME MINISTER (MODULE #37)
   - 3 Authority Modes: Manual (OFF), Co-Pilot (Advise), Autonomous PM (Auto)
   - 4 Weighted PM Archetypes: Chanakya, Viksit Reformer, Fortress, Antyodaya
   - Adaptive North Block Controller (Budget, Taxes, RBI, Doctrines, 16th FC)
   - 22+ Utility-Scored Cross-Module Executive Directives + Zero-Popup Inbox AI
   - Non-Destructive 60-Month Solo & 4-Archetype 36-Month Benchmark Arena
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 4 AI PRIME MINISTER ARCHETYPES ------------------- */
  const PERSONAS = {
    chanakya: {
      id: 'chanakya',
      name: 'Chanakya Grand Strategist',
      tag: 'BALANCED REALPOLITIK',
      desc: 'Balances 7%+ real growth, low inflation, border deterrence, gold/forex armour, and coalition stability with ruthless adaptability.',
      budget: { infra: 24, defence: 19, health: 17, agri: 16, science: 14, internal: 10 },
      policy: { corporateTax: 22, gst: 16, rbiTarget: 6.25 },
      devolution: 41,
      doctrines: ['doc_viksit', 'doc_chanakya', 'doc_digital'],
      weights: { crisis: 1.25, economy: 1.15, defence: 1.15, tech: 1.15, welfare: 1.05, diplomacy: 1.15 }
    },
    viksit: {
      id: 'viksit',
      name: 'Viksit 2047 Hyper-Reformer',
      tag: 'MAX GDP & DEEP TECH',
      desc: 'Chases $10T–$15T GDP via pro-investor tax policy, Power Grid BESS, DPI 2.0, Quantum, Bullet Rail, BAS Space, and Green Hydrogen.',
      budget: { infra: 29, defence: 15, health: 15, agri: 14, science: 17, internal: 10 },
      policy: { corporateTax: 19, gst: 15, rbiTarget: 5.75 },
      devolution: 41,
      doctrines: ['doc_viksit', 'doc_digital', 'doc_space'],
      weights: { crisis: 1.15, economy: 1.38, defence: 0.90, tech: 1.38, welfare: 0.92, diplomacy: 1.05 }
    },
    fortress: {
      id: 'fortress',
      name: 'Fortress Bharat Nationalist',
      tag: 'DETERRENCE & SOVEREIGNTY',
      desc: 'Prioritizes Tri-Service readiness, 85%+ indigenous arms, BMD/Nuclear Triad, Cyber-Warfare shields, Indo-Pacific bases, and arms exports.',
      budget: { infra: 21, defence: 27, health: 14, agri: 14, science: 13, internal: 11 },
      policy: { corporateTax: 22, gst: 16, rbiTarget: 6.25 },
      devolution: 40,
      doctrines: ['doc_atmanirbhar', 'doc_bluewater', 'doc_chanakya'],
      weights: { crisis: 1.25, economy: 1.00, defence: 1.42, tech: 1.15, welfare: 0.88, diplomacy: 1.18 }
    },
    antyodaya: {
      id: 'antyodaya',
      name: 'Antyodaya Consensus Statesman',
      tag: 'PRICE SHIELD & 400+ SEATS',
      desc: 'Maximizes household CPI stability, Rural/Urban/Youth approval, Water Grid, Agri-Tech 2.0, FLFPR, Bio-Shield, and regional coalition unity.',
      budget: { infra: 20, defence: 15, health: 23, agri: 21, science: 11, internal: 10 },
      policy: { corporateTax: 24, gst: 14, rbiTarget: 6.50 },
      devolution: 43,
      doctrines: ['doc_antyodaya', 'doc_federal', 'doc_green'],
      weights: { crisis: 1.30, economy: 1.02, defence: 0.92, tech: 0.96, welfare: 1.42, diplomacy: 1.00 }
    }
  };

  let activeV160Tab = 'control';
  let benchmarkSilent = false;
  let lastArenaResults = [];

  function ensureV160State(s) {
    if (!s.v160) {
      s.v160 = {
        mode: 'off', // off | copilot | auto
        persona: 'chanakya',
        maxActionsPerMonth: 2,
        deficitCap: 5.6,
        autoMacro: true,
        autoInbox: true,
        decisionsTaken: 0,
        inboxResolved: 0,
        log: []
      };
    }
    return s.v160;
  }

  function pushAiLog(s, v, domain, score, title, reason) {
    const B = window.RaisinaBridge;
    v.log.unshift({
      date: B ? B.formatDate(s.month) : `M${s.month}`,
      domain,
      score: Math.round(score),
      title,
      reason
    });
    if (v.log.length > 80) v.log.pop();
  }

  /* ---------------- 2. ADAPTIVE MACRO & DOCTRINE CONTROLLER ------------- */
  function runMacroCalibration(s, v, persona, B) {
    if (!v.autoMacro) return;
    const e = s.economy;
    const w = persona.weights;

    // 1. Dynamic target budget nudged by live pressures (smoothly moves +/-1% per month)
    const desired = { ...persona.budget };
    const maxTens = Math.max(
      s.defence.sectors.northern_border.tension,
      s.defence.sectors.western_border.tension,
      s.defence.sectors.indian_ocean.tension
    );
    if (maxTens >= 58) { desired.defence += 3; desired.infra -= 2; desired.health -= 1; }
    if (e.inflation >= 6.0) { desired.agri += 2; desired.infra -= 2; }
    if (e.gdpGrowth < 6.0) { desired.infra += 2; desired.science += 1; desired.internal -= 1; desired.agri -= 2; }

    let budgetChanged = false;
    Object.keys(s.budget).forEach((k) => {
      if (typeof desired[k] !== 'number') return;
      const cur = s.budget[k];
      const tgt = desired[k];
      if (cur < tgt) { s.budget[k] = cur + 1; budgetChanged = true; }
      else if (cur > tgt) { s.budget[k] = cur - 1; budgetChanged = true; }
    });

    // Strictly normalize Union Budget to 100%
    const total = B.getBudgetTotal(s);
    if (total !== 100) {
      if (window.RaisinaCore) window.RaisinaCore.dispatch('BALANCE_BUDGET');
      budgetChanged = true;
    }

    // 2. Adaptive RBI Repo Rate & Tax Stance
    let targetRbi = persona.policy.rbiTarget;
    if (e.inflation >= 6.1) targetRbi = clamp(targetRbi + 0.75, 4.5, 8.25);
    else if (e.inflation >= 5.5) targetRbi = clamp(targetRbi + 0.25, 4.5, 8.25);
    else if (e.inflation <= 4.1 && e.gdpGrowth < 7.2) targetRbi = clamp(targetRbi - 0.50, 4.5, 8.25);

    if (Math.abs(s.rbiRate - targetRbi) >= 0.24) {
      const step = s.rbiRate < targetRbi ? 0.25 : -0.25;
      s.rbiRate = Number(clamp(s.rbiRate + step, 4.25, 8.50).toFixed(2));
      pushAiLog(s, v, 'MACRO', 72, `Adjusted RBI Repo Rate to ${s.rbiRate.toFixed(2)}%`, `CPI ${e.inflation.toFixed(1)}% vs Growth ${e.gdpGrowth.toFixed(1)}%.`);
    }

    // Drift Corporate Tax & GST gradually toward persona policy (1% step when needed)
    let tgtCorp = persona.policy.corporateTax;
    let tgtGst = persona.policy.gst;
    if (e.deficit > v.deficitCap + 0.4) { tgtCorp = Math.min(26, tgtCorp + 2); tgtGst = Math.min(18, tgtGst + 1); }
    if (e.inflation >= 6.3) tgtGst = Math.max(13, tgtGst - 1);

    if (s.month % 3 === 0) {
      if (s.policy.corporateTax < tgtCorp) s.policy.corporateTax += 1;
      else if (s.policy.corporateTax > tgtCorp) s.policy.corporateTax -= 1;
      if (s.policy.gst < tgtGst) s.policy.gst += 1;
      else if (s.policy.gst > tgtGst) s.policy.gst -= 1;
    }

    // 3. Align Grand Doctrines (v95) & 16th FC Devolution (v145)
    if (s.v95 && Array.isArray(s.v95.activeDoctrines)) {
      const same = persona.doctrines.length === s.v95.activeDoctrines.length && persona.doctrines.every((d) => s.v95.activeDoctrines.includes(d));
      if (!same) {
        s.v95.activeDoctrines = [...persona.doctrines];
        pushAiLog(s, v, 'DOCTRINE', 76, `Activated ${persona.name} Grand Doctrines`, `Equipped 3 signature doctrines for ${persona.tag}.`);
      }
    }
    if (s.v145 && typeof s.v145.devolutionPct === 'number') {
      const tgtDev = s.parliament.coalitionStability < 62 ? Math.min(44, persona.devolution + 1) : persona.devolution;
      if (s.v145.devolutionPct !== tgtDev) s.v145.devolutionPct = tgtDev;
    }

    if (budgetChanged && s.month % 6 === 0 && w.economy > 0) {
      pushAiLog(s, v, 'FISCAL', 68, `Rebalanced Union Budget (100%)`, `Infra ${s.budget.infra}% · Def ${s.budget.defence}% · Health ${s.budget.health}% · Sci ${s.budget.science}%.`);
    }
  }

  /* ---------------- 3. ZERO-POPUP PM INBOX AUTO-RESOLVER ---------------- */
  function resolvePendingInbox(s, v, persona, B) {
    if (!v.autoInbox || !s.v65 || !Array.isArray(s.v65.inbox) || !s.v65.inbox.length) return;
    const item = s.v65.inbox.shift();
    if (!item) return;
    if (!Array.isArray(s.v65.inboxHistory)) s.v65.inboxHistory = [];
    s.v65.inboxHistory.push(item.id);

    const cat = String(item.cat || '').toUpperCase();
    let outcome = 'Approved balanced Cabinet directive';
    if (cat.includes('TECH') || cat.includes('SPACE')) {
      s.economy.forex += 7; s.demographics.youth += 4; s.home.cyber += 3;
      outcome = 'Fast-tracked deep-tech/orbital approval (+$7B FX, +4 Youth, +3 Cyber)';
    } else if (cat.includes('FINANCE')) {
      s.economy.forex += 7; s.economy.deficit -= 0.25; s.demographics.business += 3;
      outcome = 'Cleared sovereign green/capital tranche (+$7B FX, -0.25% Deficit)';
    } else if (cat.includes('DEFENCE') || cat.includes('MARITIME')) {
      s.defence.sectors.northern_border.readiness += 4; s.defence.sectors.indian_ocean.readiness += 4; s.defence.indigenousRatio += 1.5;
      outcome = 'Authorized forward logistics & naval patrols (+4 Ready, +1.5% Indig)';
    } else if (cat.includes('ENVIRONMENT') || cat.includes('HEALTH')) {
      s.demographics.urban += 4; s.demographics.rural += 4; s.home.stability += 3;
      outcome = 'Funded inter-state clean-air & rural health rollout (+4 Urban/Rural)';
    } else if (cat.includes('DIPLOMACY')) {
      s.economy.forex += 8; s.diplomacy.influence += 4; s.diplomacy.autonomy += 2;
      outcome = 'Signed cross-border UPI & trade clearing pact (+$8B FX, +4 Influence)';
    } else if (cat.includes('PARLIAMENT')) {
      s.parliament.coalitionStability += 7; s.parliament.politicalCapital += 4;
      outcome = 'Convened NDA coordination council (+7 Coalition, +4 PC)';
    } else {
      s.economy.gdpGrowth += 0.14; s.economy.inflation -= 0.18; s.demographics.business += 3;
      outcome = 'Opened freight/infra efficiency corridor (+0.14% GDP, -0.18% CPI)';
    }

    v.inboxResolved += 1;
    v.decisionsTaken += 1;
    B.addMemo(s, 'AI PM Secretariat', `Auto-resolved Inbox "${item.title}": ${outcome}.`);
    pushAiLog(s, v, 'INBOX', 84, `Resolved Inbox: ${item.title}`, `${persona.name} -> ${outcome}.`);
  }

  /* ---------------- 4. UTILITY-SCORED CANDIDATE GENERATOR (22+) --------- */
  function buildRankedCandidates(s, v, persona, B) {
    const C = window.RaisinaCore;
    const snap = C ? C.getTelemetrySnapshot() : null;
    if (!snap) return [];

    const m = snap.macro, p = snap.politics, sec = snap.security, log = snap.logistics;
    const w = persona.weights;
    const defRoom = m.deficit <= v.deficitCap;
    const pc = p.politicalCapital;
    const cd = s.actionCooldowns || {};
    const cands = [];

    const add = (id, domain, rawScore, costTxt, title, reason, exec) => {
      const mult = w[domain.toLowerCase()] || 1.0;
      cands.push({
        id, domain,
        score: Math.round(clamp(rawScore * mult, 1, 140)),
        costTxt, title, reason, exec
      });
    };

    // --- TIER 1: CRITICAL CRISIS RESPONSE ---
    if (snap.budgetTotal > 100) {
      add('ai_bal', 'CRISIS', 120, 'FREE', 'Auto-Balance Union Budget to 100%', `Budget overspent at ${snap.budgetTotal}% — immediate CPI risk.`, () => C.dispatch('BALANCE_BUDGET'));
    }
    if (log.coalDays < 11 && !(cd.coal_rakes > 0)) {
      add('ai_coal', 'CRISIS', 102 + (11 - log.coalDays) * 4, '+0.14% DEF', 'Dispatch Priority Railway Coal Rakes', `Thermal coal reserves low at ${log.coalDays.toFixed(1)} days.`, () => C.dispatch('DISPATCH_COAL'));
    }
    if (m.inflation >= 5.9 && !(cd.fci_omss > 0)) {
      add('ai_cpi', 'CRISIS', 96 + (m.inflation - 5.9) * 14, 'FCI/RBI', 'Deploy Inflation Shield (FCI OMSS / RBI)', `Retail CPI at ${m.inflation.toFixed(1)}% breaching comfort zone.`, () => C.dispatch('COOL_INFLATION'));
    }
    if (p.coalitionStability < 58 && pc >= 10) {
      add('ai_whip', 'CRISIS', 94 + (58 - p.coalitionStability) * 1.4, '-10 PC', 'Issue Sansad Coalition Floor Whip', `Alliance stability slipped to ${Math.round(p.coalitionStability)}%.`, () => C.dispatch('ISSUE_WHIP'));
    }
    if (sec.maxCyberThreat >= 54 && pc >= 4) {
      add('ai_cyber', 'CRISIS', 88 + (sec.maxCyberThreat - 54) * 1.2, '-4 PC', 'Execute CERT-In Cyber Counter-Op', `APT threat reached ${sec.maxCyberThreat}% on critical grid.`, () => C.dispatch('CYBER_SWEEP'));
    }
    if (log.gridMarginGW < 8 && !(cd.grid_add_bess > 0)) {
      add('ai_bess', 'CRISIS', 86 + Math.max(0, 8 - log.gridMarginGW) * 2.5, '+0.20% DEF', 'Commission +12 GW Grid Battery (BESS)', `Power Peak Margin tight at ${log.gridMarginGW} GW.`, () => C.dispatch('BOOST_GRID_BESS'));
    }
    if (log.fertMT < 10.5 && !(cd.stk_st_fert > 0)) {
      add('ai_fert', 'CRISIS', 82 + (10.5 - log.fertMT) * 5, '+0.12% DEF', 'Replenish Strategic Nano-Urea & DAP', `Fertilizer buffer thin at ${log.fertMT.toFixed(1)} MT.`, () => C.dispatch('REPLENISH_FERT'));
    }
    if (sec.wwrDays < 22 && m.forex >= 300 && defRoom) {
      add('ai_wwr', 'DEFENCE', 82 + (22 - sec.wwrDays) * 2, '-$4B FX', 'Restock War Wastage Reserves (+12d)', `Wartime munitions down to ${sec.wwrDays} days.`, () => C.dispatch('RESTOCK_WWR'));
    }

    // --- TIER 2: FISCAL & REVENUE REINFORCEMENT ---
    if (m.deficit > v.deficitCap && s.v135 && !(cd.v135_auction > 0)) {
      add('ai_spec', 'ECONOMY', 84 + (m.deficit - v.deficitCap) * 12, 'FREE', 'Hold 5G/6G Sovereign Spectrum Auction', `Fiscal Deficit at ${m.deficit.toFixed(1)}% (> ${v.deficitCap.toFixed(1)}% cap) — raising non-debt revenue.`, () => {
        s.v135.auctionsHeld = (s.v135.auctionsHeld || 0) + 1;
        s.economy.deficit -= 0.32; s.economy.forex += 8; s.economy.gdpGrowth += 0.08;
        s.actionCooldowns.v135_auction = 8;
      });
    }
    if (m.deficit > v.deficitCap && s.v125 && !(cd.v125_masala > 0)) {
      add('ai_masala', 'ECONOMY', 78 + (m.deficit - v.deficitCap) * 10, 'FREE', 'Issue GIFT City Rupee Masala Bonds', `Deficit ${m.deficit.toFixed(1)}% — bolstering Forex & trimming deficit.`, () => {
        s.economy.forex += 10; s.economy.deficit -= 0.22; s.diplomacy.autonomy += 2;
        s.actionCooldowns.v125_masala = 5;
      });
    }

    // --- TIER 3: FRONTIER SECURITY & DETERRENCE ---
    const hotSec = [
      ['northern_border', s.defence.sectors.northern_border.tension, 'Northern LAC'],
      ['western_border', s.defence.sectors.western_border.tension, 'Western Frontier'],
      ['indian_ocean', s.defence.sectors.indian_ocean.tension, 'Indian Ocean']
    ].sort((a, b) => b[1] - a[1])[0];
    if (hotSec[1] >= 50 && pc >= 6) {
      add('ai_border', 'DEFENCE', 74 + (hotSec[1] - 50) * 1.4, '-4 PC', `Reinforce ${hotSec[2]} Deterrence`, `${hotSec[2]} tension elevated at ${Math.round(hotSec[1])}%.`, () => C.dispatch('BORDER_DETERRENCE', { sectorKey: hotSec[0] }));
    }

    if (s.v135 && Array.isArray(s.v135.triad) && defRoom) {
      const lowTri = [...s.v135.triad].filter((t) => t.level < 92 && !(cd['trd_' + t.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowTri) {
        add('ai_triad', 'DEFENCE', 66 + (86 - lowTri.level) * 0.6, '+0.16% DEF', `Induct ${lowTri.name}`, `Strengthens BMD/Triad deterrence (${Math.round(lowTri.level)}% -> ${Math.round(lowTri.level + 10)}%).`, () => {
          lowTri.level = clamp(lowTri.level + 10, 20, 100);
          s.economy.deficit += 0.16; s.defence.indigenousRatio += 2.5; s.diplomacy.autonomy += 2;
          s.actionCooldowns['trd_' + lowTri.id] = 4;
        });
      }
    }

    if (s.v130 && Array.isArray(s.v130.bases) && m.forex >= 360) {
      const lowBase = [...s.v130.bases].filter((b) => b.readiness < 88 && !(cd['bs_' + b.id] > 0)).sort((a, b) => a.readiness - b.readiness)[0];
      if (lowBase) {
        add('ai_indopac', 'DEFENCE', 62 + (82 - lowBase.readiness) * 0.6, '-$3B FX', `Upgrade ${lowBase.name}`, `Expands Indo-Pacific base network (${Math.round(lowBase.readiness)}%).`, () => {
          lowBase.readiness = clamp(lowBase.readiness + 11, 20, 100);
          s.economy.forex -= 3; s.defence.sectors.indian_ocean.readiness += 3; s.diplomacy.influence += 2;
          s.actionCooldowns['bs_' + lowBase.id] = 4;
        });
      }
    }

    if (s.v70 && s.defence.indigenousRatio >= 60 && pc >= 6 && !(cd.ai_def_export > 0)) {
      add('ai_defexp', 'DEFENCE', 64, '-4 PC', 'Sign Make-in-India Defence Export Deal', `Indigenous arms at ${Math.round(s.defence.indigenousRatio)}% — monetizing exports (+$7B FX).`, () => {
        s.parliament.politicalCapital -= 4;
        s.v70.totalDefExportsB = Number((s.v70.totalDefExportsB + 1.6).toFixed(2));
        s.v70.exportDealsCount += 1;
        s.economy.forex += 7; s.defence.indigenousRatio += 1.5; s.diplomacy.influence += 2;
        s.actionCooldowns.ai_def_export = 6;
      });
    }

    // --- TIER 4: DEEP TECH, SPACE, DPI & GROWTH ---
    if (s.v80 && Array.isArray(s.v80.dpi) && pc >= 6) {
      const lowDpi = [...s.v80.dpi].filter((d) => d.level < 92 && !(cd['dpi_' + d.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowDpi) {
        add('ai_dpi', 'TECH', 67 + (84 - lowDpi.level) * 0.65, '-4 PC', `Scale ${lowDpi.name}`, `Lifts DPI 2.0 formalization & productivity (${Math.round(lowDpi.level)}%).`, () => {
          s.parliament.politicalCapital -= 4;
          lowDpi.level = clamp(lowDpi.level + 12, 20, 100);
          s.home.cyber += 2; s.diplomacy.influence += 1.5; s.economy.gdpGrowth += 0.06;
          s.actionCooldowns['dpi_' + lowDpi.id] = 3;
        });
      }
    }

    if (s.v145 && Array.isArray(s.v145.quantum) && defRoom) {
      const lowQ = [...s.v145.quantum].filter((q) => q.level < 92 && !(cd['qm_' + q.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowQ) {
        add('ai_quantum', 'TECH', 64 + (84 - lowQ.level) * 0.55, '+0.14% DEF', `Fund Quantum: ${lowQ.name}`, `Pushes National Quantum Mission toward 80%+ passive bonus.`, () => {
          lowQ.level = clamp(lowQ.level + 11, 20, 100);
          s.economy.deficit += 0.14; s.home.cyber += 3; s.demographics.youth += 2;
          s.actionCooldowns['qm_' + lowQ.id] = 3;
        });
      }
    }

    if (s.v140 && s.v140.bas && s.v140.bas.modulesBuilt < 5 && pc >= 8 && defRoom && !(cd.bas_mod > 0)) {
      add('ai_bas', 'TECH', 68, '-5 PC / +0.18% DEF', `Launch BAS-${s.v140.bas.modulesBuilt + 1} Space Station Module`, `Advances Bharatiya Antariksh Station (${s.v140.bas.modulesBuilt}/5 modules).`, () => {
        s.parliament.politicalCapital -= 5; s.economy.deficit += 0.18;
        s.v140.bas.modulesBuilt += 1;
        s.defence.sectors.cyber_space.readiness += 4; s.diplomacy.influence += 3; s.demographics.youth += 3;
        s.actionCooldowns.bas_mod = 4;
      });
    }

    if (s.v140 && Array.isArray(s.v140.h2) && defRoom) {
      const lowH2 = [...s.v140.h2].filter((h) => h.mmt < h.maxMmt - 0.05 && !(cd['h2_' + h.id] > 0)).sort((a, b) => a.mmt - b.mmt)[0];
      if (lowH2) {
        add('ai_h2', 'ECONOMY', 63, '+0.15% DEF', `Scale ${lowH2.name}`, `Builds Green Hydrogen toward 5.0 MMT/yr oil-shield threshold.`, () => {
          lowH2.mmt = Number(clamp(lowH2.mmt + 0.35, 0.2, lowH2.maxMmt).toFixed(2));
          s.v140.electrolyzerGW = Number(clamp(s.v140.electrolyzerGW + 2.5, 2, 80).toFixed(1));
          s.economy.deficit += 0.15; s.economy.forex += 5; s.economy.inflation -= 0.12;
          s.actionCooldowns['h2_' + lowH2.id] = 3;
        });
      }
    }

    if (s.v130 && s.v130.hedge && m.forex >= 640 && s.v130.hedge.goldTonnes < 1200 && !(cd.hdg_h_gold > 0)) {
      add('ai_gold', 'ECONOMY', 61, '-$6B FX', 'Accumulate +85T RBI Physical Gold', `Surplus Forex ($${Math.round(m.forex)}B) — anchoring Rupee via Mint Road gold.`, () => {
        s.v130.hedge.goldTonnes = clamp(s.v130.hedge.goldTonnes + 85, 800, 1800);
        s.economy.forex -= 6; s.economy.rupee = clamp(s.economy.rupee - 0.45, 70, 120); s.diplomacy.autonomy += 2;
        s.actionCooldowns.hdg_h_gold = 4;
      });
    }

    // --- TIER 5: WELFARE, WATER, AGRI, METROS & COALITION ---
    if (s.v135 && Array.isArray(s.v135.water) && defRoom) {
      const lowW = [...s.v135.water].filter((x) => x.level < 88 && !(cd['wt_' + x.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowW) {
        add('ai_water', 'WELFARE', 65 + (80 - lowW.level) * 0.55, '+0.16% DEF', `Build ${lowW.name}`, `Fortifies drought & food-CPI resilience (${Math.round(lowW.level)}%).`, () => {
          lowW.level = clamp(lowW.level + 12, 20, 100);
          s.economy.deficit += 0.16; s.demographics.rural += 3; s.economy.inflation -= 0.14;
          s.actionCooldowns['wt_' + lowW.id] = 3;
        });
      }
    }

    if (s.v90 && Array.isArray(s.v90.agri) && defRoom) {
      const lowAg = [...s.v90.agri].filter((a) => a.level < 85 && !(cd['ag_' + a.id] > 0)).sort((a, b) => a.level - b.level)[0];
      if (lowAg) {
        add('ai_agri', 'WELFARE', 63 + (78 - lowAg.level) * 0.5, '+0.14% DEF', `Scale ${lowAg.name}`, `Cuts food imports & lifts rural voters (${Math.round(lowAg.level)}%).`, () => {
          lowAg.level = clamp(lowAg.level + 11, 20, 100);
          s.economy.deficit += 0.14; s.economy.inflation -= 0.18; s.demographics.rural += 3;
          s.actionCooldowns['ag_' + lowAg.id] = 3;
        });
      }
    }

    if (s.v130 && s.v130.talent && s.v130.talent.flfprPct < 50 && defRoom && !(cd.tal_t_flfpr > 0)) {
      add('ai_flfpr', 'WELFARE', 66, '+0.16% DEF', 'Expand Women Workforce Hostels & Transit', `Pushes FLFPR (${s.v130.talent.flfprPct.toFixed(1)}%) toward 46%+ Demographic Dividend.`, () => {
        s.v130.talent.flfprPct = Number(clamp(s.v130.talent.flfprPct + 4.5, 30, 68).toFixed(1));
        s.demographics.urban += 4; s.demographics.rural += 3; s.economy.unemployment -= 0.3; s.economy.deficit += 0.16;
        s.actionCooldowns.tal_t_flfpr = 4;
      });
    }

    if (s.v65 && Array.isArray(s.v65.metros) && defRoom) {
      const worstM = [...s.v65.metros].filter((x) => x.aqi >= 155 && !(cd['metro_' + x.id] > 0)).sort((a, b) => b.aqi - a.aqi)[0];
      if (worstM) {
        add('ai_metro', 'WELFARE', 62 + (worstM.aqi - 155) * 0.25, '+0.14% DEF', `Clean Air & EV Transit in ${worstM.name}`, `${worstM.name} AQI elevated at ${worstM.aqi}.`, () => {
          worstM.aqi = clamp(worstM.aqi - 32, 38, 390); s.demographics.urban += 3; s.economy.deficit += 0.14;
          s.actionCooldowns['metro_' + worstM.id] = 3;
        });
      }
    }

    if (s.v110 && Array.isArray(s.v110.allies) && pc >= 5) {
      const restive = [...s.v110.allies].filter((a) => a.loyalty < 62 && !(cd['ally_' + a.id] > 0)).sort((a, b) => a.loyalty - b.loyalty)[0];
      if (restive) {
        add('ai_ally', 'WELFARE', 72 + (62 - restive.loyalty) * 0.9, '-3 PC', `Hold PM Talks with ${restive.name}`, `Coalition ally loyalty dipped to ${Math.round(restive.loyalty)}%.`, () => {
          s.parliament.politicalCapital -= 3;
          restive.loyalty = clamp(restive.loyalty + 12, 15, 100);
          s.parliament.coalitionStability += 2.5;
          s.actionCooldowns['ally_' + restive.id] = 3;
        });
      }
    }

    // --- TIER 6: DIPLOMACY & NATIONAL MANDATE ---
    if (s.v100 && s.v100.redFortCooldown === 0) {
      add('ai_redfort', 'DIPLOMACY', 86, 'FREE', 'Deliver Annual Red Fort Independence Address', 'Unlocks 12-Month National Mandate (+PC, +Influence, +Stability/mo).', () => {
        s.v100.speechesDelivered += 1;
        s.v100.lastSpeechDate = B.formatDate(s.month);
        s.v100.redFortCooldown = 12;
        s.v100.mandateMonthsLeft = 12;
        s.economy.gdpGrowth += 0.10; s.demographics.youth += 5; s.demographics.urban += 4; s.diplomacy.influence += 4;
        B.addMilestone(s, `AI PM (${persona.name}) delivered Red Fort Address.`);
      });
    }

    if (pc >= 8 && !(cd.ai_diplo > 0)) {
      const partners = ['us', 'eu', 'japan', 'gulf', 'asean'].filter((k) => s.diplomacy.nations[k]);
      const lowNat = partners.sort((a, b) => s.diplomacy.nations[a].relation - s.diplomacy.nations[b].relation)[0];
      if (lowNat && s.diplomacy.nations[lowNat].relation < 75) {
        const nObj = s.diplomacy.nations[lowNat];
        add('ai_diplo', 'DIPLOMACY', 58 + (75 - nObj.relation) * 0.45, '-4 PC', `Strategic Outreach to ${nObj.name}`, `Boosts bilateral trade & Vishwamitra clout (Rel ${Math.round(nObj.relation)}).`, () => {
          C.dispatch('DIPLO_ENGAGE', { nationKey: lowNat });
          s.actionCooldowns.ai_diplo = 3;
        });
      }
    }

    return cands.sort((a, b) => b.score - a.score);
  }

  /* ---------------- 5. EXECUTE ONE FULL AI PM DECISION CYCLE ------------ */
  function runDecisionCycle(force = false) {
    const B = window.RaisinaBridge;
    if (!B) return 0;
    const s = B.getState();
    if (!s || s.gameOver) return 0;
    const v = ensureV160State(s);
    if (!force && v.mode !== 'auto') return 0;

    const persona = PERSONAS[v.persona] || PERSONAS.chanakya;

    // Step 1: Adaptive macro, budget, tax, RBI, and doctrine calibration
    runMacroCalibration(s, v, persona, B);

    // Step 2: Resolve pending Zero-Popup Inbox dispatches
    resolvePendingInbox(s, v, persona, B);

    // Step 3: Execute Top N utility-scored cabinet directives
    let executed = 0;
    const maxN = clamp(Number(v.maxActionsPerMonth) || 2, 1, 4);
    for (let i = 0; i < maxN; i++) {
      const ranked = buildRankedCandidates(s, v, persona, B);
      const top = ranked[0];
      if (!top || top.score < 54) break;
      top.exec();
      v.decisionsTaken += 1;
      executed += 1;
      pushAiLog(s, v, top.domain, top.score, top.title, top.reason);
      if (!benchmarkSilent) B.addTicker(s, `AI PM [${persona.name.split(' ')[0]}]: ${top.title}`);
      if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
      B.clampAllState();
    }

    return executed;
  }

  /* ---------------- 6. SANDBOXED AI PM BENCHMARK ARENA ------------------ */
  function scoreToGrade(n) {
    if (n >= 88) return 'S';
    if (n >= 76) return 'A';
    if (n >= 64) return 'B';
    if (n >= 52) return 'C';
    if (n >= 40) return 'D';
    return 'F';
  }

  function runSingleBenchmark(personaId, months) {
    const B = window.RaisinaBridge;
    const origSnap = JSON.stringify(B.getState());
    const t0 = performance.now();
    let res = null;

    benchmarkSilent = true;
    window.__RAISINA_HEADLESS = true;
    try {
      const s0 = B.getState();
      const startGdp = s0.economy.gdp;
      const startApp = B.getApproval(s0);
      const v0 = ensureV160State(s0);
      v0.mode = 'auto';
      v0.persona = personaId;
      v0.autoMacro = true;
      v0.autoInbox = true;
      const startDec = v0.decisionsTaken;

      let ticks = 0;
      for (let i = 0; i < months; i++) {
        if (B.getState().gameOver) break;
        if (typeof B.advanceMonth === 'function') B.advanceMonth();
        ticks++;
      }

      const end = B.getState();
      const endApp = Number(B.getApproval(end).toFixed(1));
      const endSec = Math.round(B.getSecurityIndex(end));
      const endV = ensureV160State(end);
      const score = Math.round(clamp(
        (end.economy.gdp - startGdp) * 18 +
        end.economy.gdpGrowth * 4.5 +
        endApp * 0.45 +
        endSec * 0.35 +
        (end.economy.forex - 500) * 0.04 -
        Math.max(0, end.economy.inflation - 5.2) * 6 -
        Math.max(0, end.economy.deficit - 5.5) * 5 +
        (end.parliament.seats >= 272 ? 10 : -20),
        10, 99
      ));

      res = {
        personaId,
        name: PERSONAS[personaId].name,
        tag: PERSONAS[personaId].tag,
        months: ticks,
        ms: Math.round(performance.now() - t0),
        startGdp: startGdp.toFixed(2),
        endGdp: end.economy.gdp.toFixed(2),
        growth: end.economy.gdpGrowth.toFixed(1),
        cpi: end.economy.inflation.toFixed(1),
        deficit: end.economy.deficit.toFixed(1),
        forex: Math.round(end.economy.forex),
        startApp: startApp.toFixed(1),
        endApp: endApp.toFixed(1),
        sec: endSec,
        seats: end.parliament.seats,
        decisions: endV.decisionsTaken - startDec,
        score,
        grade: scoreToGrade(score),
        survived: !end.gameOver
      };
    } finally {
      benchmarkSilent = false;
      window.__RAISINA_HEADLESS = false;
      B.setState(JSON.parse(origSnap));
      if (window.RaisinaCore) window.RaisinaCore.sanitizeState(B.getState());
      B.clampAllState();
    }
    return res;
  }

  /* ------------------ MODAL & HUD RENDERING ----------------------------- */
  function updateHudPill(v) {
    const btn = $('btn-v160-aipm');
    if (!btn) return;
    btn.classList.remove('ai-mode-auto', 'ai-mode-copilot');
    if (v.mode === 'auto') {
      btn.classList.add('ai-mode-auto');
      btn.textContent = `🤖 AI PM: AUTO (${PERSONAS[v.persona]?.name.split(' ')[0] || 'AI'})`;
    } else if (v.mode === 'copilot') {
      btn.classList.add('ai-mode-copilot');
      btn.textContent = '🤖 AI PM: CO-PILOT';
    } else {
      btn.textContent = '🤖 AI PM: OFF';
    }
  }

  function openV160Modal(tab = 'control') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV160Tab(tab);
    $('modal-v160').classList.remove('hidden');
  }

  function switchV160Tab(tab) {
    activeV160Tab = tab;
    document.querySelectorAll('#v160-tabs [data-v160-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v160Tab === tab));
    ['control', 'brain', 'log', 'arena'].forEach((k) => {
      const el = $(`v160-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV160Content();
  }

  function renderV160Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV160State(s);

    if (activeV160Tab === 'control') renderControl(s, v, B);
    if (activeV160Tab === 'brain') renderBrain(s, v, B);
    if (activeV160Tab === 'log') renderLog(s, v, B);
    if (activeV160Tab === 'arena') renderArena(s, v, B);
  }

  function renderControl(s, v, B) {
    const persona = PERSONAS[v.persona] || PERSONAS.chanakya;
    const diag = window.RaisinaCore ? window.RaisinaCore.getHealthDiagnostics() : null;

    $('v160-ctrl-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AI AUTHORITY MODE</span><span class="metric-val mono ${v.mode === 'auto' ? 'val-good' : v.mode === 'copilot' ? 'val-warn' : ''}">${v.mode.toUpperCase()}</span><span class="metric-sub">${v.mode === 'auto' ? 'Governing Every Month' : v.mode === 'copilot' ? 'Advisory Queue Active' : 'Human PM in Command'}</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE ARCHETYPE</span><span class="metric-val mono" style="font-size:13px;">${B.esc(persona.name)}</span><span class="metric-sub">${B.esc(persona.tag)}</span></div>
      <div class="metric-box"><span class="metric-label">DIRECTIVES EXECUTED</span><span class="metric-val mono val-good">${v.decisionsTaken}</span><span class="metric-sub">Inbox Resolved: ${v.inboxResolved}</span></div>
      <div class="metric-box"><span class="metric-label">NATIONAL HEALTH</span><span class="metric-val mono val-good">${diag ? `${diag.composite}/100` : '--'}</span><span class="metric-sub">${diag ? `${diag.alerts.length} Active Alert(s)` : 'Core Telemetry'}</span></div>
    `;

    document.querySelectorAll('#v160-mode-group [data-ai-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.aiMode === v.mode);
    });

    $('v160-actions-slider').value = v.maxActionsPerMonth;
    $('v160-actions-val').textContent = `${v.maxActionsPerMonth} / mo`;
    $('v160-defcap-slider').value = v.deficitCap;
    $('v160-defcap-val').textContent = `${Number(v.deficitCap).toFixed(1)}%`;

    $('btn-v160-tog-macro').classList.toggle('on', Boolean(v.autoMacro));
    $('btn-v160-tog-macro').textContent = v.autoMacro ? 'ON' : 'OFF';
    $('btn-v160-tog-inbox').classList.toggle('on', Boolean(v.autoInbox));
    $('btn-v160-tog-inbox').textContent = v.autoInbox ? 'ON' : 'OFF';

    $('v160-persona-grid').innerHTML = Object.values(PERSONAS).map((p) => {
      const on = v.persona === p.id;
      return `
        <button type="button" class="v160-persona-card ${on ? 'active' : ''}" data-ai-persona="${p.id}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;">${B.esc(p.name)}</strong>
            <span class="badge mono ${on ? 'badge-saffron' : 'badge-neutral'}">${on ? 'ACTIVE ✓' : B.esc(p.tag)}</span>
          </div>
          <span class="small-muted">${B.esc(p.desc)}</span>
          <span class="small-muted mono" style="font-size:10px;">Target Budget: Infra ${p.budget.infra}% · Def ${p.budget.defence}% · Health ${p.budget.health}% · Sci ${p.budget.science}%</span>
        </button>
      `;
    }).join('');

    $('v160-persona-grid').querySelectorAll('[data-ai-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        v.persona = btn.dataset.aiPersona;
        B.AudioEngine.click();
        B.autoSave();
        updateHudPill(v);
        renderControl(s, v, B);
      });
    });
  }

  function renderBrain(s, v, B) {
    const persona = PERSONAS[v.persona] || PERSONAS.chanakya;
    const ranked = buildRankedCandidates(s, v, persona, B);
    const top = ranked[0];

    $('v160-brain-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">ELIGIBLE DIRECTIVES</span><span class="metric-val mono val-good">${ranked.length}</span><span class="metric-sub">Scanned Across 36 Modules</span></div>
      <div class="metric-box"><span class="metric-label">TOP PRIORITY ACTION</span><span class="metric-val mono" style="font-size:12.5px;">${top ? B.esc(top.title) : 'ALL NOMINAL'}</span><span class="metric-sub">${top ? `Utility Score ${top.score}` : 'No Urgent Action'}</span></div>
      <div class="metric-box"><span class="metric-label">DEFICIT / PC HEADROOM</span><span class="metric-val mono">${s.economy.deficit.toFixed(1)}% / ${Math.round(s.parliament.politicalCapital)} PC</span><span class="metric-sub">Cap: ${Number(v.deficitCap).toFixed(1)}%</span></div>
    `;

    const list = $('v160-candidates-list');
    if (!ranked.length) {
      list.innerHTML = '<div class="alert-item sev-good"><span class="item-body">All national systems are operating within optimal parameters — no immediate directives needed this month.</span></div>';
      return;
    }

    list.innerHTML = ranked.slice(0, 10).map((c, idx) => `
      <div class="v160-cand-row ${c.score >= 90 ? 'urgent' : c.score >= 70 ? 'high' : ''}">
        <div style="flex:1;min-width:250px;">
          <div class="item-top-row" style="justify-content:flex-start;gap:7px;">
            <span class="v160-score-pill">SCORE ${c.score}</span>
            <span class="badge badge-blue mono">${B.esc(c.domain)}</span>
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(c.title)}</strong>
          </div>
          <p class="small-muted" style="margin-top:3px;">${B.esc(c.reason)}</p>
        </div>
        <button type="button" class="btn-secondary" data-exec-cand="${idx}">EXECUTE (${B.esc(c.costTxt)})</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-exec-cand]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pick = ranked[Number(btn.dataset.execCand)];
        if (!pick) return;
        pick.exec();
        v.decisionsTaken += 1;
        pushAiLog(s, v, pick.domain, pick.score, pick.title, `Co-Pilot Approved: ${pick.reason}`);
        if (window.RaisinaCore) window.RaisinaCore.sanitizeState(s);
        B.clampAllState();
        B.addTicker(s, `AI CO-PILOT EXECUTED: ${pick.title}`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBrain(s, v, B);
      });
    });
  }

  function renderLog(s, v, B) {
    $('v160-log-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">TOTAL AI DIRECTIVES</span><span class="metric-val mono val-good">${v.decisionsTaken}</span><span class="metric-sub">Recorded in Transcript</span></div>
      <div class="metric-box"><span class="metric-label">INBOX AUTO-RESOLVED</span><span class="metric-val mono">${v.inboxResolved}</span><span class="metric-sub">Zero Popups Interrupted</span></div>
      <div class="metric-box"><span class="metric-label">LOG BUFFER</span><span class="metric-val mono">${v.log.length} / 80</span><span class="metric-sub">Latest Cabinet Decisions</span></div>
    `;

    const el = $('v160-log-list');
    el.innerHTML = v.log.length
      ? v.log.map((l) => `
          <div class="alert-item ${l.domain === 'CRISIS' ? 'sev-warn' : 'sev-good'}">
            <div class="item-top-row">
              <span class="item-title">[${B.esc(l.domain)} · ${l.score}] ${B.esc(l.title)}</span>
              <span class="item-meta mono">${B.esc(l.date)}</span>
            </div>
            <span class="item-body mono">${B.esc(l.reason)}</span>
          </div>
        `).join('')
      : '<div class="alert-item sev-good"><span class="item-body mono">No AI Prime Minister decisions logged yet. Switch to AUTONOMOUS or click EXECUTE AI PM CYCLE in Tab 2.</span></div>';
  }

  function renderArena(s, v, B) {
    const best = lastArenaResults.length ? [...lastArenaResults].sort((a, b) => b.score - a.score)[0] : null;
    $('v160-arena-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">SANDBOX SAFETY</span><span class="metric-val mono val-good">100% NON-DESTRUCTIVE</span><span class="metric-sub">Restores Live Save After Run</span></div>
      <div class="metric-box"><span class="metric-label">BENCHMARKS RUN</span><span class="metric-val mono">${lastArenaResults.length}</span><span class="metric-sub">Latest Arena Session</span></div>
      <div class="metric-box"><span class="metric-label">TOP ARCHETYPE</span><span class="metric-val mono val-good" style="font-size:13px;">${best ? `${B.esc(best.name)} (${best.grade})` : 'NOT RUN YET'}</span><span class="metric-sub">${best ? `Score ${best.score}/99 · $${best.endGdp}T GDP` : 'Click Benchmark Above'}</span></div>
    `;

    const box = $('v160-arena-results');
    if (!lastArenaResults.length) {
      box.innerHTML = '<div class="alert-item sev-good" style="grid-column:1/-1;"><span class="item-body">Run a 60-Month Solo Benchmark or 4-Archetype 36-Month Arena above to compare how each AI Prime Minister performs from your exact current national situation.</span></div>';
      return;
    }

    const sorted = [...lastArenaResults].sort((a, b) => b.score - a.score);
    box.innerHTML = sorted.map((r, i) => `
      <div class="v160-arena-card ${i === 0 && sorted.length > 1 ? 'winner' : ''}">
        <div class="item-top-row">
          <div>
            <strong style="font-size:14px;color:#f8f2e4;">${i === 0 && sorted.length > 1 ? '👑 ' : ''}${B.esc(r.name)}</strong>
            <div class="small-muted mono">${r.months} Months · ${r.ms}ms · ${r.decisions} Directives</div>
          </div>
          <span class="v125-grade-box" style="color:${r.score >= 76 ? '#34d399' : '#fbbf24'};">${r.grade}</span>
        </div>
        <div class="small-muted mono" style="font-size:11.5px;line-height:1.65;">
          GDP: $${r.startGdp}T → <strong style="color:#34d399;">$${r.endGdp}T</strong> (${r.growth}% YoY)<br/>
          CPI: ${r.cpi}% · Deficit: ${r.deficit}% · Forex: $${r.forex}B<br/>
          Approval: ${r.startApp}% → <strong>${r.endApp}%</strong> · Security: ${r.sec} · Seats: <strong>${r.seats}/543</strong>
        </div>
        <div class="progress-track"><div class="progress-fill ${r.score >= 76 ? 'fill-emerald' : 'fill-saffron'}" style="width:${r.score}%"></div></div>
      </div>
    `).join('');
  }

  function launchSpectator(speed) {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV160State(s);
    v.mode = 'auto';
    updateHudPill(v);
    B.autoSave();
    $('modal-v160').classList.add('hidden');
    B.AudioEngine.success();
    B.showToast(`AI Prime Minister (${PERSONAS[v.persona].name}) taking command at ${speed}x speed!`, 'success');
    if (speed === 8 && window.RaisinaFeaturesV125 && window.RaisinaFeaturesV125.startHyperBlitz) {
      window.RaisinaFeaturesV125.startHyperBlitz();
    } else if (window.RaisinaPolishV55 && window.RaisinaPolishV55.startBlitz) {
      window.RaisinaPolishV55.startBlitz();
    } else {
      B.setSpeed(2);
    }
  }

  function exportTranscript() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV160State(s);
    const lines = [
      '======================================================================',
      `RAISINA COMMAND v16.0 — AI PRIME MINISTER REASONING TRANSCRIPT`,
      `Archetype: ${PERSONAS[v.persona]?.name || v.persona} | Date: ${B.formatDate(s.month)} | Decisions: ${v.decisionsTaken}`,
      '======================================================================',
      '',
      ...v.log.map((l) => `[${l.date}] [${l.domain} · Score ${l.score}] ${l.title} — ${l.reason}`)
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_AI_PM_TRANSCRIPT_${B.formatDate(s.month).replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported AI PM Reasoning Transcript (.txt)!', 'success');
  }

  /* ------------------------- LIFECYCLE HOOKS ---------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV160State(s);
    if (v.mode === 'auto') {
      runDecisionCycle(false);
    }
  }

  function onInit() {
    const B = window.RaisinaBridge;
    if (B) updateHudPill(ensureV160State(B.getState()));

    if ($('btn-v160-aipm')) $('btn-v160-aipm').addEventListener('click', () => openV160Modal('control'));
    if ($('btn-close-v160')) $('btn-close-v160').addEventListener('click', () => $('modal-v160').classList.add('hidden'));
    if ($('btn-v160-spectate-4x')) $('btn-v160-spectate-4x').addEventListener('click', () => launchSpectator(4));
    if ($('btn-v160-spectate-8x')) $('btn-v160-spectate-8x').addEventListener('click', () => launchSpectator(8));

    document.querySelectorAll('#v160-tabs [data-v160-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV160Tab(b.dataset.v160Tab));
    });

    document.querySelectorAll('#v160-mode-group [data-ai-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        const s = B.getState(); const v = ensureV160State(s);
        v.mode = b.dataset.aiMode;
        B.AudioEngine.click();
        B.autoSave();
        updateHudPill(v);
        renderControl(s, v, B);
      });
    });

    if ($('v160-actions-slider')) {
      $('v160-actions-slider').addEventListener('input', (ev) => {
        const s = B.getState(); const v = ensureV160State(s);
        v.maxActionsPerMonth = Number(ev.target.value);
        $('v160-actions-val').textContent = `${v.maxActionsPerMonth} / mo`;
        B.autoSave();
      });
    }

    if ($('v160-defcap-slider')) {
      $('v160-defcap-slider').addEventListener('input', (ev) => {
        const s = B.getState(); const v = ensureV160State(s);
        v.deficitCap = Number(ev.target.value);
        $('v160-defcap-val').textContent = `${v.deficitCap.toFixed(1)}%`;
        B.autoSave();
      });
    }

    if ($('btn-v160-tog-macro')) {
      $('btn-v160-tog-macro').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV160State(s);
        v.autoMacro = !v.autoMacro;
        B.AudioEngine.click(); B.autoSave(); renderControl(s, v, B);
      });
    }

    if ($('btn-v160-tog-inbox')) {
      $('btn-v160-tog-inbox').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV160State(s);
        v.autoInbox = !v.autoInbox;
        B.AudioEngine.click(); B.autoSave(); renderControl(s, v, B);
      });
    }

    if ($('btn-v160-step-ai')) {
      $('btn-v160-step-ai').addEventListener('click', () => {
        const n = runDecisionCycle(true);
        B.autoSave(); B.renderAll();
        B.AudioEngine.success();
        B.showToast(`AI PM executed ${n} directive(s) + macro calibration.`, 'success');
        renderV160Content();
      });
    }

    if ($('btn-v160-export-log')) $('btn-v160-export-log').addEventListener('click', exportTranscript);
    if ($('btn-v160-clear-log')) {
      $('btn-v160-clear-log').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV160State(s);
        v.log = []; B.autoSave(); renderLog(s, v, B);
      });
    }

    if ($('btn-v160-bench-one')) {
      $('btn-v160-bench-one').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV160State(s);
        B.setSpeed(0);
        const r = runSingleBenchmark(v.persona, 60);
        lastArenaResults = [r];
        B.renderAll();
        renderArena(B.getState(), ensureV160State(B.getState()), B);
        B.AudioEngine.success();
        B.showToast(`60-Mo Benchmark complete: ${r.name} scored ${r.grade} ($${r.endGdp}T GDP, ${r.seats} seats)!`, 'success');
      });
    }

    if ($('btn-v160-bench-all')) {
      $('btn-v160-bench-all').addEventListener('click', () => {
        B.setSpeed(0);
        const results = [];
        for (const pid of Object.keys(PERSONAS)) {
          results.push(runSingleBenchmark(pid, 36));
        }
        lastArenaResults = results;
        B.renderAll();
        renderArena(B.getState(), ensureV160State(B.getState()), B);
        const top = [...results].sort((a, b) => b.score - a.score)[0];
        B.AudioEngine.success();
        B.showToast(`4-Archetype 36-Mo Arena complete! Winner: ${top.name} (Grade ${top.grade}, Score ${top.score}).`, 'success');
      });
    }

    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '\\') openV160Modal('control');
      else if (ev.key === 'Escape' && $('modal-v160')) $('modal-v160').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const v = ensureV160State(B.getState());
    updateHudPill(v);
    if ($('modal-v160') && !$('modal-v160').classList.contains('hidden')) {
      renderV160Content();
    }
  }

  window.RaisinaAIPM = {
    onInit,
    onPassiveTick,
    onRender,
    runDecisionCycle,
    getStatus: () => {
      const B = window.RaisinaBridge;
      return B ? ensureV160State(B.getState()) : null;
    },
    setMode: (mode) => {
      const B = window.RaisinaBridge;
      if (!B || !['off', 'copilot', 'auto'].includes(mode)) return;
      const v = ensureV160State(B.getState());
      v.mode = mode;
      updateHudPill(v);
      B.autoSave();
    },
    setPersona: (personaId) => {
      const B = window.RaisinaBridge;
      if (!B || !PERSONAS[personaId]) return;
      const v = ensureV160State(B.getState());
      v.persona = personaId;
      updateHudPill(v);
      B.autoSave();
    }
  };
})();