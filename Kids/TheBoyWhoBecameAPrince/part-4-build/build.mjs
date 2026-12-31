// Builds part-4.html: Part Three's engine and shared drawings, a few pieces
// from Parts One and Two, and Part Four's own files; anything nothing uses is
// left out.
//   node build.mjs         writes out/part-4.html (the book, to check)
//   node build.mjs --dev   writes out/dev.html (the same, plus dev/, for draw.py)
//   node build.mjs --save  also copies the book to ../part-4.html
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
// The helpers (acorn, acorn-walk, postcss) can be installed outside the book:
// set BUILD_TOOLS to the folder that holds their node_modules. Without it,
// they are found here, after `npm install`.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire((process.env.BUILD_TOOLS || HERE) + '/x.js');
const acorn = require('acorn');
const walk = require('acorn-walk');
const postcss = require('postcss');

// this folder sits inside the book's folder, and everything is found from here
process.chdir(HERE);
fs.mkdirSync('out', { recursive: true });
const BOOK = '../';
const read = p => fs.readFileSync(BOOK + p, 'utf8');
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 80)); return s.split(a).join(b); };

// PART3_HTML lets a build use a frozen copy of Part Three while Part Three is being edited.
const html3 = process.env.PART3_HTML ? fs.readFileSync(process.env.PART3_HTML, 'utf8') : read('part-3.html');
const cssAt = html3.indexOf('<style>') + 7, cssEnd = html3.indexOf('</style>');
const jsAt = html3.indexOf('<script>') + 8, jsEnd = html3.lastIndexOf('</script>');
let css3 = html3.slice(cssAt, cssEnd), js3 = html3.slice(jsAt, jsEnd);
const htmlHead = html3.slice(0, cssAt), htmlMid = html3.slice(cssEnd, jsAt), htmlTail = html3.slice(jsEnd);

// Part Three's own page list goes; its labels (pageLabel, placeName) stay.
const pa = js3.indexOf('const PAGES = ['), pb = js3.indexOf('let storyCount = 0;');
js3 = js3.slice(0, pa) + js3.slice(pb);
js3 = must(js3, '/* =====================================================================\n   THE BOY WHO BECAME A PRINCE · PART THREE', '/* =====================================================================\n   (from) PART THREE');

// The engine, with Part Four's own words.
js3 = must(js3, "'boyPrince.part3.v1.page'", "'boyPrince.part4.v1.page'");
js3 = must(js3, 'Part Three: Meanwhile, Back on the Farm</h2>', 'Part Four: The Road North</h2>');
// Part Three's own cover says seven parts now; older copies said four.
if (!js3.includes('a bedtime tale in seven parts · swipe')) js3 = must(js3, 'a bedtime tale in four parts · swipe', 'a bedtime tale in seven parts · swipe');
js3 = must(js3, '<h1>End of Part Three</h1>', '<h1>End of Part Four</h1>');
// The end page links on to Part Five, as Parts One and Two link to the next part.
// Part Three's end page links on to Part Four now; an older copy said only
// "Next: Part Four". Either way, it is the line this build replaces.
const P3_NEXT = js3.includes("<h2><a href=\"part-4.html\" style=\"color:inherit;text-decoration-thickness:1px;text-underline-offset:5px\">Next: Part Four, The Road North</a></h2>") ? "<h2><a href=\"part-4.html\" style=\"color:inherit;text-decoration-thickness:1px;text-underline-offset:5px\">Next: Part Four, The Road North</a></h2>" : "<h2>Next: Part Four</h2>";
js3 = must(js3, P3_NEXT, '<h2><a href="part-5.html" style="color:inherit;text-decoration-thickness:1px;text-underline-offset:5px">Next: Part Five, The Tale of the Three Kings</a></h2>');
// The page number goes in the web address, but a preview inside a chat app has
// no address of its own and refuses. That must never stop the page turning.
js3 = must(js3, "  history.replaceState(null, '', '#' + i);", "  try { history.replaceState(null, '', '#' + i); } catch (e) { /* no address here (a preview): carry on */ }");
// The same for keeping the screen awake: a preview isn't allowed to, so don't
// keep asking, or it reports an error at every touch.
js3 = must(js3, "  if (wakeLock || wakeAsking || !('wakeLock' in navigator)) return;", "  if (wakeLock || wakeAsking || wakeRefused || !('wakeLock' in navigator)) return;\n  if (document.featurePolicy && !document.featurePolicy.allowsFeature('screen-wake-lock')) return;");
js3 = must(js3, "wakeAsking = false;\nasync function", "wakeAsking = false, wakeRefused = false;\nasync function");
js3 = must(js3, "} catch (e) { /* not allowed here: the screen may dim as usual */ }", "} catch (e) { wakeRefused = window !== window.top; /* not allowed here: the screen may dim as usual */ }");
// A shout that opens the sentence ("ROAR!") stands in for the painted capital.
js3 = must(js3, "  let text = p.text, quote = false;", "  if (p.shout && p.text.startsWith(p.shout)) return `<div class=\"wtext\"><p class=\"cont\">${loud(p.text)}</p></div>` + vig;\n  let text = p.text, quote = false;");

