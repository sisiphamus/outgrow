#!/usr/bin/env bash
# Starts the game's own local server if it is not running and opens it in a window.
cd "$(dirname "$(readlink -f "$0")")/.."; curl -s -o /dev/null localhost:4320 || { setsid nohup node tools/build.mjs --only-serve >/dev/null 2>&1 & sleep 1; }; xdg-open http://localhost:4320/
