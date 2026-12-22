import fs from 'fs';
import path from 'path';

const audioDir = path.join(process.cwd(), 'assets', 'audio');
const mapsDir  = path.join(process.cwd(), 'assets', 'maps');
const dataDir  = path.join(process.cwd(), 'data');
fs.mkdirSync(audioDir, { recursive: true });
fs.mkdirSync(mapsDir, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });

/* ---------------- FAST SINE WAVETABLE (4096 SAMPLES) ---------------- */
const TABLE_SIZE = 4096;
const SIN = new Float32Array(TABLE_SIZE);
for (let i = 0; i < TABLE_SIZE; i++) SIN[i] = Math.sin((i / TABLE_SIZE) * Math.PI * 2);
const fastSin = (phase) => SIN[((phase % 1) + 1) % 1 * TABLE_SIZE | 0];

/* ---------------- 1. SYNTHESIZE 6 LOSSLESS STEREO WAV TRACKS (~111 MB) ---------------- */
const TRACKS = [
  { file: '01_raisina_dawn.wav',    sec: 105, root: 146.83, scale: [1, 1.125, 1.25, 1.406, 1.5, 1.687, 1.875, 2], bpm: 64,  mood: 'calm' },
  { file: '02_south_block_ops.wav', sec: 105, root: 110.00, scale: [1, 1.125, 1.2, 1.333, 1.5, 1.6, 1.8, 2],     bpm: 84,  mood: 'focus' },
  { file: '03_himalayan_watch.wav', sec: 105, root: 130.81, scale: [1, 1.067, 1.25, 1.333, 1.5, 1.6, 1.875, 2],  bpm: 72,  mood: 'tense' },
  { file: '04_red_alert_cmd.wav',   sec: 105, root: 98.00,  scale: [1, 1.067, 1.2, 1.333, 1.5, 1.6, 1.8, 2],     bpm: 118, mood: 'alert' },
  { file: '05_isro_orbital.wav',    sec: 105, root: 164.81, scale: [1, 1.125, 1.25, 1.5, 1.667, 2, 2.25, 2.5],   bpm: 78,  mood: 'space' },
  { file: '06_election_night.wav',  sec: 105, root: 130.81, scale: [1, 1.125, 1.25, 1.333, 1.5, 1.667, 1.875, 2], bpm: 108, mood: 'triumph' }
];

function writeWavHeader(fd, totalFrames, sampleRate = 44100) {
  const dataBytes = totalFrames * 4; // 16-bit stereo = 4 bytes/frame
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + dataBytes, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(2, 22);
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * 4, 28);
  h.writeUInt16LE(4, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(dataBytes, 40);
  fs.writeSync(fd, h, 0, 44, 0);
}

console.log('[1/3] Synthesizing 6 Lossless 44.1kHz Stereo War Room Soundtracks (~111 MB)...');
const SR = 44100;
const chunkFrames = SR; // 1 second per write buffer
const chunkBuf = Buffer.allocUnsafe(chunkFrames * 4);

