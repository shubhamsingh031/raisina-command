/* ==========================================================================
   RAISINA COMMAND v3.0 — GRAND STUDIO ENGINE
   - 6-Track Lossless Stereo WAV Dynamic Soundtrack Player (Auto-Adaptive)
   - 2K Tactical Map Texture Switcher (Sat Night / Topo Relief / Naval Sonar)
   - Live 543 Individual Lok Sabha Constituencies War Room
   - 100 Enactable Indian National Policy Schemes & Missions
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* --------------------- 6 LOSSLESS SOUNDTRACK TRACKS ------------------- */
  const OST_TRACKS = [
    { id: 0, title: '01 · Raisina Dawn',       mood: 'Peacetime',   src: 'assets/audio/01_raisina_dawn.wav' },
    { id: 1, title: '02 · South Block Ops',    mood: 'Governance',  src: 'assets/audio/02_south_block_ops.wav' },
    { id: 2, title: '03 · Himalayan Watch',    mood: 'Elevated',    src: 'assets/audio/03_himalayan_watch.wav' },
    { id: 3, title: '04 · Red Alert Command',  mood: 'Flashpoint',  src: 'assets/audio/04_red_alert_cmd.wav' },
    { id: 4, title: '05 · ISRO Orbital',       mood: 'Deep Space',  src: 'assets/audio/05_isro_orbital.wav' },
    { id: 5, title: '06 · Election Night',     mood: 'Polls',       src: 'assets/audio/06_election_night.wav' }
  ];

  const MAP_TEX_FILES = {
    vector: null,
    night: 'assets/maps/sat_night_2k.bmp',
    topo:  'assets/maps/topo_relief_2k.bmp',
    sonar: 'assets/maps/maritime_sonar_2k.bmp'
  };

  /* ----------------- 100 NATIONAL POLICY SCHEMES CATALOG ---------------- */
  const SCHEME_BLUEPRINTS = {
    Economy: [
      ['PM Gati Shakti Logistics Portal', 'Unifies 16 infrastructure ministries for zero-delay multimodal clearances.', { gdp: 0.08, biz: 2 }],
      ['PLI Scheme — Advanced Chemistry Cells', 'Domestic EV battery cell subsidies reducing lithium import dependence.', { gdp: 0.09, forex: 6 }],
      ['GIFT City Global FinTech Hub', 'Attracts international banking units and sovereign bond issuances.', { forex: 8, biz: 2 }],
      ['ONDC Open Digital Commerce Network', 'Democratizes e-commerce for 12 million kirana stores nationwide.', { urban: 2, rural: 2 }],
      ['Account Aggregator MSME Credit', 'Instant collateral-free working capital loans for small factories.', { gdp: 0.07, unemp: -0.2 }],
      ['National Asset Monetization Pipeline', 'Leases brownfield highways and towers to fund new greenfield capex.', { def: -0.25, biz: 2 }],
      ['Insolvency & Bankruptcy Fast-Track', 'Resolves stressed corporate loans within 180 days.', { biz: 3, debt: -0.5 }],
      ['UPI Credit Line & Lite Offline', 'Extends instant micro-payments to feature phones and rural markets.', { rural: 2, gdp: 0.05 }],
      ['PM Vishwakarma Artisan Credit', 'Low-interest toolkit & branding credit for traditional craftspeople.', { rural: 3, unemp: -0.2 }],
      ['Export Districts Hub Mission', 'Turns all 750+ districts into verified global export nodes.', { forex: 7, gdp: 0.07 }],
      ['National Logistics Policy Digital Stack', 'Cuts freight dwell times across ports and toll plazas.', { cpi: -0.12, gdp: 0.06 }],
      ['Sovereign Green Bond Framework', 'Borrows lower-yield global ESG capital for solar and rail grids.', { forex: 6, def: -0.15 }],
      ['Deep-Tech Startup Fund of Funds', 'Patient sovereign equity for robotics, biotech & chip startups.', { youth: 3, gdp: 0.06 }],
      ['Corporate Tax Compliance Simplifier', 'Faceless AI tax assessment reducing business litigation.', { biz: 3, def: -0.1 }],
      ['PM MITRA Mega Textile Parks', 'Integrated spinning-to-garment export hubs creating mass jobs.', { unemp: -0.3, forex: 5 }],
      ['National Tourism Dekho Apna Desh', 'Upgrades 50 iconic heritage & Himalayan circuits for global tourists.', { forex: 6, rural: 2 }],
      ['Domestic Toy & Electronics Cluster', 'Import substitution and quality standards for consumer goods.', { forex: 5, biz: 2 }],
      ['Co-operative Sugar & Ethanol Blending', 'E20 fuel blending cuts crude imports and boosts cane farmer incomes.', { rural: 3, forex: 6 }],
      ['Urban Municipal Bond Market Reform', 'Helps Tier-1/2 cities raise clean transit and water capital.', { urban: 3, gdp: 0.05 }],
      ['National Apprenticeships Stipend Act', 'Co-funds 1-year factory & IT internships for 10 million graduates.', { youth: 4, unemp: -0.3 }]
    ],
    Defence: [
      ['iDEX Defence Startup Grants', 'Fast-tracks private Indian drone, AI and sensor prototypes into service.', { mod: 2, youth: 2 }],
      ['UP & Tamil Nadu Defence Corridors', 'Dedicated aerospace, artillery and titanium testing zones.', { ind: 2, gdp: 0.06 }],
      ['Border Roads All-Weather Blacktopping', 'Upgrades forward LAC logistics tracks for heavy armor transit.', { north: 4, ready: 2 }],
      ['Project Cheetah Armed UAV Upgrade', 'Upgrades ISR drones with satellite links and precision munitions.', { ready: 3, west: 3 }],
      ['Naval Maritime Domain Awareness Fusion', 'Links IOR partner coastal radars in real time from Gurugram IFC-IOR.', { ior: 4, inf: 2 }],
      ['Indigenous AESA Uttam Radar Production', 'Equips fighter fleets with Indian active electronically scanned radars.', { mod: 3, ind: 2 }],
      ['Tri-Service Joint Logistics Nodes', 'Eliminates supply duplication across Army, Navy & Air Force.', { ready: 3, def: -0.1 }],
      ['Coastal Security Sagar Prahari Bal', 'High-speed interceptor craft securing ports and offshore oil rigs.', { ior: 3, stab: 2 }],
      ['Defence Cyber Agency Red-Team Wing', '24x7 offensive/defensive cyber readiness for command networks.', { cyber: 4, space: 3 }],
      ['Indigenous Naval Torpedo & Sonar Grid', 'Strengthens anti-submarine warfare across the Bay of Bengal.', { ior: 4, mod: 2 }],
      ['Pinaka Extended-Range Rocket Batteries', 'Mass-produced indigenous precision artillery for mountain commands.', { north: 3, west: 3 }],
      ['Agniveer Tech-Skilling & Veteran Bridge', 'Enhances technical intake and post-service corporate placement.', { ready: 2, youth: 2 }],
      ['Andaman Fighter Dispersal Shelters', 'Hardened airbases extending IAF strike envelope over Malacca.', { ior: 4, ready: 2 }],
      ['DRDO High-Altitude Cold-Weather Gear', 'Domestic extreme-cold clothing and shelters for Siachen troops.', { north: 4, ind: 1 }],
      ['Strategic Underground Fuel Caverns', 'Blast-hardened jet fuel reserves near forward airbases.', { ready: 3, north: 2 }],
      ['Indigenous Artillery Gun (ATAGS) Induction', '48-km range 155mm howitzers built by Indian private industry.', { mod: 3, ind: 2 }],
      ['Defence Space Agency Optical Sats', 'Sub-meter military reconnaissance satellites tracking border build-ups.', { space: 5, north: 3 }],
      ['Counter-Infiltration Smart Border Fence', 'Thermal cameras, buried vibration sensors & laser walls on IB.', { west: 5, stab: 2 }],
      ['Naval Shipyard Automated Dry-Docks', 'Cuts frigate & submarine build times by 30% in Mumbai & Kochi.', { mod: 3, gdp: 0.05 }],
      ['National War Memorial & Military Academies', 'Expands NDA/IMA tech warfare curriculum and officer leadership.', { ready: 2, urban: 1 }]
    ],
    Welfare: [
      ['PM-KISAN Direct Income Top-Up', 'Direct digital transfer to small farmers ahead of sowing seasons.', { rural: 4, def: 0.14 }],
      ['Jal Jeevan Tap-Water Saturation', 'Piped clean drinking water reducing rural waterborne illness.', { rural: 4, stab: 2 }],
      ['PM Awas Urban & Gramin Housing', 'Affordable pucca homes stimulating cement, steel & mason jobs.', { rural: 3, urban: 3, gdp: 0.06 }],
      ['Ayushman Senior Citizen Cover (70+)', 'Universal cashless hospitalization for all citizens above 70.', { urban: 4, rural: 3, def: 0.12 }],
      ['PM Surya Ghar Free Rooftop Solar', 'Subsidizes rooftop solar for 10 million households, cutting power bills.', { urban: 3, cpi: -0.1 }],
      ['Lakhpati Didi Rural SHG Credit', 'Empowers rural women micro-enterprises across 6 lakh villages.', { rural: 4, stab: 2 }],
      ['POSHAN 2.0 Maternal Nutrition Grid', 'Real-time Anganwadi digital tracking eliminating child stunting.', { rural: 3, youth: 2 }],
      ['Jan Aushadhi 25,000 Generic Pharmacies', 'Slashes out-of-pocket medicine bills by up to 80% for families.', { urban: 3, rural: 3, cpi: -0.08 }],
      ['PM Fasal Bima Satellite Crop Claims', 'Drone & satellite-verified crop insurance payouts within 15 days.', { rural: 4 }],
      ['Swachh Bharat Circular Waste Parks', 'Converts urban municipal waste into bio-CNG and road asphalt.', { urban: 3, stab: 2 }],
      ['PM e-Bus Sewa Green Urban Transit', 'Deploys 10,000 electric buses across congested Tier-2 cities.', { urban: 4 }],
      ['National Tele-MANAS Mental Health Line', '24x7 multilingual counselling integrated with district hospitals.', { youth: 3, urban: 2 }],
      ['Soil Health Card & Natural Farming', 'Reduces chemical urea dependency and boosts long-term soil yield.', { rural: 3, cpi: -0.08 }],
      ['PM SHRI Smart Model Schools', 'Upgrades 14,500 government schools with AI, robotics & science labs.', { youth: 4, rural: 2 }],
      ['One Nation One Ration Card Portability', 'Lets migrant workers draw foodgrains anywhere in India seamlessly.', { rural: 3, urban: 2 }],
      ['Ujjwala Clean Cooking Refill Cushion', 'Targeted LPG subsidy insulating rural kitchens from crude spikes.', { rural: 3, cpi: -0.1 }],
      ['e-Shram Gig & Informal Worker Pension', 'Social security IDs and accident insurance for delivery & gig workers.', { urban: 3, youth: 3 }],
      ['PM Matsya Sampada Blue Economy', 'Modern fishing harbors and cold-chains across India’s 7,500 km coast.', { rural: 3, forex: 4 }],
      ['Mission Indradhanush Digital Vaccines', 'U-WIN universal immunization platform safeguarding pediatric health.', { rural: 2, stab: 2 }],
      ['Aspirational Blocks Saturation Drive', 'Focused health, road & telecom uplift in India’s 500 toughest blocks.', { rural: 4, stab: 3 }]
    ],
    Tech: [
      ['BharatNet Phase-3 Village Fibre', 'High-speed optical fibre to every Gram Panchayat across India.', { rural: 3, cyber: 2 }],
      ['Bhashini 22-Language Voice AI', 'Real-time voice translation powering government portals in every tongue.', { rural: 2, youth: 3 }],
      ['DIKSHA & SWAYAM Free AI University', 'Free IIT-grade engineering & AI courses for 40 million students.', { youth: 4, gdp: 0.05 }],
      ['National Supercomputing PARAM Network', 'Links 35 indigenous petascale supercomputers across IITs & IISc.', { youth: 3, space: 3 }],
      ['ISRO NavIC Civilian Smartphone Mandate', 'Native Indian GPS accuracy across phones, fisheries & drones.', { space: 4, autonomy: 3 }],
      ['National Geospatial 3D Digital Twin', 'Centimeter-accurate 3D maps accelerating highways & flood planning.', { disaster: 4, gdp: 0.05 }],
      ['Kavach Automatic Train Protection', 'Zero-collision indigenous rail signaling across trunk routes.', { urban: 3, stab: 3 }],
      ['UDAN Regional Airport Connectivity', 'Connects 120 underserved Tier-3 and Himalayan airstrips.', { gdp: 0.06, rural: 2 }],
      ['National Grid HVDC Green Corridors', 'Transmits Ladakh & Thar solar power smoothly to industrial metros.', { cpi: -0.1, gdp: 0.06 }],
      ['PM Electric Drive Charging Highway', 'Fast EV chargers every 40 km along Golden Quadrilateral highways.', { urban: 3, biz: 2 }],
      ['Digital Health Mission (ABHA) Stack', 'Interoperable electronic medical records across all Indian hospitals.', { urban: 3, cyber: 2 }],
      ['National Genomics & Biotech Foundry', '1-million genome database powering personalized Indian medicine.', { youth: 3, inf: 2 }],
      ['Deep Ocean Mission (Samudrayaan)', '6,000m crewed submersible exploring seabed polymetallic nodules.', { inf: 3, space: 2 }],
      ['Smart Meter National Power Reform', 'Cuts DISCOM electricity theft and stabilizes state power utilities.', { def: -0.15, biz: 2 }],
      ['Indigenous RISC-V Vega Microprocessors', 'Open-source Indian chip cores for IoT, smart meters & defence.', { cyber: 3, ind: 2 }],
      ['Bharatmala Expressways Phase-2', 'Access-controlled 6-lane freight corridors slashing truck transit time.', { gdp: 0.09, unemp: -0.2 }],
      ['Inland Waterways Jal Marg Vikas', 'Low-cost cargo barges across Ganga & Brahmaputra rivers.', { cpi: -0.08, gdp: 0.05 }],
      ['National AI Safety & Sandboxes', 'Pro-innovation regulatory testbeds for fintech & medical AI.', { biz: 3, youth: 2 }],
      ['Flood-Forecasting Satellite Radar', '7-day AI river-basin warnings cutting monsoon disaster losses.', { disaster: 5, rural: 2 }],
      ['Pumped-Hydro Peak Power Storage', 'Turns hill reservoirs into giant zero-carbon grid batteries.', { cpi: -0.1, disaster: 2 }]
    ],
    Foreign: [
      ['International Solar Alliance Expansion', 'Positions India as global clean-energy leader across 120 countries.', { inf: 4, autonomy: 2 }],
      ['Coalition for Disaster Resilient Infra', 'Exports Indian cyclone and quake engineering standards worldwide.', { inf: 3, disaster: 2 }],
      ['Voice of Global South Ministerial', 'Institutionalizes annual developing-nation agenda chaired by Delhi.', { inf: 4, autonomy: 3 }],
      ['UPI International Corridor Diplomacy', 'Links instant Rupee payments with Singapore, UAE, France & Sri Lanka.', { forex: 7, inf: 3 }],
      ['Quad Indo-Pacific Maritime Fellowship', 'Joint satellite maritime policing with US, Japan & Australia.', { us: 5, japan: 5, ior: 3 }],
      ['Neighbourhood First Power Grid Ring', 'Cross-border electricity links with Nepal, Bhutan & Bangladesh.', { sa: 7, inf: 2 }],
      ['SAGAR Indian Ocean Health & Hydrography', 'Naval hospital ships & seabed mapping winning IOR island goodwill.', { ior: 4, inf: 3 }],
      ['India-Africa Digital & Pharma Pact', 'Exports low-cost generic medicines and India Stack across Africa.', { inf: 4, forex: 6 }],
      ['Global Biofuels Alliance', 'Builds global ethanol & SAF standards led by India, Brazil & US.', { us: 4, inf: 3 }],
      ['Critical Minerals Security Partnership', 'Secures overseas lithium & cobalt equity stakes for EV fabs.', { autonomy: 4, biz: 2 }],
      ['Pravasi Bharatiya Diaspora Bond Desk', 'Dedicated investment concierge for 35 million overseas Indians.', { forex: 9, inf: 2 }],
      ['Act East Trilateral Highway Push', 'Strategic road connectivity linking Northeast India to Thailand/ASEAN.', { asean: 7, gdp: 0.05 }],
      ['International Yoga & Cultural Centres', 'Soft-power diplomacy across 90 embassies lifting global image.', { inf: 3, urban: 1 }],
      ['Indian Technical & Economic Coop (ITEC)', 'Trains foreign civil servants, engineers & officers in India.', { inf: 4, sa: 4 }],
      ['Rupee Vostro Trade Settlement Banks', 'Allows 30+ partner countries to settle bilateral trade in INR.', { autonomy: 5, forex: 6 }],
      ['Arctic & Polar Research Station Upgrade', 'Expands Himadri Arctic & Bharati Antarctic scientific footprint.', { inf: 3, space: 2 }],
      ['Global Counter-Terror Finance Taskforce', 'Leads FATF & UN intelligence cooperation against terror funding.', { stab: 3, inf: 3 }],
      ['Gulf Strategic Sovereign Wealth Desk', 'Fast-tracks UAE, Saudi & Qatari infrastructure equity into India.', { gulf: 7, forex: 8 }],
      ['Indo-EU Trade & Technology Council', 'Aligns AI standards, green hydrogen and semiconductor supply.', { eu: 7, biz: 2 }],
      ['Mission LiFE Climate Leadership', 'Global sustainable-lifestyle compact elevating India at UN summits.', { inf: 4, autonomy: 2 }]
    ]
  };

  const SCHEMES_100 = [];
  let sIdx = 1;
  Object.entries(SCHEME_BLUEPRINTS).forEach(([cat, items]) => {
    items.forEach(([name, desc, fx]) => {
      SCHEMES_100.push({ id: `SCH_${String(sIdx++).padStart(3, '0')}`, cat, name, desc, pc: 4 + (sIdx % 4), fx });
    });
  });

  /* -------------------- STATE & AUDIO ENGINE ---------------------------- */
  const audioEl = new Audio();
  audioEl.loop = true;
  audioEl.volume = 0.45;
  let ostPlaying = false;
  let currentTrackIdx = 0;
  let currentTex = 'vector';
  let activeV30Tab = 'seats543';
  let seatsFilter = 'all';
  let schemeFilter = 'all';

  function clamp(v, min, max) {
    return window.RaisinaBridge ? window.RaisinaBridge.clamp(v, min, max) : Math.min(max, Math.max(min, v));
  }

  function ensureV30State(s) {
    if (!s.v30) {
      s.v30 = {
        enactedSchemes: [],
        seatBoosts: {} // constituencyId -> numeric vote share boost
      };
    }
    return s.v30;
  }

  function loadTrack(idx, autoPlay = false) {
    currentTrackIdx = ((idx % OST_TRACKS.length) + OST_TRACKS.length) % OST_TRACKS.length;
    const tr = OST_TRACKS[currentTrackIdx];
    audioEl.src = tr.src;
    if ($('ost-track-name')) $('ost-track-name').textContent = tr.title;
    renderOstTrackList();
    if (autoPlay) {
      audioEl.play().then(() => {
        ostPlaying = true;
        updateOstUI();
      }).catch(() => {
        ostPlaying = false;
        updateOstUI();
      });
    }
  }

  function toggleOstPlay() {
    if (!audioEl.src) loadTrack(currentTrackIdx, false);
    if (ostPlaying) {
      audioEl.pause();
      ostPlaying = false;
      updateOstUI();
    } else {
      audioEl.play().then(() => {
        ostPlaying = true;
        updateOstUI();
      }).catch(() => {
        if (window.RaisinaBridge) window.RaisinaBridge.showToast('Audio file not ready or blocked by browser autoplay.', 'warn');
      });
    }
  }

  function updateOstUI() {
    const dock = $('ost-player-dock');
    const playBtn = $('btn-ost-play');
    if (dock) dock.classList.toggle('playing', ostPlaying);
    if (playBtn) playBtn.textContent = ostPlaying ? '❚❚ PAUSE OST' : '▶ PLAY OST';
    const hudBtn = $('btn-ost-toggle');
    if (hudBtn) hudBtn.textContent = ostPlaying ? '♫ PLAYING' : '♫ OST';
  }

  function renderOstTrackList() {
    const el = $('ost-track-list');
    if (!el) return;
    el.innerHTML = OST_TRACKS.map((t, i) => `
      <button type="button" class="ost-track-btn ${i === currentTrackIdx ? 'active' : ''}" data-pick-ost="${i}">
        <span>${t.title}</span>
        <span class="mono" style="opacity:0.75;">${t.mood}</span>
      </button>
    `).join('');
    el.querySelectorAll('[data-pick-ost]').forEach((b) => {
      b.addEventListener('click', () => loadTrack(Number(b.dataset.pickOst), true));
    });
  }

  function autoAdaptOst(s) {
    const chk = $('ost-auto-adapt');
    if (!ostPlaying || !chk || !chk.checked) return;
    const hasStandoff = s.v15 && s.v15.activeCrisis;
    const monthsLeft = Math.max(0, s.term * 60 - s.month);
    const maxTens = Math.max(s.defence.sectors.northern_border.tension, s.defence.sectors.western_border.tension, s.defence.sectors.indian_ocean.tension);
    let want = 0;
    if (hasStandoff) want = 3;
    else if (monthsLeft <= 6) want = 5;
    else if (maxTens >= 50) want = 2;
    else if (s.activeTab === 'infra') want = 4;
    else if (s.month >= 6) want = 1;
    if (want !== currentTrackIdx) loadTrack(want, true);
  }

  /* ------------------ 2K MAP BACKDROP SWITCHER -------------------------- */
  function setMapBackdrop(texKey) {
    currentTex = texKey;
    const img = $('map-backdrop-2k');
    const stage = $('map-stage');
    if (!img || !stage) return;
    const src = MAP_TEX_FILES[texKey];
    if (!src) {
      img.classList.add('hidden');
      stage.classList.remove('has-backdrop-2k');
    } else {
      img.src = src;
      img.classList.remove('hidden');
      stage.classList.add('has-backdrop-2k');
    }
    document.querySelectorAll('.map-backdrop-controls [data-map-tex]').forEach((b) => {
      b.classList.toggle('active', b.dataset.mapTex === texKey);
    });
  }

  /* ------------------ 543 SEAT LIVE PROJECTION ENGINE ------------------- */
  function evaluate543Seats(s) {
    const B = window.RaisinaBridge;
    const v30 = ensureV30State(s);
    const db = window.RAISINA_CONSTITUENCIES_543 || [];
    const app = B.getApproval(s);
    const sec = B.getSecurityIndex(s);
    const econShift = (s.economy.gdpGrowth - 6.4) * 2.2 - Math.max(0, s.economy.inflation - 5.2) * 2.8;
    const regBoost = (s.v15 && s.v15.regionBoost) || {};
    const regKeyMap = { North: 'north', West: 'west', South: 'south', East: 'east', Northeast: 'ne' };

    let safe = 0, lean = 0, toss = 0, opp = 0;
    const list = db.map((c) => {
      const demo = c.urbanPct > 55 ? s.demographics.urban : s.demographics.rural;
      const rBoost = (regBoost[regKeyMap[c.region]] || 0) * 0.45;
      const localBoost = v30.seatBoosts[c.id] || 0;
      const share = clamp(c.baseLean + (app - 56) * 0.45 + (demo - 56) * 0.25 + (sec - 72) * 0.12 + econShift + rBoost + localBoost, 14, 82);
      let status = 'OPP';
      if (share >= 54) { status = 'SAFE'; safe++; }
      else if (share >= 48) { status = 'LEAN'; lean++; }
      else if (share >= 43) { status = 'TOSSUP'; toss++; }
      else { status = 'OPP'; opp++; }
      return { ...c, share: Number(share.toFixed(1)), status, localBoost };
    });
    return { list, safe, lean, toss, opp, projectedWin: safe + lean + Math.round(toss * 0.5) };
  }

  function applySchemeEffect(s, fx) {
    if (fx.gdp) s.modifiers.gdpGrowth += fx.gdp;
    if (fx.cpi) s.modifiers.inflation += fx.cpi;
    if (fx.def) s.economy.deficit += fx.def;
    if (fx.debt) s.economy.debt += fx.debt;
    if (fx.forex) s.economy.forex += fx.forex;
    if (fx.unemp) s.economy.unemployment += fx.unemp;
    if (fx.urban) s.demographics.urban += fx.urban;
    if (fx.rural) s.demographics.rural += fx.rural;
    if (fx.youth) s.demographics.youth += fx.youth;
    if (fx.biz) s.demographics.business += fx.biz;
    if (fx.stab) s.home.stability += fx.stab;
    if (fx.cyber) s.home.cyber += fx.cyber;
    if (fx.disaster) s.home.disaster += fx.disaster;
    if (fx.inf) s.diplomacy.influence += fx.inf;
    if (fx.autonomy) s.diplomacy.autonomy += fx.autonomy;
    if (fx.ind) s.defence.indigenousRatio += fx.ind;
    if (fx.ready) Object.values(s.defence.branches).forEach((b) => { b.readiness += fx.ready; });
    if (fx.mod) Object.values(s.defence.branches).forEach((b) => { b.modernization += fx.mod; });
    if (fx.north) s.defence.sectors.northern_border.readiness += fx.north;
    if (fx.west) s.defence.sectors.western_border.readiness += fx.west;
    if (fx.ior) s.defence.sectors.indian_ocean.readiness += fx.ior;
    if (fx.space) s.defence.sectors.cyber_space.readiness += fx.space;
    if (fx.us) s.diplomacy.nations.us.relation += fx.us;
    if (fx.eu) s.diplomacy.nations.eu.relation += fx.eu;
    if (fx.japan) s.diplomacy.nations.japan.relation += fx.japan;
    if (fx.gulf) s.diplomacy.nations.gulf.relation += fx.gulf;
    if (fx.asean) s.diplomacy.nations.asean.relation += fx.asean;
    if (fx.sa) s.diplomacy.nations.south_asia.relation += fx.sa;
  }

  /* ------------------ MODAL RENDERING (543 SEATS & 100 SCHEMES) --------- */
  function openV30Modal(tab = 'seats543') {
    const B = window.RaisinaBridge;
    if (B) { B.setSpeed(0); B.AudioEngine.click(); }
    switchV30Tab(tab);
    $('modal-v30').classList.remove('hidden');
  }

  function switchV30Tab(tab) {
    activeV30Tab = tab;
    document.querySelectorAll('#v30-tabs [data-v30-tab]').forEach((b) => b.classList.toggle('active', b.dataset.v30Tab === tab));
    $('v30-panel-seats543').classList.toggle('hidden', tab !== 'seats543');
    $('v30-panel-schemes100').classList.toggle('hidden', tab !== 'schemes100');
    renderV30Content();
  }

  function renderV30Content() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    const v30 = ensureV30State(s);

    if (activeV30Tab === 'seats543') {
      const ev = evaluate543Seats(s);
      $('seats543-tally-strip').innerHTML = `
        <div class="metric-box"><span class="metric-label">PROJECTED LOK SABHA</span><span class="metric-val mono ${ev.projectedWin >= 272 ? 'val-good' : 'val-danger'}">${ev.projectedWin} / 543</span><span class="metric-sub">272 Majority Mark</span></div>
        <div class="metric-box"><span class="metric-label">SAFE / LEAN GOVT</span><span class="metric-val mono val-good">${ev.safe} / ${ev.lean}</span><span class="metric-sub">Core Coalition Base</span></div>
        <div class="metric-box"><span class="metric-label">BATTLEGROUND TOSS-UPS</span><span class="metric-val mono val-warn">${ev.toss}</span><span class="metric-sub">Target with Campaigns</span></div>
        <div class="metric-box"><span class="metric-label">OPPOSITION LEADING</span><span class="metric-val mono val-danger">${ev.opp}</span><span class="metric-sub">Requires Swing Uplift</span></div>
      `;

      const q = ($('seats543-search') ? $('seats543-search').value : '').trim().toLowerCase();
      const filtered = ev.list.filter((c) => {
        if (seatsFilter !== 'all' && c.status !== seatsFilter) return false;
        if (q && !c.name.toLowerCase().includes(q) && !c.state.toLowerCase().includes(q) && !c.keyIssue.toLowerCase().includes(q)) return false;
        return true;
      });

      // Render top 90 matching cards smoothly (user can narrow with search/filters)
      const shown = filtered.slice(0, 96);
      $('seats543-grid').innerHTML = shown.map((c) => {
        const badgeCls = c.status === 'SAFE' ? 'badge-emerald' : c.status === 'LEAN' ? 'badge-blue' : c.status === 'TOSSUP' ? 'badge-saffron' : 'badge-crimson';
        return `
          <div class="seat-card st-${c.status}">
            <div class="item-top-row">
              <strong style="font-size:12px;">${B.esc(c.name)}</strong>
              <span class="badge mono ${badgeCls}">${c.share}% · ${c.status}</span>
            </div>
            <div class="nation-meta">
              <span>${B.esc(c.state)}</span>
              <span class="mono">${c.urbanPct}% Urban</span>
            </div>
            <span class="small-muted">${B.esc(c.keyIssue)} ${c.localBoost ? `(+${c.localBoost} Rally)` : ''}</span>
            <button type="button" class="btn-secondary" style="padding:4px 7px;font-size:10.5px;" data-boost-seat="${c.id}">STAR CAMPAIGN (-3 PC)</button>
          </div>
        `;
      }).join('') + (filtered.length > shown.length ? `<div class="seat-card"><span class="small-muted">Showing ${shown.length} of ${filtered.length} matching seats. Type a State or Seat name above to filter all 543 constituencies.</span></div>` : '');

      $('seats543-grid').querySelectorAll('[data-boost-seat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.boostSeat;
          if (s.parliament.politicalCapital < 3) return B.showToast('Need 3 Political Capital for Star Campaigner Rally.', 'warn');
          s.parliament.politicalCapital -= 3;
          v30.seatBoosts[cid] = clamp((v30.seatBoosts[cid] || 0) + 6, 0, 18);
          B.AudioEngine.click();
          B.showToast('Constituency rally lifted local vote share (+6%)!', 'success');
          B.renderAll();
          renderV30Content();
        });
      });
    } else {
      $('schemes-active-badge').textContent = `${v30.enactedSchemes.length} / ${SCHEMES_100.length} ENACTED`;
      const q = ($('schemes-search') ? $('schemes-search').value : '').trim().toLowerCase();
      const filtered = SCHEMES_100.filter((sc) => {
        if (schemeFilter !== 'all' && sc.cat !== schemeFilter) return false;
        if (q && !sc.name.toLowerCase().includes(q) && !sc.desc.toLowerCase().includes(q) && !sc.cat.toLowerCase().includes(q)) return false;
        return true;
      });

      $('schemes-grid').innerHTML = filtered.map((sc) => {
        const done = v30.enactedSchemes.includes(sc.id);
        return `
          <div class="tech-card ${done ? 'done' : ''}">
            <div class="item-top-row">
              <span class="badge badge-neutral mono">${B.esc(sc.cat)}</span>
              <span class="badge mono ${done ? 'badge-emerald' : 'badge-saffron'}">${done ? 'ACTIVE SCHEME' : `-${sc.pc} PC`}</span>
            </div>
            <h4>${B.esc(sc.name)}</h4>
            <p>${B.esc(sc.desc)}</p>
            <button type="button" class="${done ? 'btn-ghost' : 'btn-primary'}" data-enact-scheme="${sc.id}" ${done ? 'disabled' : ''}>
              ${done ? 'ENACTED NATIONWIDE' : `LAUNCH SCHEME (-${sc.pc} PC)`}
            </button>
          </div>
        `;
      }).join('');

      $('schemes-grid').querySelectorAll('[data-enact-scheme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sc = SCHEMES_100.find((x) => x.id === btn.dataset.enactScheme);
          if (!sc || v30.enactedSchemes.includes(sc.id)) return;
          if (s.parliament.politicalCapital < sc.pc) return B.showToast(`Need ${sc.pc} Political Capital.`, 'warn');
          s.parliament.politicalCapital -= sc.pc;
          v30.enactedSchemes.push(sc.id);
          applySchemeEffect(s, sc.fx);
          B.clampAllState();
          B.addTicker(s, `NATIONAL SCHEME LAUNCHED: "${sc.name}" rolled out across India.`);
          B.AudioEngine.success();
          B.showToast(`Enacted Scheme: ${sc.name}!`, 'success');
          B.renderAll();
          renderV30Content();
        });
      });
    }
  }

  /* --------------------------- INIT & RENDER ---------------------------- */
  function onInit() {
    renderOstTrackList();
    updateOstUI();

    if ($('btn-ost-toggle')) {
      $('btn-ost-toggle').addEventListener('click', () => {
        $('ost-player-dock').classList.toggle('hidden');
      });
    }
    if ($('btn-ost-close')) $('btn-ost-close').addEventListener('click', () => $('ost-player-dock').classList.add('hidden'));
    if ($('btn-ost-play')) $('btn-ost-play').addEventListener('click', toggleOstPlay);
    if ($('btn-ost-prev')) $('btn-ost-prev').addEventListener('click', () => loadTrack(currentTrackIdx - 1, true));
    if ($('btn-ost-next')) $('btn-ost-next').addEventListener('click', () => loadTrack(currentTrackIdx + 1, true));
    if ($('ost-volume')) {
      $('ost-volume').addEventListener('input', (ev) => {
        audioEl.volume = Number(ev.target.value) / 100;
      });
    }

    // 2K Map Backdrop Buttons
    document.querySelectorAll('.map-backdrop-controls [data-map-tex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMapBackdrop(btn.dataset.mapTex);
        if (window.RaisinaBridge) window.RaisinaBridge.AudioEngine.click();
      });
    });

    // 543 Seats & 100 Schemes Modal
    if ($('btn-seats543-open')) $('btn-seats543-open').addEventListener('click', () => openV30Modal('seats543'));
    if ($('btn-close-v30')) $('btn-close-v30').addEventListener('click', () => $('modal-v30').classList.add('hidden'));
    document.querySelectorAll('#v30-tabs [data-v30-tab]').forEach((b) => {
      b.addEventListener('click', () => switchV30Tab(b.dataset.v30Tab));
    });
    if ($('seats543-search')) $('seats543-search').addEventListener('input', renderV30Content);
    document.querySelectorAll('#seats543-filters [data-s543-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        seatsFilter = b.dataset.s543Filter;
        document.querySelectorAll('#seats543-filters [data-s543-filter]').forEach((x) => x.classList.toggle('active', x === b));
        renderV30Content();
      });
    });
    if ($('schemes-search')) $('schemes-search').addEventListener('input', renderV30Content);
    document.querySelectorAll('#schemes-filters [data-sch-filter]').forEach((b) => {
      b.addEventListener('click', () => {
        schemeFilter = b.dataset.schFilter;
        document.querySelectorAll('#schemes-filters [data-sch-filter]').forEach((x) => x.classList.toggle('active', x === b));
        renderV30Content();
      });
    });

    // Hotkeys: C = 543 Seats & 100 Schemes, M = Soundtrack Dock
    document.addEventListener('keydown', (ev) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const k = ev.key.toLowerCase();
      if (k === 'c') openV30Modal('seats543');
      else if (k === 'm') $('ost-player-dock').classList.toggle('hidden');
      else if (ev.key === 'Escape' && $('modal-v30')) $('modal-v30').classList.add('hidden');
    });
  }

  function onPassiveTick() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    ensureV30State(s);
    autoAdaptOst(s);
  }

  function onRender() {
    const B = window.RaisinaBridge;
    if (!B) return;
    const s = B.getState();
    ensureV30State(s);
    if ($('modal-v30') && !$('modal-v30').classList.contains('hidden')) {
      renderV30Content();
    }
  }

  window.RaisinaGrandV30 = { onInit, onPassiveTick, onRender };
})();