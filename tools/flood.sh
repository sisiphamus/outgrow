#!/bin/bash
# Films the sluice (shots/sluice.mp4) and a contact sheet of it
cd "$(dirname "$0")/.."; timeout ${T:-400} node tools/film.mjs sluice 12.5 "document.getElementById('big').hidden=false;await go(4,0,0,.14,8);G.me.x=G.HEARTH.x+4;G.me.z=G.HEARTH.z+5;G.fast(20);G.win();G.fast(2);G.sluice(); G.sluice();"
ffmpeg -v error -y -i shots/sluice.mp4 -vf "fps=1.2,scale=640:-1,tile=3x5" -frames:v 1 shots/sluice-s.jpg
