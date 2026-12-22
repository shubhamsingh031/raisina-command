/* ==========================================================================
   RAISINA COMMAND v1.5 — ACTIVE STANDOFF LADDER, CAMPAIGN HQ,
   CONSTITUTIONAL INSTITUTIONS, CLICKABLE KPIS, JSON SAVE IO & SELF-AUDIT
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const REGIONS_SPEC = [
    { id: 'north', name: 'North & Hindi Belt', total: 185, keyDemo: 'Rural & Urban', weightFn: (s, B) => s.demographics.rural * 0.55 + s.demographics.urban * 0.45 + B.getSecurityIndex(s) * 0.12 },
    { id: 'west',  name: 'West India',         total: 105, keyDemo: 'Business & Urban', weightFn: (s) => s.demographics.business * 0.45 + s.demographics.urban * 0.35 + s.demographics.rural * 0.20 },
    { id: 'south', name: 'South India',        total: 130, keyDemo: 'Youth & Clout', weightFn: (s) => s.demographics.youth * 0.40 + s.demographics.urban * 0.35 + s.diplomacy.influence * 0.25 },
    { id: 'east',  name: 'East India',         total: 98,  keyDemo: 'Rural & Youth', weightFn: (s) => s.demographics.rural * 0.60 + s.demographics.youth * 0.40 },
    { id: 'ne',    name: 'Northeast',          total: 25,  keyDemo: 'Security & Stability', weightFn: (s, B) => s.home.stability * 0.45 + s.defence.sectors.northern_border.readiness * 0.35 + B.getApproval(s) * 0.20 }
  ];

  const STANDOFF_TEMPLATES = {
    northern_border: { title: 'Eastern Ladakh & Tawang Forward Standoff', desc: 'Forward motorized columns are testing LAC ridgelines. Hold deterrence and push resolution to 100%.' },
    western_border:  { title: 'Western Sector Escalation & Drone Barrage', desc: 'Cross-border artillery exchanges and UAV swarms require tight escalation control.' },
    indian_ocean:    { title: 'Malacca & Arabian Sea Chokepoint Confrontation', desc: 'Hostile naval task groups are shadowing Indian merchant tankers in the IOR.' },
    cyber_space:     { title: 'National Critical Grid & Satellite Cyber Siege', desc: 'Coordinated state-sponsored cyberattacks are probing power grids and UPI switches.' }
  };

  const NATIONAL_CAMPAIGN_OPS = [
    {
      id: 'booth_drive', name: 'Nationwide Booth-Level Digital Mobilization', pc: 9, cd: 5,
      desc: 'Boosts campaign efficiency across all 5 regions and shores up coalition discipline.',
      tags: ['All Regions +4 Swing', '+5 Coalition'],
      run: (s, v15) => {
        Object.keys(v15.regionBoost).forEach((k) => { v15.regionBoost[k] = clamp(v15.regionBoost[k] + 4, 0, 22); });
        s.parliament.coalitionStability += 5;
      }
    },
    {
      id: 'manifesto_2031', name: 'Unveil "Viksit 2035" Citizen Manifesto', pc: 11, cd: 6,
      desc: 'Publish flagship jobs, housing, and clean-energy pledges to energize urban and youth voters.',
      tags: ['+4 Urban / +5 Youth', '+3 Rural', 'North/South +5 Swing'],
      run: (s, v15) => {
        s.demographics.urban += 4; s.demographics.youth += 5; s.demographics.rural += 3;
        v15.regionBoost.north = clamp(v15.regionBoost.north + 5, 0, 22);
        v15.regionBoost.south = clamp(v15.regionBoost.south + 5, 0, 22);
      }
    },
    {
      id: 'welfare_audit', name: 'Last-Mile DBT & Welfare Delivery Blitz', pc: 7, cd: 4,
      desc: 'Audit rural housing, tap-water, and PM-KISAN pipelines to blunt anti-incumbency.',
      tags: ['+5 Rural', '+3 Stability', 'Deficit +0.2%'],
      run: (s, v15) => {
        s.demographics.rural += 5; s.home.stability += 3; s.economy.deficit += 0.2;
        v15.regionBoost.east = clamp(v15.regionBoost.east + 6, 0, 22);
      }
    }
  ];

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV15State(s) {
    if (!s.v15) {
      s.v15 = {
        institutions: { sc: 78, rbi: 82, eci: 80 },
        regionBoost: { north: 0, west: 0, south: 0, east: 0, ne: 0 },
        activeCrisis: null,
        crisisActionUsedMonth: -1,
        crisisCooldown: 0
      };
    }
    return s.v15;
  }

  function getProjectedSeats(s) {
    const B = window.RaisinaBridge;
    const v15 = ensureV15State(s);
    const econBonus = (s.economy.gdpGrowth - 6.0) * 2.5 - Math.max(0, s.economy.inflation - 5.5) * 3.2;
    let totalWon = 0;
    const regions = REGIONS_SPEC.map((r) => {
      const boost = v15.regionBoost[r.id] || 0;
      const w = r.weightFn(s, B) + boost;
      const share = clamp(0.18 + ((w + econBonus) - 26) / 105, 0.16, 0.84);
      const won = Math.round(r.total * share);
      totalWon += won;
      return { ...r, won, sharePct: Math.round(share * 100), boost };
    });
    return { totalWon, regions };
  }

  function launchStandoff(s, sectorId, isDrill = false) {
    const B = window.RaisinaBridge;
    const v15 = ensureV15State(s);
    const tpl = STANDOFF_TEMPLATES[sectorId] || STANDOFF_TEMPLATES.northern_border;
    v15.activeCrisis = {
      sector: sectorId,
      title: isDrill ? `[WARGAME] ${tpl.title}` : tpl.title,
      desc: tpl.desc,
      escalation: 2,
      progress: 15,
      turns: 0,
      isDrill
    };
    v15.crisisActionUsedMonth = -1;
    B.AudioEngine.crisis();
    B.addTicker(s, `FLASHPOINT ALERT: ${v15.activeCrisis.title} — South Block Crisis Room activated!`);
    B.showToast(`Active Standoff Initiated: ${v15.activeCrisis.title}`, 'danger');
  }

  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v15 = ensureV15State(s);

    // 1. Decay regional campaign boosts gently over time
    Object.keys(v15.regionBoost).forEach((k) => {
      v15.regionBoost[k] = Math.max(0, Number((v15.regionBoost[k] - 0.35).toFixed(2)));
    });

    // 2. Institutional Pillars drift & bonuses
    const inst = v15.institutions;
    if (s.economy.deficit > 6.8) inst.rbi = clamp(inst.rbi - 0.9, 20, 100);
    else inst.rbi = clamp(inst.rbi + 0.2, 20, 100);

    if (s.home.stability < 55) inst.eci = clamp(inst.eci - 0.7, 20, 100);
    else inst.eci = clamp(inst.eci + 0.2, 20, 100);

    const usedOrds = s.v14 && s.v14.usedOrdinancesByTerm ? (s.v14.usedOrdinancesByTerm['term_' + s.term] || []).length : 0;
    if (usedOrds >= 3) inst.sc = clamp(inst.sc - 0.6, 20, 100);
    else inst.sc = clamp(inst.sc + 0.15, 20, 100);

    const avgInst = (inst.sc + inst.rbi + inst.eci) / 3;
    if (avgInst >= 75) {
      s.diplomacy.influence = clamp(s.diplomacy.influence + 0.35, 10, 100);
      s.economy.forex = clamp(s.economy.forex + 1.2, 140, 1400);
    } else if (avgInst < 45) {
      s.demographics.business = clamp(s.demographics.business - 0.8, 5, 95);
      s.parliament.politicalCapital = clamp(s.parliament.politicalCapital - 0.8, 0, 100);
    }

    // 3. Active Multi-Turn Crisis Ladder Progression
    if (v15.crisisCooldown > 0) v15.crisisCooldown -= 1;

    if (v15.activeCrisis) {
      const cr = v15.activeCrisis;
      cr.turns += 1;
      // Unresolved standoff drags economy slightly
      s.economy.gdpGrowth = clamp(s.economy.gdpGrowth - cr.escalation * 0.05, -1.5, 11.5);
      const sec = s.defence.sectors[cr.sector];
      if (sec) sec.tension = clamp(sec.tension + 1.5, 8, 95);

      // If player ignored crisis for a turn, risk escalation
      if (v15.crisisActionUsedMonth < s.month - 1 && Math.random() < 0.45) {
        cr.escalation = clamp(cr.escalation + 1, 1, 5);
        B.showToast(`Standoff Escalated to Level ${cr.escalation}/5! Issue a directive.`, 'danger');
      }

      if (cr.escalation >= 5 && cr.turns >= 3) {
        // Severe escalation blowback & forced ceasefire
        s.home.stability = clamp(s.home.stability - 8, 10, 100);
        s.economy.forex = clamp(s.economy.forex - 18, 140, 1400);
        s.demographics.urban = clamp(s.demographics.urban - 6, 5, 95);
        B.addTicker(s, `CRISIS BLOWBACK: ${cr.title} reached Level 5 escalation before international ceasefire.`);
        v15.activeCrisis = null;
        v15.crisisCooldown = 10;
      }
    } else if (v15.crisisCooldown === 0 && s.month >= 5) {
      // Auto-trigger if any sector tension hits 65+
      const hottest = Object.entries(s.defence.sectors).sort((a, b) => b[1].tension - a[1].tension)[0];
      if (hottest && hottest[1].tension >= 65 && Math.random() < 0.45) {
        launchStandoff(s, hottest[0], false);
      }
    }
  }

  function handleCrisisDirective(mode) {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const v15 = ensureV15State(s);
    const cr = v15.activeCrisis;
    if (!cr) return;
    if (v15.crisisActionUsedMonth === s.month) {
      return B.showToast('You already issued a crisis directive this month. Advance 1 month for the next move.', 'warn');
    }

    const sec = s.defence.sectors[cr.sector];
    const ready = sec ? sec.readiness : 70;

    if (mode === 'contain') {
      s.economy.deficit += 0.18;
      cr.progress = clamp(cr.progress + (ready >= 70 ? 34 : 24), 0, 100);
      B.AudioEngine.click();
      B.showToast('Tactical Containment held the line (+Resolution).', 'info');
    } else if (mode === 'hotline') {
      if (s.parliament.politicalCapital < 6) return B.showToast('Need 6 Political Capital for Hotline De-escalation.', 'warn');
      s.parliament.politicalCapital -= 6;
      cr.escalation = clamp(cr.escalation - 1, 1, 5);
      cr.progress = clamp(cr.progress + 26, 0, 100);
      B.AudioEngine.memo();
      B.showToast(`Diplomatic Hotline lowered escalation to Level ${cr.escalation}/5.`, 'success');
    } else if (mode === 'surge') {
      if (ready >= 72 || Math.random() < 0.55) {
        cr.progress = clamp(cr.progress + 48, 0, 100);
        if (sec) sec.readiness = clamp(sec.readiness + 4, 15, 100);
        B.AudioEngine.success();
        B.showToast('Force Projection Surge overwhelmed adversary posture (+48% Resolution)!', 'success');
      } else {
        cr.escalation = clamp(cr.escalation + 1, 1, 5);
        cr.progress = clamp(cr.progress + 18, 0, 100);
        B.AudioEngine.crisis();
        B.showToast(`Surge met stiff resistance — Escalation rose to Level ${cr.escalation}/5!`, 'danger');
      }
    }

    v15.crisisActionUsedMonth = s.month;

    // Check Victory Resolution
    if (cr.progress >= 100) {
      const wonTitle = cr.title;
      if (sec) { sec.tension = clamp(sec.tension - 20, 8, 95); sec.readiness = clamp(sec.readiness + 6, 15, 100); }
      s.diplomacy.influence = clamp(s.diplomacy.influence + 5, 10, 100);
      s.demographics.urban = clamp(s.demographics.urban + 5, 5, 95);
      s.demographics.rural = clamp(s.demographics.rural + 3, 5, 95);
      B.addTicker(s, `STRATEGIC VICTORY: India decisively resolves "${wonTitle}" with deterrence intact!`);
      B.addMilestone(s, `Resolved Active Crisis: ${wonTitle} (Peak Level ${cr.escalation}/5).`);
      if (s.expansion && Array.isArray(s.expansion.chronicle)) {
        s.expansion.chronicle.unshift({ date: B.formatDate(s.month), cat: 'security', text: `Decisively resolved standoff: ${wonTitle}.` });
      }
      v15.activeCrisis = null;
      v15.crisisCooldown = 8;
      B.AudioEngine.success();
      B.showToast(`Standoff Resolved! Deterrence & Approval boosted.`, 'success');
    }

    B.clampAllState();
    B.autoSave();
    B.renderAll();
  }

  function renderCrisisBanner() {
    const B = window.RaisinaBridge;
    const banner = $('active-crisis-banner');
    if (!banner || !B) return;
    const s = B.getState();
    const v15 = ensureV15State(s);
    const cr = v15.activeCrisis;

    if (!cr) {
      banner.classList.add('hidden');
      return;
    }

    banner.classList.remove('hidden');
    $('crisis-banner-eyebrow').textContent = `ACTIVE STANDOFF · LEVEL ${cr.escalation} / 5`;
    $('crisis-banner-title').textContent = cr.title;
    $('crisis-banner-desc').textContent = v15.crisisActionUsedMonth === s.month
      ? 'Directive executed for this month. Advance 1 month to evaluate adversary response.'
      : cr.desc;
    $('crisis-banner-pct').textContent = `${Math.round(cr.progress)}%`;
    $('crisis-banner-bar').style.width = `${Math.round(cr.progress)}%`;

    const usedThisTurn = v15.crisisActionUsedMonth === s.month;
    ['btn-crisis-contain', 'btn-crisis-hotline', 'btn-crisis-surge'].forEach((id) => {
      const btn = $(id);
      if (btn) btn.disabled = usedThisTurn;
    });
  }

  function renderCampaignTab() {
    const B = window.RaisinaBridge;
    if (!B || !$('tab-campaign')) return;
    const s = B.getState();
    const v15 = ensureV15State(s);
    const poll = getProjectedSeats(s);

    const diffSeats = poll.totalWon - s.parliament.seats;
    const diffStr = `${diffSeats >= 0 ? '+' : ''}${diffSeats}`;
    const chip = $('camp-proj-chip');
    chip.textContent = `PROJECTED: ${poll.totalWon} / 543 (${diffStr})`;
    chip.className = `status-chip mono ${poll.totalWon >= 290 ? 'chip-stable' : poll.totalWon >= 272 ? 'chip-warn' : 'chip-danger'}`;

    const badge = $('camp-swing-badge');
    badge.textContent = poll.totalWon >= 300 ? 'LANDSLIDE PACE' : poll.totalWon >= 272 ? 'MAJORITY PACE' : 'TRAILS MAJORITY';
    badge.className = `badge mono ${poll.totalWon >= 272 ? 'badge-emerald' : 'badge-crimson'}`;
    $('camp-poll-bar').style.width = `${clamp((poll.totalWon / 543) * 100, 4, 100)}%`;

    const navBadge = $('badge-campaign');
    if (navBadge) navBadge.classList.toggle('hidden', poll.totalWon >= 272);

    $('camp-regions-grid').innerHTML = poll.regions.map((r) => {
      const cd = s.actionCooldowns['rally_' + r.id] || 0;
      return `
        <div class="camp-region-card">
          <h4>${B.esc(r.name)}</h4>
          <span class="camp-seat-big mono">${r.won} <span class="small-muted">/ ${r.total}</span></span>
          <div class="progress-track"><div class="progress-fill ${r.sharePct >= 50 ? 'fill-emerald' : 'fill-saffron'}" style="width:${r.sharePct}%"></div></div>
          <span class="small-muted">${B.esc(r.keyDemo)} · Boost +${Math.round(r.boost)}</span>
          <button type="button" class="btn-secondary" data-rally-region="${r.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `COOLDOWN (${cd} MO)` : 'PM RALLY (-6 PC)'}
          </button>
        </div>
      `;
    }).join('');

    $('camp-regions-grid').querySelectorAll('[data-rally-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.dataset.rallyRegion;
        if (s.parliament.politicalCapital < 6) return B.showToast('Need 6 Political Capital for a Regional PM Rally.', 'warn');
        s.parliament.politicalCapital -= 6;
        v15.regionBoost[rid] = clamp((v15.regionBoost[rid] || 0) + 7, 0, 22);
        s.actionCooldowns['rally_' + rid] = 3;
        const reg = REGIONS_SPEC.find((x) => x.id === rid);
        B.addTicker(s, `CAMPAIGN TRAIL: Prime Minister addresses massive public rally in ${reg ? reg.name : rid}.`);
        B.AudioEngine.memo();
        B.showToast(`PM Rally lifted projected swing in ${reg ? reg.name : rid}!`, 'success');
        B.renderAll();
      });
    });

    // Institutions
    const inst = v15.institutions;
    const avgInst = Math.round((inst.sc + inst.rbi + inst.eci) / 3);
    const instChip = $('inst-avg-chip');
    instChip.textContent = `TRUST: ${avgInst}%`;
    instChip.className = `badge mono ${avgInst >= 70 ? 'badge-emerald' : avgInst >= 50 ? 'badge-saffron' : 'badge-crimson'}`;

    $('inst-sc-val').textContent = `${Math.round(inst.sc)}%`;
    $('inst-sc-bar').style.width = `${Math.round(inst.sc)}%`;
    $('inst-rbi-val').textContent = `${Math.round(inst.rbi)}%`;
    $('inst-rbi-bar').style.width = `${Math.round(inst.rbi)}%`;
    $('inst-eci-val').textContent = `${Math.round(inst.eci)}%`;
    $('inst-eci-bar').style.width = `${Math.round(inst.eci)}%`;

    // National Campaign Ops
    $('camp-national-ops').innerHTML = NATIONAL_CAMPAIGN_OPS.map((op) => {
      const cd = s.actionCooldowns['ncamp_' + op.id] || 0;
      return `
        <div class="action-card">
          <div class="action-card-top">
            <span class="action-card-title">${B.esc(op.name)}</span>
            <span class="badge badge-saffron mono">-${op.pc} PC</span>
          </div>
          <p class="action-card-desc">${B.esc(op.desc)}</p>
          <div class="action-card-tags">${op.tags.map((t) => `<span class="badge badge-neutral">${B.esc(t)}</span>`).join('')}</div>
          <button type="button" class="btn-primary" data-nat-camp="${op.id}" ${cd > 0 ? 'disabled' : ''}>
            ${cd > 0 ? `COOLDOWN (${cd} MO)` : 'EXECUTE CAMPAIGN'}
          </button>
        </div>
      `;
    }).join('');

    $('camp-national-ops').querySelectorAll('[data-nat-camp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const op = NATIONAL_CAMPAIGN_OPS.find((x) => x.id === btn.dataset.natCamp);
        if (!op) return;
        if (s.parliament.politicalCapital < op.pc) return B.showToast(`Need ${op.pc} Political Capital.`, 'warn');
        s.parliament.politicalCapital -= op.pc;
        op.run(s, v15);
        s.actionCooldowns['ncamp_' + op.id] = op.cd;
        B.clampAllState();
        B.addTicker(s, `ELECTION HQ: Coalition launches "${op.name}".`);
        B.AudioEngine.success();
        B.showToast(`Launched: ${op.name}`, 'success');
        B.renderAll();
      });
    });
  }

  /* ------------------ SAVE JSON EXPORT & IMPORT ------------------------- */
  function injectSaveIOBar() {
    const modalBody = document.querySelector('#modal-saves .modal-body');
    if (!modalBody || $('save-io-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'save-io-bar';
    bar.className = 'save-io-bar';
    bar.innerHTML = `
      <span class="small-muted">Transfer or back up your campaign as a portable JSON file:</span>
      <div class="save-io-actions">
        <button type="button" id="btn-export-save-json" class="btn-secondary">EXPORT (.JSON)</button>
        <button type="button" id="btn-import-save-json" class="btn-primary">IMPORT (.JSON)</button>
        <input type="file" id="input-import-save-json" accept=".json,application/json" class="hidden" />
      </div>
    `;
    modalBody.appendChild(bar);

    $('btn-export-save-json').addEventListener('click', () => {
      const B = window.RaisinaBridge;
      const s = B.getState();
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state: { ...s, pendingEvent: null, speed: 0 } }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `RAISINA_SAVE_${B.formatDate(s.month).replace(/\s+/g, '_')}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      B.AudioEngine.success();
      B.showToast('Exported portable JSON save file.', 'success');
    });

    const fileInput = $('input-import-save-json');
    $('btn-import-save-json').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const next = parsed.state || parsed;
          if (!next || !next.economy || !next.budget || !next.parliament || !next.defence) {
            throw new Error('Invalid RAISINA COMMAND save structure.');
          }
          const B = window.RaisinaBridge;
          next.speed = 0;
          next.pendingEvent = null;
          B.setState(next);
          B.setSpeed(0);
          B.autoSave();
          B.renderAll();
          $('modal-saves').classList.add('hidden');
          B.AudioEngine.success();
          B.showToast(`Imported save (${B.formatDate(next.month)}, Term ${next.term}).`, 'success');
        } catch (err) {
          window.RaisinaBridge.showToast(`Import failed: ${err.message}`, 'danger');
        } finally {
          fileInput.value = '';
        }
      };
      reader.readAsText(file);
    });
  }

  /* ------------------ INTEGRITY SELF-AUDIT ENGINE ----------------------- */
  function runRaisinaAudit() {
    const B = window.RaisinaBridge;
    const s = B.getState();
    const issues = [];

    function walk(obj, path) {
      if (typeof obj === 'number' && !Number.isFinite(obj)) issues.push(`Non-finite number at ${path}`);
      else if (obj && typeof obj === 'object') {
        Object.entries(obj).forEach(([k, v]) => walk(v, `${path}.${k}`));
      }
    }
    walk(s, 'state');

    const tabs = document.querySelectorAll('.nav-btn[data-tab]').length;
    const views = document.querySelectorAll('.tab-view').length;
    if (tabs !== views) issues.push(`Tab count mismatch (${tabs} nav buttons vs ${views} views)`);

    console.table({
      Month: B.formatDate(s.month),
      TabsMounted: tabs,
      NaNOrInfinityErrors: issues.length,
      ProjectedLokSabha: getProjectedSeats(s).totalWon,
      SecurityIndex: Math.round(B.getSecurityIndex(s)),
      ApprovalPct: Number(B.getApproval(s).toFixed(1))
    });

    if (issues.length === 0) {
      B.AudioEngine.success();
      B.showToast(`System Audit PASSED: 0 NaN errors, ${tabs}/10 ministries healthy.`, 'success');
    } else {
      B.AudioEngine.crisis();
      B.showToast(`Audit flagged ${issues.length} issue(s) — check DevTools Console.`, 'danger');
      console.warn('RAISINA AUDIT ISSUES:', issues);
    }
    return issues;
  }

  /* ------------------------- INIT & BINDINGS ---------------------------- */
  function onInit() {
    const B = window.RaisinaBridge;
    injectSaveIOBar();

    // Make Top HUD KPI pills clickable jump-shortcuts
    const kpiRoutes = { gdp: 'finance', fiscal: 'finance', approval: 'campaign', security: 'defence', influence: 'mea', seats: 'campaign' };
    document.querySelectorAll('.kpi-pill[data-kpi]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const target = kpiRoutes[pill.dataset.kpi];
        const nav = document.querySelector(`.nav-btn[data-tab="${target}"]`);
        if (nav) nav.click();
      });
    });

    // Crisis Banner Directives
    if ($('btn-crisis-contain')) $('btn-crisis-contain').addEventListener('click', () => handleCrisisDirective('contain'));
    if ($('btn-crisis-hotline')) $('btn-crisis-hotline').addEventListener('click', () => handleCrisisDirective('hotline'));
    if ($('btn-crisis-surge')) $('btn-crisis-surge').addEventListener('click', () => handleCrisisDirective('surge'));

    // Tab 10 Institutional Actions
    if ($('btn-inst-judicial')) {
      $('btn-inst-judicial').addEventListener('click', () => {
        const s = B.getState(); const v15 = ensureV15State(s);
        if (s.actionCooldowns.inst_sc) return B.showToast(`Cooldown: ${s.actionCooldowns.inst_sc} mo.`, 'warn');
        s.economy.deficit += 0.2;
        v15.institutions.sc = clamp(v15.institutions.sc + 10, 20, 100);
        s.home.stability += 3;
        s.actionCooldowns.inst_sc = 5;
        B.AudioEngine.click();
        B.showToast('Judicial Fast-Track Grant approved (+10% SC Alignment).', 'success');
        B.renderAll();
      });
    }
    if ($('btn-inst-rbi')) {
      $('btn-inst-rbi').addEventListener('click', () => {
        const s = B.getState(); const v15 = ensureV15State(s);
        if (s.parliament.politicalCapital < 5) return B.showToast('Need 5 Political Capital.', 'warn');
        if (s.actionCooldowns.inst_rbi) return B.showToast(`Cooldown: ${s.actionCooldowns.inst_rbi} mo.`, 'warn');
        s.parliament.politicalCapital -= 5;
        v15.institutions.rbi = clamp(v15.institutions.rbi + 10, 20, 100);
        s.economy.forex += 8;
        s.actionCooldowns.inst_rbi = 5;
        B.AudioEngine.memo();
        B.showToast('Affirmed RBI Charter (+10% RBI Credibility, +$8B Forex).', 'success');
        B.renderAll();
      });
    }
    if ($('btn-inst-federal')) {
      $('btn-inst-federal').addEventListener('click', () => {
        const s = B.getState(); const v15 = ensureV15State(s);
        if (s.parliament.politicalCapital < 6) return B.showToast('Need 6 Political Capital.', 'warn');
        if (s.actionCooldowns.inst_eci) return B.showToast(`Cooldown: ${s.actionCooldowns.inst_eci} mo.`, 'warn');
        s.parliament.politicalCapital -= 6;
        v15.institutions.eci = clamp(v15.institutions.eci + 10, 20, 100);
        s.parliament.coalitionStability += 5;
        s.actionCooldowns.inst_eci = 5;
        B.AudioEngine.memo();
        B.showToast('Inter-State Council convened (+10% Federal Trust, +5% Coalition).', 'success');
        B.renderAll();
      });
    }

    // Wargame Standoff Trigger & System Audit
    if ($('btn-trigger-wargame')) {
      $('btn-trigger-wargame').addEventListener('click', () => {
        const s = B.getState(); const v15 = ensureV15State(s);
        if (v15.activeCrisis) return B.showToast('An active standoff is already underway in the banner above!', 'warn');
        const sectors = ['northern_border', 'western_border', 'indian_ocean', 'cyber_space'];
        launchStandoff(s, sectors[Math.floor(Math.random() * sectors.length)], true);
        B.renderAll();
      });
    }
    if ($('btn-run-audit')) $('btn-run-audit').addEventListener('click', runRaisinaAudit);

    // Hotkey '0' for Tab 10 (Campaign HQ)
    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (ev.key === '0') {
        const btn = document.querySelector('.nav-btn[data-tab="campaign"]');
        if (btn) btn.click();
      }
    });

    window.runRaisinaAudit = runRaisinaAudit;
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    ensureV15State(B.getState());
    renderCrisisBanner();
    renderCampaignTab();
  }

  window.RaisinaExpansionV15 = { onInit, onPassiveTick, onRender };
})();