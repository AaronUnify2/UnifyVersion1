// Copies the drawings Part Five takes from Part Four into one file,
// borrowed/part-4.js, with everything they need that Part Three doesn't
// already have. Part Four is on main now, so copy from its page:
//   node tools/borrow4.mjs ../part-4.html COMMIT name1 name2 …
// where COMMIT is the commit part-4.html is at (git log -1 ../part-4.html).
// Part Five keeps a copy, rather than reading ../part-4.html through
// borrow.json, so that its pages only change when someone makes the copy
// again and checks them; and because the copy also takes the lines that
// add to Part Four's objects (X.prop = …), which borrow.json leaves out.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire((process.env.BUILD_TOOLS || HERE) + '/x.js');
const acorn = require('acorn');
const walk = require('acorn-walk');

const [file, commit, ...want] = process.argv.slice(2);
const scriptOf = p => { const h = fs.readFileSync(p, 'utf8'); return h.slice(h.indexOf('<script>') + 8, h.lastIndexOf('</script>')); };
const namesOf = n => n.type === 'FunctionDeclaration' ? [n.id.name] : n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []) : [];
function chunks(code) {
  let end = 0; const out = [];
  for (const n of acorn.parse(code, { ecmaVersion: 2022 }).body) { out.push({ node: n, names: namesOf(n), text: code.slice(end, n.end) }); end = n.end; }
  return out;
}
const ids = code => { const s = new Set(); walk.full(acorn.parse(code, { ecmaVersion: 2022 }), x => { if (x.type === 'Identifier') s.add(x.name); }); return s; };

// BOOK_DIR, as in build.mjs, reads Part Three from a frozen copy.
const p3 = new Set(chunks(scriptOf(path.join(process.env.BOOK_DIR || path.join(HERE, '..', '..'), 'part-3.html'))).flatMap(c => c.names));
const p4 = chunks(scriptOf(file)), by = new Map(p4.flatMap(c => c.names.map(n => [n, c])));
const take = new Set(), todo = [...want];
for (const n of want) if (!by.has(n)) throw new Error('Part Four has no ' + n);
let again = true;
while (again) {
  again = false;
  while (todo.length) {
    const n = todo.pop(), c = by.get(n);
    if (!c || p3.has(n) || take.has(c)) continue;
    take.add(c); again = true;
    for (const x of ids(c.text)) if (by.has(x) && !p3.has(x)) todo.push(x);
  }
  // things added to a shared object (EXTRA_POSES.lap4 = …) that the taken
  // code asks for by name
  const text = [...take].map(c => c.text).join('');
  for (const c of p4) if (!c.names.length && !take.has(c) && c.node.type === 'ExpressionStatement' && c.node.expression.type === 'AssignmentExpression') {
    const m = c.node.expression.left;
    if (m.type === 'MemberExpression' && !m.computed && new RegExp(`['"]${m.property.name}['"]|\\.${m.property.name}\\b`).test(text)) { take.add(c); again = true; for (const x of ids(c.text)) if (by.has(x) && !p3.has(x)) todo.push(x); }
  }
}
const body = p4.filter(c => take.has(c)).map(c => c.text).join('').replace(/\/\* ==== (END )?PART FOUR FILE: [^*]*==== \*\/\n?/g, '').replace(/\n{3,}/g, '\n\n');
const head = `/* =====================================================================
   BORROWED FROM PART FOUR: a copy, made by tools/borrow4.mjs from
   part-4.html at commit ${commit}. Do not edit it here: Part Four is
   where these are drawn. Taken for Part Five: ${want.join(', ')}, and what
   they need that Part Three doesn't already have.
   ===================================================================== */
`;
fs.mkdirSync(path.join(HERE, '..', 'borrowed'), { recursive: true });
fs.writeFileSync(path.join(HERE, '..', 'borrowed', 'part-4.js'), head + body.trim() + '\n');
console.log(`borrowed/part-4.js: ${take.size} pieces, ${(body.length / 1024).toFixed(1)} KB`);
console.log([...take].flatMap(c => c.names.length ? c.names : ['(' + c.text.trim().slice(0, 30) + ')']).join(', '));