// ---- pieces taken from Parts One and Two, some under new names ----
function topNodes(code) { return acorn.parse(code, { ecmaVersion: 2022, sourceType: 'script' }).body; }
function namesOf(n) {
  if (n.type === 'FunctionDeclaration' || n.type === 'ClassDeclaration') return [n.id.name];
  if (n.type === 'VariableDeclaration') return n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []);
  return [];
}
function chunks(code) {
  // each top-level statement with the comment that introduces it
  let end = 0; const out = [];
  for (const n of topNodes(code)) {
    out.push({ node: n, names: namesOf(n), text: code.slice(end, n.end) }); end = n.end;
  }
  return { list: out, tail: code.slice(end) };
}
function scriptOf(p) { const h = read(p); return h.slice(h.indexOf('<script>') + 8, h.lastIndexOf('</script>')); }
function cssOf(p) { const h = read(p); return h.slice(h.indexOf('<style>') + 7, h.indexOf('</style>')); }
const borrow = JSON.parse(fs.readFileSync('borrow.json', 'utf8'));
const DEV = process.argv.includes('--dev');
const own = fs.readdirSync('src').filter(x => x.endsWith('.js')).sort();
// style.css first, then any page's own .css file
const ownCss = fs.readdirSync('src').filter(x => x.endsWith('.css')).sort((a, b) => (b === 'style.css') - (a === 'style.css') || (a < b ? -1 : 1)).map(x => fs.readFileSync('src/' + x, 'utf8')).join('\n');
const c3 = chunks(js3), have = new Set(c3.list.flatMap(c => c.names));
let borrowed = '';
for (const [part, map] of Object.entries(borrow)) {
  if (part === 'css') continue;
  const src = chunks(scriptOf(part)).list, by = new Map(src.flatMap(c => c.names.map(n => [n, c])));
  const todo = Object.keys(map), done = new Set(), rename = new Map(Object.entries(map));
  while (todo.length) {
    const n = todo.shift(); if (done.has(n)) continue; done.add(n);
    const c = by.get(n); if (!c) throw new Error(`${part} has no ${n}`);
    const code = c.text;
    walk.full(acorn.parse(code, { ecmaVersion: 2022 }), x => { if (x.type === 'Identifier' && by.has(x.name) && !have.has(x.name) && !done.has(x.name)) { todo.push(x.name); if (!rename.has(x.name)) rename.set(x.name, x.name); } });
  }
  borrowed += `\n/* ==== BORROWED FROM ${part.toUpperCase()} ==== */\n`;
  for (const c of src) if (c.names.some(n => done.has(n))) {
    let t = c.text;
    for (const [a, b] of rename) if (a !== b) t = t.replace(new RegExp(`(?<![\\w$.'-])${a}(?![\\w$'-])`, 'g'), b);
    borrowed += t;
  }
  borrowed += `\n/* ==== END BORROWED ==== */\n`;
  for (const n of rename.values()) have.add(n);
}

// ---- put it together: carried drawings, borrowed, Part Four, the engine ----
const engineAt = c3.list.findIndex(c => c.text.includes('LAYOUT · a picture with words'));
const labelAt = c3.list.findIndex(c => c.names.includes('storyCount'));
if (engineAt < 0 || labelAt < 0) throw new Error('engine not found');
const carried = c3.list.slice(0, labelAt), engine = c3.list.slice(labelAt);
const ownText = own.map(x => `\n/* ==== PART FOUR FILE: ${x} ==== */\n${fs.readFileSync('src/' + x, 'utf8').trim()}\n/* ==== END PART FOUR FILE: ${x} ==== */\n`).join('') + (DEV ? fs.readdirSync('dev').filter(x => x.endsWith('.js')).map(x => '\n' + fs.readFileSync('dev/' + x, 'utf8')).join('') : '');
const ownNames = new Set(chunks(ownText).list.flatMap(c => c.names));
for (const c of c3.list.concat(chunks(borrowed).list)) for (const n of c.names) if (ownNames.has(n)) throw new Error('Part Four redefines ' + n);

