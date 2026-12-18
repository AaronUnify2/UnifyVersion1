// The Boy Who Became a Prince: a print-shop PDF of one part of the book.
//
// Every page of the part is drawn as a 300 dpi picture of the whole sheet
// (the trimmed page plus its bleed: 216 x 303 mm for A4 with 3 mm bleed,
// 2551 x 3579 pixels), and the pictures go into a PDF one to a page, each
// page exactly the size of the sheet. The words are set in TeX Gyre Pagella
// (a Palatino), loaded from a copy on this computer while the pages are drawn.
//
//   node print/make-pdf.mjs part-1.html
//   node print/make-pdf.mjs part-1.html --out ~/Desktop/part-1.pdf
//
// See README.md beside this file for every option, and for the font.
// Needs Playwright with its Chromium (require('playwright') must work).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOOK = path.join(HERE, '..');

// ---------- the command line ----------

const USAGE = `usage: node make-pdf.mjs PART.html [--out FILE.pdf] [--font-dir DIR] [--pages 0,5,12]
       [--quality 92] [--dpi 300] [--images DIR] [--size 210x297] [--bleed 3] [--safe 5] [--gutter 0]`;
const args = process.argv.slice(2);
const opt = {};
const files = [];
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) opt[args[i].slice(2)] = args[i + 1], i++;
  else files.push(args[i]);
}
if (files.length !== 1 || 'help' in opt) { console.log(USAGE); process.exit(files.length === 1 ? 0 : 2); }

// The part: a path, or just its name in the book's folder.
let part = path.resolve(files[0]);
if (!fs.existsSync(part) && fs.existsSync(path.join(BOOK, files[0]))) part = path.join(BOOK, files[0]);
if (!fs.existsSync(part)) { console.error('No such file: ' + files[0]); process.exit(2); }
const partName = path.basename(part, '.html');
const out = path.resolve(opt.out || `${partName}-print.pdf`);
const DPI = Number(opt.dpi || 300);
const QUALITY = Number(opt.quality || 92);
const only = opt.pages ? opt.pages.split(',').map(Number) : null;

// ---------- the font: TeX Gyre Pagella ----------

const FACES = [
  { file: 'texgyrepagella-regular.otf', weight: 400, style: 'normal' },
  { file: 'texgyrepagella-italic.otf', weight: 400, style: 'italic' },
  { file: 'texgyrepagella-bold.otf', weight: 700, style: 'normal' },
  { file: 'texgyrepagella-bolditalic.otf', weight: 700, style: 'italic' }
];
const CTAN = 'https://mirrors.ctan.org/fonts/tex-gyre/opentype/';
const CACHE = path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'boy-prince-print', 'tex-gyre-pagella');

// A folder holds the font if all four files are there (any letter case).
function fontsIn(dir) {
  if (!dir || !fs.existsSync(dir)) return null;
  const names = fs.readdirSync(dir);
  const found = FACES.map(f => names.find(n => n.toLowerCase() === f.file));
  return found.every(Boolean) ? found.map(n => path.join(dir, n)) : null;
}

function isOpenType(file) {
  const head = fs.readFileSync(file).subarray(0, 4).toString('latin1');
  return head === 'OTTO' || head === '\0\x01\0\0';
}

async function download(url, file) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  } catch (e) {
    // some networks only let curl through (it reads the proxy settings itself)
    execFileSync('curl', ['-sSfL', '-o', file, url], { stdio: ['ignore', 'ignore', 'inherit'] });
  }
  if (!isOpenType(file)) { fs.rmSync(file); throw new Error('not a font: ' + url); }
}

