#!/usr/bin/env bash
# Builds dist/outgrow.aab, the signed file the Play Store takes, from dist/. Uploads nothing. Run tools/build.mjs first.
# The upload key lives outside git in ~/.config/outgrow-upload-key/ (made once here). Losing it means asking Google for a reset.
set -euo pipefail; cd "$(dirname "$0")/.."; export JAVA_HOME=${JAVA_HOME:-$(ls -d ~/.local/jdk/jdk-21* | head -1)}; export PATH=$JAVA_HOME/bin:$PATH
S=~/Android/Sdk; B=$S/build-tools/36.0.0; J=$S/platforms/android-36/android.jar; O=android/build; K=~/.config/outgrow-upload-key; OUT=dist/outgrow.apk tools/apk.sh >/dev/null # makes assets, classes.dex and the resources
rm -rf $O/bundle; mkdir -p $O/bundle/{x,m/manifest,m/dex}; $B/aapt2 link --proto-format -o $O/bundle/p.apk -I $J --manifest android/AndroidManifest.xml -A $O/assets $O/res.zip; (cd $O/bundle/x && unzip -q ../p.apk)
mv $O/bundle/x/AndroidManifest.xml $O/bundle/m/manifest/; mv $O/bundle/x/{res,assets,resources.pb} $O/bundle/m/; cp $O/classes.dex $O/bundle/m/dex/; (cd $O/bundle/m && zip -qr ../base.zip .)
rm -f dist/outgrow.aab; ! grep -q CONTACT_EMAIL store/privacy.md || echo 'NOT FOR UPLOAD YET: store/privacy.md still needs a contact address, then build again'; java -jar ~/.local/opt/bundletool/bundletool.jar build-bundle --modules=$O/bundle/base.zip --output=dist/outgrow.aab
[ -f $K/upload.p12 ] || { mkdir -p -m 700 $K; (umask 077; openssl rand -base64 24 > $K/password); keytool -genkeypair -keystore $K/upload.p12 -storetype PKCS12 -storepass:file $K/password -alias upload -keyalg RSA -keysize 4096 -validity 10950 -dname CN=Outgrow; }
jarsigner -keystore $K/upload.p12 -storepass:file $K/password -sigalg SHA256withRSA -digestalg SHA-256 dist/outgrow.aab upload >/dev/null; jarsigner -verify dist/outgrow.aab | head -1; java -jar ~/.local/opt/bundletool/bundletool.jar validate --bundle=dist/outgrow.aab | head -5; ls -la dist/outgrow.aab