// what is reachable from Part Four's files and the engine
const pool = carried.concat(chunks(borrowed).list.map(c => Object.assign(c, { borrowed: true })));
const owner = new Map(); pool.forEach(c => c.names.forEach(n => owner.set(n, c)));
const ids = code => { const s = new Set(); walk.full(acorn.parse(code, { ecmaVersion: 2022 }), x => { if (x.type === 'Identifier') s.add(x.name); }); return s; };
const used = new Set(), queue = [...ids(ownText), ...engine.flatMap(c => [...ids(c.text)])];
while (queue.length) { const n = queue.pop(), c = owner.get(n); if (!c || used.has(c)) continue; used.add(c); queue.push(...ids(c.text)); }
// statements that only add to something kept (BOOTS_POSES.leap = …) stay with it
let again = true;
while (again) {
  again = false;
  for (const c of pool) if (!c.names.length && !used.has(c)) {
    let t = c.node.type === 'ExpressionStatement' ? c.node.expression : null;
    if (t && t.type === 'AssignmentExpression') { let m = t.left; while (m.type === 'MemberExpression') m = m.object; if (owner.has(m.name) && used.has(owner.get(m.name))) { used.add(c); ids(c.text).forEach(n => { const k = owner.get(n); if (k && !used.has(k)) { used.add(k); again = true; } }); } }
    else if (t) console.log('left out:', c.text.trim().slice(-80));
  }
  const q = [...used].flatMap(c => [...ids(c.text)]);
  for (const n of q) { const c = owner.get(n); if (c && !used.has(c)) { used.add(c); again = true; } }
}
const clean = t => t.replace(/\/\* ==== (END )?PART THREE FILE: [^*]*==== \*\//g, '').replace(/\n{3,}/g, '\n\n');
const lib = clean(carried.filter(c => used.has(c)).map(c => c.text).join(''));
const bor = clean(pool.filter(c => c.borrowed && used.has(c)).map(c => c.text).join(''));
const eng = clean(engine.map(c => c.text).join('') + c3.tail);
const intro = `
/* =====================================================================
   THE BOY WHO BECAME A PRINCE · PART FOUR: THE ROAD NORTH
   A picture book for reading together. Everything is drawn here in code.

   How it is put together:
   - CARRIED OVER: the engine's helpers, the people, Boots and the places
     Part Four shares with Part Three (only what Part Four uses)
   - BORROWED: a few drawings from Parts One and Two, some renamed
   - PART FOUR FILE: …  everything new, one marked section per source file
   - THE ENGINE: labels, layout, page turning, taps
   ===================================================================== */
`;
const js = intro + '\n/* ==== CARRIED OVER ==== */\n' + lib.trim() + '\n\n/* ==== BORROWED ==== */\n' + bor.trim() + '\n' + ownText + '\n/* ==== THE ENGINE ==== */\n' + eng.trim() + '\n';

// ---- the styles: only rules for classes the book still uses ----
let cssAll = css3;
const body = js + htmlMid;
const words = new Set(body.match(/[A-Za-z_][\w-]*/g));
// classes made by joining strings ('t-' + theme, 'b-' + kind)
const dyn = [/^t-/, /^page$/, /^orn/, /^season/, /^b\d/];
for (const m of body.matchAll(/([A-Za-z][\w-]*)\$\{/g)) if (/class/.test(body.slice(Math.max(0, m.index - 60), m.index))) dyn.push(new RegExp('^' + m[1]));
const rootCss = postcss.parse(cssAll);
const ok = sel => (sel.match(/\.[A-Za-z_][\w-]*/g) || []).every(c => words.has(c.slice(1)) || dyn.some(d => d.test(c.slice(1))));
let dropped = 0, kept = 0;
rootCss.walkRules(r => {
  if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
  const s = r.selectors.filter(ok); if (!s.length) { r.remove(); dropped++; } else { r.selectors = s; kept++; }
});
const p1css = Object.keys(borrow).includes('part-1.html') ? postcss.parse(cssOf('part-1.html')) : null;
let extra = '';
for (const cls of (borrow.css || [])) p1css.walkRules(r => { if (r.selector.includes('.' + cls) && !(r.parent.type === 'atrule')) extra += r.toString() + '\n'; });
const animUsed = () => { let t = ownCss + extra + js; rootCss.walkDecls(/^animation/, d => { t += ' ' + d.value; }); return t; };
const t = animUsed();
rootCss.walkAtRules(/keyframes/, a => { if (!new RegExp(`\\b${a.params}\\b`).test(t)) a.remove(); });
rootCss.walkAtRules('media', a => { if (!a.nodes || !a.nodes.length) a.remove(); });
const css = rootCss.toString().replace(/\/\* ====? .*?====? \*\//g, '').replace(/\n\s*\n\s*\n+/g, '\n\n') + (extra ? '\n  /* ---- from Part One ---- */\n' + extra : '') + '\n/* ==== PART FOUR STYLES ==== */\n' + ownCss.trim() + '\n/* ==== END PART FOUR STYLES ==== */\n';

const head = must(htmlHead, 'Part Three', 'Part Four').replace('Meanwhile, Back on the Farm', 'The Road North');
const OUT = DEV ? 'out/dev.html' : 'out/part-4.html';
fs.writeFileSync(OUT, head + css + htmlMid + js + htmlTail);
const all = chunks(js).list.flatMap(c => c.names), dup = all.filter((n, i) => all.indexOf(n) !== i);
if (dup.length) throw new Error('defined twice: ' + dup.join(', '));
console.log(`part-4.html ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB · ${all.length} names · styles kept ${kept}, dropped ${dropped} · own ${(ownText.length / 1024).toFixed(0)} KB`);
if (process.argv.includes('--save') && !DEV) { fs.copyFileSync(OUT, BOOK + 'part-4.html'); console.log('copied to ../part-4.html'); }