async function findFont() {
  const given = opt['font-dir'] || process.env.PAGELLA_DIR;
  if (given) {
    const f = fontsIn(path.resolve(given));
    if (!f) throw new Error(`${given} should hold ${FACES.map(x => x.file).join(', ')}`);
    return { files: f, from: given };
  }
  const home = os.homedir();
  const places = [
    CACHE,
    '/usr/share/fonts/opentype/tex-gyre', '/usr/share/fonts/tex-gyre', '/usr/share/fonts/texgyre',
    '/usr/share/texmf/fonts/opentype/public/tex-gyre',
    '/usr/share/texlive/texmf-dist/fonts/opentype/public/tex-gyre',
    path.join(home, 'Library/Fonts'), '/Library/Fonts', path.join(home, '.local/share/fonts'), path.join(home, '.fonts')
  ];
  // a TeX installation knows where its copy is
  try {
    const p = execFileSync('kpsewhich', ['texgyrepagella-regular.otf'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (p) places.push(path.dirname(p));
  } catch (e) { /* no TeX here */ }
  for (const dir of places) {
    const f = fontsIn(dir);
    if (f) return { files: f, from: dir };
  }
  // not on this computer: fetch it once from CTAN, into a cache folder (never into the book)
  console.log(`TeX Gyre Pagella not found here; downloading it from CTAN into ${CACHE}`);
  fs.mkdirSync(CACHE, { recursive: true });
  for (const f of FACES) await download(CTAN + f.file, path.join(CACHE, f.file));
  return { files: fontsIn(CACHE), from: CACHE + ' (downloaded)' };
}

// ---------- the PDF: one JPEG picture per page ----------

// The width and height of a JPEG, from its frame header.
function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  throw new Error('not a JPEG');
}

// Writes the PDF as the pages arrive. Each page is the whole sheet (MediaBox
// and BleedBox), with the TrimBox where the print shop cuts.
class PdfWriter {
  constructor(file, count, wPt, hPt, bleedPt, title) {
    this.fd = fs.openSync(file, 'w');
    this.pos = 0; this.offsets = []; this.n = 0;
    this.count = count; this.w = wPt; this.h = hPt; this.b = bleedPt;
    this.put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    this.obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    const kids = Array.from({ length: count }, (_, i) => `${4 + i * 3} 0 R`).join(' ');
    this.obj(2, `<< /Type /Pages /Count ${count} /Kids [${kids}] >>`);
    const d = new Date(), z = x => String(x).padStart(2, '0');
    const when = `D:${d.getUTCFullYear()}${z(d.getUTCMonth() + 1)}${z(d.getUTCDate())}${z(d.getUTCHours())}${z(d.getUTCMinutes())}${z(d.getUTCSeconds())}Z`;
    const text = s => '(' + s.replace(/[\\()]/g, c => '\\' + c).replace(/[^\x20-\x7e]/g, '') + ')';
    this.obj(3, `<< /Title ${text(title)} /Creator (make-pdf.mjs) /Producer (make-pdf.mjs) /CreationDate (${when}) >>`);
  }
  put(x) {
    const buf = typeof x === 'string' ? Buffer.from(x, 'latin1') : x;
    fs.writeSync(this.fd, buf); this.pos += buf.length;
  }
  obj(n, dict, stream) {
    this.offsets[n] = this.pos;
    this.put(`${n} 0 obj\n${dict}\n`);
    if (stream) { this.put('stream\n'); this.put(stream); this.put('\nendstream\n'); }
    this.put('endobj\n');
  }
  page(jpeg) {
    const { w, h } = jpegSize(jpeg), n = 4 + this.n * 3, W = this.w.toFixed(3), H = this.h.toFixed(3);
    const b = this.b.toFixed(3), tw = (this.w - this.b).toFixed(3), th = (this.h - this.b).toFixed(3);
    this.obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /BleedBox [0 0 ${W} ${H}] /TrimBox [${b} ${b} ${tw} ${th}] ` +
      `/Resources << /XObject << /Im0 ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`);
    const draw = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    this.obj(n + 1, `<< /Length ${draw.length} >>`, Buffer.from(draw, 'latin1'));
    this.obj(n + 2, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
    this.n++;
    return { w, h };
  }
  close() {
    if (this.n !== this.count) throw new Error(`expected ${this.count} pages, wrote ${this.n}`);
    const size = 4 + this.count * 3, xref = this.pos;
    let t = `xref\n0 ${size}\n0000000000 65535 f \n`;
    for (let i = 1; i < size; i++) t += String(this.offsets[i]).padStart(10, '0') + ' 00000 n \n';
    this.put(t + `trailer\n<< /Size ${size} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    fs.closeSync(this.fd);
  }
}

// ---------- drawing the pages ----------

// Run in the page: anything on the sheet that does not fit, or is outside
// the safe area (the trimmed page, less the safe margin).
function checkSheet(i) {
  const sheet = document.querySelector('#printbook .sheet');
  const pg = sheet.querySelector('.page');
  const mm = 96 / 25.4, s = sheet.getBoundingClientRect();
  const k = (PRINT.bleed + PRINT.safe) * mm;
  const safe = { left: s.left + k, top: s.top + k, right: s.right - k, bottom: s.bottom - k };
  const bad = [];
  const box = pg.querySelector('.words'), txt = box.querySelector('.wtext');
  if (txt.offsetHeight > box.clientHeight + 1 || txt.offsetWidth > box.clientWidth + 1) bad.push('the words do not fit');
  if (PAGES[i].vig && !pg.querySelector('.vig svg')) bad.push('the second picture is left out');
  const out = r => r.left < safe.left - .5 || r.top < safe.top - .5 || r.right > safe.right + .5 || r.bottom > safe.bottom + .5;
  if (out(pg.getBoundingClientRect())) bad.push('the border is outside the safe area');
  for (const [sel, what] of [['.pic', 'picture'], ['.wtext', 'words'], ['.vig svg', 'second picture']]) {
    const el = pg.querySelector(sel);
    if (el && out(el.getBoundingClientRect())) bad.push(`the ${what} is outside the safe area`);
  }
  // Boots and his paw prints must keep off the words and the second
  // picture's sheet of paper (drawn 3% inside its 600 x 500 drawing, which
  // is centred in its box)
  const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  const words = txt.getBoundingClientRect(), sv = pg.querySelector('.vig svg');
  let paper = null;
  if (sv) {
    const r = sv.getBoundingClientRect(), dw = Math.min(r.width, r.height * 1.2), dh = dw / 1.2;
    const x = r.left + (r.width - dw) / 2, y = r.top + (r.height - dh) / 2;
    paper = { left: x + dw * .03, right: x + dw * .97, top: y + dh * .032, bottom: y + dh * .968 };
  }
  const cat = pg.querySelector('.mboots .mb');
  if (cat && hit(cat.getBoundingClientRect(), words)) bad.push('Boots is on the words');
  if (cat && paper && hit(cat.getBoundingClientRect(), paper)) bad.push('Boots is on the second picture');
  pg.querySelectorAll('.pawprints > g').forEach(g => {
    const r = g.getBoundingClientRect();
    if (hit(r, words) || (paper && hit(r, paper))) bad.push('a paw print is on the words or the second picture');
  });
  const fs = parseFloat(box.style.fontSize);
  return { bad, x: s.left, y: s.top, w: s.width, h: s.height, fs };
}

async function main() {
  const font = await findFont();
  for (const f of font.files) if (!isOpenType(f)) throw new Error('not an OpenType font: ' + f);
  const faces = FACES.map((f, i) => `@font-face { font-family: "Print Pagella"; src: url(data:font/otf;base64,${fs.readFileSync(font.files[i]).toString('base64')}) format("opentype"); font-weight: ${f.weight}; font-style: ${f.style}; }`).join('\n');
  const printCss = faces + '\n#printbook, #printbook * { font-family: "Print Pagella", serif !important; }';

  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: DPI / 96, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(pathToFileURL(part).href);
    if (!(await page.evaluate(() => typeof buildPrintBook === 'function'))) {
      throw new Error(`${path.basename(part)} has no print code (buildPrintBook): apply the layout and print patch first`);
    }
    // the book's size, with anything given on the command line
    const change = {};
    if (opt.size) { const [w, h] = opt.size.split('x').map(Number); change.width = w; change.height = h; }
    for (const k of ['bleed', 'safe', 'gutter']) if (opt[k] !== undefined) change[k] = Number(opt[k]);
    const P = await page.evaluate(c => Object.assign(PRINT, c), change);
    const sw = P.width + 2 * P.bleed, sh = P.height + 2 * P.bleed;
    const pxW = Math.round(sw / 25.4 * DPI), pxH = Math.round(sh / 25.4 * DPI);
    await page.setViewportSize({ width: Math.ceil(sw / 25.4 * 96) + 2, height: Math.ceil(sh / 25.4 * 96) + 2 });

    await page.addStyleTag({ content: printCss });
    const loaded = await page.evaluate(async () => {
      await Promise.all(['400 20px', 'italic 400 20px', '700 20px', 'italic 700 20px'].map(s => document.fonts.load(s + ' "Print Pagella"')));
      await document.fonts.ready;
      return [...document.fonts].filter(f => f.family.includes('Print Pagella') && f.status === 'loaded').length;
    });
    if (loaded !== 4) throw new Error(`only ${loaded} of the 4 Pagella faces loaded`);
    await page.emulateMedia({ media: 'print' });

    const count = await page.evaluate(() => PAGES.length);
    const list = (only || [...Array(count).keys()]).filter(i => i >= 0 && i < count);
    if (!list.length) throw new Error('no pages to print');
    console.log(`${path.basename(part)}: ${list.length} pages, ${sw} x ${sh} mm (${P.width} x ${P.height} trimmed, ${P.bleed} mm bleed, ${P.safe} mm safe margin), ${DPI} dpi, ${pxW} x ${pxH} px; font from ${font.from}`);
    if (opt.images) fs.mkdirSync(opt.images, { recursive: true });

    const pt = mm => mm / 25.4 * 72;
    const pdf = new PdfWriter(out, list.length, pt(sw), pt(sh), pt(P.bleed), `The Boy Who Became a Prince: ${partName}`);
    const problems = [];
    let size;
    for (const i of list) {
      await page.evaluate(i => {
        buildPrintBook([i]);
        // The browser draws the sheet to whole CSS pixels, up to a tenth of a millimetre
        // short of its size, so let the paper's colour run on under the outermost edge
        // of the bleed.
        document.documentElement.style.setProperty('background', getComputedStyle(document.querySelector('#printbook .sheet')).backgroundColor, 'important');
      }, i);
      await page.evaluate(() => document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))));
      const c = await page.evaluate(checkSheet, i);
      for (const b of c.bad) problems.push(`page ${i}: ${b}`);
      // fullPage keeps the clip as given (a plain clip is rounded to whole CSS pixels)
      const jpeg = await page.screenshot({ type: 'jpeg', quality: QUALITY, fullPage: true, clip: { x: c.x, y: c.y, width: pxW * 96 / DPI, height: pxH * 96 / DPI }, animations: 'disabled' });
      size = pdf.page(jpeg);
      if (opt.images) fs.writeFileSync(path.join(opt.images, `${partName}-${String(i).padStart(2, '0')}.jpg`), jpeg);
      process.stdout.write(`  page ${i}: words ${c.fs.toFixed(1)} px${c.bad.length ? '  PROBLEM: ' + c.bad.join('; ') : ''}\n`);
    }
    pdf.close();
    await page.evaluate(() => dropPrintBook());
    console.log(`wrote ${out}: ${list.length} pages, images ${size.w} x ${size.h} px, ${(fs.statSync(out).size / 1048576).toFixed(1)} MB`);
    if (errors.length) console.log('errors in the page:\n  ' + errors.join('\n  '));
    if (problems.length) { console.log('PROBLEMS:\n  ' + problems.join('\n  ')); process.exitCode = 1; }
  } finally {
    await browser.close();
  }
}

main().catch(e => { console.error(e.message || e); process.exit(1); });
