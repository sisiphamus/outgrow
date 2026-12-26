<a href="https://sisiphamus.github.io/outgrow/"><img src="site/img/growing.jpg" width="100%" alt="The same crab in four fields: 34 cm tall wearing an oil drum, 14 m wearing a lighthouse, 124 m wearing an oil rig and 536 m wearing a skyscraper"></a>

# Outgrow

You are a salvage crab that wears whatever it outgrows. Break things, haul the scrap to the furnace and spend the metal on upgrades. Melt enough scrap and bring down the landmark, and you can open the sluice and let the flood carry you to the next field. There are twelve fields, and you go from 34 cm to 1.1 km tall.

**[Play it in your browser](https://sisiphamus.github.io/outgrow/play/)** or [scroll through all twelve fields](https://sisiphamus.github.io/outgrow/).

It runs on a laptop or a phone, and your progress is saved in the browser. On a laptop, WASD walks, the left mouse button strikes, the right one pulls scrap in, and E opens the upgrades.

## Run it yourself

```
npm install
node tools/build.mjs --serve   # http://localhost:4320
npm test
```

The game is plain JavaScript and three.js, with its own falling and piling instead of a physics library.

| File | What is in it |
| --- | --- |
| `src/econ.js` | fields, upgrades and prices |
| `src/lib.js` | every wreck, built from parts |
| `src/sim.js` | what holds up what, and how it falls |
| `src/rig.js` | the crab and what it wears |
| `src/look.js`, `src/world.js` | materials, dust, terrain, water |
| `src/town.js` | the small things you crush underfoot |
| `src/main.js` | the game itself |
| `android/` | the Android app |
| `site/` | the web page |

`node tools/regress.mjs` replays past bugs in a real browser while the server runs (set `CHROME` to the path of your Chrome). `tools/site.mjs` builds the web page with the game inside it.

Surfaces, skies, sounds and music are CC0, and the typeface is Overpass. [SOURCES.md](SOURCES.md) lists them.
