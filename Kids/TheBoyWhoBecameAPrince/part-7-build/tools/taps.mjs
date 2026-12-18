// Taps each thing on a page, films it, measures how big it is to tap on a
// phone, and checks that everything goes back to where it started. Ported
// from Part Four's taps.py.
//   node tools/taps.mjs PAGE out.png [t1,t2,…] [key,key] [file]
// PAGE as for shot.mjs (a screen number, pN for story page N, cover, end, or
// a season's title). The film strip has a row for each tap and a column for
// each time, in seconds after the tap (0.25,0.6,1.0,1.5 unless given).
// Name some taps to try only those. A difference only one dot wide is the
// browser smoothing an edge another way, and doesn't count. A page that does
// something by itself first (its class starts with "pre") is left to finish.
// The pictures are compared inside the browser, so nothing else is needed.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const N = (path.basename(path.join(HERE, '..')).match(/part-(\d)-build/) || [])[1];
const [which, out, timesArg = '0.25,0.6,1.0,1.5', only = '', file] = process.argv.slice(2);
if (!out) throw new Error('usage: node tools/taps.mjs PAGE out.png [t1,t2,…] [key,key] [file]');
const FILE = path.resolve(file || path.join(HERE, '..', 'out', `part-${N}.html`));
if (!fs.existsSync(FILE)) throw new Error(`${FILE} isn't there: run node build.mjs first`);
const times = timesArg.split(',').map(Number);

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
const pg = await ctx.newPage(), lab = await ctx.newPage(), errs = [];
pg.on('pageerror', e => errs.push(String(e)));
await lab.setContent('<body></body>');
await pg.goto('file://' + FILE);
await pg.waitForTimeout(300);
const i = await pg.evaluate(k => {
  if (/^\d+$/.test(k)) return Number(k);
  if (k === 'cover') return 0;
  if (k === 'end') return PAGES.length - 1;
  const m = k.match(/^p(\d+)$/);
  return m ? PAGES.findIndex(q => q.num === Number(m[1])) : PAGES.findIndex(q => q.kind === 'chapter' && q.title === k);
}, which);
if (i < 0) throw new Error('no page ' + which);
const showIt = () => pg.evaluate(n => { seen.add(n); show(n); finishTurn(); }, i);
await showIt();
await pg.waitForTimeout(800);
let keys = await pg.evaluate(() => [...document.querySelectorAll('.page.current .pic [data-tap]')].map(x => x.dataset.tap).filter((k, j, a) => a.indexOf(k) === j));
if (only) keys = keys.filter(k => only.split(',').includes(k));
const box = await pg.evaluate(() => { const r = document.querySelector('.page.current .pic svg'); if (!r) return null; const q = r.getBoundingClientRect(); return [q.x, q.y, q.width, q.height]; });
if (!box) { console.log('this page has no picture yet, so nothing to tap'); await b.close(); process.exit(0); }
const clip = { x: box[0], y: box[1], width: box[2], height: box[3] };
const shot = () => pg.screenshot({ clip });
// everything that moves by itself, held at its start
async function still() {
  await pg.evaluate(() => document.getAnimations().forEach(a => { if (a.effect.getTiming().iterations === Infinity) { a.currentTime = 0; a.pause(); } }));
  return shot();
}
async function settle() {
  const pre = "[...document.querySelector('.page.current').classList].some(c => /^pre/.test(c))";
  if (await pg.evaluate(pre)) { await pg.waitForFunction('!(' + pre + ')'); await pg.waitForTimeout(2300); }
  await pg.waitForFunction("!document.querySelector('.page.current .go')");
}
// how many dots differ between two pictures, after the one-dot-wide edges
// are worn away, and where
const differ = (x, y) => lab.evaluate(async ([a, c]) => {
  const load = async s => {
    const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
    const k = cv.getContext('2d'); k.drawImage(im, 0, 0); return k.getImageData(0, 0, cv.width, cv.height);
  };
  const A = await load(a), C = await load(c), w = A.width, h = A.height, m = new Uint8Array(w * h);
  for (let j = 0; j < w * h; j++) {
    const d = Math.max(Math.abs(A.data[j * 4] - C.data[j * 4]), Math.abs(A.data[j * 4 + 1] - C.data[j * 4 + 1]), Math.abs(A.data[j * 4 + 2] - C.data[j * 4 + 2]));
    m[j] = d > 24 ? 1 : 0;
  }
  let n = 0, x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    let all = 1;
    for (let dy = -1; dy <= 1 && all; dy++) for (let dx = -1; dx <= 1; dx++) if (!m[(y + dy) * w + x + dx]) { all = 0; break; }
    if (all) { n++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  }
  return { n, box: n ? [x0, y0, x1, y1] : null };
}, [x.toString('base64'), y.toString('base64')]);

