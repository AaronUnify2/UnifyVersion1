// Builds part-7.html: Part Three's engine and shared drawings, the copies in
// borrowed/ of drawings from other parts, and Part Seven's own files;
// anything nothing uses is left out. Adapted from Part Five's build, the
// same as Part Six's apart from the settings under "this part".
//   node build.mjs          -> out/part-7.html
//   node build.mjs --dev    -> out/dev.html, with the review sheets in dev/
// The book is never copied to ../part-7.html from here: the director does
// that when a batch of pages is ready.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
// The helpers (acorn, acorn-walk, postcss) are installed outside the book:
// set BUILD_TOOLS to the folder that holds their node_modules.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire((process.env.BUILD_TOOLS || HERE) + '/x.js');
const acorn = require('acorn');
const walk = require('acorn-walk');
const postcss = require('postcss');

// ---- this part ----
const PART = { n: 7, word: 'Seven', WORD: 'SEVEN', title: 'Happily Ever After' };
// The end page of the whole book: the Doc's closing line, "And they all
// lived happily ever after. The End.", kept word for word in the end page's
// text, shown as the line and then "The End." under it. Its link back to
// the contents stays.
const END_BLOCK = `<h2>\${p.text.split(' The End.')[0]}</h2>\${flourishSVG(true)}<h1>The End.</h1>`;

const BOOK = path.join(HERE, '..') + '/';
process.chdir(HERE);
const read = p => fs.readFileSync(BOOK + p, 'utf8');
const must = (s, a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 80)); return s.split(a).join(b); };

const html3 = read('part-3.html');
const cssAt = html3.indexOf('<style>') + 7, cssEnd = html3.indexOf('</style>');
const jsAt = html3.indexOf('<script>') + 8, jsEnd = html3.lastIndexOf('</script>');
let css3 = html3.slice(cssAt, cssEnd), js3 = html3.slice(jsAt, jsEnd);
const htmlHead = html3.slice(0, cssAt), htmlMid = html3.slice(cssEnd, jsAt), htmlTail = html3.slice(jsEnd);

// Part Three's own page list goes; its labels (pageLabel, placeName) stay.
const pa = js3.indexOf('const PAGES = ['), pb = js3.indexOf('let storyCount = 0;');
js3 = js3.slice(0, pa) + js3.slice(pb);
js3 = must(js3, '/* =====================================================================\n   THE BOY WHO BECAME A PRINCE · PART THREE', '/* =====================================================================\n   (from) PART THREE');

// The engine, with Part Seven's own words.
js3 = must(js3, "'boyPrince.part3.v1.page'", `'boyPrince.part${PART.n}.v1.page'`);
js3 = must(js3, 'Part Three: Meanwhile, Back on the Farm</h2>', `Part ${PART.word}: ${PART.title}</h2>`);
// (Part Three's own cover says "seven parts" now; older copies said "four")
js3 = js3.replace('a bedtime tale in four parts · swipe', 'a bedtime tale in seven parts · swipe');
if (!js3.includes('a bedtime tale in seven parts · swipe')) throw new Error('not found: a bedtime tale in … parts');
// Part Three's end page links on to Part Four now; an older copy said only
// "Next: Part Four". Either way, it is the line this build replaces.
const P3_NEXT = js3.includes("<h2><a href=\"part-4.html\" style=\"color:inherit;text-decoration-thickness:1px;text-underline-offset:5px\">Next: Part Four, The Road North</a></h2>") ? "<h2><a href=\"part-4.html\" style=\"color:inherit;text-decoration-thickness:1px;text-underline-offset:5px\">Next: Part Four, The Road North</a></h2>" : "<h2>Next: Part Four</h2>";
js3 = must(js3, '<h1>End of Part Three</h1>${flourishSVG(true)}' + P3_NEXT, END_BLOCK);
// A shout that opens the sentence ("ROAR!") stands in for the painted capital.
js3 = must(js3, "  let text = p.text, quote = false;", "  if (p.shout && p.text.startsWith(p.shout)) return `<div class=\"wtext\"><p class=\"cont\">${loud(p.text)}</p></div>` + vig;\n  let text = p.text, quote = false;");
// The part's own border: charms for the vine and bosses for the corners,
// from BORDER_CHARMS and BORDER_BOSSES in src/05-border.js. Any other kind is
// drawn as in Part Three.
js3 = must(js3, 'function ornament(kind, k, sz) {\n  const v = k % 2;', 'function ornament(kind, k, sz) {\n  if (BORDER_CHARMS[kind]) return BORDER_CHARMS[kind](k, sz);\n  const v = k % 2;');
js3 = must(js3, 'function boss(kind, x, y, B, i) {\n  const r = B * .27;', 'function boss(kind, x, y, B, i) {\n  if (BORDER_BOSSES[kind]) return BORDER_BOSSES[kind](x, y, B, i);\n  const r = B * .27;');

