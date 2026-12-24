#!/usr/bin/env bash
# Builds dist/outgrow.apk from dist. Installs nothing. DEBUG=1 OUT=x.apk makes a build devtools can attach to.
set -euo pipefail; cd "$(dirname "$0")/.."; export JAVA_HOME=${JAVA_HOME:-$(ls -d ~/.local/jdk/jdk-21* | head -1)}; export PATH=$JAVA_HOME/bin:$PATH
S=~/Android/Sdk; B=$S/build-tools/36.0.0; J=$S/platforms/android-36/android.jar; O=android/build; mkdir -p $O/{cls,assets,gen}; rm -rf $O/assets && mkdir -p $O/assets && cp -r dist/index.html dist/game.js dist/assets $O/assets/
$B/aapt2 compile --dir android/res -o $O/res.zip; $B/aapt2 link ${DEBUG:+--debug-mode} -o $O/u.apk -I $J --manifest android/AndroidManifest.xml -A $O/assets --java $O/gen $O/res.zip
javac -nowarn -source 17 -target 17 -cp $J -d $O/cls android/src/com/adam/outgrow/Main.java 2>&1 | grep -v "^warning\|^Note\|warnings$" || true
$B/d8 --min-api 28 --lib $J --output $O $(find $O/cls -name '*.class'); (cd $O && zip -qj u.apk classes.dex); $B/zipalign -f 4 $O/u.apk $O/a.apk
K=~/.android/outgrow-debug.keystore; [ -f $K ] || keytool -genkeypair -keystore $K -storepass android -keypass android -alias k -keyalg RSA -validity 10000 -dname CN=Outgrow >/dev/null 2>&1
$B/apksigner sign --ks $K --ks-pass pass:android --out ${OUT:-dist/outgrow.apk} $O/a.apk; $B/apksigner verify ${OUT:-dist/outgrow.apk} && ls -la ${OUT:-dist/outgrow.apk}
