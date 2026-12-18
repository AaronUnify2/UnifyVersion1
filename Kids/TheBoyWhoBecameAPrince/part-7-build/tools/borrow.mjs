// Makes the copies in borrowed/ of the drawings this part takes from other
// parts, as listed in borrow.json. Each copy is cut down to the names asked
// for and everything they need that Part Three doesn't already have, and its
// first lines say which commit it was made from.
//
//   node tools/borrow.mjs                 remake every copy in borrow.json
//   node tools/borrow.mjs part-4.html     remake just that one
//   node tools/borrow.mjs --try part-1.html vigP22=p1VigPulleys [more]
//                                         say what those names would bring
//                                         (name=newName to rename one), and
//                                         write nothing
//
// borrow.json, in the order the copies go into the book (a later copy can
// use an earlier one, never the other way round):
//   {
//     "part-4.html": ["bareMountain", "manorHouse"],          kept as they are
//     "part-1.html": { "vigP22": "p1VigPulleys" }             given a new name
//   }
// A key is a path from the book's folder. A part that is not in the book's
// folder yet can be taken from its build: "part-6-build/out/part-6.html".
//
// Rules (see the README for why):
// - Part Three's names are the book's. A name Part Three already has is never
//   copied: the borrowed drawing calls Part Three's. If the other part's code
//   for it is different, the copy's first lines list it under "drawn with
//   Part Three's version". To take the other part's own version instead,
//   give it a new name in borrow.json (e.g. "person": "person1"), and every
//   use of it in the copy is renamed too.
// - A name asked for that Part Three has, but different, must be renamed.
// - A name an earlier copy has already brought is shared if it is the same
//   code; if not, this copy takes its own under a new name ending _pN.
// - A name Part Three has with the same code still comes along, under a new
//   name ending _pN, if it uses a name the copy renames: when grainSack is
//   renamed to take Part Two's own, sackHeap (the same in both) is taken as
//   sackHeap_p2, so that it piles up Part Two's sacks and not Part Three's.
// - Lines that add to an object (EXTRA_POSES.lap4 = …) come along when the
//   copy asks for that property by name.
// - Styles the copy needs that Part Three doesn't have go to borrowed/part-N.css.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const BUILD = path.join(HERE, '..');
const BOOK = path.join(BUILD, '..') + '/';
const require = createRequire((process.env.BUILD_TOOLS || BUILD) + '/x.js');
const acorn = require('acorn');
const walk = require('acorn-walk');
const postcss = require('postcss');

const WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const THIS_PART = Number((path.basename(BUILD).match(/part-(\d)-build/) || [])[1]);
const args = process.argv.slice(2);
const TRY = args[0] === '--try';

// ---- reading a part ----
const htmlOf = p => {
  const file = BOOK + p;
  if (!fs.existsSync(file)) {
    const n = (p.match(/part-(\d)\.html$/) || [])[1];
    throw new Error(`${p} isn't in the book's folder yet.` + (n ? ` Until it is, take it from its build: use "part-${n}-build/out/part-${n}.html" in borrow.json.` : ''));
  }
  return fs.readFileSync(file, 'utf8');
};
const scriptOf = h => h.slice(h.indexOf('<script>') + 8, h.lastIndexOf('</script>'));
const cssOf = h => h.slice(h.indexOf('<style>') + 7, h.indexOf('</style>'));
const namesOf = n => n.type === 'FunctionDeclaration' || n.type === 'ClassDeclaration' ? [n.id.name]
  : n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []) : [];
