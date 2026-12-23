/* ==========================================================================
   RAISINA COMMAND v9.0 — COMPREHENSIVE NATIONAL POWER (CNP) 6-AXIS RADAR,
   CAPF INTERNAL SECURITY (6), AGRI-TECH & DAIRY 2.0, AND 2036 SOFT POWER
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  /* ---------------- 1. 6 CAPF & INTERNAL SECURITY WINGS ----------------- */
  const CAPF_BASE = [
    { id: 'capf_bsf',  name: 'BSF Anti-Drone & Smart Border Shield',    role: 'Western IB / Eastern Fence',  level: 68, desc: 'Counter-UAS jammers, thermal radars & narcotics interdiction along Punjab, Rajasthan & Bengal.' },
    { id: 'capf_itbp', name: 'ITBP High-Altitude Himalayan Force',      role: 'Northern LAC Forward Posts',  level: 70, desc: 'Acclimatized border sentinels holding forward Himalayan passes & Vibrant Villages.' },
    { id: 'capf_crpf', name: 'CRPF & CoBRA LWE Saturation Wing',        role: 'Internal Heartland Security', level: 72, desc: 'Secures mineral corridors, highways and remote districts while eliminating insurgency.' },
    { id: 'capf_cisf', name: 'CISF Critical Infra & Aviation Guard',    role: 'Airports, Metros & Nuclear',  level: 74, desc: 'Protects 68+ airports, metro networks, spaceports, ports and atomic plants.' },
    { id: 'capf_nsg',  name: 'NSG Black Cats Rapid Counter-Terror',     role: '5 Regional Quick-Strike Hubs',level: 76, desc: 'Zero-error urban hostage rescue, CBRN response & counter-hijack readiness.' },
    { id: 'capf_i4c',  name: 'NIA & I4C Cyber-Financial Crime Shield',  role: 'UPI & Digital Arrest Defense',level: 62, desc: 'Real-time mule-account freezes, terror-finance disruption & citizen fraud protection.' }
  ];

  /* ---------------- 2. AGRI-TECH & WHITE REVOLUTION 2.0 ----------------- */
  const AGRI_BASE = [
    { id: 'ag_oil',   name: 'National Edible Oil & Oilseeds Mission', level: 44, target: 75, desc: 'Cuts India’s $18B+ palm/soybean import bill via high-yield mustard, groundnut & oil palm.' },
    { id: 'ag_pulse', name: 'Pulses Atmanirbharta & Buffer Mission',  level: 56, target: 80, desc: 'Eliminates seasonal dal price spikes that trigger urban & rural food inflation.' },
    { id: 'ag_dairy', name: 'White Revolution 2.0 Cooperative Dairy', level: 68, target: 85, desc: 'Expands 75,000 rural dairy cooperatives, boosting women’s SHG income & milk exports.' },
    { id: 'ag_food',  name: 'Mega Food Parks & Precision Agri-Tech',  level: 52, target: 80, desc: 'Lifts food processing share from 12% to 30%, slashing monsoon farm wastage.' }
  ];

  /* ---------------- 3. SOFT POWER, TOURISM & 2036 SPORTS ---------------- */
  const CULTURE_BASE = [
    { id: 'cu_herit', name: 'Iconic Heritage & Spiritual Circuits',   level: 64, desc: 'World-class connectivity across Kashi, Ayodhya, Hampi, Ajanta, Kaziranga & Ladakh.' },
    { id: 'cu_med',   name: 'Heal in India Medical & AYUSH Corridors',level: 62, desc: 'Streamlined medical e-visas drawing global surgical and wellness inflows.' },
    { id: 'cu_sport', name: 'Khelo India & 2036 Olympic Pipeline',    level: 54, desc: 'Sports science labs, district academies and TOPS athlete funding targeting Top-10 medals.' },
    { id: 'cu_avgc',  name: 'AVGC Gaming, Cinema & Creator Export Hub',level: 58, desc: 'Turns Indian VFX, game studios and global streaming IP into a $20B+ digital export engine.' }
  ];

  let activeV90Tab = 'cnp';

  function ensureV90State(s) {
    if (!s.v90) {
      s.v90 = {
        capf: CAPF_BASE.map((x) => ({ ...x })),
        agri: AGRI_BASE.map((x) => ({ ...x })),
        culture: CULTURE_BASE.map((x) => ({ ...x })),
        inboundTouristsM: 11.4,
        olympicProjection: 12,
        peakCnp: 560
      };
    }
    return s.v90;
  }

  /* ---------------- COMPREHENSIVE NATIONAL POWER MATH ------------------- */
  function computeCNP(s, B) {
    const e = s.economy;
    const v = ensureV90State(s);

    const econScore = clamp(32 + (e.gdp - 3.5) * 6.8 + (e.gdpGrowth - 5.0) * 3.8 + (e.forex - 450) * 0.03 - Math.max(0, e.debt - 82) * 0.6, 15, 100);
    const milScore  = clamp(B.getSecurityIndex(s) * 0.72 + s.defence.indigenousRatio * 0.28, 15, 100);

    const dpiAvg = s.v80 && s.v80.dpi ? s.v80.dpi.reduce((a, d) => a + d.level, 0) / s.v80.dpi.length : 60;
    const rdBoost = s.v85 && s.v85.rnd ? (s.v85.rnd.rdPctGdp - 0.65) * 18 : 0;
    const techDone = s.v25 && s.v25.tech ? s.v25.tech.filter((t) => t.status === 'done').length : 0;
    const techScore = clamp(dpiAvg * 0.55 + s.home.cyber * 0.25 + techDone * 2.1 + rdBoost, 15, 100);

    const diploScore = clamp(s.diplomacy.influence * 0.62 + s.diplomacy.autonomy * 0.38, 15, 100);

    const capfAvg = v.capf.reduce((a, c) => a + c.level, 0) / v.capf.length;
    const stabScore = clamp(s.home.stability * 0.45 + s.parliament.coalitionStability * 0.25 + capfAvg * 0.30, 15, 100);

    const hdi = s.v45 && s.v45.society ? s.v45.society.hdi : 0.672;
    const clean = s.realismV22 ? s.realismV22.cleanEnergyPct : 44;
    const humanScore = clamp((hdi - 0.50) * 210 + clean * 0.42, 15, 100);

    const axes = [
      { label: 'ECONOMY',   val: Math.round(econScore) },
      { label: 'MILITARY',  val: Math.round(milScore) },
      { label: 'TECH / AI', val: Math.round(techScore) },
      { label: 'DIPLOMACY', val: Math.round(diploScore) },
      { label: 'STABILITY', val: Math.round(stabScore) },
      { label: 'HDI / GREEN', val: Math.round(humanScore) }
    ];

    const totalCnp = Math.round((axes.reduce((a, x) => a + x.val, 0) / 6) * 10);
    if (totalCnp > v.peakCnp) v.peakCnp = totalCnp;

    // Slowly drifting global peers over months so India can genuinely overtake them
    const yr = s.month / 12;
    const peers = [
      { name: 'United States',    score: Math.round(845 + yr * 2.5), isIndia: false },
      { name: 'China',            score: Math.round(795 + yr * 2.2), isIndia: false },
      { name: 'European Union',   score: Math.round(690 + yr * 1.0), isIndia: false },
      { name: 'Republic of India',score: totalCnp,                   isIndia: true  },
      { name: 'Japan',            score: Math.round(615 + yr * 0.6), isIndia: false },
      { name: 'Russia',           score: Math.round(575 + yr * 0.4), isIndia: false }
    ].sort((a, b) => b.score - a.score);

    const rank = peers.findIndex((p) => p.isIndia) + 1;
    return { axes, totalCnp, peers, rank };
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV90State(s);

    // 1. CAPF Internal Security Passive Dividend
    const avgCapf = v.capf.reduce((a, c) => a + c.level, 0) / v.capf.length;
    if (avgCapf >= 80) {
      s.home.stability = clamp(s.home.stability + 0.35, 10, 100);
      s.home.cyber = clamp(s.home.cyber + 0.25, 15, 100);
    } else if (s.budget.internal < 8) {
      v.capf.forEach((c) => { c.level = clamp(c.level - 0.3, 30, 100); });
    }

    // 2. Agri-Tech & Dairy 2.0 Passive Food-CPI & Forex Cushion
    const avgAgri = v.agri.reduce((a, x) => a + x.level, 0) / v.agri.length;
    if (avgAgri >= 72) {
      s.economy.inflation = clamp(s.economy.inflation - 0.06, 1.2, 16.5);
      s.economy.forex = clamp(s.economy.forex + 0.9, 140, 1400);
      s.demographics.rural = clamp(s.demographics.rural + 0.2, 5, 95);
    }

    // 3. Soft Power, Tourism & 2036 Sports Passive FX & Influence
    const avgCult = v.culture.reduce((a, x) => a + x.level, 0) / v.culture.length;
    v.inboundTouristsM = Number(clamp(10.5 + (avgCult - 55) * 0.48 + (s.diplomacy.influence - 60) * 0.14, 7.0, 48.0).toFixed(1));
    const sportObj = v.culture.find((x) => x.id === 'cu_sport');
    v.olympicProjection = Math.round(clamp(6 + ((sportObj ? sportObj.level : 54) - 45) * 0.72, 6, 52));

    if (avgCult >= 74) {
      s.economy.forex = clamp(s.economy.forex + 1.1, 140, 1400);
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.16, 10, 100);
      s.demographics.youth = clamp(s.demographics.youth + 0.2, 5, 95);
    }

    // Update peak CNP tracking silently
    computeCNP(s, B);
  }

  /* ------------------ SVG 6-AXIS RADAR CHART RENDERER ------------------- */
  function buildRadarSvg(axes) {
    const cx = 190, cy = 148, R = 98;
    const rings = [0.25, 0.5, 0.75, 1.0];

    const ptAt = (i, frac) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / axes.length;
      return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
    };

    const gridPolys = rings.map((r) => {
      const pts = axes.map((_, i) => ptAt(i, r).map((n) => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.2)" stroke-width="1" />`;
    }).join('');

    const spokes = axes.map((ax, i) => {
      const [x, y] = ptAt(i, 1);
      const [lx, ly] = ptAt(i, 1.24);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9.5" font-weight="700">${ax.label} (${ax.val})</text>
      `;
    }).join('');

    const dataPts = axes.map((ax, i) => ptAt(i, clamp(ax.val / 100, 0.1, 1)).map((n) => n.toFixed(1)).join(',')).join(' ');
    const dots = axes.map((ax, i) => {
      const [x, y] = ptAt(i, clamp(ax.val / 100, 0.1, 1));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#f59e0b" stroke="#fff" stroke-width="1.2" />`;
    }).join('');

    return `
      <svg viewBox="0 0 380 296" role="img" aria-label="6-Axis Comprehensive National Power Radar">
        ${gridPolys}
        ${spokes}
        <polygon points="${dataPts}" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" stroke-width="2.4" />
        ${dots}
      </svg>
    `;
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV90Modal(tab = 'cnp') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV90Tab(tab);
    $('modal-v90').classList.remove('hidden');
  }

  function switchV90Tab(tab) {
    activeV90Tab = tab;
    document.querySelectorAll('#v90-tabs [data-v90-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v90Tab === tab));
    ['cnp', 'capf', 'agri', 'culture'].forEach((k) => {
      const el = $(`v90-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV90Content();
  }

  function renderV90Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV90State(s);

    if (activeV90Tab === 'cnp') renderCnp(s, v, B);
    if (activeV90Tab === 'capf') renderCapf(s, v, B);
    if (activeV90Tab === 'agri') renderAgri(s, v, B);
    if (activeV90Tab === 'culture') renderCulture(s, v, B);
  }

  function renderCnp(s, v, B) {
    const cnp = computeCNP(s, B);
    const strongest = [...cnp.axes].sort((a, b) => b.val - a.val)[0];
    const weakest = [...cnp.axes].sort((a, b) => a.val - b.val)[0];

    $('v90-cnp-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">INDIA CNP SCORE</span><span class="metric-val mono val-good">${cnp.totalCnp} / 1000</span><span class="metric-sub">Peak Record: ${v.peakCnp}</span></div>
      <div class="metric-box"><span class="metric-label">GLOBAL POWER RANK</span><span class="metric-val mono">#${cnp.rank} IN WORLD</span><span class="metric-sub">Live Peer Benchmark</span></div>
      <div class="metric-box"><span class="metric-label">STRONGEST PILLAR</span><span class="metric-val mono val-good" style="font-size:14px;">${strongest.label} (${strongest.val})</span><span class="metric-sub">Core National Edge</span></div>
      <div class="metric-box"><span class="metric-label">BOTTLENECK PILLAR</span><span class="metric-val mono val-warn" style="font-size:14px;">${weakest.label} (${weakest.val})</span><span class="metric-sub">Highest Upside Area</span></div>
    `;

    $('v90-cnp-rank-badge').textContent = `GLOBAL RANK #${cnp.rank}`;
    $('v90-radar-box').innerHTML = buildRadarSvg(cnp.axes);

    $('v90-peers-list').innerHTML = cnp.peers.map((p, idx) => `
      <div class="v90-peer-row ${p.isIndia ? 'is-india' : ''}">
        <div class="meter-row">
          <strong>#${idx + 1} · ${B.esc(p.name)}</strong>
          <span class="mono">${p.score} / 1000</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${p.isIndia ? 'fill-saffron' : 'fill-blue'}" style="width:${clamp(p.score / 10, 10, 100)}%"></div>
        </div>
      </div>
    `).join('');
  }

  function renderCapf(s, v, B) {
    const avg = Math.round(v.capf.reduce((a, c) => a + c.level, 0) / v.capf.length);
    const eliteN = v.capf.filter((c) => c.level >= 85).length;
    $('v90-capf-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AVG CAPF READINESS</span><span class="metric-val mono ${avg >= 80 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 80 ? 'Passive Stability/Cyber Shield ACTIVE' : 'Reach 80%+ for Passive Bonus'}</span></div>
      <div class="metric-box"><span class="metric-label">ELITE MODERNIZED WINGS</span><span class="metric-val mono val-good">${eliteN} / 6</span><span class="metric-sub">85%+ Force Standard</span></div>
      <div class="metric-box"><span class="metric-label">DOMESTIC STABILITY</span><span class="metric-val mono">${Math.round(s.home.stability)}%</span><span class="metric-sub">Home Affairs Budget: ${s.budget.internal}%</span></div>
    `;

    $('v90-capf-grid').innerHTML = v.capf.map((c) => {
      const cd = s.actionCooldowns['capf_' + c.id] || 0;
      const lvl = Math.round(c.level);
      const isMax = lvl >= 98;
      return `
        <div class="v90-card ${lvl >= 85 ? 'elite' : ''}">
          <div class="item-top-row">
            <span class="badge badge-neutral mono">${B.esc(c.role)}</span>
            <span class="badge mono ${lvl >= 85 ? 'badge-emerald' : 'badge-saffron'}">${lvl}%</span>
          </div>
          <strong style="font-size:13px;color:#f8f2e4;">${B.esc(c.name)}</strong>
          <p class="small-muted">${B.esc(c.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 85 ? 'fill-emerald' : 'fill-saffron'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-capf="${c.id}" ${isMax || cd > 0 ? 'disabled' : ''}>
            ${isMax ? 'APEX MODERNIZED ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'MODERNIZE (+10% / +0.12% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v90-capf-grid').querySelectorAll('[data-up-capf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = v.capf.find((x) => x.id === btn.dataset.upCapf);
        if (!c) return;
        c.level = clamp(c.level + 10, 30, 100);
        s.economy.deficit += 0.12;
        s.home.stability += 2.5;
        if (c.id === 'capf_bsf') s.defence.sectors.western_border.readiness += 3;
        if (c.id === 'capf_itbp') s.defence.sectors.northern_border.readiness += 3;
        if (c.id === 'capf_i4c') s.home.cyber += 4;
        if (c.id === 'capf_cisf') s.demographics.urban += 2;
        s.actionCooldowns['capf_' + c.id] = 3;
        B.clampAllState();
        B.addTicker(s, `MHA MODERNIZATION: Upgraded ${c.name} to ${Math.round(c.level)}% readiness.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCapf(s, v, B);
      });
    });
  }

  function renderAgri(s, v, B) {
    const avg = Math.round(v.agri.reduce((a, x) => a + x.level, 0) / v.agri.length);
    const metN = v.agri.filter((x) => x.level >= x.target).length;
    $('v90-agri-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">AGRI SELF-SUFFICIENCY</span><span class="metric-val mono ${avg >= 72 ? 'val-good' : 'val-warn'}">${avg}%</span><span class="metric-sub">${avg >= 72 ? 'Food CPI & Forex Shield ACTIVE' : 'Reach 72%+ for Monthly Cushion'}</span></div>
      <div class="metric-box"><span class="metric-label">MISSIONS AT TARGET</span><span class="metric-val mono val-good">${metN} / 4</span><span class="metric-sub">Edible Oils · Pulses · Dairy · Tech</span></div>
      <div class="metric-box"><span class="metric-label">CPI / RURAL APPROVAL</span><span class="metric-val mono">${s.economy.inflation.toFixed(1)}% · ${Math.round(s.demographics.rural)}%</span><span class="metric-sub">Direct Household Impact</span></div>
    `;

    $('v90-agri-grid').innerHTML = v.agri.map((a) => {
      const cd = s.actionCooldowns['ag_' + a.id] || 0;
      const lvl = Math.round(a.level);
      const met = lvl >= a.target;
      return `
        <div class="v90-card ${met ? 'elite' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(a.name)}</strong>
            <span class="badge mono ${met ? 'badge-emerald' : 'badge-saffron'}">${lvl}% / ${a.target}%</span>
          </div>
          <p class="small-muted">${B.esc(a.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${met ? 'fill-emerald' : 'fill-blue'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-agri="${a.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'SELF-SUFFICIENT ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'FUND MISSION (+11% / +0.14% DEF)'}
          </button>
        </div>
      `;
    }).join('');

    $('v90-agri-grid').querySelectorAll('[data-up-agri]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const a = v.agri.find((x) => x.id === btn.dataset.upAgri);
        if (!a) return;
        a.level = clamp(a.level + 11, 20, 100);
        s.economy.deficit += 0.14;
        s.economy.inflation -= 0.18;
        s.demographics.rural += 3;
        if (a.id === 'ag_oil') s.economy.forex += 6;
        if (a.id === 'ag_food') s.economy.gdpGrowth += 0.08;
        s.actionCooldowns['ag_' + a.id] = 3;
        B.clampAllState();
        B.addTicker(s, `AGRI-TECH 2.0: Scaled "${a.name}" to ${Math.round(a.level)}% capacity.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderAgri(s, v, B);
      });
    });
  }

  function renderCulture(s, v, B) {
    const avg = Math.round(v.culture.reduce((a, x) => a + x.level, 0) / v.culture.length);
    $('v90-cult-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">SOFT POWER &amp; CULTURE</span><span class="metric-val mono ${avg >= 74 ? 'val-good' : 'val-warn'}">${avg} / 100</span><span class="metric-sub">${avg >= 74 ? '+$1.1B/mo Tourism FX ACTIVE' : 'Reach 74+ for Monthly FX'}</span></div>
      <div class="metric-box"><span class="metric-label">INBOUND TOURISTS</span><span class="metric-val mono val-good">${v.inboundTouristsM}M / yr</span><span class="metric-sub">Global Visitor Arrivals</span></div>
      <div class="metric-box"><span class="metric-label">2036 OLYMPIC MEDAL PROJ</span><span class="metric-val mono">${v.olympicProjection} Medals</span><span class="metric-sub">Khelo India Pipeline</span></div>
    `;

    $('v90-cult-grid').innerHTML = v.culture.map((c) => {
      const cd = s.actionCooldowns['cu_' + c.id] || 0;
      const lvl = Math.round(c.level);
      return `
        <div class="v90-card ${lvl >= 82 ? 'elite' : ''}">
          <div class="item-top-row">
            <strong style="font-size:13.5px;color:#f8f2e4;">${B.esc(c.name)}</strong>
            <span class="badge mono ${lvl >= 82 ? 'badge-emerald' : 'badge-blue'}">${lvl}%</span>
          </div>
          <p class="small-muted">${B.esc(c.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${lvl >= 82 ? 'fill-emerald' : 'fill-saffron'}" style="width:${lvl}%"></div></div>
          <button type="button" class="btn-secondary" style="margin-top:auto;" data-up-cult="${c.id}" ${lvl >= 98 || cd > 0 ? 'disabled' : ''}>
            ${lvl >= 98 ? 'GLOBAL ICON ✓' : cd > 0 ? `COOLDOWN (${cd} MO)` : 'INVEST & PROMOTE (+10% · -4 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('v90-cult-grid').querySelectorAll('[data-up-cult]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = v.culture.find((x) => x.id === btn.dataset.upCult);
        if (!c) return;
        if (s.parliament.politicalCapital < 4) return B.showToast('Need 4 Political Capital.', 'warn');
        s.parliament.politicalCapital -= 4;
        c.level = clamp(c.level + 10, 20, 100);
        s.economy.forex += 5;
        s.diplomacy.influence += 2.5;
        if (c.id === 'cu_sport' || c.id === 'cu_avgc') s.demographics.youth += 3.5;
        if (c.id === 'cu_herit' || c.id === 'cu_med') s.demographics.urban += 2.5;
        s.actionCooldowns['cu_' + c.id] = 3;
        B.clampAllState();
        B.addTicker(s, `INCREDIBLE INDIA: Expanded "${c.name}" to ${Math.round(c.level)}%.`);
        B.AudioEngine.success();
        B.autoSave(); B.renderAll(); renderCulture(s, v, B);
      });
    });
  }

  function dockV90Button() {
    const slots = $('exec-dock-slots');
    const btn = $('btn-v90-cnp');
    if (!slots || !btn || btn.parentElement === slots) return;
    if (!btn.querySelector('.dock-key-hint')) {
      const badge = document.createElement('span');
      badge.className = 'dock-key-hint mono';
      badge.textContent = 'Q';
      btn.appendChild(badge);
    }
    slots.insertBefore(btn, slots.firstChild);
  }

  /* ------------------------- INIT & RENDER ------------------------------ */
  function onInit() {
    dockV90Button();

    if ($('btn-v90-cnp')) $('btn-v90-cnp').addEventListener('click', () => openV90Modal('cnp'));
    if ($('btn-close-v90')) $('btn-close-v90').addEventListener('click', () => $('modal-v90').classList.add('hidden'));

    document.querySelectorAll('#v90-tabs [data-v90-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV90Tab(b.dataset.v90Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key.toLowerCase() === 'q') openV90Modal('cnp');
      else if (ev.key === 'Escape' && $('modal-v90')) $('modal-v90').classList.add('hidden');
    });

    window.openRaisinaCNP = openV90Modal;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV90State(B.getState());
    if ($('modal-v90') && !$('modal-v90').classList.contains('hidden')) {
      renderV90Content();
    }
  }

  window.RaisinaFeaturesV90 = { onInit, onPassiveTick, onRender };
})();