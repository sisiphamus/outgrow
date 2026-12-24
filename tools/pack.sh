#!/usr/bin/env bash
# raw scans -> assets/tex: c<i>.webp colour, n<i>.webp normal xy + roughness in blue; skies as 4k and 1k hdr
cd "$(dirname "$0")/.."; O=assets/tex; i=0
one(){ convert "$2" -resize 1024x1024! -quality 86 $O/c$1.webp; convert "$3" -resize 1024x1024! -set colorspace RGB "$O/t$1.png"; convert "$4" -resize 1024x1024! -set colorspace RGB -channel R -separate "$O/r$1.png"; convert "$O/t$1.png" -channel R -separate +channel $O/a$1.png; convert "$O/t$1.png" -channel G -separate +channel $O/b$1.png; convert $O/a$1.png $O/b$1.png $O/r$1.png -set colorspace sRGB -combine -quality 92 $O/n$1.webp; rm $O/[tabr]$1.png; }
for a in PaintedMetal012 Rust009 CorrugatedSteel005 MetalPlates013 Planks023A Concrete042A PaintedMetal006 Facade018A Facade006 PaintedMetal016 Metal064 Ground054; do p=raw/$a/${a}_1K-JPG; one $i ${p}_Color.jpg ${p}_NormalGL.jpg ${p}_Roughness.jpg & i=$((i+1)); done
one 12 raw/mud_cracked_dry_03/{diff,nor_gl,rough}.jpg & one 13 raw/coast_sand_rocks_02/{diff,nor_gl,rough}.jpg & k=0
for s in kloppenheim_06_puresky industrial_sunset_02_puresky belfast_sunset_puresky; do convert raw/$s.jpg -resize 4096x2048 -gravity north -crop 4096x1100+0+0 +repage -quality 88 $O/sky$k.webp & cp raw/$s.hdr $O/sky$k.hdr; k=$((k+1)); done; wait
