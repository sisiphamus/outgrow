# Outgrow
You are a salvage crab on a drained ocean floor. Break wrecks, carry the scrap home, build yourself bigger, then open the sluice: the field floods, you double in size, and the next one begins. Twelve fields, from 34 cm to hundreds of metres.

- Play on the laptop: `tools/play.sh`
- Build: `node tools/build.mjs`, Android: `tools/apk.sh` (makes `dist/outgrow.apk`, installs nothing)
- Checks: `npm test` (growth maths, fields), `node tools/regress.mjs` (real browser), `node tools/bot.mjs 0 5` and `6 11` (how long each field takes), `node tools/perf.mjs 0 6` (frame times). The browser checks need `node tools/build.mjs --serve` running.
- Pictures: `tools/shot.mjs` for stills, `tools/strip.mjs` for motion.

`src/econ.js` growth, `src/lib.js` the wrecks and fields, `src/sim.js` falling and piling, `src/rig.js` the machine, `src/look.js` materials and dust, `src/world.js` terrain and water, `src/main.js` the game.
