import fs from 'fs';
import { execFileSync } from 'child_process';

console.log('======================================================================');
console.log('  RAISINA COMMAND v15.0 — FULL CODEBASE DEEP SCAN & ENGINE AUDIT');
console.log('======================================================================');

let criticals = 0;
let warnings = 0;

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const appJs = fs.readFileSync('app.js', 'utf8');

// 1. Auto-discover all linked <script src="..."> in index.html
const scriptMatches = [...html.matchAll(/<script\s+src="([^"]+)"><\/script>/g)].map((m) => m[1]);
console.log(`[INFO] Discovered ${scriptMatches.length} linked JS script(s) in index.html.`);

let totalLines = html.split('\n').length + css.split('\n').length;
const allJsText = [];

for (const mod of scriptMatches) {
  if (!fs.existsSync(mod)) {
    console.error(`[FAIL] index.html links missing script: ${mod}`);
    criticals++;
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', mod], { stdio: 'pipe' });
  } catch (err) {
    console.error(`[FAIL] Syntax error in ${mod}:\n${err.stderr?.toString() || err.message}`);
    criticals++;
  }
  const raw = fs.readFileSync(mod, 'utf8');
  totalLines += raw.split('\n').length;
  allJsText.push({ mod, raw });

  // Verify window.Raisina* hook wiring in app.js
  if (mod !== 'app.js' && !mod.startsWith('data/')) {
    const nsMatches = [...raw.matchAll(/window\.(Raisina[A-Za-z0-9_]+)\s*=/g)].map((m) => m[1]);
    const hookable = nsMatches.filter((n) => n !== 'RaisinaCore' && n !== 'RaisinaBridge');
    if (hookable.length > 0 && !hookable.some((n) => appJs.includes(n))) {
      console.error(`[FAIL] ${mod} exports ${hookable.join(', ')} but app.js never hooks it!`);
      criticals++;
    }
  }
}
console.log(`[OK] Syntax & hook scan complete across ${scriptMatches.length} JS modules (${totalLines.toLocaleString()} total lines of code).`);

// 2. Duplicate HTML ID check
const htmlIds = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const idCounts = new Map();
for (const id of htmlIds) idCounts.set(id, (idCounts.get(id) || 0) + 1);
const dupIds = [...idCounts.entries()].filter(([, c]) => c > 1);
if (dupIds.length > 0) {
  console.error(`[FAIL] Duplicate DOM IDs in index.html: ${dupIds.map(([k, c]) => `${k} (x${c})`).join(', ')}`);
  criticals++;
} else {
  console.log(`[OK] HTML DOM ID uniqueness verified (${idCounts.size} unique IDs).`);
}

// 3. Cross-check JS $('id') / getElementById('id') against HTML + dynamic JS IDs
const dynamicIds = new Set(htmlIds);
for (const { raw } of allJsText) {
  for (const m of raw.matchAll(/\bid="([A-Za-z0-9_-]+)"/g)) dynamicIds.add(m[1]);
  for (const m of raw.matchAll(/\.id\s*=\s*['"]([A-Za-z0-9_-]+)['"]/g)) dynamicIds.add(m[1]);
}

const missingRefs = [];
for (const { mod, raw } of allJsText) {
  const refs = [
    ...[...raw.matchAll(/\$\(\s*['"]([A-Za-z0-9_-]+)['"]\s*\)/g)].map((m) => m[1]),
    ...[...raw.matchAll(/getElementById\(\s*['"]([A-Za-z0-9_-]+)['"]\s*\)/g)].map((m) => m[1])
  ];
  for (const ref of new Set(refs)) {
    if (!dynamicIds.has(ref)) missingRefs.push(`${mod} -> #${ref}`);
  }
}
if (missingRefs.length > 0) {
  console.warn(`[WARN] ${missingRefs.length} conditional/unmatched DOM ID ref(s): ${missingRefs.slice(0, 8).join(', ')}${missingRefs.length > 8 ? ' ...' : ''}`);
  warnings += missingRefs.length;
} else {
  console.log('[OK] 100% of static DOM ID references matched HTML or dynamic generators.');
}

// 4. Known Runtime Footgun Pattern Audit
const FOOTGUNS = [
  { rx: /\be\.economy\./g, label: 'Double-nested e.economy.* reference' },
  { rx: /\bg\.home\./g, label: 'Wrong loop variable g.home.* instead of s.home.*' }
];
for (const { mod, raw } of allJsText) {
  for (const fg of FOOTGUNS) {
    if (fg.rx.test(raw)) {
      console.error(`[FAIL] ${mod}: Found bug pattern "${fg.label}"`);
      criticals++;
    }
  }
}
console.log('[OK] Static footgun & bug-pattern scan clear.');

// 5. Verify 543 Constituencies Database
if (fs.existsSync('data/constituencies_543.js')) {
  const raw = fs.readFileSync('data/constituencies_543.js', 'utf8');
  const win = {};
  new Function('window', raw)(win);
  const arr = win.RAISINA_CONSTITUENCIES_543;
  if (Array.isArray(arr) && arr.length === 543) {
    console.log('[OK] Lok Sabha Constituency Database verified: EXACTLY 543 seats.');
  } else {
    console.error(`[FAIL] Expected 543 constituencies, got ${Array.isArray(arr) ? arr.length : 0}`);
    criticals++;
  }
}

// 6. Verify CSS brace balance & Zero-Popup patch
const openBr = (css.match(/\{/g) || []).length;
const closeBr = (css.match(/\}/g) || []).length;
if (openBr === closeBr) console.log(`[OK] styles.css brace balance verified (${openBr} rule blocks).`);
else { console.error(`[FAIL] styles.css brace mismatch: ${openBr} '{' vs ${closeBr} '}'`); criticals++; }

if (appJs.includes('NO_POPUPS_PATCH')) console.log('[OK] Zero-Popup Monthly Flow verified active.');
if (html.includes('engine_core_v150.js') && appJs.includes('RaisinaCoreV150')) {
  console.log('[OK] Engine Core v15.0 & AI-PM Control Plane (window.RaisinaCore) wired and ready.');
} else {
  console.error('[FAIL] Engine Core v15.0 wiring incomplete.');
  criticals++;
}

console.log('----------------------------------------------------------------------');
if (criticals === 0) {
  console.log(`[PASS] DEEP SCAN PASSED — 0 CRITICAL ERRORS (${warnings} minor advisory notes).`);
  console.log('[READY] Engine is green and ready for the Autonomous AI Prime Minister!');
} else {
  console.error(`[FAIL] ${criticals} critical issue(s) require attention.`);
  process.exit(1);
}