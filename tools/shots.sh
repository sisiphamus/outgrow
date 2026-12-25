#!/bin/bash
# The set of views the look is judged from: tools/shots.sh a|b  (each about a minute)
cd "$(dirname "$0")/.."; G1=$(cat tools/go.txt); S="document.getElementById('play').click();await new Promise(r=>setTimeout(r,2500));"; L='globalThis.at=(x,z,p=.12)=>G.face(Math.atan2(x-G.me.x,z-G.me.z)+Math.PI,p);'
W=${W:-1440}; H=${H:-900}; T=${T:-0}
if [ "$1" = a ]; then timeout 110 node tools/shot.mjs a $W $H $T "$S$G1$L G.fast(30)" "await go(4,0,0,.14,1);const r=G.rival;r.p.set(G.me.x+7,r.p.y,G.me.z+9);r.seen=true;r.st='square';r.t=.4;at(r.p.x-2,r.p.z);G.fast(30);at(r.p.x-2,r.p.z);G.fast(8);return r.st" "await go(3,2,.1,.1,12)" "await go(8,2,.1,.1,14)"
else timeout 110 node tools/shot.mjs b $W $H $T "$S$G1$L await go(5,3,.2,.12,18);G.charge=20;G.storm(0);G.fast(3);let k=0;for(;k<900;k++){if(G.bolt){G.bolt.p.set(G.me.x-2.5,G.me.y,G.me.z-6);G.bolt.o=null}G.fast(1);if(G.charge>50)break}return [k,G.charge]" "G.S.mass=3e6;G.shop(true);G.fast(90);return G.size1.length" "G.sel('Cell');G.fast(90)" "G.shop(false);G.pause()" "await go(10,2,.1,.1,14)"; fi 2>&1 | grep -v 404 | cut -c1-500