for (const tr of TRACKS) {
  const outPath = path.join(audioDir, tr.file);
  const totalFrames = tr.sec * SR;
  const fd = fs.openSync(outPath, 'w');
  writeWavHeader(fd, totalFrames, SR);

  const beatSec = 60 / tr.bpm;
  let phDrone1 = 0, phDrone2 = 0, phSub = 0, phMel = 0, phHarm = 0, phPulse = 0;

  for (let sec = 0; sec < tr.sec; sec++) {
    const bar = Math.floor(sec / (beatSec * 4));
    const chordIdx = bar % 4;
    const chordMults = [1, 1.25, 1.5, 1.125];
    const padFreq = tr.root * chordMults[chordIdx];
    const melNote = tr.root * 2 * tr.scale[(bar * 3 + sec) % tr.scale.length];

    for (let i = 0; i < chunkFrames; i++) {
      const globalF = sec * SR + i;
      const t = globalF / SR;

      // Smooth fade in/out at track edges for seamless looping
      let envMaster = 0.78;
      if (t < 2.5) envMaster *= t / 2.5;
      else if (t > tr.sec - 2.5) envMaster *= (tr.sec - t) / 2.5;

      // Tanpura-style fifth drone + warm orchestral pad
      phDrone1 += tr.root / SR;
      phDrone2 += (tr.root * 1.498) / SR;
      phSub    += (padFreq * 0.5) / SR;
      phMel    += melNote / SR;
      phHarm   += (melNote * 1.5) / SR;
      phPulse  += (tr.root * 0.5) / SR;

      const swell = 0.65 + 0.35 * fastSin(t * 0.08);
      const drone = (fastSin(phDrone1) * 0.24 + fastSin(phDrone2) * 0.16 + fastSin(phSub) * 0.22) * swell;

      // Rhythmic motif envelope
      const beatFrac = (t % beatSec) / beatSec;
      const noteEnv = Math.exp(-beatFrac * (tr.mood === 'alert' ? 6.5 : tr.mood === 'space' ? 2.2 : 3.8));
      const melody = (fastSin(phMel) * 0.20 + fastSin(phHarm) * 0.09) * noteEnv;

      // Sub-pulse for tense / alert / election tracks
      let pulse = 0;
      if (tr.mood === 'alert' || tr.mood === 'triumph' || tr.mood === 'focus') {
        const subBeat = (t % (beatSec * 0.5)) / (beatSec * 0.5);
        pulse = fastSin(phPulse) * Math.exp(-subBeat * 9) * (tr.mood === 'alert' ? 0.26 : 0.15);
      }

      // Subtle stereo panning shimmer
      const panL = 0.86 + 0.14 * fastSin(t * 0.21);
      const panR = 0.86 + 0.14 * fastSin(t * 0.21 + 0.5);

      const sampleL = Math.max(-0.95, Math.min(0.95, (drone + melody * panL + pulse) * envMaster));
      const sampleR = Math.max(-0.95, Math.min(0.95, (drone + melody * panR + pulse) * envMaster));

      const off = i * 4;
      chunkBuf.writeInt16LE((sampleL * 32767) | 0, off);
      chunkBuf.writeInt16LE((sampleR * 32767) | 0, off + 2);
    }
    fs.writeSync(fd, chunkBuf, 0, chunkBuf.length);
  }
  fs.closeSync(fd);
  console.log(`   -> ${tr.file} (${(totalFrames * 4 / 1048576).toFixed(1)} MB)`);
}

/* ---------------- 2. GENERATE 3x 2K (2048x1456) TACTICAL MAP TEXTURES (~27 MB) ---------------- */
console.log('[2/3] Rendering 3 High-Res 2K (2048x1456) Tactical Map Textures (~27 MB)...');
const W = 2048, H = 1456;
const rowBytes = W * 3; // 6144 (exact multiple of 4)
const imgBytes = rowBytes * H;

function writeBmpHeader(fd) {
  const h = Buffer.alloc(54);
  h.write('BM', 0);
  h.writeUInt32LE(54 + imgBytes, 2);
  h.writeUInt32LE(54, 10);
  h.writeUInt32LE(40, 14);
  h.writeInt32LE(W, 18);
  h.writeInt32LE(-H, 22); // top-down DIB
  h.writeUInt16LE(1, 26);
  h.writeUInt16LE(24, 28);
  h.writeUInt32LE(imgBytes, 34);
  fs.writeSync(fd, h, 0, 54, 0);
}

// Fast deterministic value noise for crisp Himalayan/Deccan terrain relief
function hash2(x, y) {
  let n = (x * 374761393 + y * 668265263) ^ (x * 1274126177);
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}
function smoothNoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y) {
  return smoothNoise(x, y) * 0.55 + smoothNoise(x * 2.1, y * 2.1) * 0.30 + smoothNoise(x * 4.3, y * 4.3) * 0.15;
}

// Key Indian metro coordinates normalized to 760x540 SVG map space
const CITIES = [
  [0.437, 0.326, 1.3], // Delhi NCR
  [0.395, 0.545, 1.2], // Mumbai-Pune
  [0.458, 0.676, 1.1], // Bengaluru
  [0.520, 0.680, 1.0], // Chennai
  [0.608, 0.440, 1.1], // Kolkata
  [0.478, 0.585, 1.0], // Hyderabad
  [0.345, 0.465, 0.95],// Ahmedabad-Surat
  [0.525, 0.388, 0.9], // Patna-Lucknow
  [0.635, 0.365, 0.85],// Siliguri-Guwahati
  [0.410, 0.245, 0.8], // Chandigarh-Amritsar
  [0.462, 0.745, 0.85],// Kochi-Vizhinjam
  [0.739, 0.744, 0.75] // Port Blair
];

