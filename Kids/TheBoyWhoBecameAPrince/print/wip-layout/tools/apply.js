// The sideways layout (option C) and printing, applied to one or more parts
// of "The Boy Who Became a Prince".
//
//   node apply.js FILE.html ...            patch each file in place
//   node apply.js --check FILE.html ...    only say what would happen
//   node apply.js --to DIR FILE.html ...   write patched copies into DIR
//
// The patch is in ../patch/. Each piece of the page engine is found by its
// content, never by line number, so the files can be edited elsewhere (the
// pictures, the second pictures) without getting in the way:
//   1. the layout: from "const TOP_BAR = 46;" to the "BUILDING A PAGE" comment
//   2. buildPage() and fitWords(): from "function buildPage(i, L) {" to the
//      "TURNING PAGES" comment
//   3. Boots's paw prints: one line in marginBoots()
//   4. printing: a new block just before "let resizeTimer = null;"
//   5. the styles: a new block at the end of the first <style>
// A piece that is already patched is left alone (running this twice changes
// nothing); an earlier version of the patch is brought up to date. If any
// piece is not the engine this patch was made for, the file is not touched
// and the reason is printed. After patching, the page's script must still
// compile, or the file is not written.
//
// Parts 4 to 7 are built from part-3.html: patch part-3.html, then rebuild
// them; don't patch their HTML (--force does, for testing only).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PATCH = path.join(__dirname, '..', 'patch');
const read = f => fs.readFileSync(path.join(PATCH, f), 'utf8');
const NEW = {
  layout: read('layout.js'), build: read('build.js'), print: read('print.js'), style: read('style.css'),
  layoutWas: read('original/layout.js'), buildWas: read('original/build.js')
};
const PRINTS_WAS = '    return pawPrints(L.pw - L.inR - B * .4, L.ph - L.inR - B * .3, L.picx + L.picw - B * .5, L.picy + L.pich - B * .25, 6, B * .32);\n';
const PRINTS_NOW = '    return bootsPrints(L);\n';
const BUILDING = '/* =====================================================================\n   BUILDING A PAGE';
const TURNING = '/* =====================================================================\n   TURNING PAGES';
const PRINT_HEAD = '/* =====================================================================\n   PRINTING · every page of this part';
const STYLE_HEAD = '\n  /* ---------- sideways layout and printing ---------- */';
const STYLE_END = '  /* ---------- end of sideways layout and printing ---------- */\n';

class Refuse extends Error {}
function count(s, a) { let n = 0, i = -1; while ((i = s.indexOf(a, i + 1)) >= 0) n++; return n; }
function once(s, a, what) {
  const n = count(s, a);
  if (n !== 1) throw new Refuse(`${what}: expected "${a.split('\n').pop().trim().slice(0, 60)}" once, found it ${n} times`);
  return s.indexOf(a);
}

