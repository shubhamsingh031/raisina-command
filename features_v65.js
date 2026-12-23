/* ==========================================================================
   RAISINA COMMAND v6.5 — NON-BLOCKING PM INBOX, 8 MEGACITIES,
   6-THEATRE GLOBAL FLASHPOINT MONITOR & PRINTABLE EXECUTIVE DOSSIER
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ---------------- 1. 8 INDIAN MEGACITIES CATALOG ---------------------- */
  const METROS_BASE = [
    { id: 'delhi',     name: 'Delhi NCR',       region: 'North', aqi: 192, transit: 82, housing: 54, outputB: 310, winterSmog: true,  desc: 'National capital, Jewar aviation hub, Gurugram-Noida tech belt & winter AQI epicentre.' },
    { id: 'mumbai',    name: 'Mumbai MMR',      region: 'West',  aqi: 122, transit: 74, housing: 40, outputB: 345, winterSmog: false, desc: 'Financial capital, Dalal Street, RBI HQ, Navi Mumbai airport & Vadhavan logistics.' },
    { id: 'bengaluru', name: 'Bengaluru',       region: 'South', aqi: 84,  transit: 62, housing: 50, outputB: 215, winterSmog: false, desc: 'Global AI, SaaS, HAL aerospace & ISRO deep-tech nerve centre; needs rapid metro & water relief.' },
    { id: 'chennai',   name: 'Chennai',         region: 'South', aqi: 90,  transit: 72, housing: 62, outputB: 155, winterSmog: false, desc: 'Electronics, smartphone & EV manufacturing export coast with major deep ports.' },
    { id: 'hyderabad', name: 'Hyderabad',       region: 'South', aqi: 96,  transit: 75, housing: 64, outputB: 165, winterSmog: false, desc: 'Global pharma, vaccines, DRDO missile labs & booming Fortune-500 GCC hub.' },
    { id: 'kolkata',   name: 'Kolkata',         region: 'East',  aqi: 156, transit: 68, housing: 66, outputB: 145, winterSmog: true,  desc: 'Eastern maritime & freight gateway anchoring Bengal, Northeast & Bay of Bengal trade.' },
    { id: 'ahmedabad', name: 'Ahmedabad–GIFT',  region: 'West',  aqi: 132, transit: 76, housing: 68, outputB: 140, winterSmog: false, desc: 'GIFT City IFSC global finance zone, Sanand–Dholera chip corridor & bullet rail terminus.' },
    { id: 'pune',      name: 'Pune',            region: 'West',  aqi: 108, transit: 64, housing: 58, outputB: 125, winterSmog: false, desc: 'Automotive, EV batteries, defence R&D & engineering university powerhouse.' }
  ];

  /* ---------------- 2. 6 GLOBAL FLASHPOINTS ----------------------------- */
  const WORLD_FLASHPOINTS_BASE = [
    { id: 'wf_hormuz',  name: 'Strait of Hormuz & Persian Gulf', tension: 38, impact: 'Brent Crude & Gulf Remittances',   desc: '20% of global oil and half of India’s LNG transit here. High tension lifts Brent and CPI.' },
    { id: 'wf_taiwan',  name: 'Taiwan Strait & East Asia',       tension: 42, impact: 'Semicon Supply & Global Trade',    desc: 'High-end foundry chokepoint; spikes accelerate India’s Semicon 2.0 friend-shoring.' },
    { id: 'wf_redsea',  name: 'Red Sea & Suez Maritime Lane',    tension: 44, impact: 'India–EU Exports & Freight CPI',   desc: 'Disruptions force Indian container ships around Africa, raising freight costs.' },
    { id: 'wf_scs',     name: 'South China Sea & Malacca Rim',   tension: 36, impact: 'ASEAN Trade & IOR Patrols',        desc: 'Naval friction pulls Chinese task groups closer to the Andaman & Nicobar arc.' },
    { id: 'wf_eurasia', name: 'Eurasia & Sanctions Architecture',tension: 46, impact: 'Discounted Crude & RU Spares',     desc: 'Secondary sanctions fluctuations test Indian Strategic Autonomy & defence logistics.' },
    { id: 'wf_saarc',   name: 'South Asian Economic Arc',        tension: 32, impact: 'Neighbourhood Stability & Borders', desc: 'Currency stress or political upheaval across immediate neighbors affects border calm.' }
  ];

  /* ---------------- 3. NON-BLOCKING INBOX DISPATCH POOL ----------------- */
  const INBOX_POOL = [
    {
      id: 'inb_chip_div', cat: 'DEEP TECH', from: 'MeitY Secretary', title: 'Global Fabless Firms Request Fast-Track Customs for Indian OSAT',
      desc: 'Three major chip designers want to shift 15% of their testing volume to Gujarat and Assam if customs clearance is cut to 24 hours.',
      choices: [
        { title: 'Approve 24-Hr Green Channel', sub: '+$10B Forex, +0.18% GDP, +4 Business', run: (s) => { s.economy.forex += 10; s.economy.gdpGrowth += 0.18; s.demographics.business += 4; } },
        { title: 'Tie Approvals to 50% Local Engineer Quota', sub: '+6 Youth, +$6B Forex, +3 Cyber', run: (s) => { s.demographics.youth += 6; s.economy.forex += 6; s.home.cyber += 3; } }
      ]
    },
    {
      id: 'inb_green_bond', cat: 'FINANCE', from: 'Finance Secretary', title: 'Oversubscribed Sovereign Green Bond Window Opens in London & Tokyo',
      desc: 'European and Japanese pension funds are bidding aggressively for 10-year Indian green infrastructure bonds at 35 bps below domestic yields.',
      choices: [
        { title: 'Issue $8B Sovereign Green Tranche', sub: '+$8B Forex, -0.35% Deficit, +3 EU/Japan', run: (s) => { s.economy.forex += 8; s.economy.deficit -= 0.35; s.diplomacy.nations.eu.relation += 3; s.diplomacy.nations.japan.relation += 3; } },
        { title: 'Route Exclusively Through GIFT City in INR', sub: '+4 Autonomy, +$5B Forex, +4 Business', run: (s) => { s.diplomacy.autonomy += 4; s.economy.forex += 5; s.demographics.business += 4; } }
      ]
    },
    {
      id: 'inb_lac_winter', cat: 'DEFENCE', from: 'Northern Army Commander', title: 'High-Altitude Modular Heated Habitat & Drone Resupply Proposal',
      desc: 'Forward brigades in Ladakh and Arunachal propose replacing 40% of diesel winter convoys with solar micro-grids and heavy cargo drones.',
      choices: [
        { title: 'Fund Full Solar + Drone Logistics Rollout', sub: '+6 Northern Ready, -5 Tension, +0.18% Def', run: (s) => { s.defence.sectors.northern_border.readiness += 6; s.defence.sectors.northern_border.tension -= 5; s.economy.deficit += 0.18; } },
        { title: 'Pilot in Eastern Ladakh First', sub: '+3 Northern Ready, +2 Indig, Minimal Cost', run: (s) => { s.defence.sectors.northern_border.readiness += 3; s.defence.indigenousRatio += 2; } }
      ]
    },
    {
      id: 'inb_urban_aqi', cat: 'ENVIRONMENT', from: 'Environment Secretary', title: 'Indo-Gangetic Airshed Compact Ready for Chief Ministers Signature',
      desc: 'Joint airshed monitoring across Punjab, Haryana, Delhi, UP, and Bihar can cut winter particulate spikes by 30% with crop-residue buybacks.',
      choices: [
        { title: 'Co-Fund 60% Crop-Residue Bio-Pellet Buyback', sub: '-35 Delhi/Kolkata AQI, +5 Urban, +4 Rural', run: (s) => { s.demographics.urban += 5; s.demographics.rural += 4; s.economy.deficit += 0.2; if (s.v65) s.v65.metros.forEach((m) => { if (m.winterSmog) m.aqi = clamp(m.aqi - 35, 38, 420); }); } },
        { title: 'Enforce Zero-Emission Construction & EV Mandates', sub: '-20 All Metro AQI, +3 Urban, -2 Business', run: (s) => { s.demographics.urban += 3; s.demographics.business -= 2; if (s.v65) s.v65.metros.forEach((m) => { m.aqi = clamp(m.aqi - 20, 38, 420); }); } }
      ]
    },
    {
      id: 'inb_upi_gulf', cat: 'DIPLOMACY', from: 'Foreign Secretary', title: 'UAE, Saudi & Singapore Banks Seek Direct UPI Merchant Clearing',
      desc: 'Direct retail UPI links across Gulf and ASEAN malls would slash diaspora remittance fees and expand Rupee settlement.',
      choices: [
        { title: 'Sign Fast-Track NPCI Cross-Border Pact', sub: '+$12B Forex, +6 Gulf/ASEAN, +4 Influence', run: (s) => { s.economy.forex += 12; s.diplomacy.nations.gulf.relation += 6; s.diplomacy.nations.asean.relation += 6; s.diplomacy.influence += 4; } },
        { title: 'Pair with Sovereign Cyber-Fraud Sharing Protocol', sub: '+6 Cyber, +$7B Forex, +4 Gulf', run: (s) => { s.home.cyber += 6; s.economy.forex += 7; s.diplomacy.nations.gulf.relation += 4; } }
      ]
    },
    {
      id: 'inb_rail_freight', cat: 'INFRASTRUCTURE', from: 'Railway Board', title: 'Private Container Operators Bid for Dedicated Freight Slots',
      desc: 'Opening night-time electric freight slots to private logistics fleets could cut industrial cement and steel transport costs by 18%.',
      choices: [
        { title: 'Open Competitive Freight Slots Immediately', sub: '+0.22% GDP, -0.25% CPI, +5 Business', run: (s) => { s.economy.gdpGrowth += 0.22; s.economy.inflation -= 0.25; s.demographics.business += 5; } },
        { title: 'Reserve 40% Slots for Kisan Cold-Chain Express', sub: '+5 Rural, -0.35% CPI, +2 Urban', run: (s) => { s.demographics.rural += 5; s.economy.inflation -= 0.35; s.demographics.urban += 2; } }
      ]
    },
    {
      id: 'inb_navy_escort', cat: 'MARITIME', from: 'Chief of Naval Staff', title: 'Indian Merchant Lines Request Extended Arabian Sea Destroyer Escorts',
      desc: 'Maritime insurers offer a 25% premium rebate on Indian-bound energy cargoes if Navy destroyers maintain permanent corridor patrols.',
      choices: [
        { title: 'Authorize Permanent Operation Sankalp-II Escorts', sub: '+6 IOR Ready, -0.2% CPI, +5 Influence', run: (s) => { s.defence.sectors.indian_ocean.readiness += 6; s.economy.inflation -= 0.2; s.diplomacy.influence += 5; s.economy.deficit += 0.12; } },
        { title: 'Deploy Long-Range MQ-9B & P-8I Air Patrols Only', sub: '+4 Navy Ready, Low Cost', run: (s) => { s.defence.branches.navy.readiness += 4; } }
      ]
    },
    {
      id: 'inb_ai_health', cat: 'HEALTH & AI', from: 'Health Secretary', title: 'IIT–AIIMS Open-Source Diagnostics Model Clears Clinical Trials',
      desc: 'An offline smartphone AI screening tool detects TB, diabetic retinopathy, and maternal risk across 150,000 rural PHCs at near-zero cost.',
      choices: [
        { title: 'Deploy Nationwide Across All Ayushman Mandirs', sub: '+6 Rural, +5 Youth, +4 Stability', run: (s) => { s.demographics.rural += 6; s.demographics.youth += 5; s.home.stability += 4; s.economy.deficit += 0.14; } },
        { title: 'Co-Export as Open-Source Global South Health Public Good', sub: '+7 Influence, +4 Rural, +3 Youth', run: (s) => { s.diplomacy.influence += 7; s.demographics.rural += 4; s.demographics.youth += 3; } }
      ]
    },
    {
      id: 'inb_coalition_lunch', cat: 'PARLIAMENT', from: 'Parliamentary Affairs Minister', title: 'Regional Alliance Floor Leaders Request Quarterly PMO Consultation',
      desc: 'Coalition MPs want formal pre-session briefings on major bills before media leaks trigger unnecessary state-level friction.',
      choices: [
        { title: 'Institutionalize Monthly NDA Coordination Council', sub: '+9 Coalition Stability, +5 Pol Cap', run: (s) => { s.parliament.coalitionStability += 9; s.parliament.politicalCapital += 5; } },
        { title: 'Keep Flexible One-on-One Chief Minister Channels', sub: '+5 Coalition, +4 Stability', run: (s) => { s.parliament.coalitionStability += 5; s.home.stability += 4; } }
      ]
    },
    {
      id: 'inb_space_insure', cat: 'ISRO / SPACE', from: 'IN-SPACe Chairman', title: 'Private Satellite Builders Ask for Sovereign Launch Risk Guarantee',
      desc: 'Indian NewSpace startups have 14 satellites ready to fly but face steep foreign orbital insurance premiums.',
      choices: [
        { title: 'Back Domestic Space Insurance Pool via GIC Re', sub: '+6 Space Ready, +5 Youth, +$6B Forex', run: (s) => { s.defence.sectors.cyber_space.readiness += 6; s.demographics.youth += 5; s.economy.forex += 6; } },
        { title: 'Bundle Rideshare Seats Free on Next PSLV/SSLV Flights', sub: '+4 Space Ready, +4 Business, +3 Influence', run: (s) => { s.defence.sectors.cyber_space.readiness += 4; s.demographics.business += 4; s.diplomacy.influence += 3; } }
      ]
    }
  ];

  /* -------------------- STATE & MODULE GLOBALS -------------------------- */
  let activeV65Tab = 'inbox';
  let selectedMetroId = 'delhi';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV65State(s) {
    if (!s.v65) {
      s.v65 = {
        inbox: [],
        inboxHistory: [],
        metros: METROS_BASE.map((m) => ({ ...m })),
        world: WORLD_FLASHPOINTS_BASE.map((w) => ({ ...w }))
      };
    }
    return s.v65;
  }

  function pushSilentInboxDispatch(s, v) {
    const B = window.RaisinaBridge;
    if (v.inbox.length >= 5) return false;
    const usedIds = new Set([...v.inbox.map((x) => x.id), ...v.inboxHistory.slice(-6)]);
    const pool = INBOX_POOL.filter((x) => !usedIds.has(x.id));
    if (!pool.length) return false;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    v.inbox.unshift({
      uid: `${pick.id}_${s.month}_${Math.floor(Math.random() * 999)}`,
      id: pick.id,
      date: B.formatDate(s.month),
      cat: pick.cat,
      from: pick.from,
      title: pick.title,
      desc: pick.desc
    });
    B.addTicker(s, `PMO INBOX: New briefing from ${pick.from} — "${pick.title}" (Press I to review anytime).`);
    return true;
  }

  /* ----------------------- MONTHLY PASSIVE TICK ------------------------- */
  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV65State(s);
    const calM = ((4 + s.month) % 12 + 12) % 12; // 0=Jan ... 11=Dec

    // 1. Silent Inbox Arrival (every ~3 months, ZERO popups, max 5 unread)
    if (s.month >= 1 && (s.month % 3 === 1 || Math.random() < 0.22) && v.inbox.length < 5) {
      pushSilentInboxDispatch(s, v);
    }

    // 2. 8 Megacities Simulation
    const isWinter = (calM >= 9 || calM <= 0); // Oct–Jan
    v.metros.forEach((m) => {
      const cleanFactor = s.realismV22 ? (s.realismV22.cleanEnergyPct - 44) * 0.45 : 0;
      const winterSpike = (m.winterSmog && isWinter) ? 14 : -4;
      const targetAqi = clamp(120 + (m.winterSmog ? 45 : 0) + winterSpike - (m.transit - 65) * 0.9 - cleanFactor, 38, 390);
      m.aqi = Math.round(clamp(m.aqi + (targetAqi - m.aqi) * 0.18 + B.rnd(-4, 4), 38, 390));

      m.transit = clamp(m.transit + (s.budget.infra - 21) * 0.08, 35, 99);
      m.housing = clamp(m.housing + (5.2 - s.economy.inflation) * 0.12 + (s.budget.health - 17) * 0.05, 25, 98);
      m.outputB = Number(clamp(m.outputB * (1 + (s.economy.gdpGrowth + (m.transit - 68) * 0.03) / 1200), 60, 1400).toFixed(1));
    });

    const avgAqi = v.metros.reduce((a, m) => a + m.aqi, 0) / v.metros.length;
    const avgTransit = v.metros.reduce((a, m) => a + m.transit, 0) / v.metros.length;
    if (avgAqi > 190) s.demographics.urban = clamp(s.demographics.urban - 0.55, 5, 95);
    if (avgTransit >= 78) s.economy.gdpGrowth = clamp(s.economy.gdpGrowth + 0.05, -1.5, 11.5);

    // 3. 6 Global Flashpoints Drift & Spillover into India
    v.world.forEach((w) => {
      const drift = B.rnd(-3.8, 4.1) + (40 - w.tension) * 0.05;
      w.tension = Math.round(clamp(w.tension + drift, 12, 92));
    });

    const hormuz = v.world.find((w) => w.id === 'wf_hormuz');
    const redsea = v.world.find((w) => w.id === 'wf_redsea');
    const taiwan = v.world.find((w) => w.id === 'wf_taiwan');
    if (hormuz && hormuz.tension >= 68 && s.v14) {
      s.v14.brent = Math.round(clamp(s.v14.brent + 2, 48, 135));
      s.economy.inflation = clamp(s.economy.inflation + 0.08, 1.2, 16.5);
    }
    if (redsea && redsea.tension >= 70) {
      s.economy.forex = clamp(s.economy.forex - 1.5, 140, 1400);
    }
    if (taiwan && taiwan.tension >= 72) {
      // Friend-shoring boost for Indian manufacturing & semicon
      s.demographics.business = clamp(s.demographics.business + 0.4, 5, 95);
    }
  }

  /* ------------------ PRINTABLE EXECUTIVE DOSSIER (.HTML) --------------- */
  function exportExecutiveDossier() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v = ensureV65State(s);
    const app = B.getApproval(s).toFixed(1);
    const sec = Math.round(B.getSecurityIndex(s));
    const dateStr = B.formatDate(s.month);
    const totalMetroOut = Math.round(v.metros.reduce((a, m) => a + m.outputB, 0));
    const achCount = s.v14 ? s.v14.unlockedAchievements.length : 0;

    const reportHtml = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><title>RAISINA COMMAND — Executive Dossier (${dateStr})</title>