const MAP_MODES = [
  { file: 'sat_night_2k.bmp', mode: 'night' },
  { file: 'topo_relief_2k.bmp', mode: 'topo' },
  { file: 'maritime_sonar_2k.bmp', mode: 'sonar' }
];

const rowBuf = Buffer.allocUnsafe(rowBytes);

for (const mm of MAP_MODES) {
  const fd = fs.openSync(path.join(mapsDir, mm.file), 'w');
  writeBmpHeader(fd);

  for (let y = 0; y < H; y++) {
    const ny = y / H;
    const gridY = (y % 96 === 0);
    for (let x = 0; x < W; x++) {
      const nx = x / W;
      const gridX = (x % 96 === 0);

      // Approximate Indian peninsula + northern landmass mask for stylized 2K terrain
      const dx = (nx - 0.47) * 1.45;
      const dy = (ny - 0.44) * 1.25;
      const penin = Math.exp(-(dx * dx * 3.8 + dy * dy * 2.4));
      const himalaya = Math.exp(-((ny - 0.22) * 8.5) ** 2) * Math.exp(-((nx - 0.52) * 2.6) ** 2);
      const nVal = fbm(nx * 14, ny * 10);
      const land = penin + himalaya * 0.65 + (nVal - 0.45) * 0.22;

      let r = 8, g = 14, b = 24;

      if (mm.mode === 'night') {
        r = 5 + (land > 0.42 ? 12 * nVal : 2);
        g = 11 + (land > 0.42 ? 18 * nVal : 8 * (1 - ny * 0.3));
        b = 22 + (land > 0.42 ? 22 * nVal : 20 * (1 - ny * 0.2));

        // Glowing golden-amber metro lights
        let glow = 0;
        for (let c = 0; c < CITIES.length; c++) {
          const cdx = nx - CITIES[c][0], cdy = ny - CITIES[c][1];
          const d2 = cdx * cdx + cdy * cdy;
          if (d2 < 0.0045) glow += Math.exp(-d2 * 1450) * CITIES[c][2];
        }
        if (glow > 0.02) {
          const sparkle = 0.75 + 0.25 * hash2(x >> 1, y >> 1);
          r += glow * 235 * sparkle;
          g += glow * 175 * sparkle;
          b += glow * 68 * sparkle;
        }
      } else if (mm.mode === 'topo') {
        if (land < 0.40) {
          // Ocean bathymetry gradient
          const depth = Math.max(0, land / 0.40);
          r = 6 + depth * 12;
          g = 16 + depth * 28;
          b = 34 + depth * 46;
        } else {
          const elev = Math.min(1, (land - 0.40) * 1.7 + himalaya * 0.7);
          if (elev > 0.78) { r = 135 + elev * 60; g = 128 + elev * 58; b = 125 + elev * 60; } // Himalayan peaks
          else if (elev > 0.52) { r = 68 + elev * 64; g = 62 + elev * 42; b = 38 + elev * 20; } // Deccan / ridges
          else { r = 20 + elev * 34; g = 52 + elev * 48; b = 36 + elev * 20; } // Plains
        }
      } else {
        // Maritime sonar contours
        const contour = Math.abs(Math.sin((land * 18 + nVal * 3) * Math.PI)) < 0.07 ? 1 : 0;
        r = 5 + contour * 18;
        g = 18 + (land > 0.42 ? 14 : 26 * (1 - ny * 0.4)) + contour * 44;
        b = 32 + (land > 0.42 ? 16 : 48 * (1 - ny * 0.3)) + contour * 64;
      }

      if (gridX || gridY) { r += 10; g += 14; b += 18; }

      const o = x * 3;
      rowBuf[o]     = Math.min(255, Math.max(0, b | 0));
      rowBuf[o + 1] = Math.min(255, Math.max(0, g | 0));
      rowBuf[o + 2] = Math.min(255, Math.max(0, r | 0));
    }
    fs.writeSync(fd, rowBuf, 0, rowBytes);
  }
  fs.closeSync(fd);
  console.log(`   -> ${mm.file} (${((54 + imgBytes) / 1048576).toFixed(1)} MB)`);
}

/* ---------------- 3. GENERATE EXACT 543-CONSTITUENCY LOK SABHA DB ---------------- */
console.log('[3/3] Building Complete 543-Seat Lok Sabha Constituency Database...');