function topNodes(code) { return acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script' }).body; }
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

// ---- the copies of drawings from other parts (borrowed/, made by
// tools/borrow.mjs from borrow.json), in borrow.json's order ----
const borrow = fs.existsSync('borrow.json') ? JSON.parse(fs.readFileSync('borrow.json', 'utf8')) : {};
const DEV = process.argv.includes('--dev');
const own = fs.readdirSync('src').filter(x => x.endsWith('.js')).sort();
const ownCss = fs.existsSync('src/style.css') ? fs.readFileSync('src/style.css', 'utf8') : '';
const c3 = chunks(js3);
let borrowed = '', borrowedCss = '';
for (const [key, spec] of Object.entries(borrow)) {
  const N = (key.match(/part-(\d)\.html$/) || [])[1], file = `borrowed/part-${N}.js`;
  if (!N || !fs.existsSync(file)) throw new Error(`${file} isn't made yet: run node tools/borrow.mjs ${key}`);
  const text = fs.readFileSync(file, 'utf8');
  const want = JSON.stringify(Array.isArray(spec) ? Object.fromEntries(spec.map(n => [n, n])) : spec);
  const had = (text.match(/^ {3}want: (.*)$/m) || [])[1];
  if (had !== want) throw new Error(`borrow.json asks ${key} for something else now: run node tools/borrow.mjs ${key}`);
  borrowed += `\n/* ==== BORROWED: ${file} ==== */\n${text.trim()}\n/* ==== END BORROWED ==== */\n`;
  if (fs.existsSync(`borrowed/part-${N}.css`)) borrowedCss += fs.readFileSync(`borrowed/part-${N}.css`, 'utf8').trim() + '\n';
}

// ---- put it together: carried drawings, borrowed, Part Seven, the engine ----
const engineAt = c3.list.findIndex(c => c.text.includes('LAYOUT · a picture with words'));
const labelAt = c3.list.findIndex(c => c.names.includes('storyCount'));
if (engineAt < 0 || labelAt < 0) throw new Error('engine not found');
const carried = c3.list.slice(0, labelAt), engine = c3.list.slice(labelAt);
const ownText = own.map(x => `\n/* ==== PART ${PART.WORD} FILE: ${x} ==== */\n${fs.readFileSync('src/' + x, 'utf8').trim()}\n/* ==== END PART ${PART.WORD} FILE: ${x} ==== */\n`).join('') + (DEV ? fs.readdirSync('dev').filter(x => x.endsWith('.js')).sort().map(x => '\n' + fs.readFileSync('dev/' + x, 'utf8')).join('') : '');
const ownNames = new Set(chunks(ownText).list.flatMap(c => c.names));
for (const c of c3.list.concat(chunks(borrowed).list)) for (const n of c.names) if (ownNames.has(n)) throw new Error(`Part ${PART.word} redefines ${n}: give the new one another name (end it in ${PART.n})`);

// what is reachable from Part Seven's files and the engine
const pool = carried.concat(chunks(borrowed).list.map(c => Object.assign(c, { borrowed: true })));
const owner = new Map(); pool.forEach(c => c.names.forEach(n => owner.set(n, c)));
const ids = code => { const s = new Set(); walk.full(acorn.parse(code, { ecmaVersion: 'latest' }), x => { if (x.type === 'Identifier') s.add(x.name); }); return s; };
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
   THE BOY WHO BECAME A PRINCE · PART ${PART.WORD}: ${PART.title.toUpperCase()}
   A picture book for reading together. Everything is drawn here in code.

   How it is put together:
   - CARRIED OVER: the engine's helpers, the people, Boots and the places
     Part ${PART.word} shares with Part Three (only what Part ${PART.word} uses)
   - BORROWED: drawings copied from earlier parts, some renamed
   - PART ${PART.WORD} FILE: …  everything new, one marked section per source file
   - THE ENGINE: labels, layout, page turning, taps
   ===================================================================== */
`;
const js = intro + '\n/* ==== CARRIED OVER ==== */\n' + lib.trim() + '\n\n/* ==== BORROWED ==== */\n' + bor.trim() + '\n' + ownText + '\n/* ==== THE ENGINE ==== */\n' + eng.trim() + '\n';

// ---- the styles: only rules for classes the book still uses ----
const body = js + htmlMid;
const words = new Set(body.match(/[A-Za-z_][\w-]*/g));
// classes made by joining strings ('t-' + theme, 'b-' + kind)
const dyn = [/^t-/, /^page$/, /^orn/, /^season/, /^b\d/];
for (const m of body.matchAll(/([A-Za-z][\w-]*)\$\{/g)) if (/class/.test(body.slice(Math.max(0, m.index - 60), m.index))) dyn.push(new RegExp('^' + m[1]));
const rootCss = postcss.parse(css3);
const ok = sel => (sel.match(/\.[A-Za-z_][\w-]*/g) || []).every(c => words.has(c.slice(1)) || dyn.some(d => d.test(c.slice(1))));
let dropped = 0, kept = 0;
rootCss.walkRules(r => {
  if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return;
  const s = r.selectors.filter(ok); if (!s.length) { r.remove(); dropped++; } else { r.selectors = s; kept++; }
});
const animUsed = () => { let t = ownCss + borrowedCss + js; rootCss.walkDecls(/^animation/, d => { t += ' ' + d.value; }); return t; };
const t = animUsed();
rootCss.walkAtRules(/keyframes/, a => { if (!new RegExp(`\\b${a.params}\\b`).test(t)) a.remove(); });
rootCss.walkAtRules('media', a => { if (!a.nodes || !a.nodes.length) a.remove(); });
const css = rootCss.toString().replace(/\/\* ====? .*?====? \*\//g, '').replace(/\n\s*\n\s*\n+/g, '\n\n') +
  (borrowedCss ? '\n/* ==== BORROWED STYLES ==== */\n' + borrowedCss : '') +
  `\n/* ==== PART ${PART.WORD} STYLES ==== */\n` + ownCss.trim() + `\n/* ==== END PART ${PART.WORD} STYLES ==== */\n`;

const head = must(htmlHead, 'Part Three', `Part ${PART.word}`).replace('Meanwhile, Back on the Farm', PART.title);
fs.mkdirSync('out', { recursive: true });
const OUT = DEV ? 'out/dev.html' : `out/part-${PART.n}.html`;
fs.writeFileSync(OUT, head + css + htmlMid + js + htmlTail);
const all = chunks(js).list.flatMap(c => c.names), dup = all.filter((n, i) => all.indexOf(n) !== i);
if (dup.length) throw new Error('defined twice: ' + dup.join(', '));
console.log(`${path.basename(OUT)} ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB · ${all.length} names · styles kept ${kept}, dropped ${dropped} · own ${(ownText.length / 1024).toFixed(0)} KB`);
