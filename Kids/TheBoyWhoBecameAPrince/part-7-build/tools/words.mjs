// Checks every page's words in the built book against a plain-text copy of
// the Google Doc, character for character (curly quotes and apostrophes
// too), and says where any page differs.
//   node tools/words.mjs SCRIPT.txt [file]
// SCRIPT.txt is the Doc downloaded as plain text or Markdown: each page is a
// "Page N" heading followed by its words in bold (**…**). It is not kept in
// the book's folder, because the whole repository is published.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const N = Number((path.basename(path.join(HERE, '..')).match(/part-(\d)-build/) || [])[1]);
const WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][N];
const [scriptFile, file] = process.argv.slice(2);
if (!scriptFile) throw new Error('usage: node tools/words.mjs SCRIPT.txt [file]');
const FILE = path.resolve(file || path.join(HERE, '..', 'out', `part-${N}.html`));

// this part's section of the script
const all = fs.readFileSync(scriptFile, 'utf8').replace(/\r/g, '');
const at = all.search(new RegExp(`^#+ .*Part ${WORD}:`, 'm'));
if (at < 0) throw new Error(`no "Part ${WORD}:" heading in ${scriptFile}`);
const from = all.indexOf('\n', at) + 1;
const next = all.slice(from).search(/^#{1,2} .*Part (One|Two|Three|Four|Five|Six|Seven):/m);
const sec = next < 0 ? all.slice(at) : all.slice(at, from + next);
const unescape = s => s.replace(/\\([!-/:-@[-`{-~])/g, '$1');
const doc = [...sec.matchAll(/^#+ \**Page (\d+)\**\s*\n+\*\*(.+?)\*\*\s*$/gm)].map(m => ({ num: Number(m[1]), text: unescape(m[2]) }));
const closing = (sec.match(/^\*(And they all lived happily ever after\..*?)\*\s*$/m) || [])[1];

const b = await chromium.launch();
const p = await b.newPage();
await p.goto('file://' + FILE);
const book = await p.evaluate(() => PAGES.map(q => ({ kind: q.kind || '', num: q.num, text: q.text || '' })));
await b.close();

let bad = 0;
const story = book.filter(q => !q.kind);
if (story.length !== doc.length) { console.log(`the Doc has ${doc.length} pages, the book ${story.length}`); bad++; }
for (const d of doc) {
  const q = story.find(x => x.num === d.num);
  if (!q) { console.log(`page ${d.num}: not in the book`); bad++; continue; }
  if (q.text === d.text) continue;
  let k = 0; while (k < d.text.length && d.text[k] === q.text[k]) k++;
  console.log(`page ${d.num} differs at character ${k + 1}:\n  Doc:  …${d.text.slice(Math.max(0, k - 20), k + 30)}\n  book: …${q.text.slice(Math.max(0, k - 20), k + 30)}`);
  bad++;
}
if (closing) {
  const end = book.find(q => q.kind === 'end');
  if (!end || end.text !== closing) { console.log(`the end page should say: ${closing}`); bad++; }
  else console.log('the closing line matches');
}
console.log(`${doc.length} pages checked: ${bad ? 'PROBLEMS' : 'OK, every word as in the Doc'}`);