// Returns the patched text and a line per piece saying what happened.
function patch(s) {
  const said = [];
  if (s.includes('\r\n')) throw new Refuse('the file has Windows line endings (CRLF); convert it to LF first');

  // 1. the layout
  {
    const a = once(s, 'const TOP_BAR = 46;', 'layout'), b = once(s, BUILDING, 'layout');
    if (b < a) throw new Refuse('layout: "BUILDING A PAGE" comes before "const TOP_BAR = 46;"');
    const now = s.slice(a, b);
    if (now === NEW.layout) said.push('layout: already patched');
    else if (now === NEW.layoutWas || now.includes('function sidewaysLayout(')) {
      said.push(now === NEW.layoutWas ? 'layout: patched' : 'layout: earlier patch brought up to date');
      s = s.slice(0, a) + NEW.layout + s.slice(b);
    } else throw new Refuse('layout: the code from "const TOP_BAR = 46;" to "BUILDING A PAGE" is not the engine this patch was made for (someone has changed it); compare it with patch/original/layout.js');
  }
  // 2. buildPage
  {
    const a = once(s, 'function buildPage(i, L) {', 'buildPage'), b = once(s, TURNING, 'buildPage');
    if (b < a) throw new Refuse('buildPage: "TURNING PAGES" comes before buildPage');
    const now = s.slice(a, b);
    if (now === NEW.build) said.push('buildPage, fitWords: already patched');
    else if (now === NEW.buildWas || now.includes("plate.className = 'plate'")) {
      said.push(now === NEW.buildWas ? 'buildPage, fitWords: patched' : 'buildPage, fitWords: earlier patch brought up to date');
      s = s.slice(0, a) + NEW.build + s.slice(b);
    } else throw new Refuse('buildPage: the code from "function buildPage(i, L) {" to "TURNING PAGES" (buildPage and fitWords) is not the engine this patch was made for (someone has changed it); compare it with patch/original/build.js');
  }
  // 3. Boots's paw prints, in marginBoots
  {
    const m = once(s, 'function marginBoots(L, page) {', 'paw prints'), end = s.indexOf('\n}\n', m);
    const was = count(s, PRINTS_WAS), now = count(s, PRINTS_NOW);
    if (now === 1 && was === 0) {
      const i = s.indexOf(PRINTS_NOW);
      if (i < m || i > end) throw new Refuse('paw prints: "return bootsPrints(L);" is outside marginBoots()');
      said.push('paw prints: already patched');
    } else if (was === 1 && now === 0) {
      const i = s.indexOf(PRINTS_WAS);
      if (i < m || i > end) throw new Refuse('paw prints: the pawPrints line is outside marginBoots()');
      s = s.slice(0, i) + PRINTS_NOW + s.slice(i + PRINTS_WAS.length);
      said.push('paw prints: patched');
    } else throw new Refuse(`paw prints: marginBoots() should have the line "return pawPrints(L.pw - L.inR …, 6, B * .32);" once (found ${was}), or "return bootsPrints(L);" once (found ${now})`);
  }
  // 4. printing
  {
    const r = once(s, 'let resizeTimer = null;', 'printing');
    const n = count(s, PRINT_HEAD);
    if (n > 1) throw new Refuse('printing: the PRINTING block is there more than once');
    if (n === 0) {
      s = s.slice(0, r) + NEW.print + s.slice(r);
      said.push('printing: added');
    } else {
      const a = s.indexOf(PRINT_HEAD);
      if (a > r) throw new Refuse('printing: the PRINTING block is after "let resizeTimer = null;"');
      if (s.slice(a, r) === NEW.print) said.push('printing: already patched');
      else { s = s.slice(0, a) + NEW.print + s.slice(r); said.push('printing: earlier patch brought up to date'); }
    }
  }
  // 5. the styles, at the end of the page's own style sheet
  {
    const close = s.indexOf('</style>'), body = s.indexOf('<body');
    if (close < 0 || body < 0 || close > body) throw new Refuse('styles: the first </style> is not in the <head>');
    const n = count(s, STYLE_HEAD);
    if (n === 0) {
      s = s.slice(0, close) + NEW.style + s.slice(close);
      said.push('styles: added');
    } else {
      const a = s.indexOf(STYLE_HEAD), e = s.indexOf(STYLE_END, a);
      if (n > 1 || e < 0 || e > close) throw new Refuse('styles: the sideways/printing styles are there, but not as one block in the first <style>');
      const b = e + STYLE_END.length;
      if (s.slice(a, b) === NEW.style) said.push('styles: already patched');
      else { s = s.slice(0, a) + NEW.style + s.slice(b); said.push('styles: earlier patch brought up to date'); }
    }
  }
  // the page's script must still compile
  const js = s.slice(s.indexOf('<script>') + 8, s.lastIndexOf('</script>'));
  try { new vm.Script(js); } catch (e) { throw new Refuse('the patched script does not compile: ' + e.message); }
  for (const name of ['function stackLayout(', 'function sidewaysLayout(', 'function bootsPrints(', 'function buildPrintBook(', 'function pawPrints(', 'function fitWords(']) {
    if (count(js, name) !== 1) throw new Refuse(`after patching, "${name}" should be in the script once (found ${count(js, name)})`);
  }
  return { s, said };
}

const args = process.argv.slice(2);
const check = args.includes('--check'), force = args.includes('--force');
const toAt = args.indexOf('--to'), to = toAt >= 0 ? args[toAt + 1] : null;
const files = args.filter((a, i) => !a.startsWith('--') && !(toAt >= 0 && i === toAt + 1));
if (!files.length) {
  console.log('usage: node apply.js [--check] [--to DIR] part-1.html part-2.html part-3.html');
  process.exit(2);
}
let failed = 0;
for (const file of files) {
  const name = path.basename(file);
  try {
    if (/^part-[4-9]\.html$/.test(name) && !force) {
      throw new Refuse('this part is built from part-3.html: patch part-3.html and rebuild it with its build.mjs (--force patches it anyway, for testing)');
    }
    const was = fs.readFileSync(file, 'utf8');
    const { s, said } = patch(was);
    const out = to ? path.join(to, name) : file;
    const changed = s !== was;
    if (!check && (changed || to)) {
      if (to) fs.mkdirSync(to, { recursive: true });
      fs.writeFileSync(out, s);
    }
    console.log(`${file}: ${said.join('; ')}${check ? ' (checked only, nothing written)' : changed ? ' -> written to ' + out : to ? ' -> copied to ' + out : ' (unchanged)'}`);
  } catch (e) {
    failed++;
    if (e instanceof Refuse) console.log(`${file}: NOT PATCHED. ${e.message}`);
    else console.log(`${file}: NOT PATCHED. ${e.stack || e}`);
  }
}
process.exit(failed ? 1 : 0);