await settle(); await still(); await pg.waitForTimeout(300);
const rows = [];
for (const k of keys) {
  // a fresh page for each, in case the last one left something switched on
  await showIt(); await pg.waitForTimeout(700); await settle(); await still(); await pg.waitForTimeout(200);
  const before = await still();
  // a point that really hits this thing, and how big it is on a phone
  const pt = await pg.evaluate(k => {
    const el = document.querySelector(`.page.current .pic [data-tap="${k}"]`), r = el.getBoundingClientRect(), hits = [];
    for (let a = 0; a <= 20; a++) for (let c = 0; c <= 20; c++) {
      const x = r.x + r.width * a / 20, y = r.y + r.height * c / 20, t = document.elementFromPoint(x, y);
      const g = t && t.closest && t.closest('[data-tap]');
      if (g && g.dataset.tap === k) hits.push([x, y]);
    }
    if (!hits.length) return null;
    const mx = hits.reduce((s, h) => s + h[0], 0) / hits.length, my = hits.reduce((s, h) => s + h[1], 0) / hits.length;
    hits.sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my));
    const pic = document.querySelector('.page.current .pic svg').getBoundingClientRect();
    const xs = hits.map(h => h[0]), ys = hits.map(h => h[1]);
    return { p: hits[0], phone: [Math.round((Math.max(...xs) - Math.min(...xs)) / pic.width * 330), Math.round((Math.max(...ys) - Math.min(...ys)) / pic.width * 330)] };
  }, k);
  if (!pt) { console.log(k, 'CANNOT BE TAPPED'); continue; }
  await pg.mouse.click(...pt.p);
  const frames = []; let t0 = 0;
  for (const t of times) { await pg.waitForTimeout(Math.max(0, Math.round((t - t0) * 1000) - 40)); t0 = t; frames.push(await shot()); }
  await pg.waitForTimeout(5200);
  let d = await differ(before, await still()), how = 'back where it started';
  if (d.n >= 40) {
    // perhaps it stays as it is until it is tapped again (Part Four's page 12 cog)
    await pg.mouse.click(...pt.p); await pg.waitForTimeout(5200);
    const d2 = await differ(before, await still());
    how = d2.n < 40 ? 'stays until it is tapped again, then back where it started' : `LEFT SOMETHING CHANGED ${JSON.stringify(d.box)}, ${d.n} dots`;
  }
  console.log(k, 'on a phone', pt.phone, 'px ·', how);
  rows.push([k, frames]);
}
if (rows.length) {
  const data = await lab.evaluate(async ([rows, w0, h0]) => {
    const w = 440, h = Math.round(w * h0 / w0), cv = document.createElement('canvas');
    cv.width = w * rows[0][1].length; cv.height = h * rows.length;
    const k = cv.getContext('2d');
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < rows[r][1].length; c++) {
        const im = new Image(); im.src = 'data:image/png;base64,' + rows[r][1][c]; await im.decode();
        k.drawImage(im, c * w, r * h, w, h);
      }
      k.fillStyle = 'red'; k.font = '16px sans-serif'; k.fillText(rows[r][0], 6, r * h + 20);
    }
    return cv.toDataURL('image/png').split(',')[1];
  }, [rows.map(([k, fr]) => [k, fr.map(x => x.toString('base64'))]), clip.width, clip.height]);
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(out);
} else console.log(keys.length ? 'nothing could be tapped' : 'nothing on this page to tap');
console.log('errors', errs);
await b.close();
