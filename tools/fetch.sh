#!/usr/bin/env bash
# Downloads the CC0 scans (ambientCG, Poly Haven) into raw/. Run once.
mkdir -p "$(dirname "$0")/../raw"; cd "$(dirname "$0")/../raw"; UA=Mozilla
for a in PaintedMetal012 Rust009 CorrugatedSteel005 MetalPlates013 Planks023A Concrete042A PaintedMetal006 Facade018A Facade006 PaintedMetal016 Metal064 Ground054; do ( [ -d $a ] || { curl -s -m 90 -L -A $UA "https://ambientcg.com/get?file=${a}_1K-JPG.zip" -o $a.zip && mkdir -p $a && unzip -qo $a.zip -d $a && rm $a.zip; } ) & done
for a in mud_cracked_dry_03 coast_sand_rocks_02; do for m in diff nor_gl rough; do n=$(case $m in diff) echo Diffuse;; nor_gl) echo nor_gl;; rough) echo Rough;; esac); ( mkdir -p $a; u=$(curl -s https://api.polyhaven.com/files/$a | python3 -I -c "import json,sys; print(json.load(sys.stdin)['$n']['2k']['jpg']['url'])"); curl -s -m 90 $u -o $a/$m.jpg ) & done; done
for a in kloppenheim_06_puresky belfast_sunset_puresky industrial_sunset_02_puresky; do curl -s -m 100 "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/${a}_1k.hdr" -o $a.hdr & curl -s -m 100 "https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/$a.jpg" -o $a.jpg & done
wait