<style>
  body { font-family: "Segoe UI", system-ui, sans-serif; background:#0b111a; color:#e8eef7; max-width:920px; margin:28px auto; padding:24px; line-height:1.5; }
  h1,h2 { color:#f6efe0; border-bottom:1px solid rgba(201,163,94,.4); padding-bottom:6px; }
  .grid { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin:14px 0; }
  .card { background:#111b2c; border:1px solid rgba(201,163,94,.3); border-radius:8px; padding:12px; }
  .k { font-size:11px; color:#9fb0c7; text-transform:uppercase; letter-spacing:.06em; }
  .v { font-size:20px; font-weight:800; color:#fde68a; font-family:Consolas,monospace; }
  table { width:100%; border-collapse:collapse; margin:12px 0; font-size:13px; }
  th,td { border:1px solid rgba(148,163,184,.22); padding:7px 10px; text-align:left; }
  th { background:#162338; color:#d4af63; }
  @media print { body { background:#fff; color:#111; } .card { background:#f8fafc; } .v { color:#92400e; } }
</style></head><body>
  <h1>RAISINA COMMAND — OFFICIAL PMO EXECUTIVE DOSSIER</h1>
  <p><strong>Date:</strong> ${B.esc(dateStr)} · <strong>Term:</strong> ${s.term} · <strong>Difficulty:</strong> ${B.esc(s.difficulty.toUpperCase())} · <strong>Achievements:</strong> ${achCount}/12</p>
  <div class="grid">
    <div class="card"><div class="k">Nominal GDP / Growth</div><div class="v">$${s.economy.gdp.toFixed(2)}T (${s.economy.gdpGrowth.toFixed(1)}%)</div></div>
    <div class="card"><div class="k">CPI Inflation / Deficit</div><div class="v">${s.economy.inflation.toFixed(1)}% / ${s.economy.deficit.toFixed(1)}%</div></div>
    <div class="card"><div class="k">Forex / Sovereign Debt</div><div class="v">$${Math.round(s.economy.forex)}B / ${s.economy.debt.toFixed(1)}%</div></div>
    <div class="card"><div class="k">Approval / Security / Seats</div><div class="v">${app}% · ${sec} · ${s.parliament.seats}</div></div>
  </div>
  <h2>8 Indian Megacities Economic &amp; Urban Summary (Combined Output: $${totalMetroOut}B)</h2>
  <table><thead><tr><th>Megacity</th><th>Output ($B)</th><th>AQI</th><th>Transit</th><th>Housing</th></tr></thead><tbody>
    ${v.metros.map((m) => `<tr><td>${B.esc(m.name)}</td><td>$${m.outputB}B</td><td>${m.aqi}</td><td>${Math.round(m.transit)}%</td><td>${Math.round(m.housing)}%</td></tr>`).join('')}
  </tbody></table>
  <h2>Major Term Milestones</h2>
  <ul>${s.milestones.slice(-15).reverse().map((m) => `<li><strong>[${B.esc(m.date)}]</strong> ${B.esc(m.text)}</li>`).join('')}</ul>
</body></html>`;

    const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RAISINA_EXECUTIVE_DOSSIER_${dateStr.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    B.AudioEngine.success();
    B.showToast('Exported printable Executive Dossier (.html)!', 'success');
  }

  /* ------------------ MODAL & SUBVIEW RENDERING ------------------------- */
  function openV65Modal(tab = 'inbox') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV65Tab(tab);
    $('modal-v65').classList.remove('hidden');
  }

  function switchV65Tab(tab) {
    activeV65Tab = tab;
    document.querySelectorAll('#v65-tabs [data-v65-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v65Tab === tab));
    ['inbox', 'metros', 'world'].forEach((k) => {
      const el = $(`v65-panel-${k}`);
      if (el) el.classList.toggle('hidden', k !== tab);
    });
    renderV65Content();
  }

  function renderV65Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v = ensureV65State(s);

    if (activeV65Tab === 'inbox') renderInbox(s, v, B);
    if (activeV65Tab === 'metros') renderMetros(s, v, B);
    if (activeV65Tab === 'world') renderWorld(s, v, B);
  }

  function renderInbox(s, v, B) {
    if ($('v65-inbox-badge')) $('v65-inbox-badge').textContent = `${v.inbox.length} PENDING`;
    const list = $('v65-inbox-list');
    if (!list) return;

    if (!v.inbox.length) {
      list.innerHTML = '<div class="alert-item sev-good"><span class="item-body">Inbox Clear! New Cabinet briefings arrive silently as months progress, or click "REQUEST CABINET BRIEF" above.</span></div>';
      return;
    }

    list.innerHTML = '';
    v.inbox.forEach((item) => {
      const tpl = INBOX_POOL.find((x) => x.id === item.id);
      if (!tpl) return;
      const card = document.createElement('div');
      card.className = 'inbox-dispatch-card';
      card.innerHTML = `
        <div class="item-top-row">
          <div>
            <span class="badge badge-saffron mono">${B.esc(item.cat)}</span>
            <span class="small-muted mono" style="margin-left:6px;">FROM: ${B.esc(item.from)} · ${B.esc(item.date)}</span>
          </div>
          <button type="button" class="btn-ghost" style="padding:3px 7px;font-size:10px;" data-dismiss-inb="${item.uid}">DEFER ✕</button>
        </div>
        <strong style="font-size:14px;color:#f8f2e4;">${B.esc(item.title)}</strong>
        <p class="small-muted">${B.esc(item.desc)}</p>
        <div class="inbox-choices-row">
          ${tpl.choices.map((c, idx) => `
            <button type="button" class="inbox-choice-btn" data-pick-inb="${item.uid}:${idx}">
              <strong style="font-size:12px;">${B.esc(c.title)}</strong>
              <span class="small-muted mono" style="font-size:10.5px;">${B.esc(c.sub)}</span>
            </button>
          `).join('')}
        </div>
      `;

      card.querySelector('[data-dismiss-inb]').addEventListener('click', () => {
        v.inbox = v.inbox.filter((x) => x.uid !== item.uid);
        B.AudioEngine.click();
        updateInboxButtonBadge(v);
        renderInbox(s, v, B);
      });

      card.querySelectorAll('[data-pick-inb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [, idxStr] = btn.dataset.pickInb.split(':');
          const choice = tpl.choices[Number(idxStr)];
          if (!choice) return;
          choice.run(s);
          v.inbox = v.inbox.filter((x) => x.uid !== item.uid);
          v.inboxHistory.push(item.id);
          B.clampAllState();
          B.addMemo(s, item.from, `PMO Directive executed on "${item.title}": ${choice.title}.`);
          B.addTicker(s, `INBOX DECISION: ${choice.title} (${item.title}).`);
          B.AudioEngine.success();
          B.autoSave();
          B.renderAll();
          renderInbox(s, v, B);
        });
      });

      list.appendChild(card);
    });
  }

  function renderMetros(s, v, B) {
    const totalOut = Math.round(v.metros.reduce((a, m) => a + m.outputB, 0));
    const avgAqi = Math.round(v.metros.reduce((a, m) => a + m.aqi, 0) / v.metros.length);
    const avgTrans = Math.round(v.metros.reduce((a, m) => a + m.transit, 0) / v.metros.length);

    $('v65-metros-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">8-METRO COMBINED OUTPUT</span><span class="metric-val mono val-good">$${totalOut}B</span><span class="metric-sub">Urban Economic Engines</span></div>
      <div class="metric-box"><span class="metric-label">AVG METRO AQI</span><span class="metric-val mono ${avgAqi <= 110 ? 'val-good' : avgAqi >= 175 ? 'val-danger' : 'val-warn'}">${avgAqi}</span><span class="metric-sub">Lower = Cleaner Air</span></div>
      <div class="metric-box"><span class="metric-label">AVG TRANSIT INDEX</span><span class="metric-val mono">${avgTrans}%</span><span class="metric-sub">Metro, RRTS &amp; EV Buses</span></div>
    `;

    $('v65-metros-grid').innerHTML = v.metros.map((m) => {
      const aqiCls = m.aqi >= 175 ? 'aqi-bad' : m.aqi >= 115 ? 'aqi-mid' : 'aqi-ok';
      return `
        <button type="button" class="metro-tile ${aqiCls} ${selectedMetroId === m.id ? 'selected' : ''}" data-pick-metro="${m.id}">
          <div class="item-top-row">
            <strong style="font-size:12.5px;">${B.esc(m.name)}</strong>
            <span class="badge mono ${m.aqi >= 175 ? 'badge-crimson' : m.aqi >= 115 ? 'badge-saffron' : 'badge-emerald'}">AQI ${m.aqi}</span>
          </div>
          <div class="nation-meta">
            <span>$${m.outputB}B GSDP</span>
            <span>Transit ${Math.round(m.transit)}%</span>
          </div>
        </button>
      `;
    }).join('');

    $('v65-metros-grid').querySelectorAll('[data-pick-metro]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedMetroId = b.dataset.pickMetro;
        B.AudioEngine.click();
        renderMetros(s, v, B);
      });
    });

    const cur = v.metros.find((x) => x.id === selectedMetroId) || v.metros[0];
    $('md-name').textContent = cur.name;
    const ab = $('md-aqi-badge');
    ab.textContent = `AQI ${cur.aqi}`;
    ab.className = `badge mono ${cur.aqi >= 175 ? 'badge-crimson' : cur.aqi >= 115 ? 'badge-saffron' : 'badge-emerald'}`;
    $('md-meta').textContent = `${cur.region} Zone · Economic Output: $${cur.outputB}B / yr`;
    $('md-desc').textContent = cur.desc;
    $('md-meters').innerHTML = `
      <div class="meter-row"><span>Metro &amp; Urban Transit</span><span class="mono">${Math.round(cur.transit)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-blue" style="width:${Math.round(cur.transit)}%"></div></div>
      <div class="meter-row"><span>Housing Affordability</span><span class="mono">${Math.round(cur.housing)}%</span></div>
      <div class="progress-track"><div class="progress-fill fill-emerald" style="width:${Math.round(cur.housing)}%"></div></div>
    `;

    const cdKey = `metro_${cur.id}`;
    const cd = s.actionCooldowns[cdKey] || 0;
    const actions = [
      { id: 'aqi', title: 'Clean Air & Electric Bus Shield', sub: 'AQI -32, +3 Urban · Deficit +0.14%', run: () => { cur.aqi = clamp(cur.aqi - 32, 38, 390); s.demographics.urban += 3; s.economy.deficit += 0.14; } },
      { id: 'transit', title: 'Metro Rail & RRTS Phase Expansion', sub: '+9 Transit, +$8B Output, +0.1% GDP · Deficit +0.18%', run: () => { cur.transit = clamp(cur.transit + 9, 35, 99); cur.outputB = Number((cur.outputB + 8).toFixed(1)); s.economy.gdpGrowth += 0.1; s.economy.deficit += 0.18; } },
      { id: 'housing', title: 'Urban Housing & Slum Redevelopment', sub: '+10 Housing, +3 Urban, +2 Stability · -4 PC', pc: 4, run: () => { cur.housing = clamp(cur.housing + 10, 25, 98); s.demographics.urban += 3; s.home.stability += 2; } },
      { id: 'hub', title: 'Global FinTech & GCC Deregulation', sub: '+$12B Output, +4 Business, +$5B Forex · -4 PC', pc: 4, run: () => { cur.outputB = Number((cur.outputB + 12).toFixed(1)); s.demographics.business += 4; s.economy.forex += 5; } }
    ];

    $('md-actions').innerHTML = actions.map((a) => `
      <button type="button" class="diplo-btn" data-metro-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
        <span class="diplo-btn-title"><span>${B.esc(a.title)}</span><span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : (a.pc ? `-${a.pc} PC` : 'CAPEX')}</span></span>
        <span class="diplo-btn-sub">${B.esc(a.sub)}</span>
      </button>
    `).join('');

    $('md-actions').querySelectorAll('[data-metro-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = actions.find((x) => x.id === btn.dataset.metroAct);
        if (!act) return;
        if (act.pc && s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        if (act.pc) s.parliament.politicalCapital -= act.pc;
        act.run();
        s.actionCooldowns[cdKey] = 3;
        B.clampAllState();
        B.addTicker(s, `URBAN MISSION: "${act.title}" launched in ${cur.name}.`);
        B.AudioEngine.success();
        B.renderAll();
        renderMetros(s, v, B);
      });
    });
  }

  function renderWorld(s, v, B) {
    const avgHeat = Math.round(v.world.reduce((a, w) => a + w.tension, 0) / v.world.length);
    const hotCount = v.world.filter((w) => w.tension >= 65).length;
    $('v65-world-strip').innerHTML = `
      <div class="metric-box"><span class="metric-label">GLOBAL RISK INDEX</span><span class="metric-val mono ${avgHeat >= 58 ? 'val-danger' : avgHeat >= 42 ? 'val-warn' : 'val-good'}">${avgHeat} / 100</span><span class="metric-sub">External Geopolitical Heat</span></div>
      <div class="metric-box"><span class="metric-label">ACTIVE WORLD CRISES</span><span class="metric-val mono">${hotCount} / 6</span><span class="metric-sub">Spillover Threshold &ge; 65%</span></div>
      <div class="metric-box"><span class="metric-label">STRATEGIC AUTONOMY</span><span class="metric-val mono val-good">${Math.round(s.diplomacy.autonomy)} / 100</span><span class="metric-sub">Diplomatic Insulation</span></div>
    `;

    $('v65-world-grid').innerHTML = v.world.map((w) => {
      const cd = s.actionCooldowns['wf_' + w.id] || 0;
      const cls = w.tension >= 65 ? 'hot' : w.tension >= 45 ? 'warm' : '';
      return `
        <div class="world-flash-card ${cls}">
          <div class="item-top-row">
            <strong style="font-size:13px;color:#f8f2e4;">${B.esc(w.name)}</strong>
            <span class="badge mono ${w.tension >= 65 ? 'badge-crimson' : w.tension >= 45 ? 'badge-saffron' : 'badge-emerald'}">HEAT ${w.tension}%</span>
          </div>
          <span class="small-muted"><strong>India Exposure:</strong> ${B.esc(w.impact)}</span>
          <p class="small-muted">${B.esc(w.desc)}</p>
          <div class="progress-track"><div class="progress-fill ${w.tension >= 65 ? 'fill-crimson' : w.tension >= 45 ? 'fill-saffron' : 'fill-emerald'}" style="width:${w.tension}%"></div></div>
          <div class="corp-actions-row">
            <button type="button" class="btn-secondary" data-wf-act="${w.id}:mediate" ${cd > 0 ? 'disabled' : ''}>${cd > 0 ? `${cd}M` : 'PEACE MEDIATION (-5 PC)'}</button>
            <button type="button" class="btn-ghost" data-wf-act="${w.id}:hedge" ${cd > 0 ? 'disabled' : ''}>HEDGE &amp; ESCORT (+$4B / -HEAT)</button>
          </div>
        </div>
      `;
    }).join('');

    $('v65-world-grid').querySelectorAll('[data-wf-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [wid, kind] = btn.dataset.wfAct.split(':');
        const w = v.world.find((x) => x.id === wid);
        if (!w) return;
        if (kind === 'mediate') {
          if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
          s.parliament.politicalCapital -= 5;
          w.tension = Math.round(clamp(w.tension - 18, 12, 92));
          s.diplomacy.influence += 4;
          s.diplomacy.autonomy += 3;
          B.addTicker(s, `VISHWAMITRA DIPLOMACY: New Delhi brokers de-escalation talks on ${w.name}.`);
          B.AudioEngine.memo();
        } else {
          w.tension = Math.round(clamp(w.tension - 10, 12, 92));
          s.economy.forex += 4;
          s.defence.sectors.indian_ocean.readiness += 2;
          s.economy.deficit += 0.1;
          B.AudioEngine.click();
        }
        s.actionCooldowns['wf_' + wid] = 4;
        B.clampAllState(); B.renderAll(); renderWorld(s, v, B);
      });
    });
  }

  function updateInboxButtonBadge(v) {
    const btn = $('btn-v65-inbox');
    if (!btn) return;
    const n = v.inbox.length;
    btn.classList.toggle('btn-inbox-alert', n > 0);
    const keyHint = btn.querySelector('.dock-key-hint');
    btn.childNodes[0].textContent = `📥 INBOX (${n}) `;
    if (keyHint && !btn.contains(keyHint)) btn.appendChild(keyHint);
  }

  function dockV65Buttons() {
    const slots = $('exec-dock-slots');
    if (!slots) return;
    [['btn-v65-inbox', 'I'], ['btn-v65-metros', 'L']].forEach(([id, key]) => {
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
    dockV65Buttons();

    if ($('btn-v65-inbox')) $('btn-v65-inbox').addEventListener('click', () => openV65Modal('inbox'));
    if ($('btn-v65-metros')) $('btn-v65-metros').addEventListener('click', () => openV65Modal('metros'));
    if ($('btn-close-v65')) $('btn-close-v65').addEventListener('click', () => $('modal-v65').classList.add('hidden'));
    if ($('btn-v65-dossier')) $('btn-v65-dossier').addEventListener('click', exportExecutiveDossier);

    if ($('btn-v65-pull-brief')) {
      $('btn-v65-pull-brief').addEventListener('click', () => {
        const s = B.getState(); const v = ensureV65State(s);
        if (pushSilentInboxDispatch(s, v)) {
          B.AudioEngine.memo();
          updateInboxButtonBadge(v);
          renderInbox(s, v, B);
        } else {
          B.showToast('Inbox is full (max 5 pending) — resolve a briefing first.', 'warn');
        }
      });
    }

    document.querySelectorAll('#v65-tabs [data-v65-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV65Tab(b.dataset.v65Tab));
    });

    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const k = ev.key.toLowerCase();
      if (k === 'i') openV65Modal('inbox');
      else if (k === 'l') openV65Modal('metros');
      else if (ev.key === 'Escape' && $('modal-v65')) $('modal-v65').classList.add('hidden');
    });

    window.openRaisinaInbox = () => openV65Modal('inbox');
    window.openRaisinaMetros = () => openV65Modal('metros');
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const v = ensureV65State(B.getState());
    updateInboxButtonBadge(v);
    if ($('modal-v65') && !$('modal-v65').classList.contains('hidden')) {
      renderV65Content();
    }
  }

  window.RaisinaFeaturesV65 = { onInit, onPassiveTick, onRender };
})();