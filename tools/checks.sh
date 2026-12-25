#!/bin/bash
# tools/checks.sh : every browser check, two at a time, on one place in the card line
cd "$(dirname "$0")/.."; o=$(mktemp -d)
(for r in "1 3" "4 6"; do timeout 118 node tools/regress.mjs $r; done > $o/a 2>&1) &
(for r in "7 9" "10 20"; do timeout 118 node tools/regress.mjs $r; done > $o/b 2>&1) &
wait; (timeout 110 node tools/hud.mjs > $o/c 2>&1) & (timeout 118 node tools/foe.mjs 2,6 > $o/d 2>&1) & wait; (timeout 118 node tools/foe.mjs 4,8 > $o/e 2>&1) & (timeout 118 node tools/foe.mjs 10 > $o/f 2>&1) & wait
cat $o/* | cut -c1-260; rm -r $o
