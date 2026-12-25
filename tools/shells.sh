#!/bin/bash
# tools/shells.sh : the title, then the crab in several fields from behind and on the upgrade screen (shots/s-*.png)
cd "$(dirname "$0")/.."; G1=$(cat tools/go.txt)
timeout 110 node tools/shot.mjs s 1440 900 0 "document.getElementById('play').click();await new Promise(r=>setTimeout(r,2500));$G1 await go(5,3,.2,.12,18);return G.rig.parts.length" "G.S.mass=3e6;G.shop(true);G.fast(90)" "G.shop(false);await go(8,3,.2,.12,18);return G.rig.parts.length" "G.shop(true);G.fast(90)" "G.shop(false);await go(10,3,.2,.12,18);G.shop(true);G.fast(90);return G.rig.parts.length" "G.shop(false);await go(3,3,.2,.12,18)" "G.shop(true);G.fast(90)" 2>&1 | grep -v 404