// every top-level statement, with the comments that introduce it
function chunks(code) {
  let end = 0; const out = [];
  for (const n of acorn.parse(code, { ecmaVersion: 'latest' }).body) {
    out.push({ node: n, names: namesOf(n), text: code.slice(end, n.end), code: code.slice(n.start, n.end) });
    end = n.end;
  }
  return out;
}
const idCache = new Map();
const ids = code => {
  if (idCache.has(code)) return idCache.get(code);
  const s = new Set(); walk.full(acorn.parse(code, { ecmaVersion: 'latest' }), x => { if (x.type === 'Identifier') s.add(x.name); });
  idCache.set(code, s); return s;
};
// The names a piece of code uses from outside it: its identifiers, less the
// ones it declares for itself (parameters, local variables and functions).
// Rough (a name declared anywhere in it counts as local all through it), so
// it is only used to decide what to leave out, never what to take.
const outerCache = new Map();
function outerIds(code) {
  if (outerCache.has(code)) return outerCache.get(code);
  const tree = acorn.parse(code, { ecmaVersion: 'latest' }), top = tree.body[0], local = new Set();
  const pat = p => {
    if (!p) return;
    if (p.type === 'Identifier') local.add(p.name);
    else if (p.type === 'AssignmentPattern') pat(p.left);
    else if (p.type === 'RestElement') pat(p.argument);
    else if (p.type === 'ArrayPattern') p.elements.forEach(pat);
    else if (p.type === 'ObjectPattern') for (const q of p.properties) pat(q.type === 'RestElement' ? q.argument : q.value);
  };
  walk.full(tree, x => {
    if (/Function/.test(x.type)) { x.params.forEach(pat); if (x.id && x !== top) local.add(x.id.name); }
    else if (x.type === 'VariableDeclarator' && !(top.type === 'VariableDeclaration' && top.declarations.includes(x))) pat(x.id);
    else if (x.type === 'CatchClause') pat(x.param);
    else if (x.type === 'ClassDeclaration' && x !== top) local.add(x.id.name);
  });
  const out = new Set([...ids(code)].filter(n => !local.has(n)));
  outerCache.set(code, out);
  return out;
}
const partNo = key => Number((key.match(/part-(\d)\.html$/) || [])[1]);

// Renames identifiers in a piece of code, leaving property names alone
// (o.face stays o.face; { face: 1 } keeps its key; { face } becomes
// { face: face1 }).
function renameIds(code, map) {
  if (!map.size) return code;
  const at = new Map();
  walk.fullAncestor(acorn.parse(code, { ecmaVersion: 'latest' }), (x, st, anc) => {
    if (x.type !== 'Identifier' || !map.has(x.name)) return;
    const p = anc[anc.length - 2];
    if (p && p.type === 'MemberExpression' && p.property === x && !p.computed) return;
    if (p && (p.type === 'MethodDefinition' || p.type === 'PropertyDefinition') && p.key === x && !p.computed) return;
    if (p && (p.type === 'LabeledStatement' || p.type === 'BreakStatement' || p.type === 'ContinueStatement')) return;
    if (p && p.type === 'Property' && !p.computed) {
      if (p.shorthand) { at.set(x.start, [x.end, `${x.name}: ${map.get(x.name)}`]); return; }
      if (p.key === x) return;
    }
    if (!at.has(x.start)) at.set(x.start, [x.end, map.get(x.name)]);
  });
  let out = code;
  for (const s of [...at.keys()].sort((a, b) => b - a)) out = out.slice(0, s) + at.get(s)[1] + out.slice(at.get(s)[0]);
  return out;
}

