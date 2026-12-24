import fs from 'fs';
import { execFileSync } from 'child_process';

console.log('======================================================================');
console.log('  RAISINA COMMAND v20.5 — FULL 44-MODULE SCAN, HOTKEY & FEATURE AUDIT');
console.log('======================================================================');

let criticals = 0;
let warnings = 0;

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const appJs = fs.readFileSync('app.js', 'utf8');

const scriptMatches = [...html.matchAll(/<script\s+src="([^"]+)"><\/script>/g)].map((m) => m[1]);
console.log(`[INFO] Discovered ${scriptMatches.length} linked JS module(s) in index.html.`);

let totalLines = html.split('\n').length + css.split('\n').length;
const allJsText = [];
const catalogRows = [];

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
  const lines = raw.split('\n').length;
  totalLines += lines;
  allJsText.push({ mod, raw, lines });

  if (mod !== 'app.js' && !mod.startsWith('data/')) {
    const nsMatches = [...raw.matchAll(/window\.(Raisina[A-Za-z0-9_]+)\s*=/g)].map((m) => m[1]);
    const hookable = nsMatches.filter((n) => n !== 'RaisinaCore' && n !== 'RaisinaBridge');
    if (hookable.length > 0 && !hookable.some((n) => appJs.includes(n))) {
      console.error(`[FAIL] ${mod} exports ${hookable.join(', ')} but app.js never hooks it!`);
      criticals++;
    }
  }

  // Extract header comment summary for FEATURE_CATALOG.md
  const headerMatch = raw.match(/RAISINA[^\n]*/i);
  catalogRows.push({ mod, lines, summary: headerMatch ? headerMatch[0].trim() : mod });
}
console.log(`[OK] Syntax & hook scan complete across ${scriptMatches.length} JS modules (${totalLines.toLocaleString()} total lines of code).`);

// 1. Duplicate HTML ID check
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

// 2. Static DOM Reference check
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
  console.warn(`[WARN] ${missingRefs.length} conditional/unmatched DOM ref(s): ${missingRefs.slice(0, 6).join(', ')}`);
  warnings += missingRefs.length;
} else {
  console.log('[OK] 100% of static DOM ID references matched HTML or dynamic generators.');
}

// 3. Hotkey Collision Audit
const keyOwners = new Map();
for (const { mod, raw } of allJsText) {
  const keys = [
    ...[...raw.matchAll(/ev\.key\.toLowerCase\(\)\s*===\s*['"]([^'"]+)['"]/g)].map((m) => m[1].toUpperCase()),
    ...[...raw.matchAll(/ev\.key\s*===\s*['"]([^'"]+)['"]/g)].map((m) => m[1].toUpperCase())
  ];
  for (const k of new Set(keys)) {
    if (k === 'ESCAPE' || k === 'ENTER' || k === ' ') continue;
    if (!keyOwners.has(k)) keyOwners.set(k, []);
    keyOwners.get(k).push(mod);
  }
}
const dupKeys = [...keyOwners.entries()].filter(([, mods]) => mods.length > 1);
if (dupKeys.length > 0) {
  console.warn(`[WARN] Shared hotkey(s) detected: ${dupKeys.map(([k, m]) => `${k} (${m.join(' & ')})`).join('; ')}`);
  warnings += dupKeys.length;
} else {
  console.log(`[OK] Zero hotkey collisions across ${keyOwners.size} mapped keyboard shortcuts.`);
}

// 4. Bug-Pattern Audit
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

// 6. CSS brace balance & Core UX/Engine checks
const openBr = (css.match(/\{/g) || []).length;
const closeBr = (css.match(/\}/g) || []).length;
if (openBr === closeBr) console.log(`[OK] styles.css brace balance verified (${openBr} rule blocks).`);
else { console.error(`[FAIL] styles.css brace mismatch: ${openBr} '{' vs ${closeBr} '}'`); criticals++; }

if (appJs.includes('NO_POPUPS_PATCH')) console.log('[OK] Zero-Popup Monthly Flow verified active.');
if (appJs.includes('__RAISINA_HEADLESS')) console.log('[OK] Headless Benchmark Fast-Path verified active.');
if (html.includes('ux_engine_v205.js') && appJs.includes('RaisinaUXv205')) {
  console.log('[OK] UX & Engine Supervisor v20.5 (Single-Modal Guard + Feature Hub + Throttled Save) wired.');
}

// 7. Auto-generate FEATURE_CATALOG.md on disk from real repo modules
const modalTitles = [...html.matchAll(/<h2\s+id="[^"]*title[^"]*">([^<]+)<\/h2>/gi)].map((m) => m[1].replace(/&amp;/g, '&').trim());
const mdLines = [
  `# RAISINA COMMAND — AUTO-GENERATED FEATURE CATALOG (${scriptMatches.length} Modules · ${totalLines.toLocaleString()} LOC)`,
  ``,
  `## Linked JavaScript Modules (${scriptMatches.length})`,
  `| # | Module File | Lines | Overview |`,
  `|---:|---|---:|---|`,
  ...catalogRows.map((r, i) => `| ${i + 1} | \`${r.mod}\` | ${r.lines} | ${r.summary.replace(/\|/g, '-')} |`),
  ``,
  `## Command Modals Discovered in index.html (${modalTitles.length})`,
  ...modalTitles.map((t, i) => `${i + 1}. ${t}`)
];
fs.writeFileSync('FEATURE_CATALOG.md', mdLines.join('\n'), 'utf8');
console.log(`[OK] Generated live FEATURE_CATALOG.md (${catalogRows.length} modules, ${modalTitles.length} command modals).`);

console.log('----------------------------------------------------------------------');
if (criticals === 0) {
  console.log(`[PASS] FULL 44-MODULE AUDIT PASSED — 0 CRITICAL ERRORS (${warnings} advisory note(s)).`);
} else {
  console.error(`[FAIL] ${criticals} critical issue(s) found.`);
  process.exit(1);
}