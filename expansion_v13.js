/* ==========================================================================
   RAISINA COMMAND v1.3 — OPPOSITION AI, MEDIA WAR ROOM, R&AW/IB & TACTICAL OPS
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const MEDIA_ACTIONS = [
    {
      id: 'white_paper', name: 'Economic White Paper', pc: 6, cd: 4,
      desc: 'Release audited macro data to blunt opposition inflation & jobs attacks.',
      run: (s, ops) => { ops.media = clamp(ops.media + 9, 10, 95); ops.oppMomentum = clamp(ops.oppMomentum - 10, 5, 95); s.demographics.business += 3; }
    },
    {
      id: 'townhall', name: 'PM Prime-Time Townhall', pc: 8, cd: 4,
      desc: 'Live Q&A with students, farmers, and entrepreneurs across national networks.',
      run: (s, ops) => { ops.media = clamp(ops.media + 11, 10, 95); ops.oppMomentum = clamp(ops.oppMomentum - 7, 5, 95); s.demographics.urban += 3; s.demographics.youth += 3; }
    },
    {
      id: 'fact_cell', name: 'Rapid Fact-Check & Digital Cell', pc: 5, cd: 3,
      desc: 'Counter viral disinformation campaigns and calm social-media panic.',
      run: (s, ops) => { ops.oppMomentum = clamp(ops.oppMomentum - 12, 5, 95); s.home.stability += 3; }
    },
    {
      id: 'all_party', name: 'All-Party Consensus Briefing', pc: 7, cd: 5,
      desc: 'Brief opposition floor leaders on national security; cools floor disruptions.',
      run: (s, ops) => { ops.oppMomentum = clamp(ops.oppMomentum - 14, 5, 95); s.parliament.coalitionStability += 5; s.diplomacy.influence += 2; }
    }
  ];

  const INTEL_OPS = [
    {
      id: 'lac_sigint', agency: 'NTRO / R&AW', name: 'LAC Satellite & SIGINT Sweep', cost: 22, cd: 4, baseOdds: 0.78,
      desc: 'Map PLA forward logistics along Eastern Ladakh & Arunachal to preempt friction.',
      tags: ['Northern Tension -12', 'Northern Ready +6'],
      onWin: (s) => { s.defence.sectors.northern_border.tension -= 12; s.defence.sectors.northern_border.readiness += 6; },
      onFail: (s) => { s.defence.sectors.northern_border.tension += 6; s.diplomacy.nations.china.relation -= 5; }
    },
    {
      id: 'ib_disrupt', agency: 'IB / NIA', name: 'Counter-Terror Deep Disruption', cost: 20, cd: 4, baseOdds: 0.80,
      desc: 'Dismantle cross-border drone & sleeper finance rings before they strike.',
      tags: ['Western Tension -12', 'Stability +6'],
      onWin: (s) => { s.defence.sectors.western_border.tension -= 12; s.defence.sectors.western_border.readiness += 5; s.home.stability += 6; },
      onFail: (s) => { s.home.stability -= 4; }
    },
    {
      id: 'econ_counter', agency: 'CERT-In / NTRO', name: 'Industrial Counter-Espionage Shield', cost: 18, cd: 5, baseOdds: 0.82,
      desc: 'Purge foreign intrusion attempts targeting semiconductor fabs, UPI, and pharma IP.',
      tags: ['Cyber +8', 'Forex +$10B', 'Business +4'],
      onWin: (s) => { s.home.cyber += 8; s.economy.forex += 10; s.demographics.business += 4; },
      onFail: (s) => { s.home.cyber -= 3; }
    },
    {
      id: 'track_two', agency: 'R&AW / NSA', name: 'Back-Channel Track-II Diplomacy', cost: 25, cd: 5, baseOdds: 0.75,
      desc: 'Quiet envoy talks that improve ties with rivals WITHOUT triggering great-power friction.',
      tags: ['China +10', 'US +5', 'Autonomy +5'],
      onWin: (s) => { s.diplomacy.nations.china.relation += 10; s.diplomacy.nations.us.relation += 5; s.diplomacy.autonomy += 5; },
      onFail: (s) => { s.diplomacy.influence -= 3; }
    }
  ];

  const TACTICAL_EXERCISES = [
    {
      id: 'op_himalaya', name: 'Op. Himalayan Shield (LAC)', sector: 'northern_border', cd: 6,
      desc: 'High-altitude joint Army-IAF readiness drill testing rapid mountain deployment.',
      doctrines: [
        { title: 'Integrated Mountain Strike Posture', desc: 'Maximum deterrence signal with forward airlifts and BrahMos batteries.', hints: ['Northern Ready +9', 'China Rel -6', 'Deficit +0.2%'], apply: (s) => { s.defence.sectors.northern_border.readiness += 9; s.defence.sectors.northern_border.tension -= 6; s.diplomacy.nations.china.relation -= 6; s.economy.deficit += 0.2; } },
        { title: 'All-Weather Logistics & Drone Mesh', desc: 'Focus on winter sustainment, ISR drones, and low-escalation resilience.', hints: ['Army Ready +5', 'Tension -9', 'Low Diplomatic Cost'], apply: (s) => { s.defence.branches.army.readiness += 5; s.defence.sectors.northern_border.readiness += 5; s.defence.sectors.northern_border.tension -= 9; } },
        { title: 'Joint Observer Confidence Drill', desc: 'Invite friendly ASEAN/Japan attachés to project calm regional deterrence.', hints: ['Influence +5', 'Japan/ASEAN +5', 'Ready +4'], apply: (s) => { s.diplomacy.influence += 5; s.diplomacy.nations.japan.relation += 5; s.diplomacy.nations.asean.relation += 5; s.defence.sectors.northern_border.readiness += 4; } }
      ]
    },
    {
      id: 'op_sagar', name: 'Op. Sagar Kavach (IOR)', sector: 'indian_ocean', cd: 6,
      desc: 'Dual-carrier maritime dominance and anti-submarine exercise across the Indian Ocean.',
      doctrines: [
        { title: 'Malacca Chokepoint Sea-Denial Drill', desc: 'Assert decisive control over Eastern Indian Ocean trade corridors.', hints: ['IOR Ready +10', 'Navy +6', 'China Rel -5'], apply: (s) => { s.defence.sectors.indian_ocean.readiness += 10; s.defence.branches.navy.readiness += 6; s.diplomacy.nations.china.relation -= 5; } },
        { title: 'Multilateral Quad + Gulf Maritime Patrol', desc: 'Build deep interoperability across energy shipping lanes.', hints: ['US/Japan/Gulf +6', 'Influence +5', 'IOR Tension -7'], apply: (s) => { s.diplomacy.nations.us.relation += 6; s.diplomacy.nations.japan.relation += 6; s.diplomacy.nations.gulf.relation += 6; s.diplomacy.influence += 5; s.defence.sectors.indian_ocean.tension -= 7; } },
        { title: 'Coastal Security & Humanitarian Readiness', desc: 'Test amphibious disaster relief and coastal radar integration.', hints: ['Disaster Prep +8', 'Navy +4', 'South Asia +5'], apply: (s) => { s.home.disaster += 8; s.defence.branches.navy.readiness += 4; s.diplomacy.nations.south_asia.relation += 5; } }
      ]
    },
    {
      id: 'op_cyber_vajra', name: 'Op. Cyber Vajra (Grid & Space)', sector: 'cyber_space', cd: 6,
      desc: 'Red-team stress test of UPI payment rails, power grids, and ISRO NavIC satellites.',
      doctrines: [
        { title: 'Full Red-Team Zero-Trust Stress Test', desc: 'Aggressive live penetration drill across banking and telecom networks.', hints: ['Cyber +10', 'Space Ready +8', 'Business -2'], apply: (s) => { s.home.cyber += 10; s.defence.sectors.cyber_space.readiness += 8; s.demographics.business -= 2; } },
        { title: 'Private Fintech & IIT Hackathon Shield', desc: 'Partner with startups and researchers for rapid bug-bounty hardening.', hints: ['Cyber +7', 'Youth +6', 'Business +4'], apply: (s) => { s.home.cyber += 7; s.demographics.youth += 6; s.demographics.business += 4; } },
        { title: 'Sovereign Orbital Backup Activation', desc: 'Validate backup military comms and resilient satellite switching.', hints: ['Space Ready +11', 'Influence +3', 'Deficit +0.15%'], apply: (s) => { s.defence.sectors.cyber_space.readiness += 11; s.diplomacy.influence += 3; s.economy.deficit += 0.15; } }
      ]
    }
  ];

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureOpsState(s) {
    if (!s.opsV13) {
      s.opsV13 = {
        intelPoints: 30,
        media: 56,
        oppMomentum: s.difficulty === 'crisis' ? 46 : s.difficulty === 'hard' ? 38 : 30,
        oppTarget: 'INFLATION',
        oppCampaignName: 'Parliamentary Accountability Watch',
        oppCampaignDesc: 'Opposition alliance is tracking price levels and coalition cohesion.',
        challengeCooldown: 0
      };
    }
    return s.opsV13;
  }

  function getMonthlyIntelGain(s) {
    return Math.round(clamp(3 + (s.budget.internal - 9) * 0.4 + (s.budget.defence - 16) * 0.2 + (s.home.cyber - 60) * 0.08, 2, 12));
  }

  function evaluateOppositionAI(s, ops) {
    const B = window.RaisinaBridge;
    const issues = [
      { key: 'INFLATION', score: (s.economy.inflation - 4.4) * 14, name: 'Nationwide "Mehangai Hatao" March', desc: 'Opposition rallies households against rising food, fuel, and everyday living costs.' },
      { key: 'UNEMPLOYMENT', score: (s.economy.unemployment - 6.2) * 13, name: 'Youth "Rojgar Do" Campus Agitation', desc: 'Student and youth wings target job creation metrics across metros and tier-2 towns.' },
      { key: 'BORDER', score: (s.defence.sectors.northern_border.tension - 32) * 1.1, name: 'Border Transparency & Defence Debate', desc: 'Opposition demands a special parliamentary debate on frontier deterrence and procurement.' },
      { key: 'COALITION', score: (68 - s.parliament.coalitionStability) * 1.3, name: 'Operation Alliance Outreach', desc: 'Opposition negotiators privately court discontented regional allies in Lok Sabha.' }
    ].sort((a, b) => b.score - a.score);

    const top = issues[0];
    ops.oppTarget = top.key;
    ops.oppCampaignName = top.score > 14 ? top.name : 'Routine Parliamentary Scrutiny';
    ops.oppCampaignDesc = top.score > 14 ? top.desc : 'Opposition lacks a strong national flashpoint while your metrics hold steady.';

    const app = B.getApproval(s);
    const mediaTarget = clamp(42 + (app - 48) * 0.75 + (s.economy.gdpGrowth - 6.0) * 4 - Math.max(0, s.economy.inflation - 5.8) * 5, 15, 92);
    ops.media = clamp(ops.media + (mediaTarget - ops.media) * 0.16, 12, 94);

    const pressure = clamp((top.score * 0.12) + (54 - ops.media) * 0.12 - (app - 54) * 0.08, -4.5, 6.5);
    ops.oppMomentum = clamp(ops.oppMomentum + pressure, 8, 95);

    // High opposition momentum actively erodes approval & coalition stability
    if (ops.oppMomentum >= 62) {
      s.demographics.urban = clamp(s.demographics.urban - 0.8, 5, 95);
      s.demographics.youth = clamp(s.demographics.youth - 0.7, 5, 95);
      s.parliament.coalitionStability = clamp(s.parliament.coalitionStability - 0.9, 5, 100);
    }
  }

  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const ops = ensureOpsState(s);

    ops.intelPoints = clamp(ops.intelPoints + getMonthlyIntelGain(s), 0, 100);
    if (ops.challengeCooldown > 0) ops.challengeCooldown -= 1;
    evaluateOppositionAI(s, ops);
  }

  function onEventTick() { /* NO_POPUPS_PATCH */ return false;
    const B = window.RaisinaBridge;
    if (!B) return false;
    const s = B.getState();
    const ops = ensureOpsState(s);

    // Trigger Opposition Floor Challenge when momentum surges above 74%
    if (ops.oppMomentum >= 74 && ops.challengeCooldown === 0 && s.month >= 5) {
      ops.challengeCooldown = 8;
      openOppositionChallenge(s, ops);
      return true;
    }
    return false;
  }

  function openOppositionChallenge(s, ops) {
    const B = window.RaisinaBridge;
    B.setSpeed(0);
    B.AudioEngine.crisis();

    $('ops-modal-eyebrow').textContent = `OPPOSITION OFFENSIVE · TARGET: ${ops.oppTarget}`;
    $('ops-modal-title').textContent = `Opposition Launches ${ops.oppCampaignName}`;
    $('ops-modal-desc').textContent = `With Opposition Momentum peaking at ${Math.round(ops.oppMomentum)}%, rival parties have called a nationwide protest and moved a Lok Sabha Censure Motion focusing on ${ops.oppTarget.toLowerCase()}. How does Raisina Hill respond?`;
    $('btn-close-ops-modal').classList.add('hidden');

    const choices = [
      {
        title: 'Take the Floor — Prime Minister’s Landmark Parliament Reply',
        desc: 'Use Political Capital and data to dominate prime-time coverage and rally allies.',
        hints: ['Opp Momentum -22', 'Media +10', 'Pol Cap -10'],
        apply: () => {
          s.parliament.politicalCapital = clamp(s.parliament.politicalCapital - 10, 0, 100);
          ops.oppMomentum = clamp(ops.oppMomentum - 22, 8, 95);
          ops.media = clamp(ops.media + 10, 12, 94);
          s.parliament.coalitionStability += 5;
        }
      },
      {
        title: 'Announce Targeted Relief Package Addressing Their Core Issue',
        desc: 'Steal their thunder with immediate citizen relief; costs fiscal space.',
        hints: ['Opp Momentum -26', 'Approval +5', 'Deficit +0.45%'],
        apply: () => {
          ops.oppMomentum = clamp(ops.oppMomentum - 26, 8, 95);
          s.demographics.urban += 5; s.demographics.rural += 5;
          s.economy.deficit += 0.45;
        }
      },
      {
        title: 'Weather the Debate & Hold Fiscal Discipline',
        desc: 'Avoid populist spending; absorb a short-term approval and coalition hit.',
        hints: ['Deficit Safe', 'Coalition -6', 'Opp Momentum -10'],
        apply: () => {
          ops.oppMomentum = clamp(ops.oppMomentum - 10, 8, 95);
          s.parliament.coalitionStability -= 6;
          s.demographics.urban -= 4;
        }
      }
    ];

    renderOpsModalChoices(choices, (c) => {
      c.apply();
      B.clampAllState();
      B.addTicker(s, `SANSAD SHOWDOWN: PM counters opposition "${ops.oppCampaignName}" with "${c.title}".`);
      B.AudioEngine.memo();
      B.autoSave();
      B.renderAll();
    });
  }

  function openTacticalModal(exSpec) {
    const B = window.RaisinaBridge;
    const s = B.getState();
    B.setSpeed(0);
    B.AudioEngine.click();

    $('ops-modal-eyebrow').textContent = 'INTEGRATED DEFENCE STAFF · JOINT EXERCISE';
    $('ops-modal-title').textContent = exSpec.name;
    $('ops-modal-desc').textContent = `${exSpec.desc} Select the operational doctrine to execute:`;
    $('btn-close-ops-modal').classList.remove('hidden');

    renderOpsModalChoices(exSpec.doctrines, (doc) => {
      doc.apply(s);
      s.actionCooldowns['tac_' + exSpec.id] = exSpec.cd;
      B.clampAllState();
      B.addTicker(s, `JOINT OPS: ${exSpec.name} concluded under "${doc.title}" doctrine.`);
      B.addMilestone(s, `Executed ${exSpec.name} (${doc.title}).`);
      B.AudioEngine.success();
      B.showToast(`${exSpec.name} completed successfully!`, 'success');
      B.autoSave();
      B.renderAll();
    });
  }

  function renderOpsModalChoices(choices, onPick) {
    const B = window.RaisinaBridge;
    const el = $('ops-modal-choices');
    el.innerHTML = '';
    choices.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.innerHTML = `
        <span class="choice-title">${B.esc(c.title)}</span>
        <span class="choice-desc">${B.esc(c.desc)}</span>
        <div class="choice-hints">${c.hints.map((h) => `<span class="badge badge-neutral">${B.esc(h)}</span>`).join('')}</div>
      `;
      btn.addEventListener('click', () => {
        $('modal-ops').classList.add('hidden');
        onPick(c);
      });
      el.appendChild(btn);
    });
    $('modal-ops').classList.remove('hidden');
  }

  function renderOpsTab() {
    const B = window.RaisinaBridge;
    if (!B || !$('tab-ops')) return;
    const s = B.getState();
    const ops = ensureOpsState(s);

    $('ops-intel-chip').textContent = `INTEL POINTS: ${Math.round(ops.intelPoints)} / 100`;
    const oppChip = $('ops-opp-chip');
    oppChip.textContent = `OPPOSITION MOMENTUM: ${Math.round(ops.oppMomentum)}%`;
    oppChip.className = `status-chip mono ${ops.oppMomentum >= 65 ? 'chip-danger' : ops.oppMomentum >= 48 ? 'chip-warn' : 'chip-stable'}`;

    const opsBadge = $('badge-ops');
    if (opsBadge) opsBadge.classList.toggle('hidden', ops.oppMomentum < 62);

    $('ops-opp-target-badge').textContent = `TARGET: ${ops.oppTarget}`;
    $('ops-campaign-name').textContent = ops.oppCampaignName;
    $('ops-campaign-desc').textContent = ops.oppCampaignDesc;

    const banner = $('ops-campaign-banner');
    banner.classList.toggle('calm', ops.oppMomentum < 45);
    const intens = $('ops-campaign-intensity');
    intens.textContent = ops.oppMomentum >= 65 ? 'CRITICAL' : ops.oppMomentum >= 45 ? 'ACTIVE' : 'LOW';
    intens.className = `badge mono ${ops.oppMomentum >= 65 ? 'badge-crimson' : ops.oppMomentum >= 45 ? 'badge-saffron' : 'badge-emerald'}`;

    $('ops-media-val').textContent = `${Math.round(ops.media)}%`;
    $('ops-media-bar').style.width = `${Math.round(ops.media)}%`;
    $('ops-opp-val').textContent = `${Math.round(ops.oppMomentum)}%`;
    $('ops-opp-bar').style.width = `${Math.round(ops.oppMomentum)}%`;
    $('ops-intel-gain').textContent = `+${getMonthlyIntelGain(s)} INTEL / MO`;

    // Media Counter Actions
    $('ops-media-actions').innerHTML = MEDIA_ACTIONS.map((a) => {
      const cd = s.actionCooldowns['med_' + a.id] || 0;
      return `
        <button type="button" class="diplo-btn" data-media-act="${a.id}" ${cd > 0 ? 'disabled' : ''}>
          <span class="diplo-btn-title">
            <span>${B.esc(a.name)}</span>
            <span class="badge badge-neutral mono">${cd > 0 ? `${cd} MO` : `-${a.pc} PC`}</span>
          </span>
          <span class="diplo-btn-sub">${B.esc(a.desc)}</span>
        </button>
      `;
    }).join('');

    $('ops-media-actions').querySelectorAll('[data-media-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = MEDIA_ACTIONS.find((x) => x.id === btn.dataset.mediaAct);
        if (!act) return;
        if (s.parliament.politicalCapital < act.pc) return B.showToast(`Need ${act.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= act.pc;
        act.run(s, ops);
        s.actionCooldowns['med_' + act.id] = act.cd;
        B.clampAllState();
        B.addTicker(s, `MEDIA BRIEFING: PMO executes "${act.name}" to strengthen public narrative.`);
        B.AudioEngine.memo();
        B.showToast(`${act.name} launched!`, 'success');
        B.renderAll();
      });
    });

    // Covert Intel Ops
    const intelBonus = (s.home.cyber - 60) * 0.004 + (B.getSecurityIndex(s) - 65) * 0.003;
    $('ops-intel-list').innerHTML = INTEL_OPS.map((op) => {
      const cd = s.actionCooldowns['int_' + op.id] || 0;
      const odds = Math.round(clamp((op.baseOdds + intelBonus) * 100, 35, 96));
      return `
        <div class="action-card">
          <div class="action-card-top">
            <span class="action-card-title">${B.esc(op.name)}</span>
            <span class="badge badge-blue mono">${B.esc(op.agency)} · ${odds}%</span>
          </div>
          <p class="action-card-desc">${B.esc(op.desc)}</p>
          <div class="action-card-tags">
            ${op.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}
          </div>
          <button type="button" class="btn-secondary" data-run-intel="${op.id}" ${cd > 0 || ops.intelPoints < op.cost ? 'disabled' : ''}>
            ${cd > 0 ? `COOLDOWN (${cd} MO)` : `AUTHORIZE OP (-${op.cost} INTEL)`}
          </button>
        </div>
      `;
    }).join('');

    $('ops-intel-list').querySelectorAll('[data-run-intel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const op = INTEL_OPS.find((x) => x.id === btn.dataset.runIntel);
        if (!op) return;
        if (ops.intelPoints < op.cost) return B.showToast(`Need ${op.cost} Intel Points.`, 'warn');
        ops.intelPoints -= op.cost;
        s.actionCooldowns['int_' + op.id] = op.cd;
        const odds = clamp(op.baseOdds + intelBonus, 0.35, 0.96);
        if (Math.random() <= odds) {
          op.onWin(s);
          B.AudioEngine.success();
          B.addMemo(s, op.agency, `Classified operation "${op.name}" succeeded cleanly.`);
          B.showToast(`Intel Op Success: ${op.name}!`, 'success');
        } else {
          op.onFail(s);
          B.AudioEngine.crisis();
          B.addMemo(s, op.agency, `Operation "${op.name}" encountered counter-intel friction.`);
          B.showToast(`Intel Op Compromised: ${op.name}.`, 'danger');
        }
        B.clampAllState();
        B.renderAll();
      });
    });

    // Tactical Deterrence Exercises
    $('ops-tactical-grid').innerHTML = TACTICAL_EXERCISES.map((ex) => {
      const cd = s.actionCooldowns['tac_' + ex.id] || 0;
      const sec = s.defence.sectors[ex.sector];
      return `
        <div class="tactical-card">
          <div class="item-top-row">
            <h4>${B.esc(ex.name)}</h4>
            <span class="badge badge-saffron mono">READY ${Math.round(sec.readiness)}%</span>
          </div>
          <p>${B.esc(ex.desc)}</p>
          <button type="button" class="btn-primary" data-launch-tac="${ex.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `READY IN ${cd} MO` : 'SELECT DOCTRINE & LAUNCH ▶'}
          </button>
        </div>
      `;
    }).join('');

    $('ops-tactical-grid').querySelectorAll('[data-launch-tac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ex = TACTICAL_EXERCISES.find((x) => x.id === btn.dataset.launchTac);
        if (ex) openTacticalModal(ex);
      });
    });
  }

  function onInit() {
    const closeBtn = $('btn-close-ops-modal');
    if (closeBtn) closeBtn.addEventListener('click', () => $('modal-ops').classList.add('hidden'));

    // Number Hotkeys 1-8 for instant ministry switching
    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key >= '1' && ev.key <= '8') {
        const navBtns = document.querySelectorAll('.nav-btn[data-tab]');
        const target = navBtns[Number(ev.key) - 1];
        if (target) target.click();
      }
    });
  }

  function onRender() {
    renderOpsTab();
  }

  window.RaisinaExpansionV13 = { onInit, onPassiveTick, onEventTick, onRender };
})();