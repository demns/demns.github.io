# Last Ferry — web package (v0.6.0)

A side-view night driving game: get a hybrid crossover out of a dead city and onto the army convoy before it
leaves after night 10. Every night starts where the last one ended. Siphon parked cars, strip wrecks for scrap,
rest at safehouses, rescue four survivors who help on their own, and listen to Nate on 88.1.

Everything (code, models, sound, fonts) is in these files; the game makes no requests to other sites, sets no
cookies and has no tracking. The journey is saved only in the player's browser.

## What's in here

| File | What it is |
|---|---|
| `index.html`, `game.js` | The game page and the game code (three.js and planck.js bundled in). |
| `pack-models.js`, `pack-sfx.js` | 3D models and sounds, packed as text so any static host serves them. |
| `manifest.webmanifest`, `sw.js`, `icons/` | Install as an app and play offline after the first visit (https only). |
| `og-image.png` | 1200×630 preview picture for shared links. |
| `screenshots/` | Four 1280×720 screenshots. |
| `LICENSE-Big-Shoulders.txt`, `LICENSE-Overpass.txt` | Licences of the embedded Big Shoulders Display and Overpass fonts (SIL Open Font License 1.1). Keep them with the game. |
| `LICENSE-three.js.txt`, `LICENSE-planck.js.txt` | MIT licences of the bundled libraries. Keep them with the game. |

The page must be served over http(s); opening `index.html` straight from disk won't load the packs.

## Controls

W / S gas and brake · A / D lean · Space electric boost · E EV mode · H headlights · Esc pause · gamepad works too.
Built for desktop browsers (Intel UHD 630 and up); phones and tablets are not supported yet.

## Credits

3D models: Quaternius (CC0) — Zombie Apocalypse Kit, Universal Animation Library. Sounds: Kenney (CC0).
Font: Oswald (OFL). Libraries: three.js, planck.js (MIT). The car and everything else were made for this game.

## Publish a new version

Replace the files, then bump `CACHE` in `sw.js` so installed copies update.