const STATE_SEAT_SPEC = [
  ['Uttar Pradesh', 'North', 80, ['Varanasi','Lucknow','Amethi','Raebareli','Prayagraj','Gorakhpur','Kanpur','Agra','Gautam Buddha Nagar','Ghaziabad','Meerut','Mathura','Ayodhya (Faizabad)','Aligarh','Bareilly','Moradabad','Saharanpur','Muzaffarnagar','Jhansi','Aligarh','Azamgarh','Jaunpur','Ballia','Ghazipur','Mirzapur','Sultanpur','Pratapgarh','Sitapur','Unnao','Hardoi','Shahjahanpur','Kheri','Pilibhit','Rampur','Sambhal','Amroha','Bijnor','Nagina','Kairana','Baghpat','Bulandshahr','Hathras','Firozabad','Mainpuri','Etah','Badaun','Aonla','Farrukhabad','Etawah','Kannauj','Akbarpur','Jalaun','Hamirpur','Banda','Fatehpur','Kaushambi','Phulpur','Barabanki','Ambedkar Nagar','Bahraich','Kaiserganj','Shrawasti','Gonda','Domariyaganj','Basti','Sant Kabir Nagar','Maharajganj','Kushinagar','Deoria','Bansgaon','Lalganj','Ghosi','Salempur','Machhlishahr','Chandauli','Robertsganj','Bhadohi','Dhaurahra','Misrikh','Mohanlalganj']],
  ['Maharashtra', 'West', 48, ['Mumbai South','Mumbai North','Mumbai North West','Mumbai North East','Mumbai North Central','Mumbai South Central','Thane','Kalyan','Pune','Baramati','Nagpur','Nashik','Aurangabad (Chh. Sambhajinagar)','Kolhapur','Solapur','Satara','Sangli','Ratnagiri-Sindhudurg','Raigad','Palghar','Bhiwandi','Maval','Shirur','Ahmednagar','Shirdi','Beed','Latur','Osmanabad','Nanded','Parbhani','Hingoli','Jalna','Dindori','Dhule','Nandurbar','Jalgaon','Raver','Buldhana','Akola','Amravati','Wardha','Ramtek','Bhandara-Gondiya','Gadchiroli-Chimur','Chandrapur','Yavatmal-Washim','Hatkanangle','Madha']],
  ['West Bengal', 'East', 42, ['Kolkata Dakshin','Kolkata Uttar','Darjeeling','Jalpaiguri','Alipurduars','Cooch Behar','Raiganj','Balurghat','Maldaha Uttar','Maldaha Dakshin','Jangipur','Baharampur','Murshidabad','Krishnanagar','Ranaghat','Bangaon','Barrackpore','Dum Dum','Barasat','Basirhat','Jaynagar','Mathurapur','Diamond Harbour','Jadavpur','Howrah','Uluberia','Srerampur','Hooghly','Arambagh','Tamluk','Kanthi','Ghatal','Jhargram','Medinipur','Purulia','Bankura','Bishnupur','Bardhaman Purba','Bardhaman-Durgapur','Asansol','Bolpur','Birbhum']],
  ['Bihar', 'East', 40, ['Patna Sahib','Pataliputra','Gaya','Nalanda','Muzaffarpur','Darbhanga','Begusarai','Bhagalpur','Purnia','Katihar','Kishanganj','Araria','Supaul','Madhepura','Saharsa (Khagaria)','Madhubani','Jhanjharpur','Samastipur','Ujiarpur','Vaishali','Hajipur','Saran','Maharajganj (BR)','Siwan','Gopalganj','Valmiki Nagar','Paschim Champaran','Purvi Champaran','Sheohar','Sitamarhi','Munger','Banka','Jamui','Nawada','Jehanabad','Aurangabad (BR)','Karakat','Sasaram','Buxar','Arrah']],
  ['Tamil Nadu', 'South', 39, ['Chennai Central','Chennai South','Chennai North','Coimbatore','Madurai','Tiruchirappalli','Salem','Erode','Tiruppur','Nilgiris','Pollachi','Dindigul','Karur','Namakkal','Krishnagiri','Dharmapuri','Vellore','Arakkonam','Tiruvallur','Sriperumbudur','Kancheepuram','Arani','Viluppuram','Kallakurichi','Cuddalore','Chidambaram','Mayiladuthurai','Nagapattinam','Thanjavur','Sivaganga','Theni','Virudhunagar','Ramanathapuram','Thoothukkudi','Tenkasi','Tirunelveli','Kanniyakumari','Perambalur','Tiruvannamalai']],
  ['Madhya Pradesh', 'North', 29, ['Bhopal','Indore','Gwalior','Jabalpur','Ujjain','Vidisha','Guna','Morena','Bhind','Sagar','Tikamgarh','Damoh','Khajuraho','Satna','Rewa','Sidhi','Shahdol','Mandla','Balaghat','Chhindwara','Hoshangabad','Rajgarh','Dewas','Mandsaur','Ratlam','Dhar','Khargone','Khandwa','Betul']],
  ['Karnataka', 'South', 28, ['Bengaluru South','Bengaluru Central','Bengaluru North','Bengaluru Rural','Mysuru','Dakshina Kannada','Udupi Chikmagalur','Hassan','Mandya','Chamarajanagar','Kolar','Chikkballapur','Tumkur','Chitradurga','Davanagere','Shimoga','Uttara Kannada','Dharwad','Haveri','Belgaum','Chikkodi','Bagalkot','Bijapur','Gulbarga','Raichur','Bidar','Koppal','Bellary']],
  ['Gujarat', 'West', 26, ['Gandhinagar','Ahmedabad East','Ahmedabad West','Surat','Vadodara','Rajkot','Jamnagar','Bhavnagar','Kachchh','Banaskantha','Patan','Mahesana','Sabarkantha','Surendranagar','Porbandar','Junagadh','Amreli','Anand','Kheda','Panchmahal','Dahod','Chhota Udaipur','Bharuch','Bardoli','Navsari','Valsad']],
  ['Rajasthan', 'North', 25, ['Jaipur','Jaipur Rural','Jodhpur','Udaipur','Kota','Ajmer','Bikaner','Ganganagar','Churu','Jhunjhunu','Sikar','Alwar','Bharatpur','Karauli-Dholpur','Dausa','Tonk-Sawai Madhopur','Nagaur','Pali','Barmer','Jalore','Banswara','Chittorgarh','Rajsamand','Bhilwara','Jhalawar-Baran']],
  ['Andhra Pradesh', 'South', 25, ['Visakhapatnam','Vijayawada','Guntur','Tirupati','Rajahmundry','Kakinada','Nellore','Kurnool','Anantapur','Kadapa','Chittoor','Araku','Srikakulam','Vizianagaram','Anakapalli','Amalapuram','Narasapuram','Eluru','Machilipatnam','Narasaraopet','Bapatla','Ongole','Nandyal','Hindupur','Rajampet']],
  ['Odisha', 'East', 21, ['Bhubaneswar','Puri','Cuttack','Sambalpur','Berhampur','Balasore','Bhadrak','Jajpur','Dhenkanal','Kendrapara','Jagatsinghpur','Aska','Kandhamal','Kalahandi','Nabarangpur','Koraput','Bolangir','Bargarh','Sundargarh','Keonjhar','Mayurbhanj']],
  ['Kerala', 'South', 20, ['Thiruvananthapuram','Ernakulam','Wayanad','Kozhikode','Thrissur','Kannur','Kasaragod','Vadakara','Malappuram','Ponnani','Palakkad','Alathur','Chalakudy','Idukki','Kottayam','Alappuzha','Mavelikkara','Pathanamthitta','Kollam','Attingal']],
  ['Telangana', 'South', 17, ['Hyderabad','Secunderabad','Malkajgiri','Chevella','Warangal','Karimnagar','Nizamabad','Adilabad','Peddapalle','Zahirabad','Medak','Mahbubnagar','Nagarkurnool','Nalgonda','Bhongir','Mahabubabad','Khammam']],
  ['Assam', 'Northeast', 14, ['Guwahati','Dibrugarh','Jorhat','Silchar','Kaziranga','Sonitpur','Lakhimpur','Darrang-Udalguri','Kokrajhar','Dhubri','Barpeta','Nagaon','Diphu','Karimganj']],
  ['Jharkhand', 'East', 14, ['Ranchi','Jamshedpur','Dhanbad','Hazaribagh','Giridih','Kodarma','Chatra','Palamu','Lohardaga','Khunti','Singhbhum','Dumka','Godda','Rajmahal']],
  ['Punjab', 'North', 13, ['Amritsar','Ludhiana','Jalandhar','Patiala','Bathinda','Gurdaspur','Khadoor Sahib','Hoshiarpur','Anandpur Sahib','Fatehgarh Sahib','Faridkot','Firozpur','Sangrur']],
  ['Chhattisgarh', 'North', 11, ['Raipur','Bilaspur','Durg','Bastar','Korba','Surguja','Raigarh','Janjgir-Champa','Rajnandgaon','Mahasamund','Kanker']],
  ['Haryana', 'North', 10, ['Gurugram','Faridabad','Rohtak','Karnal','Ambala','Kurukshetra','Sirsa','Hisar','Sonipat','Bhiwani-Mahendragarh']],
  ['Delhi (NCT)', 'North', 7, ['New Delhi','Chandni Chowk','South Delhi','East Delhi','West Delhi','North East Delhi','North West Delhi']],
  ['Jammu & Kashmir', 'North', 5, ['Srinagar','Jammu','Baramulla','Anantnag-Rajouri','Udhampur']],
  ['Uttarakhand', 'North', 5, ['Tehri Garhwal','Garhwal','Almora','Nainital-Udhamsingh Nagar','Haridwar']],
  ['Himachal Pradesh', 'North', 4, ['Shimla','Mandi','Kangra','Hamirpur (HP)']],
  ['Arunachal Pradesh', 'Northeast', 2, ['Arunachal West','Arunachal East']],
  ['Goa', 'West', 2, ['North Goa','South Goa']],
  ['Manipur', 'Northeast', 2, ['Inner Manipur','Outer Manipur']],
  ['Meghalaya', 'Northeast', 2, ['Shillong','Tura']],
  ['Tripura', 'Northeast', 2, ['Tripura West','Tripura East']],
  ['Dadra & Nagar Haveli and Daman & Diu', 'West', 2, ['Dadra & Nagar Haveli','Daman & Diu']],
  ['Mizoram', 'Northeast', 1, ['Mizoram']],
  ['Nagaland', 'Northeast', 1, ['Nagaland']],
  ['Sikkim', 'Northeast', 1, ['Sikkim']],
  ['Andaman & Nicobar Islands', 'South', 1, ['Andaman & Nicobar Islands']],
  ['Chandigarh', 'North', 1, ['Chandigarh']],
  ['Ladakh', 'North', 1, ['Ladakh']],
  ['Lakshadweep', 'South', 1, ['Lakshadweep']],
  ['Puducherry', 'South', 1, ['Puducherry']]
];

