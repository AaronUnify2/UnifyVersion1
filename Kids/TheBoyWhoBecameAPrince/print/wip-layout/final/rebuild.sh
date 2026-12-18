#!/bin/bash
# Applies the patch to the HEAD copies of Parts 1-3 (final/head) and rebuilds
# Parts 4-7 from the patched Part 3 in a scratch copy of the book (final/bookC).
# Then checks the rebuilt script equals the directly patched one, and that the
# rebuilt styles are the committed ones plus the new block, nothing else.
set -e
L=/tmp/claude-0/s/651394954239/scratchpad/layout
F=$L/final
BT=/tmp/claude-0/s/651394954239/scratchpad/build-tools
node $L/tools/apply.js --to $F/c $F/head/part-1.html $F/head/part-2.html $F/head/part-3.html
cp $F/c/part-1.html $F/c/part-2.html $F/c/part-3.html $F/bookC/
cp $F/head/index.html $F/bookC/index.html
(cd $F/bookC/part-4-build && BUILD_TOOLS=$BT PART3_HTML=$F/bookC/part-3.html node build.mjs --save | tail -1)
for n in 5 6 7; do (cd $F/bookC/part-$n-build && BUILD_TOOLS=$BT BOOK_DIR=$F/bookC node build.mjs | tail -1 && cp out/part-$n.html $F/bookC/); done
node $L/tools/apply.js --force --to $F/direct $F/head/part-4.html $F/head/part-5.html $F/head/part-6.html $F/head/part-7.html > /dev/null
node -e "
const fs=require('fs');
const js=f=>{const s=fs.readFileSync(f,'utf8');return s.slice(s.indexOf('<script>')+8,s.lastIndexOf('</script>'));};
const css=f=>{const s=fs.readFileSync(f,'utf8');return s.slice(s.indexOf('<style>')+7,s.indexOf('</style>'));};
const block=fs.readFileSync('$L/patch/style.css','utf8');
let ok=true;
for (const n of [4,5,6,7]) {
  const a='$F/direct/part-'+n+'.html', b='$F/bookC/part-'+n+'.html';
  const sameJs = js(a)===js(b);
  const rest = css(b).replace(block.trim(), '');
  const lines = s => s.split('\n').map(x=>x.trim()).filter(Boolean);
  const extra = lines(rest).filter(x => !lines(css(a)).includes(x));
  console.log('part-'+n+': rebuilt script == directly patched:', sameJs, '| new block in rebuilt styles:', css(b).includes(block.trim()), '| other style lines added:', extra.length ? extra.join(' / ') : 'none');
  ok = ok && sameJs && css(b).includes(block.trim()) && !extra.length;
}
if (!ok) process.exit(1);
"
