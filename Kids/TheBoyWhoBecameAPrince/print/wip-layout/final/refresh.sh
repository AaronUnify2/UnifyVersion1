#!/bin/bash
# Makes the test copies from the repository's HEAD (never the working tree):
#   book/  HEAD's book folder, with Parts 6 and 7 built from their HEAD sources (today's layout)
#   head/  HEAD's part-1..7.html and index.html
# then runs rebuild.sh, which patches Parts 1-3 and rebuilds 4-7 into bookC/.
set -e
L=/tmp/claude-0/s/651394954239/scratchpad/layout
F=$L/final
BT=/tmp/claude-0/s/651394954239/scratchpad/build-tools
REPO=/home/user/UnifyVersion1
rm -rf $F/book $F/bookC $F/head $F/c $F/direct
mkdir -p $F/book $F/head
git -C $REPO archive HEAD Kids/TheBoyWhoBecameAPrince | tar -x -C $F/book --strip-components=2
git -C $REPO log -1 --format='%h %ci %s' > $F/book/HEAD.txt
for n in 6 7; do (cd $F/book/part-$n-build && BUILD_TOOLS=$BT node build.mjs | tail -1 && cp out/part-$n.html $F/book/); done
cp $F/book/index.html $F/book/part-[1-7].html $F/head/
cp -r $F/book $F/bookC
bash $F/rebuild.sh