const ISSUES = ['Inflation & Living Cost', 'Youth Jobs & Tech', 'Agri MSP & Irrigation', 'Highways & Rail Infra', 'National & Border Security'];
const constituencies = [];
let seq = 1;

for (const [stateName, region, count, names] of STATE_SEAT_SPEC) {
  const seen = new Set();
  for (let i = 0; i < count; i++) {
    let seatName = names[i] || `${stateName} Seat-${i + 1}`;
    if (seen.has(seatName)) seatName = `${seatName} (${i + 1})`;
    seen.add(seatName);

    const h = hash2(seq * 17, i * 31 + count);
    const urbanPct = Math.round(18 + h * 72);
    const baseLean = Math.round((region === 'North' || region === 'West' ? 49 : region === 'Northeast' ? 50 : 42) + (hash2(seq, 99) - 0.48) * 28);
    constituencies.push({
      id: `LS_${String(seq).padStart(3, '0')}`,
      code: seq,
      name: seatName,
      state: stateName,
      region,
      urbanPct,
      keyIssue: ISSUES[seq % ISSUES.length],
      baseLean
    });
    seq++;
  }
}

if (constituencies.length !== 543) {
  throw new Error(`Expected exactly 543 constituencies, got ${constituencies.length}`);
}

const dbOut = `/* Auto-generated 543 Lok Sabha Parliamentary Constituencies */\nwindow.RAISINA_CONSTITUENCIES_543 = ${JSON.stringify(constituencies)};\n`;
fs.writeFileSync(path.join(dataDir, 'constituencies_543.js'), dbOut, 'utf8');
console.log(`   -> data/constituencies_543.js (${constituencies.length} seats verified exact!)`);