/* ==========================================================================
   RAISINA COMMAND v2.2 — BHARAT REALPOLITIK & STRUCTURAL REALISM ENGINE
   Real Indian Systems:
   - 3 Annual Parliament Sessions (Budget / Monsoon / Winter / Recess)
   - IMD Southwest Monsoon (% of LPA) + Kharif/Rabi + FCI Buffer Stocks (MT)
   - Thermal Coal Days, Strategic Petroleum Reserve (SPR), Nuclear/Clean Grid
   - Sectoral GDP (Agri / Industry / Services), CAD %, Remittances, GST, UPI
   - 16th Finance Commission Devolution (38%–45% Centre-State Split)
   - BRO Himalayan Border Tunnels & Nuclear Command Authority (NCA / NFU)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function getCalMonth(monthOffset) {
    return ((4 + monthOffset) % 12 + 12) % 12; // 0=Jan ... 4=May ... 11=Dec
  }

  function getParliamentSession(monthOffset) {
    const m = getCalMonth(monthOffset);
    if (m >= 1 && m <= 3) return { code: 'BUDGET SESSION', short: 'Budget Session', active: true, note: 'Feb–Apr · Finance Bill & Demands for Grants' };
    if (m === 6 || m === 7) return { code: 'MONSOON SESSION', short: 'Monsoon Session', active: true, note: 'Jul–Aug · Key Legislative & Flood Reviews' };
    if (m === 10 || m === 11) return { code: 'WINTER SESSION', short: 'Winter Session', active: true, note: 'Nov–Dec · Structural Bills & Supplementary Grants' };
    return { code: 'RECESS', short: 'Parliament Recess', active: false, note: 'Committees active; urgent laws require Ordinance' };
  }

  function getMonsoonCategory(lpa) {
    if (lpa < 90) return { label: 'DEFICIENT', badge: 'badge-crimson', cls: 'danger' };
    if (lpa < 96) return { label: 'BELOW NORMAL', badge: 'badge-saffron', cls: 'warn' };
    if (lpa <= 104) return { label: 'NORMAL', badge: 'badge-emerald', cls: 'good' };
    return { label: 'ABOVE NORMAL', badge: 'badge-blue', cls: 'good' };
  }

  function ensureRealismState(s) {
    if (!s.realismV22) {
      s.realismV22 = {
        monsoonLpa: 99,
        monsoonYear: 2026,
        fciStockMt: 48.0,        // Million Tonnes (Comfortable norm ~30–40 MT)
        grainExportCurb: false,
        coalDays: 16.5,          // Days of stock at thermal power plants (Critical < 8)
        sprDays: 9.5,            // Strategic Petroleum Reserve days (Max 30)
        sprShieldMonths: 0,      // Active inflation cushion from SPR release
        cleanEnergyPct: 44.0,    // Non-fossil installed capacity share %
        nuclearFleetBoosted: false,
        fcDevolutionPct: 41,     // 16th Finance Commission state tax share (38–45%)
        gstMonthlyLCr: 1.92,     // ₹ Lakh Crore / month
        upiMonthlyB: 16.4,       // Billion transactions / month
        remittancesB: 128.0,     // Annual diaspora remittances ($B)
        cadPct: 1.2,             // Current Account Deficit (% of GDP)
        sectors: {
          agriShare: 18.0, agriGrowth: 3.8,
          indShare: 28.0,  indGrowth: 7.4,
          srvShare: 54.0,  srvGrowth: 8.1
        },
        broProgress: 42.0,       // BRO Himalayan all-weather tunnels (0–100%)
        broCompleted: false,
        nca: {
          triadReadiness: 84.0,  // Agni-V MIRV + Arihant/Arighaat SSBN
          ssbnPatrolBoost: 0,
          doctrine: 'STRICT_NFU' // STRICT_NFU | AMBIGUITY_REVIEW
        }
      };
    }
    return s.realismV22;
  }

  /* ----------------------- MONTHLY REALISM TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const r = ensureRealismState(s);
    const calM = getCalMonth(s.month);
    const calYear = 2026 + Math.floor((4 + s.month) / 12);
    const brent = s.v14 ? s.v14.brent : 78;

    // 1. IMD MONSOON FORECAST (Issued every May) & MONSOON SEASON (Jun–Sep)
    if (calM === 4 && r.monsoonYear !== calYear) {
      r.monsoonYear = calYear;
      // Slight El Nino / La Nina realism
      const roll = Math.random();
      r.monsoonLpa = Math.round(roll < 0.22 ? B.rnd(84, 93) : roll > 0.78 ? B.rnd(104, 111) : B.rnd(95, 104));
      const mc = getMonsoonCategory(r.monsoonLpa);
      B.addTicker(s, `IMD MONSOON OUTLOOK (${calYear}): Forecast at ${r.monsoonLpa}% of LPA (${mc.label}).`);
      B.addMemo(s, 'IMD & Agriculture Secretary', `${calYear} Southwest Monsoon projected at ${r.monsoonLpa}% LPA (${mc.label}). FCI buffer stands at ${r.fciStockMt.toFixed(1)} MT.`);
      if (r.monsoonLpa < 90) {
        B.showToast(`IMD Warning: Deficient ${calYear} Monsoon (${r.monsoonLpa}% LPA)! Watch FCI & CPI.`, 'danger');
      }
    }

    const riverDone = s.projects.some((p) => p.id === 'river_grid' && p.status === 'completed');
    const monsoonDeficit = Math.max(0, 95 - r.monsoonLpa);
    const monsoonImpact = riverDone ? monsoonDeficit * 0.45 : monsoonDeficit;

    if (calM >= 5 && calM <= 10) {
      // Active Kharif/Monsoon effect on food inflation & FCI stocks
      if (monsoonImpact > 0) {
        s.economy.inflation = clamp(s.economy.inflation + monsoonImpact * 0.018, 1.2, 16.5);
        r.fciStockMt = clamp(r.fciStockMt - monsoonImpact * 0.09, 10, 85);
        s.demographics.rural = clamp(s.demographics.rural - monsoonImpact * 0.06, 5, 95);
      } else {
        r.fciStockMt = clamp(r.fciStockMt + 0.65, 10, 85);
        s.economy.inflation = clamp(s.economy.inflation - 0.05, 1.2, 16.5);
      }
    } else {
      // Rabi harvest replenishment in Mar–May
      r.fciStockMt = clamp(r.fciStockMt + (calM >= 2 && calM <= 4 ? 1.1 : -0.35), 10, 85);
    }

    // Grain Export Curb trade-off
    if (r.grainExportCurb) {
      r.fciStockMt = clamp(r.fciStockMt + 0.55, 10, 85);
      s.economy.inflation = clamp(s.economy.inflation - 0.07, 1.2, 16.5);
      s.diplomacy.nations.south_asia.relation = clamp(s.diplomacy.nations.south_asia.relation - 0.35, -100, 100);
    }

    // Low FCI buffer triggers acute food price risk
    if (r.fciStockMt < 22) {
      s.economy.inflation = clamp(s.economy.inflation + 0.22, 1.2, 16.5);
      s.demographics.rural = clamp(s.demographics.rural - 0.7, 5, 95);
    }

    // 2. THERMAL COAL RESERVES, CLEAN ENERGY & SPR
    const renewDone = s.projects.some((p) => p.id === 'renew500' && p.status === 'completed');
    const cleanTarget = clamp(44 + (s.budget.infra - 18) * 0.6 + (s.budget.science - 8) * 0.4 + (renewDone ? 16 : 0) + (r.nuclearFleetBoosted ? 6 : 0), 38, 78);
    r.cleanEnergyPct = clamp(r.cleanEnergyPct + (cleanTarget - r.cleanEnergyPct) * 0.08, 38, 78);

    const isPeakSummer = (calM >= 3 && calM <= 5);
    const coalDrain = (isPeakSummer ? 1.45 : 0.45) + Math.max(0, s.economy.gdpGrowth - 6.8) * 0.25 - (r.cleanEnergyPct - 44) * 0.035;
    const coalSupply = 0.55 + (s.budget.infra - 18) * 0.06;
    r.coalDays = clamp(r.coalDays + coalSupply - coalDrain, 3, 28);

    if (r.coalDays < 8) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 0.16, -1.5, 11.5);
      s.demographics.urban = clamp(s.demographics.urban - 1.0, 5, 95);
      s.demographics.business = clamp(s.demographics.business - 1.1, 5, 95);
      if (s.month % 2 === 0) B.addTicker(s, `POWER GRID ALERT: Thermal coal stocks dip to ${r.coalDays.toFixed(1)} days; peak evening load shedding reported.`);
    }

    if (r.sprShieldMonths > 0) {
      r.sprShieldMonths -= 1;
      s.economy.inflation = clamp(s.economy.inflation - 0.16, 1.2, 16.5);
    }

    // 3. EXTERNAL BALANCE: CRUDE BILL, REMITTANCES, CAD, GST & UPI
    const n = s.diplomacy.nations;
    const oilImportBill = brent * 1.85 * (1 - (r.cleanEnergyPct - 40) / 160);
    r.remittancesB = clamp(124 + n.gulf.relation * 0.22 + n.us.relation * 0.16 + n.eu.relation * 0.10, 82, 215);
    const servicesSurplus = 148 + (s.economy.gdp - 4.0) * 18 + (n.us.relation + n.eu.relation) * 0.18;
    const merchDeficit = oilImportBill + 105 - (s.policy.importTariffs - 14) * 1.6;
    const netBalanceB = (servicesSurplus + r.remittancesB) - merchDeficit;
    const rawCad = (-netBalanceB / (s.economy.gdp * 1000)) * 100;
    r.cadPct = clamp(r.cadPct + (rawCad - r.cadPct) * 0.25, -1.5, 5.2);

    if (r.cadPct > 2.4) {
      s.economy.rupee = clamp(s.economy.rupee + 0.35, 70, 120);
      s.economy.forex = clamp(s.economy.forex - 2.4, 140, 1400);
    } else if (r.cadPct < 0.8) {
      s.economy.forex = clamp(s.economy.forex + 2.0, 140, 1400);
      s.economy.rupee = clamp(s.economy.rupee - 0.15, 70, 120);
    }

    // Monthly GST Collections & UPI Digital Velocity
    const dpiDone = s.projects.some((p) => p.id === 'dpi_export' && p.status === 'completed');
    r.gstMonthlyLCr = clamp(1.88 * (s.economy.gdp / 4.28) * (1 + (s.policy.gst - 16) * 0.032) * (1 + (s.home.cyber - 60) * 0.002), 1.1, 6.5);
    r.upiMonthlyB = clamp(r.upiMonthlyB * (1 + 0.011 + (dpiDone ? 0.005 : 0)), 14, 65);

    // 4. 16TH FINANCE COMMISSION TAX DEVOLUTION (38–45%)
    const devDiff = r.fcDevolutionPct - 41;
    s.economy.deficit = clamp(s.economy.deficit + devDiff * 0.055, 1.5, 13.5);
    if (s.v16 && Array.isArray(s.v16.cms) && devDiff !== 0) {
      s.v16.cms.forEach((cm) => { cm.alignment = clamp(cm.alignment + devDiff * 0.45, 15, 100); });
    }

    // 5. SECTORAL GDP COMPOSITION
    const agriG = clamp(4.2 - monsoonImpact * 0.22 + (s.budget.agri - 18) * 0.12, -2.5, 8.5);
    const indG = clamp(7.2 + (s.budget.infra - 22) * 0.14 - (s.policy.corporateTax - 22) * 0.14 - (r.coalDays < 8 ? 1.8 : 0), -2.0, 13.0);
    const srvG = clamp(7.8 + (s.budget.science - 10) * 0.10 + (n.us.relation + n.eu.relation) * 0.012, 1.0, 13.5);
    r.sectors.agriGrowth = Number(agriG.toFixed(1));
    r.sectors.indGrowth = Number(indG.toFixed(1));
    r.sectors.srvGrowth = Number(srvG.toFixed(1));
    r.sectors.indShare = clamp(r.sectors.indShare + (indG - s.economy.gdpGrowth) * 0.04, 22, 36);
    r.sectors.agriShare = clamp(r.sectors.agriShare + (agriG - s.economy.gdpGrowth) * 0.03, 12, 22);
    r.sectors.srvShare = clamp(100 - r.sectors.indShare - r.sectors.agriShare, 46, 62);

    // 6. PARLIAMENT SESSION DYNAMICS
    const sess = getParliamentSession(s.month);
    const oppMom = s.opsV13 ? s.opsV13.oppMomentum : 32;
    if (sess.active) {
      if (s.parliament.coalitionStability >= 62 && oppMom < 60) {
        s.parliament.politicalCapital = clamp(s.parliament.politicalCapital + 0.8, 0, 100);
      } else if (oppMom >= 65) {
        // Question Hour / Zero Hour disruptions slow political momentum
        s.parliament.politicalCapital = clamp(s.parliament.politicalCapital - 0.7, 0, 100);
      }
    }

    // 7. BRO HIMALAYAN BORDER TUNNELS & NUCLEAR COMMAND AUTHORITY (NCA)
    if (!r.broCompleted) {
      const broStep = 0.6 + Math.max(0, s.budget.defence - 15) * 0.08 + Math.max(0, s.budget.infra - 18) * 0.08;
      r.broProgress = clamp(r.broProgress + broStep, 0, 100);
      if (r.broProgress >= 100) {
        r.broCompleted = true;
        s.defence.sectors.northern_border.readiness = clamp(s.defence.sectors.northern_border.readiness + 10, 15, 100);
        s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 8, 8, 95);
        B.addTicker(s, 'BRO MILESTONE: Zoji La, Shinku La & Sela all-weather tunnels completed — Northern LAC deterrence permanently boosted!');
        B.addMilestone(s, 'Completed BRO All-Weather Himalayan Tunnel Network.');
        B.AudioEngine.success();
        B.showToast('BRO Himalayan Tunnels Completed (+10 Northern Readiness)!', 'success');
      }
    } else {
      // Permanent winter resilience bonus
      s.defence.sectors.northern_border.readiness = clamp(s.defence.sectors.northern_border.readiness + 0.25, 15, 100);
    }

    const triadTarget = clamp(72 + (s.defence.branches.navy.modernization + s.defence.branches.airforce.modernization) * 0.18 + (r.nca.ssbnPatrolBoost > 0 ? 7 : 0), 55, 100);
    r.nca.triadReadiness = clamp(r.nca.triadReadiness + (triadTarget - r.nca.triadReadiness) * 0.15, 55, 100);
    if (r.nca.ssbnPatrolBoost > 0) r.nca.ssbnPatrolBoost -= 1;

    if (r.nca.doctrine === 'AMBIGUITY_REVIEW') {
      s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 0.25, 8, 95);
      s.diplomacy.influence = clamp(s.diplomacy.influence - 0.12, 10, 100);
    } else {
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.08, 10, 100);
    }
  }

  /* ------------------ INLINE PMO REALISM TELEMETRY STRIP ---------------- */
  function ensurePMORealismStrip() {
    if ($('pmo-realism-strip')) return;
    const pmoTab = $('tab-pmo');
    if (!pmoTab) return;
    const anchor = $('monthly-delta-ribbon') || pmoTab.querySelector('.pmo-grid');
    if (!anchor) return;

    const strip = document.createElement('div');
    strip.id = 'pmo-realism-strip';
    strip.className = 'realism-pulse-strip';
    strip.title = 'Click any indicator to open the Bharat Realism Desk (R)';
    pmoTab.insertBefore(strip, anchor);
  }

  function renderPMORealismStrip() {
    const B = window.RaisinaBridge;
    ensurePMORealismStrip();
    const strip = $('pmo-realism-strip');
    if (!strip || !B) return;
    const s = B.getState();
    const r = ensureRealismState(s);
    const sess = getParliamentSession(s.month);
    const mc = getMonsoonCategory(r.monsoonLpa);
    const coalCls = r.coalDays < 8 ? 'danger' : r.coalDays < 12 ? 'warn' : 'good';
    const cadCls = r.cadPct > 2.5 ? 'danger' : r.cadPct > 1.8 ? 'warn' : 'good';

    strip.innerHTML = `
      <div class="realism-pulse-item ${sess.active ? 'good' : ''}">
        <span class="realism-pulse-k">SANSAD CALENDAR</span>
        <span class="realism-pulse-v mono">${B.esc(sess.short)}</span>
        <span class="realism-pulse-s">${sess.active ? 'Active Floor Session' : 'Committee Recess'}</span>
      </div>
      <div class="realism-pulse-item ${mc.cls}">
        <span class="realism-pulse-k">IMD MONSOON / FCI</span>
        <span class="realism-pulse-v mono">${r.monsoonLpa}% LPA · ${r.fciStockMt.toFixed(0)} MT</span>
        <span class="realism-pulse-s">${mc.label} Rainfall</span>
      </div>
      <div class="realism-pulse-item ${coalCls}">
        <span class="realism-pulse-k">COAL &amp; OIL SPR</span>
        <span class="realism-pulse-v mono">${r.coalDays.toFixed(1)}d Coal · ${r.sprDays.toFixed(0)}d SPR</span>
        <span class="realism-pulse-s">Clean Grid: ${r.cleanEnergyPct.toFixed(0)}%</span>
      </div>
      <div class="realism-pulse-item ${cadCls}">
        <span class="realism-pulse-k">CAD &amp; REMITTANCES</span>
        <span class="realism-pulse-v mono">${r.cadPct.toFixed(1)}% CAD · $${Math.round(r.remittancesB)}B</span>
        <span class="realism-pulse-s">16th FC Share: ${r.fcDevolutionPct}%</span>
      </div>
      <div class="realism-pulse-item good">
        <span class="realism-pulse-k">GST &amp; UPI PULSE</span>
        <span class="realism-pulse-v mono">₹${r.gstMonthlyLCr.toFixed(2)}L Cr · ${r.upiMonthlyB.toFixed(1)}B</span>
        <span class="realism-pulse-s">Monthly Tax &amp; Digital Vol</span>
      </div>
      <div class="realism-pulse-item ${r.broCompleted ? 'good' : ''}">
        <span class="realism-pulse-k">BRO &amp; NCA TRIAD</span>
        <span class="realism-pulse-v mono">BRO ${Math.round(r.broProgress)}% · NCA ${Math.round(r.nca.triadReadiness)}%</span>
        <span class="realism-pulse-s">${r.nca.doctrine === 'STRICT_NFU' ? 'Strict No-First-Use' : 'Ambiguity Review'}</span>
      </div>
    `;

    strip.querySelectorAll('.realism-pulse-item').forEach((item) => {
      item.addEventListener('click', openRealismModal);
    });
  }

  /* ------------------ REALISM DESK MODAL RENDERING ---------------------- */
  function openRealismModal() {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    renderRealismModal();
    $('modal-realism').classList.remove('hidden');
  }

  function renderRealismModal() {
    const B = window.RaisinaBridge;
    if (!B || !$('modal-realism')) return;
    const s = B.getState();
    const r = ensureRealismState(s);
    const sess = getParliamentSession(s.month);
    const mc = getMonsoonCategory(r.monsoonLpa);
    const brent = s.v14 ? s.v14.brent : 78;

    $('real-modal-kpis').innerHTML = `
      <div class="metric-box"><span class="metric-label">MONTHLY GST COLLECTION</span><span class="metric-val mono val-good">₹${r.gstMonthlyLCr.toFixed(2)}L Cr</span><span class="metric-sub">Formal Economy Tax Base</span></div>
      <div class="metric-box"><span class="metric-label">UPI DIGITAL VOLUME</span><span class="metric-val mono">${r.upiMonthlyB.toFixed(1)}B / mo</span><span class="metric-sub">NPCI Instant Payment Rails</span></div>
      <div class="metric-box"><span class="metric-label">DIASPORA REMITTANCES</span><span class="metric-val mono val-good">$${Math.round(r.remittancesB)}B / yr</span><span class="metric-sub">World #1 External Cushion</span></div>
      <div class="metric-box"><span class="metric-label">BRENT CRUDE / SPR</span><span class="metric-val mono">$${brent} · ${r.sprDays.toFixed(1)}d</span><span class="metric-sub">${r.sprShieldMonths > 0 ? `SPR Shield Active (${r.sprShieldMonths}m)` : 'Vizag/Mangaluru/Padur'}</span></div>
    `;

    // 1. IMD Monsoon & FCI
    const mb = $('real-monsoon-badge');
    mb.textContent = `LPA: ${r.monsoonLpa}% (${mc.label})`;
    mb.className = `badge mono ${mc.badge}`;
    $('real-agri-meters').innerHTML = `
      <div class="meter-row"><span>FCI Grain Buffer Stock (Norm: 30+ MT)</span><span class="mono">${r.fciStockMt.toFixed(1)} MT</span></div>
      <div class="progress-track"><div class="progress-fill ${r.fciStockMt < 25 ? 'fill-crimson' : 'fill-emerald'}" style="width:${clamp((r.fciStockMt / 75) * 100, 5, 100)}%"></div></div>
      <div class="meter-row"><span>Grain Export Policy</span><span class="mono">${r.grainExportCurb ? 'CURBED (Domestic Shield)' : 'OPEN EXPORTS'}</span></div>
    `;

    // 2. Energy & Coal
    const pb = $('real-power-badge');
    pb.textContent = r.coalDays < 8 ? 'GRID: COAL CRUNCH' : r.coalDays < 12 ? 'GRID: TIGHT' : 'GRID: STABLE';
    pb.className = `badge mono ${r.coalDays < 8 ? 'badge-crimson' : r.coalDays < 12 ? 'badge-saffron' : 'badge-emerald'}`;
    $('real-energy-meters').innerHTML = `
      <div class="meter-row"><span>Thermal Power Plant Coal Reserve</span><span class="mono">${r.coalDays.toFixed(1)} Days</span></div>
      <div class="progress-track"><div class="progress-fill ${r.coalDays < 8 ? 'fill-crimson' : r.coalDays < 12 ? 'fill-saffron' : 'fill-emerald'}" style="width:${clamp((r.coalDays / 25) * 100, 5, 100)}%"></div></div>
      <div class="meter-row"><span>Strategic Petroleum Reserve (SPR)</span><span class="mono">${r.sprDays.toFixed(1)} / 30 Days</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${clamp((r.sprDays / 30) * 100, 5, 100)}%"></div></div>
      <div class="meter-row"><span>Non-Fossil / Clean Power Share</span><span class="mono">${r.cleanEnergyPct.toFixed(1)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${clamp(r.cleanEnergyPct, 10, 100)}%"></div></div>
    `;

    // 3. External Balance & 16th FC
    const cb = $('real-cad-badge');
    cb.textContent = `CAD: ${r.cadPct.toFixed(2)}% GDP`;
    cb.className = `badge mono ${r.cadPct > 2.4 ? 'badge-crimson' : r.cadPct > 1.6 ? 'badge-saffron' : 'badge-emerald'}`;
    $('real-external-stats').innerHTML = `
      <div class="mini-stat"><span class="metric-label">EST. CRUDE IMPORT BILL</span><span class="mono">$${Math.round(brent * 1.85)}B / yr</span></div>
      <div class="mini-stat"><span class="metric-label">INR / USD SPOT</span><span class="mono">₹${s.economy.rupee.toFixed(2)}</span></div>
      <div class="mini-stat"><span class="metric-label">FOREX IMPORT COVER</span><span class="mono">${(s.economy.forex / 58.5).toFixed(1)} Months</span></div>
    `;
    const fcSlider = $('slider-fc-devolution');
    if (fcSlider) fcSlider.value = r.fcDevolutionPct;
    if ($('val-fc-devolution')) $('val-fc-devolution').textContent = `${r.fcDevolutionPct}%`;

    // 4. BRO & NCA
    const nb = $('real-nfu-badge');
    nb.textContent = r.nca.doctrine === 'STRICT_NFU' ? 'DOCTRINE: STRICT NFU' : 'DOCTRINE: AMBIGUITY';
    nb.className = `badge mono ${r.nca.doctrine === 'STRICT_NFU' ? 'badge-emerald' : 'badge-saffron'}`;
    $('real-strategic-meters').innerHTML = `
      <div class="meter-row"><span>BRO Himalayan Tunnels (Zoji La / Shinku La / Sela)</span><span class="mono">${Math.round(r.broProgress)}%</span></div>
      <div class="progress-track"><div class="progress-fill ${r.broCompleted ? 'fill-emerald' : 'fill-saffron'}" style="width:${Math.round(r.broProgress)}%"></div></div>
      <div class="meter-row"><span>Nuclear Triad Readiness (Agni-V MIRV &amp; SSBN)</span><span class="mono">${Math.round(r.nca.triadReadiness)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${Math.round(r.nca.triadReadiness)}%"></div></div>
    `;

    // 5. Sectoral GDP & Parliament Session
    $('real-session-badge').textContent = `${sess.code} · ${sess.note}`;
    const sc = r.sectors;
    $('real-sectoral-grid').innerHTML = `
      <div class="mini-stat">
        <span class="metric-label">AGRICULTURE (${sc.agriShare.toFixed(1)}% GDP)</span>
        <span class="mono">${sc.agriGrowth >= 0 ? '+' : ''}${sc.agriGrowth}% YoY</span>
      </div>
      <div class="mini-stat">
        <span class="metric-label">MANUFACTURING &amp; INDUSTRY (${sc.indShare.toFixed(1)}% GDP)</span>
        <span class="mono">${sc.indGrowth >= 0 ? '+' : ''}${sc.indGrowth}% YoY</span>
      </div>
      <div class="mini-stat">
        <span class="metric-label">SERVICES, IT &amp; GCC (${sc.srvShare.toFixed(1)}% GDP)</span>
        <span class="mono">${sc.srvGrowth >= 0 ? '+' : ''}${sc.srvGrowth}% YoY</span>
      </div>
      <div class="mini-stat" style="grid-column: 1 / -1;">
        <span class="metric-label">STRUCTURAL COMPOSITION (AGRI · INDUSTRY · SERVICES)</span>
        <div class="sectoral-bar-wrap">
          <div class="sec-seg-agri" style="width:${sc.agriShare.toFixed(1)}%"></div>
          <div class="sec-seg-ind" style="width:${sc.indShare.toFixed(1)}%"></div>
          <div class="sec-seg-srv" style="width:${sc.srvShare.toFixed(1)}%"></div>
        </div>
      </div>
    `;
  }

  /* ------------------------- ACTION BINDINGS ---------------------------- */
  function bindRealismControls() {
    const B = window.RaisinaBridge;

    if ($('btn-realism-desk')) $('btn-realism-desk').addEventListener('click', openRealismModal);
    if ($('btn-close-realism')) $('btn-close-realism').addEventListener('click', () => $('modal-realism').classList.add('hidden'));

    // FCI OMSS
    if ($('btn-fci-omss')) {
      $('btn-fci-omss').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (r.fciStockMt < 18) return B.showToast('FCI buffer too low (<18 MT) for Open Market Sales.', 'danger');
        if (s.actionCooldowns.fci_omss) return B.showToast(`OMSS cooldown: ${s.actionCooldowns.fci_omss} mo.`, 'warn');
        r.fciStockMt = clamp(r.fciStockMt - 4.0, 10, 85);
        s.economy.inflation = clamp(s.economy.inflation - 0.55, 1.2, 16.5);
        s.demographics.urban = clamp(s.demographics.urban + 3, 5, 95);
        s.actionCooldowns.fci_omss = 3;
        B.addTicker(s, 'FCI OMSS: Centre releases 4 MT wheat & rice into open mandis to cool food prices.');
        B.AudioEngine.success();
        B.showToast('FCI Open Market Sale cooled CPI inflation by -0.55%!', 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // FCI Procure
    if ($('btn-fci-procure')) {
      $('btn-fci-procure').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (s.actionCooldowns.fci_proc) return B.showToast(`Procurement drive cooldown: ${s.actionCooldowns.fci_proc} mo.`, 'warn');
        r.fciStockMt = clamp(r.fciStockMt + 7.5, 10, 85);
        s.economy.deficit = clamp(s.economy.deficit + 0.25, 1.5, 13.5);
        s.demographics.rural = clamp(s.demographics.rural + 4, 5, 95);
        s.actionCooldowns.fci_proc = 4;
        B.AudioEngine.memo();
        B.showToast('MSP Procurement replenished +7.5 MT FCI stocks (+4 Rural Approval).', 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // Grain Export Curb toggle
    if ($('btn-grain-curb')) {
      $('btn-grain-curb').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        r.grainExportCurb = !r.grainExportCurb;
        B.AudioEngine.click();
        B.showToast(r.grainExportCurb ? 'Grain Export Curb ACTIVE (shields domestic CPI & FCI).' : 'Grain Export Curb LIFTED (boosts South Asia trade).', 'info');
        B.renderAll(); renderRealismModal();
      });
    }

    // Fill SPR
    if ($('btn-spr-fill')) {
      $('btn-spr-fill').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (r.sprDays >= 29) return B.showToast('Strategic Petroleum Caverns are already at full capacity!', 'info');
        if (s.economy.forex < 220) return B.showToast('Forex reserves too low to import reserve crude.', 'danger');
        s.economy.forex -= 4;
        r.sprDays = clamp(r.sprDays + 5, 0, 30);
        B.AudioEngine.click();
        B.showToast(`Filled Strategic Oil Caverns to ${r.sprDays.toFixed(1)} days (-$4B Forex).`, 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // Release SPR
    if ($('btn-spr-release')) {
      $('btn-spr-release').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (r.sprDays < 4.5) return B.showToast('Not enough crude in SPR caverns to execute a release.', 'warn');
        r.sprDays = clamp(r.sprDays - 4, 0, 30);
        r.sprShieldMonths = 3;
        s.economy.inflation = clamp(s.economy.inflation - 0.45, 1.2, 16.5);
        s.economy.rupee = clamp(s.economy.rupee - 0.5, 70, 120);
        B.addTicker(s, 'ENERGY SECURITY: India releases Strategic Petroleum Reserves to blunt crude prices.');
        B.AudioEngine.success();
        B.showToast('SPR Released: -0.45% CPI immediately + 3-month oil cushion!', 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // Coal Rakes
    if ($('btn-coal-rakes')) {
      $('btn-coal-rakes').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (s.actionCooldowns.coal_rakes) return B.showToast(`Rail priority cooldown: ${s.actionCooldowns.coal_rakes} mo.`, 'warn');
        r.coalDays = clamp(r.coalDays + 6.5, 3, 28);
        s.economy.deficit = clamp(s.economy.deficit + 0.14, 1.5, 13.5);
        s.actionCooldowns.coal_rakes = 3;
        B.AudioEngine.click();
        B.showToast(`Indian Railways priority coal rakes lifted plant reserves to ${r.coalDays.toFixed(1)} days.`, 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // 10-Reactor Nuclear Push
    if ($('btn-nuclear-fleet')) {
      $('btn-nuclear-fleet').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (r.nuclearFleetBoosted) return B.showToast('Indigenous 10-Reactor PHWR Fleet Program is already underway.', 'info');
        r.nuclearFleetBoosted = true;
        s.economy.deficit = clamp(s.economy.deficit + 0.35, 1.5, 13.5);
        r.cleanEnergyPct = clamp(r.cleanEnergyPct + 3.5, 38, 78);
        s.diplomacy.influence = clamp(s.diplomacy.influence + 3, 10, 100);
        B.addMilestone(s, 'Authorized 10-Reactor Indigenous Nuclear Baseload Fleet.');
        B.AudioEngine.success();
        B.showToast('10-Reactor Nuclear Fleet authorized (+Clean Baseload, lowers coal risk)!', 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // 16th Finance Commission Slider
    const fcSlider = $('slider-fc-devolution');
    if (fcSlider) {
      fcSlider.addEventListener('input', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        r.fcDevolutionPct = Number(fcSlider.value);
        if ($('val-fc-devolution')) $('val-fc-devolution').textContent = `${r.fcDevolutionPct}%`;
        renderPMORealismStrip();
      });
    }

    // BRO Fast-Track
    if ($('btn-bro-accelerate')) {
      $('btn-bro-accelerate').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (r.broCompleted) return B.showToast('BRO Himalayan Tunnel Network is already 100% operational!', 'info');
        if (s.actionCooldowns.bro_push) return B.showToast(`BRO surge cooldown: ${s.actionCooldowns.bro_push} mo.`, 'warn');
        r.broProgress = clamp(r.broProgress + 16, 0, 100);
        s.economy.deficit = clamp(s.economy.deficit + 0.22, 1.5, 13.5);
        s.actionCooldowns.bro_push = 4;
        if (r.broProgress >= 100) {
          r.broCompleted = true;
          s.defence.sectors.northern_border.readiness = clamp(s.defence.sectors.northern_border.readiness + 10, 15, 100);
          B.addMilestone(s, 'Completed BRO All-Weather Himalayan Tunnel Network.');
        }
        B.AudioEngine.success();
        B.showToast(`BRO Himalayan Tunnels accelerated to ${Math.round(r.broProgress)}%!`, 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // SSBN Deterrence Patrol
    if ($('btn-ssbn-patrol')) {
      $('btn-ssbn-patrol').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (s.actionCooldowns.ssbn_patrol) return B.showToast(`SSBN patrol cycle cooldown: ${s.actionCooldowns.ssbn_patrol} mo.`, 'warn');
        r.nca.ssbnPatrolBoost = 6;
        r.nca.triadReadiness = clamp(r.nca.triadReadiness + 8, 55, 100);
        s.defence.sectors.indian_ocean.readiness = clamp(s.defence.sectors.indian_ocean.readiness + 5, 15, 100);
        s.actionCooldowns.ssbn_patrol = 6;
        B.AudioEngine.memo();
        B.showToast('INS Arihant/Arighaat continuous deterrence patrol extended (+8% Triad Readiness).', 'success');
        B.renderAll(); renderRealismModal();
      });
    }

    // Toggle NFU Nuclear Doctrine
    if ($('btn-toggle-nfu')) {
      $('btn-toggle-nfu').addEventListener('click', () => {
        const s = B.getState(); const r = ensureRealismState(s);
        if (s.parliament.politicalCapital < 8) return B.showToast('Need 8 Political Capital to review Nuclear Doctrine.', 'warn');
        s.parliament.politicalCapital -= 8;
        r.nca.doctrine = r.nca.doctrine === 'STRICT_NFU' ? 'AMBIGUITY_REVIEW' : 'STRICT_NFU';
        if (r.nca.doctrine === 'AMBIGUITY_REVIEW') {
          s.defence.sectors.northern_border.tension = clamp(s.defence.sectors.northern_border.tension - 7, 8, 95);
          s.diplomacy.nations.eu.relation = clamp(s.diplomacy.nations.eu.relation - 6, -100, 100);
          s.diplomacy.nations.japan.relation = clamp(s.diplomacy.nations.japan.relation - 6, -100, 100);
          B.addTicker(s, 'NCA REVIEW: New Delhi signals strategic ambiguity review of nuclear posture; deterrence spikes.');
        } else {
          s.diplomacy.influence = clamp(s.diplomacy.influence + 5, 10, 100);
          s.diplomacy.nations.japan.relation = clamp(s.diplomacy.nations.japan.relation + 5, -100, 100);
          B.addTicker(s, 'NCA STATEMENT: India reaffirms Credible Minimum Deterrence and Strict No-First-Use.');
        }
        B.AudioEngine.memo();
        B.renderAll(); renderRealismModal();
      });
    }
  }

  /* --------------------------- INIT & RENDER ---------------------------- */
  function onInit() {
    ensurePMORealismStrip();
    bindRealismControls();

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'r') openRealismModal();
      else if (ev.key === 'Escape' && $('modal-realism')) $('modal-realism').classList.add('hidden');
    });
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureRealismState(B.getState());
    renderPMORealismStrip();
    if ($('modal-realism') && !$('modal-realism').classList.contains('hidden')) {
      renderRealismModal();
    }
  }

  window.RaisinaRealismV22 = { onInit, onPassiveTick, onRender, openRealismModal };
})();