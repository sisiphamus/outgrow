#!/bin/bash
# Films the lighthouse coming down (shots/fall.mp4) and a contact sheet of it
cd "$(dirname "$0")/.."; timeout 110 node tools/film.mjs fall 6 "await go(3,1.5,.1,.16,9);" "if(N===5)G.inp.hit=true;if(N===8)G.inp.hit=false;if(N===7){const k=G.key[1];G.field.from=G.me.clone();for(const p of k.parts.filter(p=>p.up&&p.min[1]<3.4))G.field.hurt(p,1e9,G.me.clone().set(0,2,3),true)}"
ffmpeg -v error -y -i shots/fall.mp4 -vf "fps=9/$(ffprobe -v error -show_entries format=duration -of csv=p=0 shots/fall.mp4),scale=640:-1,tile=3x3" -frames:v 1 shots/fall-s.jpg