// The commit a file is at, and whether it has changed since.
function commitOf(key) {
  const file = BOOK + key;
  const git = (...a) => { try { return execFileSync('git', a, { cwd: BOOK, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return null; } };
  const ignored = git('check-ignore', '-q', file) !== null;
  if (ignored) return 'an uncommitted build (out/ is never committed)';
  const c = git('log', '-1', '--format=%h', '--', file);
  if (!c) return 'no commit yet (the file is new)';
  const changed = git('status', '--porcelain', '--', file);
  return changed ? `commit ${c}, with changes not yet committed` : `commit ${c}`;
}

// ---- Part Three: the book's own names ----
const html3 = htmlOf('part-3.html');
const base = chunks(scriptOf(html3)), baseCode = new Map(), baseStmts = new Set(base.map(c => c.code));
for (const c of base) for (const n of c.names) baseCode.set(n, c.code);
const engineFrom = base.findIndex(c => c.names.includes('storyCount'));
const ENGINE = new Set(base.slice(engineFrom).flatMap(c => c.names).concat(['PAGES', 'THEMES']));
const baseWords = new Set(html3.match(/[A-Za-z_][\w-]*/g));
// ids, or the start of ids made with a counter (id="capClip${n}")
const baseIds = new Set([...html3.matchAll(/id="([\w-]+)/g)].map(m => m[1]));
const baseCss = postcss.parse(cssOf(html3));
const cssKey = r => (r.parent && r.parent.type === 'atrule' ? '@' + r.parent.name + r.parent.params : '') + r.selector + '{' + r.nodes.map(d => d.toString()).join(';').replace(/\s+/g, ' ') + '}';
const baseRules = new Set(); baseCss.walkRules(r => { baseRules.add(cssKey(r)); });
// the classes Part Three's styles style
const baseStyled = new Set(); baseCss.walkRules(r => { for (const c of r.selector.match(/\.[A-Za-z_][\w-]*/g) || []) baseStyled.add(c.slice(1)); });
const baseFrames = new Map(); baseCss.walkAtRules(/keyframes$/, a => baseFrames.set(a.params, a.toString().replace(/\s+/g, ' ')));

// ---- one copy ----
function borrowFrom(key, spec, prior) {
  const N = partNo(key);
  if (!N) throw new Error(`${key}: can't tell which part this is`);
  if (N === 3) throw new Error('Part Three is the book itself: call its drawings directly');
  if (N >= THIS_PART) throw new Error(`Part ${WORDS[THIS_PART]} can only borrow from earlier parts, not ${key}`);
  const want = Array.isArray(spec) ? spec.map(n => [n, n]) : Object.entries(spec);
  const asked = new Set(want.map(w => w[0]));
  const rename = new Map(want.filter(([a, b]) => a !== b));
  for (const [a, b] of rename) if (baseCode.has(b) || prior.has(b)) throw new Error(`${key}: the new name ${b} (for ${a}) is taken already`);
  const html = htmlOf(key);
  const src = chunks(scriptOf(html)), by = new Map();
  for (const c of src) for (const n of c.names) if (!by.has(n)) by.set(n, c);
  const take = new Set(), drawnWithBase = new Set(), shared = new Set(), autoRenamed = new Map(), pulled = new Map(), notes = [];
  const todo = [...asked];
  // names Part Three has with the same code that use, perhaps through others
  // like them, a name this copy renames: they have to come too
  const sameAsBase = src.filter(c => c.names.length && c.names.every(n => baseCode.get(n) === c.code && by.get(n) === c && !ENGINE.has(n)));
  let tainted = new Set();
  const findTainted = () => {
    tainted = new Set();
    let grew = true;
    while (grew) {
      grew = false;
      for (const c of sameAsBase) {
        if (c.names.some(n => tainted.has(n) || rename.has(n))) continue;
        if ([...outerIds(c.code)].some(x => (rename.has(x) && baseCode.has(x)) || tainted.has(x))) { for (const n of c.names) tainted.add(n); grew = true; }
      }
    }
  };
  findTainted();
  const outerRefs = new Set();
  const visit = n => {
    const c = by.get(n);
    if (!c) { if (asked.has(n)) throw new Error(`${key} has no ${n}`); return; }
    if (take.has(c)) return;
    if (!rename.has(n)) {
      if (baseCode.has(n)) {
        if (asked.has(n)) {
          if (baseCode.get(n) === c.code && tainted.has(n)) throw new Error(`${n} is the same as Part Three's, but it uses something renamed in borrow.json: give ${n} a new name too`);
          if (baseCode.get(n) === c.code) { notes.push(`${n} is Part Three's already: just call it`); return; }
          throw new Error(`Part Three has its own ${n}, not the same as ${key}'s: give it a new name in borrow.json`);
        }
        if (baseCode.get(n) !== c.code) { drawnWithBase.add(n); return; }
        if (!tainted.has(n) || !outerRefs.has(n)) return;
        pulled.set(n, `${n}_p${N}`); rename.set(n, `${n}_p${N}`);
      }
      if (prior.has(n)) {
        if (prior.get(n).code === c.code) { shared.add(n); return; }
        if (asked.has(n)) throw new Error(`${n} from ${key} isn't the same as the ${n} in ${prior.get(n).file}: give it a new name in borrow.json`);
        autoRenamed.set(n, `${n}_p${N}`); rename.set(n, `${n}_p${N}`);
        findTainted();
      }
    }
    take.add(c);
    for (const x of outerIds(c.code)) outerRefs.add(x);
    for (const x of ids(c.code)) if (by.has(x)) todo.push(x);
  };
  let again = true;
  while (again) {
    again = false;
    while (todo.length) visit(todo.pop());
    // lines that add to an object (EXTRA_POSES.lap4 = …) whose property the
    // taken code asks for by name
    const text = [...take].map(c => c.code).join('\n');
    for (const c of src) if (!c.names.length && !take.has(c) && !baseStmts.has(c.code) && c.node.type === 'ExpressionStatement' && c.node.expression.type === 'AssignmentExpression') {
      let m = c.node.expression.left, root = m;
      while (root.type === 'MemberExpression') root = root.object;
      if (m.type !== 'MemberExpression' || m.computed || root.type !== 'Identifier') continue;
      if (!(baseCode.has(root.name) || [...take].some(t => t.names.includes(root.name)) || prior.has(root.name))) continue;
      if (new RegExp(`['"\`]${m.property.name}['"\`]|\\.${m.property.name}\\b`).test(text)) {
        take.add(c); again = true;
        for (const x of ids(c.code)) if (by.has(x)) todo.push(x);
      }
    }
  }
  // helpers the copy reaches through Part Three's drawings (the same code in
  // both parts) that Part Three draws differently
  const seen = new Set(), stack = [...take].flatMap(c => [...outerIds(c.code)]);
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    const c = by.get(n);
    if (!c || take.has(c) || rename.has(n) || !baseCode.has(n)) continue;
    if (baseCode.get(n) !== c.code) { drawnWithBase.add(n); continue; }
    for (const x of outerIds(c.code)) stack.push(x);
  }
  // put it together, in the order the other part has it
  const markers = /\/\* ==== [^*\n]*? ==== \*\/\n?/g;
  const headers = /\/\* =+\n\s*(BORROWED FROM PART|THE BOY WHO BECAME A PRINCE ·)[\s\S]*?=+ \*\/\n?/g;
  let body = src.filter(c => take.has(c)).map(c => renameIds(c.text.replace(markers, '').replace(headers, ''), rename)).join('');
  body = body.replace(/\n{3,}/g, '\n\n').trim() + '\n';
  // ids drawn with url(#…) or href="#…" that nothing defines
  const defined = new Set([...baseIds, ...[...body.matchAll(/id="([\w-]+)/g)].map(m => m[1])]);
  const missingIds = [...new Set([...body.matchAll(/(?:url\(#|href="#)([\w-]+)/g)].map(m => m[1]))].filter(x => !defined.has(x));
  // styles: rules for the classes the copy uses that Part Three's styles
  // don't style (a class Part Three styles keeps Part Three's look)
  const words = new Set(body.match(/[A-Za-z_][\w-]*/g));
  const css = postcss.parse(cssOf(html));
  const keep = [], styledByBase = new Set();
  const classesOk = sel => {
    const cls = (sel.match(/\.[A-Za-z_][\w-]*/g) || []).map(x => x.slice(1));
    if (!cls.length || !cls.every(x => words.has(x) || baseWords.has(x))) return false;
    if (cls.some(x => words.has(x) && !baseStyled.has(x))) return true;
    for (const x of cls) if (words.has(x) && !['page', 'current', 'pic', 'words', 'vig'].includes(x)) styledByBase.add(x);
    return false;
  };
  css.walkRules(r => {
    if (r.parent.type === 'atrule' && /keyframes$/.test(r.parent.name)) return;
    if (baseRules.has(cssKey(r))) return;
    const sel = r.selectors.filter(classesOk);
    if (sel.length) keep.push({ media: r.parent.type === 'atrule' ? `@${r.parent.name} ${r.parent.params}` : '', text: (r.selectors = sel, r.toString()) });
  });
  let cssOut = '';
  for (const k of keep.filter(k => !k.media)) cssOut += k.text + '\n';
  const medias = [...new Set(keep.filter(k => k.media).map(k => k.media))];
  for (const m of medias) cssOut += `${m} {\n${keep.filter(k => k.media === m).map(k => '  ' + k.text.trim()).join('\n')}\n}\n`;
  // keyframes that a kept rule, or a style written in the copy, animates with
  let anims = (body.match(/animation[^;"'`]*/g) || []).join(' ');
  postcss.parse(cssOut).walkDecls(/^animation/, d => { anims += ' ' + d.value; });
  css.walkAtRules(/keyframes$/, a => {
    if (!new RegExp(`\\b${a.params}\\b`).test(anims)) return;
    const t = a.toString();
    if (baseFrames.get(a.params) === t.replace(/\s+/g, ' ')) return;
    if (baseFrames.has(a.params)) notes.push(`its keyframes ${a.params} differ from Part Three's, which win`);
    else cssOut += t + '\n';
  });
  if (styledByBase.size) notes.push(`styled as Part Three styles them, not as in ${key}: .${[...styledByBase].join(', .')}`);
  return { N, want, take, rename, autoRenamed, pulled, drawnWithBase, shared, notes, missingIds, body, css: cssOut };
}

function header(key, r, commit) {
  const W = WORDS[r.N], list = (a, w = 66) => { const out = []; let line = ''; for (const x of a) { if ((line + ', ' + x).length > w) { out.push(line + ','); line = x; } else line = line ? line + ', ' + x : x; } if (line) out.push(line); return out.map(l => '     ' + l).join('\n'); };
  const asked = r.want.map(([a, b]) => a === b ? a : `${a} (as ${b})`);
  const took = [...r.take].flatMap(c => c.names).filter(n => !r.want.some(w => w[0] === n)).map(n => r.rename.has(n) ? `${n} (as ${r.rename.get(n)})` : n);
  const engine = [...r.drawnWithBase].filter(n => ENGINE.has(n)), drawn = [...r.drawnWithBase].filter(n => !ENGINE.has(n));
  let h = `/* =====================================================================
   BORROWED FROM PART ${W.toUpperCase()}: a copy, made by tools/borrow.mjs from
   ${key} at ${commit}, on ${new Date().toISOString().slice(0, 10)}.
   Do not edit it here: Part ${W} is where these are drawn. To change what
   is taken, edit borrow.json and run: node tools/borrow.mjs ${key}
   Asked for:
${list(asked)}
`;
  if (took.length) h += `   Taken with them:\n${list(took)}\n`;
  if (r.autoRenamed.size) h += `   Renamed, because an earlier copy has a different one:\n${list([...r.autoRenamed].map(([a, b]) => `${a} as ${b}`))}\n`;
  if (r.pulled.size) h += `   The same as Part Three's, but renamed, as they use a renamed name:\n${list([...r.pulled].map(([a, b]) => `${a} as ${b}`))}\n`;
  if (r.shared.size) h += `   Shared with an earlier copy:\n${list([...r.shared])}\n`;
  if (drawn.length) h += `   Drawn with Part Three's version, which is not the same as Part ${W}'s\n   (rename one in borrow.json to take Part ${W}'s own):\n${list(drawn)}\n`;
  if (engine.length) h += `   Uses the book's engine as it is in Part Three:\n${list(engine)}\n`;
  for (const n of r.notes) h += `   Note: ${n}\n`.replace(/(.{1,70})(\s|$)/g, (m, a, b) => a + (b ? '\n     ' : '')).replace(/\n\s*$/, '\n');
  h += `   want: ${JSON.stringify(Object.fromEntries(r.want))}
   ===================================================================== */
`;
  return h;
}

// ---- run ----
process.on('uncaughtException', e => { console.error('borrow.mjs: ' + e.message); process.exit(1); });
const borrowFile = path.join(BUILD, 'borrow.json');
const borrow = fs.existsSync(borrowFile) ? JSON.parse(fs.readFileSync(borrowFile, 'utf8')) : {};
if (TRY) {
  const [key, ...names] = args.slice(1);
  if (!key || !names.length) throw new Error('usage: node tools/borrow.mjs --try part-N.html name [name …]');
  // what the copies before it in borrow.json already bring
  const prior = new Map();
  for (const k of Object.keys(borrow)) {
    if (k === key) break;
    const f = path.join(BUILD, 'borrowed', `part-${partNo(k)}.js`);
    if (fs.existsSync(f)) for (const c of chunks(fs.readFileSync(f, 'utf8'))) for (const n of c.names) prior.set(n, { code: c.code, file: path.basename(f) });
  }
  const r = borrowFrom(key, Object.fromEntries(names.map(n => n.includes('=') ? n.split('=') : [n, n])), prior);
  console.log(header(key, r, commitOf(key)));
  console.log(`${r.take.size} pieces, ${(r.body.length / 1024).toFixed(1)} KB of drawing, ${(r.css.length / 1024).toFixed(1)} KB of styles`);
  if (r.missingIds.length) console.log('Ids it draws with that nothing defines:', r.missingIds.join(', '));
  for (const n of r.notes) console.log('Note:', n);
  process.exit(0);
}
const only = args.filter(a => a.endsWith('.html'));
for (const k of only) if (!(k in borrow)) throw new Error(`${k} isn't in borrow.json`);
const prior = new Map();
fs.mkdirSync(path.join(BUILD, 'borrowed'), { recursive: true });
for (const [key, spec] of Object.entries(borrow)) {
  const N = partNo(key), jsFile = path.join(BUILD, 'borrowed', `part-${N}.js`), cssFile = path.join(BUILD, 'borrowed', `part-${N}.css`);
  if (only.length && !only.includes(key)) {
    // not remade: read it as it is, so later copies know what it brings
    if (!fs.existsSync(jsFile)) throw new Error(`borrowed/part-${N}.js isn't made yet: run node tools/borrow.mjs ${key}`);
    for (const c of chunks(fs.readFileSync(jsFile, 'utf8'))) for (const n of c.names) prior.set(n, { code: c.code, file: `part-${N}.js` });
    continue;
  }
  const r = borrowFrom(key, spec, prior);
  fs.writeFileSync(jsFile, header(key, r, commitOf(key)) + r.body);
  if (r.css.trim()) fs.writeFileSync(cssFile, `/* Styles for borrowed/part-${N}.js, from ${key}: made by tools/borrow.mjs, not edited here. */\n` + r.css);
  else if (fs.existsSync(cssFile)) fs.unlinkSync(cssFile);
  for (const c of chunks(r.body)) for (const n of c.names) prior.set(n, { code: c.code, file: `part-${N}.js` });
  console.log(`borrowed/part-${N}.js: ${r.take.size} pieces, ${(r.body.length / 1024).toFixed(1)} KB` + (r.css.trim() ? `, and ${(r.css.length / 1024).toFixed(1)} KB of styles in part-${N}.css` : ''));
  if (r.drawnWithBase.size) console.log(`   drawn with Part Three's own: ${[...r.drawnWithBase].filter(n => !ENGINE.has(n)).join(', ') || '(only the engine)'}`);
  if (r.autoRenamed.size) console.log(`   renamed: ${[...r.autoRenamed].map(([a, b]) => a + ' as ' + b).join(', ')}`);
  if (r.pulled.size) console.log(`   taken renamed, as they use a renamed name: ${[...r.pulled].map(([a, b]) => a + ' as ' + b).join(', ')}`);
  if (r.missingIds.length) console.log(`   WARNING: draws with ids nothing defines: ${r.missingIds.join(', ')}`);
  for (const n of r.notes) console.log('   note:', n);
}
