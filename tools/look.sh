#!/bin/bash
# tools/look.sh [big|dam|phone] : how it looks. big: the board, and how big you stand in fields 1, 6, 9, 12. dam: it breaks and the lake drains. phone: board and play.
cd "$(dirname "$0")/.."; S="document.getElementById('play').click();await new Promise(r=>setTimeout(r,1500));$(cat tools/go.txt)"
case ${1:-big} in
big) timeout 170 node tools/shot.mjs n 1440 900 0 "$S await go(5,3,.2,.1,18);G.S.mass=3e6;G.shop(true);G.fast(90)" "G.shop(false);await G.enter(0,null,true);G.fast(60)" "await G.enter(5,null,true);G.fast(60)" "await G.enter(8,null,true);G.fast(60)" "await G.enter(11,null,true);G.me.z=-8;G.fast(60)";;
dam) timeout 170 node tools/shot.mjs d 1440 900 0 "$S await G.enter(11,null,true);G.me.set(6,0,-24);G.face(0,.06);G.fast(60)" "for(const q of G.field.objs[0].parts)if(q.up&&q.p.y<5)G.field.hurt(q,1e9,{x:0,y:1,z:0},true);G.fast(70)" "G.fast(110)" "G.fast(400)" "await G.enter(6,null,true);G.win();G.fast(2);G.sluice();G.sluice();for(let i=0;i<40;i++){G.fast(6);await new Promise(r=>setTimeout(r,40))}" "for(let i=0;i<60&&G.mode!=='play';i++){G.fast(8);await new Promise(r=>setTimeout(r,40))}";;
phone) timeout 170 node tools/shot.mjs ph 844 390 1 "$S await go(5,3,.2,.1,18);G.fast(60)" "G.S.mass=3e6;G.shop(true);G.fast(60)" "G.shop(false);await G.enter(11,null,true);G.fast(60)";;
esac 2>&1 | grep -av 404
