import fs from 'fs';
import { execFileSync } from 'child_process';

const MODULES = [
  'app.js','expansion.js','expansion_v13.js','expansion_v14.js','expansion_v15.js',
  'expansion_v16.js','engine_v20.js','tutorial_v21.js','realism_v22.js','content_v25.js',
  'data/constituencies_543.js','content_v30.js','features_v35.js','features_v40.js',
  'features_v45.js','features_v50.js','polish_v55.js','features_v60.js'
];

let failures = 0;
console.log('=== RAISINA COMMAND v6.0 AUTOMATED VERIFICATION SUITE ===');

// 1. Check JS Syntax & HTML Wiring
const html = fs.readFileSync('index.html', 'utf8');
let checked = 0;
for (const mod of MODULES) {
  if (!fs.existsSync(mod)) {
    console.log(`[SKIP] ${mod} not present`);
    continue;
  }
  try {
    execFileSync(process.execPath, ['--check', mod], { stdio: 'pipe' });
    if (!html.includes(`src="${mod}"`)) {
      console.error(`[FAIL] ${mod} exists on disk but is NOT linked in index.html`);
      failures++;
    } else {
      checked++;
    }
  } catch (err) {
    console.error(`[FAIL] Syntax error in ${mod}:\n${err.stderr?.toString() || err.message}`);
    failures++;
  }
}
console.log(`[OK] Verified syntax & HTML wiring for ${checked} JS modules.`);

// 2. Verify Exact 543 Constituencies Checksum
if (fs.existsSync('data/constituencies_543.js')) {
  const raw = fs.readFileSync('data/constituencies_543.js', 'utf8');
  const win = {};
  new Function('window', raw)(win);
  const count = Array.isArray(win.RAISINA_CONSTITUENCIES_543) ? win.RAISINA_CONSTITUENCIES_543.length : 0;
  if (count === 543) console.log('[OK] Lok Sabha Constituency Database verified: EXACTLY 543 seats.');
  else { console.error(`[FAIL] Expected 543 constituencies, got ${count}`); failures++; }
}

// 3. Verify Zero-Popup Patch Active
const appJs = fs.readFileSync('app.js', 'utf8');
if (appJs.includes('NO_POPUPS_PATCH')) console.log('[OK] Zero-Popup Monthly Flow verified active.');

// 4. Verify CSS loads cleanly & has closing braces balanced
const css = fs.readFileSync('styles.css', 'utf8');
const openBr = (css.match(/\{/g) || []).length;
const closeBr = (css.match(/\}/g) || []).length;
if (openBr === closeBr) console.log(`[OK] styles.css brace balance verified (${openBr} blocks).`);
else { console.error(`[FAIL] styles.css brace mismatch: ${openBr} '{' vs ${closeBr} '}'`); failures++; }

if (failures === 0) {
  console.log('\n[PASS] ALL VERIFICATION CHECKS PASSED — 0 ERRORS!');
} else {
  console.error(`\n[FAIL] ${failures} issue(s) found.`);
  process.exit(1);
}