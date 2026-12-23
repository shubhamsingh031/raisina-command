/* ==========================================================================
   RAISINA COMMAND v11.5 — MAHARATNA PSU BOARDROOM, NICDC SMART CITIES,
   NATIONAL BIO-SHIELD & PORTABLE 29-MODULE SAVE VAULT
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 6 MAHARATNA CROWN-JEWEL PSUs --------------------- */
  const PSU_BASE = [
    { id: 'psu_hal',  name: 'Hindustan Aeronautics (HAL)', sector: 'AEROSPACE',    mcapLCr: 3.1, stakePct: 71.6, mode: 'capex',    ipoDone: false, capexTxt: '+0.25% Indig & +0.25 IAF Mod/mo' },
    { id: 'psu_bel',  name: 'Bharat Electronics (BEL)',    sector: 'DEFENCE TECH', mcapLCr: 2.3, stakePct: 51.1, mode: 'capex',    ipoDone: false, capexTxt: '+0.25 Cyber & +0.25 Radar Mod/mo' },
    { id: 'psu_ovl',  name: 'ONGC Videsh (OVL Global)',    sector: 'ENERGY',       mcapLCr: 3.4, stakePct: 58.9, mode: 'dividend', ipoDone: false, capexTxt: '+$0.6B Forex & -0.04% CPI/mo' },
    { id: 'psu_ntpc', name: 'NTPC Green Energy',           sector: 'CLEAN POWER',  mcapLCr: 3.8, stakePct: 51.1, mode: 'capex',    ipoDone: false, capexTxt: '+0.25% Clean Grid & +1.2 GW/mo' },
    { id: 'psu_sbi',  name: 'State Bank of India (SBI)',   sector: 'BANKING',      mcapLCr: 7.4, stakePct: 57.5, mode: 'dividend', ipoDone: false, capexTxt: '+0.04% GDP & -0.04% NPA/mo' },
    { id: 'psu_nsil', name: 'NewSpace India (NSIL–ISRO)',  sector: 'ORBITAL',      mcapLCr: 1.2, stakePct: 100.0,mode: 'capex',    ipoDone: false, capexTxt: '+0.3 Space Ready & +$0.5B FX/mo' }
  ];

  /* ---------------- 2. 6 NICDC SMART INDUSTRIAL CITIES ------------------ */
  const NICDC_BASE = [
    { id: 'ni_dholera', name: 'Dholera SIR (Gujarat)',             focus: 'Semiconductors, EVs & Solar',   occ: 52, fdiB: 14.0, jobsL: 3.2 },
    { id: 'ni_auric',   name: 'AURIC Shendra–Bidkin (MH)',         focus: 'Auto, Aerospace & Pharma',      occ: 58, fdiB: 11.5, jobsL: 2.8 },
    { id: 'ni_tumakuru',name: 'Tumakuru Machine-Tool Node (KA)',   focus: 'Robotics, Precision & Defence', occ: 46, fdiB: 8.2,  jobsL: 2.1 },
    { id: 'ni_krishna', name: 'Krishnapatnam Coastal Node (AP)',   focus: 'Port Logistics & Green H2',     occ: 48, fdiB: 9.4,  jobsL: 2.4 },
    { id: 'ni_noida',   name: 'Greater Noida IITGNL (UP)',         focus: 'Electronics, Smartphones & AI', occ: 62, fdiB: 12.8, jobsL: 3.5 },
    { id: 'ni_vikram',  name: 'Vikram Udyogpuri (MP)',             focus: 'Med-Tech, Food & Auto Parts',   occ: 50, fdiB: 6.5,  jobsL: 1.9 }
  ];

  /* ---------------- 3. 4 NATIONAL BIO-SHIELD PILLARS -------------------- */
  const BIO_BASE = [
    { id: 'bio_icmr',  name: 'ICMR Genomic & Wastewater Surveillance', level: 68, desc: 'Real-time pan-India pathogen sequencing detecting novel variants weeks early.' },
    { id: 'bio_vax',   name: 'Rapid mRNA & Vaccine Surge Lines',       level: 74, desc: '100-day mass vaccine production backbone across Hyderabad & Pune bio-clusters.' },
    { id: 'bio_api',   name: 'Strategic API & PSA Oxygen Stockpile',   level: 62, desc: 'Buffer stocks of critical antibiotics, active pharma ingredients & hospital oxygen.' },
    { id: 'bio_oneh',  name: 'National One-Health Zoonotic Network',   level: 60, desc: 'Links veterinary, wildlife, and district labs to stop spillover outbreaks at source.' }
  ];

  /* ---------------- 4. COMPLETE A–Z COMMAND CHEAT-SHEET ----------------- */
  const AZ_KEYS = [
    ['A', 'Executive Analytics', () => $('btn-analytics')?.click()],
    ['B', '36-State Federal Atlas', () => $('btn-atlas-open')?.click()],
    ['C', '543 Seats & 100 Schemes', () => $('btn-seats543-open')?.click()],
    ['D', 'Frontier Cyber & Polar', () => $('btn-v105-frontiers')?.click()],
    ['E', 'Engine Lab & Monte Carlo', () => $('btn-engine-diag')?.click()],
    ['F', 'Apex Centenary Scorecard', () => $('btn-v100-apex')?.click()],
    ['G', 'OrBat, Treaties & Bills', () => $('btn-v35-suite')?.click()],
    ['H', "PM's Field Manual", () => $('btn-guide-manual')?.click()],
    ['I', 'Zero-Popup PM Inbox', () => $('btn-v65-inbox')?.click()],
    ['J', 'Doctrines & Trade Matrix', () => $('btn-v95-doctrine')?.click()],
    ['K', 'Reforms & Census 2027', () => $('btn-v75-reforms')?.click()],
    ['L', '8 Megacities & World', () => $('btn-v65-metros')?.click()],
    ['M', 'War Room Soundtrack', () => $('btn-ost-toggle')?.click()],
    ['N', 'Raisina Chronicle Press', () => $('btn-v60-news')?.click()],
    ['O', 'ANRF R&D & Carbon CCTS', () => $('btn-v85-rnd')?.click()],
    ['P', 'PMO Autopilot Rules', () => $('btn-v60-auto')?.click()],
    ['Q', 'CNP Radar & CAPF Sec', () => $('btn-v90-cnp')?.click()],
    ['R', 'Bharat Realism Desk', () => $('btn-realism-desk')?.click()],
    ['S', 'Credit Ratings & Allies', () => $('btn-v110-sovereign')?.click()],
    ['T', '24-Program Tech Tree', () => $('btn-tech-open')?.click()],
    ['U', 'Power Grid, Rail & DPI', () => $('btn-v80-grid')?.click()],
    ['V', 'Global Summits & NIIF', () => $('btn-v50-global')?.click()],
    ['W', 'War Room & Scenarios', () => $('btn-v40-warroom')?.click()],
    ['X', 'Chanakya AI & ISRO', () => $('btn-v45-hub')?.click()],
    ['Y', 'Viksit 2047 & Exports', () => $('btn-v70-masterplan')?.click()],
    ['Z', 'PSUs, Smart Cities & Vault', () => openV115Modal('psu')]
  ];

  let activeV115Tab = 'psu';

  function ensureV115State(s) {
    if (!s.v115) {
      s.v115 = {
        psus: PSU_BASE.map((p) => ({ ...p })),
        nicdc: NICDC_BASE.map((n) => ({ ...n })),
        bio: BIO_BASE.map((b) => ({ ...b })),
        bioThreat: 24,
        vaccineExportsM: 180
      };
    }
    return s.v115;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV115State(s);

    // 1. Maharatna PSU Monthly Value, Dividends & Capex Multipliers
    let divCount = 0;
    v.psus.forEach((p) => {
      const mGrowth = clamp(1 + (s.economy.gdpGrowth - 3.5) * 0.002 + (p.mode === 'capex' ? 0.006 : 0.002), 0.985, 1.035);
      p.mcapLCr = Number(clamp(p.mcapLCr * mGrowth, 0.5, 45.0).toFixed(2));
      if (p.mode === 'dividend') {
        divCount += 1;
      } else {
        if (p.id === 'psu_hal') { s.defence.indigenousRatio = clamp(s.defence.indigenousRatio + 0.25, 25, 98); s.defence.branches.airforce.modernization = clamp(s.defence.branches.airforce.modernization + 0.25, 20, 100); }
        else if (p.id === 'psu_bel') { s.home.cyber = clamp(s.home.cyber + 0.25, 15, 100); s.defence.branches.navy.modernization = clamp(s.defence.branches.navy.modernization + 0.2, 20, 100); }
        else if (p.id === 'psu_ovl') { s.economy.forex = clamp(s.economy.forex + 0.6, 140, 1400); s.economy.inflation = clamp(s.economy.inflation - 0.04, 1.2, 16.5); }
        else if (p.id === 'psu_ntpc') { if (s.realismV22) s.realismV22.cleanEnergyPct = clamp(s.realismV22.cleanEnergyPct + 0.25, 38, 78); if (s.v80) s.v80.grid.renewGW = Number(clamp(s.v80.grid.renewGW + 1.2, 160, 950).toFixed(1)); }
        else if (p.id === 'psu_sbi') { s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.04, -1.5, 11.5); if (s.v35 && s.v35.banking) s.v35.banking.npaPct = Number(clamp(s.v35.banking.npaPct - 0.04, 1.4, 11.5).toFixed(2)); }
        else if (p.id === 'psu_nsil') { s.defence.sectors.cyber_space.readiness = clamp(s.defence.sectors.cyber_space.readiness + 0.3, 15, 100); s.economy.forex = clamp(s.economy.forex + 0.5, 140, 1400); }
      }
    });
    if (divCount > 0) {
      s.economy.deficit = clamp(s.economy.deficit - divCount * 0.025, 1.5, 13.5);
      s.economy.treasuryCr = Number(clamp((Number.isFinite(s.economy.treasuryCr) ? s.economy.treasuryCr : 2.5) + divCount * 0.05, 0, 50).toFixed(2));
    }

    // 2. NICDC Smart Industrial Cities Organic Growth
    const bizPull = (s.demographics.business - 55) * 0.03 + (s.budget.infra - 20) * 0.04;
    v.nicdc.forEach((n) => {
      n.occ = clamp(n.occ + Math.max(0.1, bizPull), 25, 100);
      n.fdiB = Number(clamp(n.fdiB + (n.occ >= 65 ? 0.22 : 0.08), 2, 120).toFixed(1));
      n.jobsL = Number(clamp(n.jobsL + (n.occ >= 65 ? 0.08 : 0.02), 1, 35).toFixed(1));
    });
    const avgOcc = v.nicdc.reduce((a, n) => a + n.occ, 0) / v.nicdc.length;
    if (avgOcc >= 72) {
      s.economy.unemployment = clamp(s.economy.unemployment - 0.04, 3.0, 16.0);
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
    }

    // 3. National Bio-Shield & Global Bio-Threat Dynamics
    const avgBio = v.bio.reduce((a, b) => a + b.level, 0) / v.bio.length;
    v.bioThreat = Math.round(clamp(v.bioThreat + B.rnd(-3.5, 3.8) + (26 - v.bioThreat) * 0.08, 10, 88));
    if (v.bioThreat > avgBio) {
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - 0.09, -1.5, 11.5);
      s.home.stability = clamp(s.home.stability - 0.5, 10, 100);
    } else if (avgBio >= 80) {
      s.home.stability = clamp(s.home.stability + 0.2, 10, 100);
      s.economy.forex = clamp(s.economy.forex + 0.6, 140, 1400);
    }
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV115Modal(tab = 'psu') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV115Tab(tab);
    $('modal-v115').classList.remove('hidden');
  }

  function switchV115Tab(tab) {
    activeV115Tab = tab;
    document.querySelectorAll('#v115-tabs [data-v115-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v115Tab === tab));
    ['psu', 'nicdc', 'bioshield', 'vault'].forEach((k) => {
      const el = $(`v115-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV115Content();
  }

  function renderV115Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV115State(s);

    if (activeV115Tab === 'psu') renderPsu(s, v, B);
    if (activeV115Tab === 'nicdc') renderNicdc(s, v, B);
    if (activeV115Tab === 'bioshield') renderBio(s, v, B);
    if (activeV115Tab === 'vault') renderVault(s, B);
  }

  function renderPsu(s, v, B) {
    const totalMcap = v.psus.reduce((a, p) => a + p.mcapLCr, 0).toFixed(1);
    const divN = v.psus.filter((p) => p.mode === 'dividend').length;
    const capN = v.psus.length - divN;

    $('v115-psu-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">COMBINED PSU MCAP</span><span class="metric-val mono val-good">₹${totalMcap}L Cr</span><span class="metric-sub">6 Sovereign Crown Jewels</span></div>
      <div class="metric-box"><span class="metric-label">DIVIDEND / CAPEX SPLIT</span><span class="metric-val mono">${divN} DIV · ${capN} CAPEX</span><span class="metric-sub">Deficit Relief: -${(divN * 0.025).toFixed(3)}%/mo</span></div>
      <div class="metric-box"><span class="metric-label">FISCAL DEFICIT</span><span class="metric-val mono">${s.economy.deficit.toFixed(1)}%</span><span class="metric-sub">Treasury Buffer: ₹${(Number.isFinite(s.economy.treasuryCr) ? s.economy.treasuryCr : 2.5).toFixed(1)}L Cr</span></div>
    `;

    $('v115-psu-grid').innerHTML = v.psus.map((p) => `
      <div class="v115-card mode-${p.mode}">
        <div class="item-top-row">
          <span class="badge badge-blue mono">${B.esc(p.sector)}</span>
          <span class="badge mono ${p.mode === 'capex' ? 'badge-emerald' : 'badge-saffron'}">${p.mode.toUpperCase()}</span>
        </div>
        <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(p.name)}</strong>
        <div class="small-muted mono">M-Cap: ₹${p.mcapLCr.toFixed(2)}L Cr · GoI Stake: ${p.stakePct.toFixed(1)}%</div>
        <span class="small-muted">Capex Mode: <strong>${B.esc(p.capexTxt)}</strong></span>
        <div class="corp-actions-row">
          <button type="button" class="btn-secondary" data-psu-mode="${p.id}">SWITCH TO ${p.mode === 'capex' ? 'DIVIDEND' : 'CAPEX'}</button>
          <button type="button" class="btn-ghost" data-psu-ipo="${p.id}" ${p.ipoDone ? 'disabled' : ''}>${p.ipoDone ? 'IPO DONE ✓' : '10% IPO'}</button>
        </div>
      </div>
    `).join('');

    $('v115-psu-grid').querySelectorAll('[data-psu-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = v.psus.find((x) => x.id === btn.dataset.psuMode);
        if (!p) return;
        p.mode = p.mode === 'capex' ? 'dividend' : 'capex';
        B.AudioEngine.click();
        B.autoSave();
        renderPsu(s, v, B);
      });
    });

    $('v115-psu-grid').querySelectorAll('[data-psu-ipo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = v.psus.find((x) => x.id === btn.dataset.psuIpo);
        if (!p || p.ipoDone) return;
        p.ipoDone = true;
        p.stakePct = Number(Math.max(51.0, p.stakePct - 8.5).toFixed(1));
        const fxGain = Math.round(4 + p.mcapLCr * 1.4);
        s.economy.forex += fxGain;
        s.economy.deficit -= 0.28;
        s.demographics.business += 3;
        B.clampAllState();
        B.addTicker(s, `DIPAM LISTING: 10% minority offering in ${p.name} oversubscribed (+$${fxGain}B Forex, -0.28% Deficit)!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderPsu(s, v, B);
      });
    });
  }

  function renderNicdc(s, v, B) {
    const avgOcc = Math.round(v.nicdc.reduce((a, n) => a + n.occ, 0) / v.nicdc.length);
    const totalFdi = v.nicdc.reduce((a, n) => a + n.fdiB, 0).toFixed(1);
    const totalJobs = v.nicdc.reduce((a, n) => a + n.jobsL, 0).toFixed(1);

    $('v115-nicdc-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG NODE OCCUPANCY</span><span class="metric-val mono ${avgOcc >= 72 ? 'val-good' : 'val-warn'}">${avgOcc}%</span><span class="metric-sub">${avgOcc >= 72 ? 'Jobs & Forex Bonus ACTIVE' : 'Reach 72%+ for Monthly Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">ANCHOR FDI COMMITTED</span><span class="metric-val mono val-good">$${totalFdi}B</span><span class="metric-sub">6 Plug-and-Play Hubs</span></div>
      <div class="metric-box"><span class="metric-label">FORMAL FACTORY JOBS</span><span class="metric-val mono">${totalJobs} Lakh</span><span class="metric-sub">Industrial Workforce</span></div>
    `;

    $('v115-nicdc-grid').innerHTML = v.nicdc.map((n) => {
      const cd = s.actionCooldowns['nic_' + n.id] || 0;
      const occ = Math.round(n.occ);
      return `
        <div class="v115-card ${occ >= 85 ? 'mature' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(n.name)}</strong>
            <span class="badge mono ${occ >= 80 ? 'badge-emerald' : 'badge-saffron'}">${occ}% OCC</span>
          </div>
          <span class="small-muted">${B.esc(n.focus)}</span>
          <div class="small-muted mono">FDI: $${n.fdiB.toFixed(1)}B · Jobs: ${n.jobsL.toFixed(1)}L</div>
          <div class="progress-track"><div class="progress-fill ${occ >= 80 ? 'fill-emerald' : 'fill-blue'}" style="width:${occ}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-nic="${n.id}" ${occ >= 98 || cd > 0 ? 'disabled' : ''}>
            ${occ >= 98 ? 'FULL INDUSTRIAL HUB ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'EXPAND PLUG-AND-PLAY (+12% / +0.14% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v115-nicdc-grid').querySelectorAll('[data-up-nic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = v.nicdc.find((x) => x.id === btn.dataset.upNic);
        if (!n) return;
        n.occ = clamp(n.occ + 12, 25, 100);
        n.fdiB = Number((n.fdiB + 4.5).toFixed(1));
        n.jobsL = Number((n.jobsL + 1.4).toFixed(1));
        s.economy.deficit += 0.14;
        s.economy.forex += 5;
        s.economy.unemployment -= 0.18;
        s.demographics.business += 2;
        s.actionCooldowns['nic_' + n.id] = 3;
        B.clampAllState();
        B.addTicker(s, `NICDC SMART CITY: Expanded plug-and-play phase at ${n.name} (${Math.round(n.occ)}% occupancy).`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderNicdc(s, v, B);
      });
    });
  }

  function renderBio(s, v, B) {
    const avgBio = Math.round(v.bio.reduce((a, b) => a + b.level, 0) / v.bio.length);
    const safe = avgBio >= v.bioThreat + 15;
    $('v115-bio-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">BIO-SHIELD READINESS</span><span class="metric-val mono ${safe ? 'val-good' : 'val-warn'}">${avgBio} / 100</span><span class="metric-sub">${avgBio >= 80 ? 'Pharma FX & Stability ACTIVE' : 'Reach 80+ for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL BIO-THREAT</span><span class="metric-val mono ${v.bioThreat >= 55 ? 'val-danger' : 'val-good'}">${v.bioThreat} / 100</span><span class="metric-sub">Monitored by ICMR</span></div>
      <div class="metric-box"><span class="metric-label">VACCINE MAITRI DOSES</span><span class="metric-val mono val-good">${v.vaccineExportsM}M Doses</span><span class="metric-sub">Pharmacy of the World</span></div>
    `;

    const maitriBtn = $('btn-v115-maitri');
    if (maitriBtn) {
      const cd = s.actionCooldowns.bio_maitri || 0;
      maitriBtn.disabled = cd > 0;
      maitriBtn.textContent = cd > 0 ? `VACCINE MAITRI COOLDOWN (${cd} MO)` : 'LAUNCH VACCINE MAITRI EXPORT (-4 PC)';
    }

    $('v115-bio-grid').innerHTML = v.bio.map((b) => {
      const cd = s.actionCooldowns['bio_' + b.id] || 0;
      const lvl = Math.round(b.level);
      return `
        <div class="v115-card ${lvl >= 84 ? 'mature' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(b.name)}</strong>
            <span class="badge mono ${lvl >= 84 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(b.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 84 ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" data-up-bio="${b.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'WHO BENCHMARK ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'UPGRADE PILLAR (+10% / +0.12% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v115-bio-grid').querySelectorAll('[data-up-bio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = v.bio.find((x) => x.id === btn.dataset.upBio);
        if (!b) return;
        b.level = clamp(b.level + 10, 20, 100);
        s.economy.deficit += 0.12;
        s.home.disaster += 2.5;
        s.demographics.urban += 1.5;
        s.demographics.rural += 1.5;
        s.actionCooldowns['bio_' + b.id] = 3;
        B.clampAllState();
        B.addTicker(s, `BIO-SHIELD: Upgraded "${b.name}" to ${Math.round(b.level)}% readiness.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBio(s, v, B);
      });
    });
  }

  function renderVault(s, B) {
    const kb = (JSON.stringify(s).length / 1024).toFixed(1);
    $('v115-vault-meta').innerHTML = `
      <h4>Active Campaign Metadata</h4>
      <p><strong>Date:</strong> ${B.esc(B.formatDate(s.month))} (Term ${s.term}) · <strong>Modules:</strong> 29 Active<br/>
      <strong>GDP:</strong> $${s.economy.gdp.toFixed(2)}T · <strong>Seats:</strong> ${s.parliament.seats}/543 · <strong>State Payload:</strong> ${kb} KB</p>
    `;

    const az = $('v115-az-grid');
    if (az) {
      az.innerHTML = AZ_KEYS.map(([k, lbl], idx) => `
        <button type="button" class="v115-az-chip" data-az-idx="${idx}">
          <span>${B.esc(lbl)}</span>
          <span class="kbd">${B.esc(k)}</span>
        </button>
      `).join('');

      az.querySelectorAll('[data-az-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = AZ_KEYS[Number(btn.dataset.azIdx)];
          $('modal-v115').classList.add('hidden');
          if (item && item[2]) item[2]();
        });
      });
    }
  }

  function dockV115Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v115-psu');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'Z';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    const B = window.RaisinaBridge;
    dockV115Button();

    if ($('btn-v115-psu')) $('btn-v115-psu').addEventListener('click', () => openV115Modal('psu'));
    if ($('btn-close-v115')) $('btn-close-v115').addEventListener('click', () => $('modal-v115').classList.add('hidden'));

    document.querySelectorAll('#v115-tabs [data-v115-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV115Tab(b.dataset.v115Tab));
    });

    if ($('btn-v115-maitri')) {
      $('btn-v115-maitri').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV115State(s);
        if (s.actionCooldowns.bio_maitri > 0) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        v.vaccineExportsM += 45;
        s.economy.forex += 7;
        s.diplomacy.influence += 4;
        s.diplomacy.nations.south_asia.relation += 5;
        s.diplomacy.nations.asean.relation += 4;
        s.actionCooldowns.bio_maitri = 5;
        B.clampAllState();
        B.addTicker(s, `VACCINE MAITRI: Dispatched 45M Indian vaccine doses globally (+$7B Forex, +4 Influence)!`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderBio(s, v, B);
      });
    }

    // Export / Import Portable Full Save (.JSON)
    if ($('btn-v115-export-json')) {
      $('btn-v115-export-json').addEventListener('click', () => {
        const s = B.getState();
        const payload = JSON.stringify({ engine: 'RAISINA_COMMAND_v11.5', exportedAt: new Date().toISOString(), state: { ...s, pendingEvent: null, speed: 0 } }, null, 2);
        const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `RAISINA_SAVE_${B.formatDate(s.month).replace(/\s+/g, '_')}.json`;
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
        B.AudioEngine.success();
        B.showToast('Downloaded full 29-module campaign save (.json)!', 'success');
      });
    }

    if ($('btn-v115-import-btn') && $('v115-import-file')) {
      $('btn-v115-import-btn').addEventListener('click', () => $('v115-import-file').click());
      $('v115-import-file').addEventListener('change', (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            const loaded = parsed.state || parsed;
            if (!loaded || !loaded.economy || !loaded.parliament) throw new Error('Invalid Raisina save format');
            B.setSpeed(0);
            B.setState(loaded);
            B.clampAllState();
            B.autoSave();
            B.renderAll();
            $('modal-v115').classList.add('hidden');
            B.AudioEngine.success();
            B.showToast(`Restored campaign save (${B.formatDate(loaded.month)})!`, 'success');
          } catch (err) {
            B.showToast(`Save import failed: ${err.message}`, 'danger');
          }
        };
        reader.readAsText(file);
        ev.target.value = '';
      });
    }

    // Bare 'Z' hotkey (strictly ignores Ctrl+Z / Cmd+Z so Undo stays intact)
    document.addEventListener('keydown', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'z') openV115Modal('psu');
      else if (ev.key === 'Escape' && $('modal-v115')) $('modal-v115').classList.add('hidden');
    });

    window.openRaisinaPSU = openV115Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV115State(B.getState());
    if ($('modal-v115') && !$('modal-v115').classList.contains('hidden')) {
      renderV115Content();
    }
  }

  window.RaisinaFeaturesV115 = { onInit, onPassiveTick, onRender };
})();