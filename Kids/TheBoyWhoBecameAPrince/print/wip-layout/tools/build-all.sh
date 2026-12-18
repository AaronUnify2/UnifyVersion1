#!/bin/bash
# rebuilds every option's copies from base/ with the current patch
cd /tmp/claude-0/s/651394954239/scratchpad/layout
for o in A B C; do mkdir -p opt$o; for n in 1 2 3 4 5; do node tools/apply.js $o base/part-$n.html opt$o/part-$n.html >/dev/null || echo FAIL $o $n; done; cp base/index.html opt$o/; done
