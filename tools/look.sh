#!/bin/bash
# tools/look.sh : the board, and how big you stand in fields 1, 8 and 12 (shots/n-*.png)
cd "$(dirname "$0")/.."; S="document.getElementById('play').click();await new Promise(r=>setTimeout(r,1500));$(cat tools/go.txt)"
timeout 170 node tools/shot.mjs n 1440 900 0 "$S await go(5,3,.2,.1,18);G.S.mass=3e6;G.shop(true);G.fast(90)" "G.shop(false);await G.enter(0,null,true);G.fast(60)" "await G.enter(7,null,true);G.fast(60)" "await G.enter(11,null,true);G.fast(60)" "G.inp.k={KeyW:1};G.fast(150);G.inp.k={}" 2>&1 | grep -v 404
