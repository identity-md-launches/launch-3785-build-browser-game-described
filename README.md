# Tokies game template

A Vite + Three.js starting point for the 3D browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

The game in `src/game` is **STORM**: sail a small boat across a storm-wracked bay, relight
three dead buoys and get back into harbour before the tide turns. The Lamplight sample it
replaced is still in git history.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The game is 3D, has a goal that can be won and lost, lasts 3 to 8 minutes, and
  a player who does nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`. TEMPLATE_RULES.md has the list.
- The game is scored for quality on six lines (world, play, feel, sound,
  presentation, fit) and must reach the bar on every one.

## STORM

### How to play

- **Steer** with left and right on the move stick (A/D, the touch stick or the controller's left stick).
- **Trim the sail** with forward and back: forward hauls the sheet in, back eases it out.
  The gauge in the corner shows the wind, the boom and the best trim in green, and says
  "Haul in", "Ease out" or "Sail drawing". You can't sail into the red zone, so tack across it.
- **Bail** (F, left mouse, right trigger or the Bail button) while water is aboard. While you
  bail, you steer and trim at half rate.
- **Reef** (G, right mouse, left trigger or the Reef button) to make the sail
  smaller. The boat is slower but stays upright in gusts.
- **Patch** (Space, controller A or the Patch button): hold it for 1.6 s to plug the hull after
  the rocks. A patch cuts the leak to a fifth, or stops it. Both hands are on the mallet, so
  while you patch you cannot steer, trim or bail. You start with 3 patches (Mild 4, Gale 2) and
  can carry 5.
- **Surf** (Shift, controller B or the Surf button): when a big sea comes from right astern and
  the sail is drawing, the gauge's sea bar turns green and says "Sea astern: Surf now". Press
  (or hold) Surf as it lifts you. The sea ships no water and carries the boat at up to 1.55 times
  top speed for 4.5 s. Press it with the sea on the beam, or with the sail not drawing, and
  she broaches: she slews round and ships water. Slewing beam-on during the ride broaches too.
- **Light** (E, controller X or the Light button): hold it within 12 m of a dark buoy.
- **Salvage**: blue-blinking crates drift among the rocks. Sail through one for a spare patch
  (or score if the locker is full). Waterspouts drag crates in and swallow them. A lost or
  taken crate washes up somewhere else later.
- **Look** around with the mouse, the right stick or by dragging. The camera drifts back
  behind the boat when you let go.
- **Listen.** Each buoy has a bell that clangs as it rocks, louder the closer you are, so you
  can find a dark buoy by ear in the rain. The lighthouse foghorn marks the harbour every 30 s,
  and a low pulse under the music quickens as the storm builds.

How the mechanics feed each other: rocks hole the hull, and the leak fills the boat. Bailing
empties it, but patching stops it, at the cost of steering and of a patch you only get back
from salvage. Salvage sits near rocks and drifts into spouts. Big seas either cost time
(turn bow-on), cost water and a sprung plank (beam-on), or, met right astern with the sail
drawing, become a burst of speed that can throw you onto rocks if you don't steer.

What works against you: rocks and reefs, big seas that cross the bay, gusts (they lay the boat
over if the sheet is too tight), waterspouts that wander downwind and pull you in, rain that
fills the boat, and the tide.

### The run

- **Opening (first 30 s).** Lessons come as you play, one at a time, naming the control for your
  device. First steer and trim until the sail draws. Then the first gust (about 14 s) and how to
  ease or reef, then the first big sea (about 22 s) and how to meet or surf it. Later lessons
  come the first time water comes aboard, the hull is holed and a crate is in sight.
- **Rising pressure.** The storm builds with the clock and with every buoy lit. Seas come more
  often and bigger, gusts come closer together, more spouts form, and the Storm counter goes
  from Rising to Gale to Severe.
- **Peak.** Lighting the third buoy brings the storm's peak: a big sea and a gust within seconds,
  a burst of lightning, seas a quarter more often, and spouts that hunt the boat.
- **Ending.** Win by sailing into the harbour basin with all three buoys burning. Lose if the boat
  swamps or the tide turns first. A good run takes about 3:30 to 6 minutes. If you do nothing,
  the boat swamps in under two minutes.

**Sea (difficulty), on the title screen:** Squall (the default: 6:30 of tide, 3 patches,
7 crates), Mild (7:30 of tide, gentler seas and wind, a slower leak, no spout until the first buoy,
4 patches, 8 crates, a wider surf window) and Gale (5:30 of tide, rougher seas, an extra spout,
a faster leak, 2 patches, 5 crates, a narrower surf window). Each keeps its own best score.

### Install, preview and rebuild

```bash
npm ci                          # install the locked dependencies
npx tsc --noEmit -p .           # typecheck
npm run build                   # production build into dist/ (this empties dist/ first)
git checkout -- dist/og.png     # the build deletes the committed share image: put it back
node scripts/share-tags.mjs     # add title, description, favicon and og tags to dist/index.html
npx vite preview                # serve dist/ at http://localhost:4173
```

`npm run dev` runs the game with hot reload. `dist/` is the committed static export. Every
asset URL in it is relative (`./assets/...`), so it works from any subpath. `dist/og.png` is
the 1200 by 630 share image, a screenshot of the game's own title screen. The platform rebuilds
the game from `src/game` with its own `index.html`, so `scripts/share-tags.mjs` and
`dist/og.png` only matter for this static export.

### What the finish stage added

- **World:** every surface is textured in code. New textures for the turf behind the town,
  slate roofs, house plaster, weathered paint on the buoy cages, lighthouse gallery and cap,
  crate bands, the rail, oilskin, bucket and pennant, and gull wings (`src/game/textures.ts`).
  Four fishing boats are moored in the basin. Gulls wheel over the harbour and ride the gale
  astern of the boat. Lightning draws forked bolts over the sea with the thunder. The boat
  throws a soft shadow on the water. The lighthouse beam fades along its length
  (`src/game/life.ts`, `src/game/bay.ts`).
- **Sound:** bell buoys (placed by distance, so they help you find a buoy), the lighthouse
  foghorn, gull cries, hull creaks that grow as she heels, a crack for a close lightning strike,
  and a low pulse under the drone that comes in as the storm builds and quickens towards the
  peak (`src/game/audio.ts`, `bayVoices` in `src/game/index.ts`).
- **Words:** a shorter briefing (52 words) that keeps the situation, the four jobs and the goal.
- **Settings:** gull count scales with quality (7, 11, 15), gull and moored-boat shadows are off
  on low, and under reduced motion a bolt shows at a third of its brightness with no flicker.

### Validation record

These commands were run on the final source (stage 3):

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | No errors. |
| Production build | `npm run build`, `git checkout -- dist/og.png`, `node scripts/share-tags.mjs` | Built in about 3 s: one JS chunk of 822 kB (228 kB gzip), plus CSS. Asset URLs are relative (`./assets/...`). |
| Source rules | `grep` of `src/game` for page globals, refused member names, `any`, `as unknown`, `Object.keys/values/entries/assign`, `kit.owns`, `resume`, `preview` and `destination` | None in code. `items.json` is `{ "items": [] }`. Every sound goes to `kit.audio.out` through the game's compressor. |
| Rules simulation | A scratch script (not committed) bundles `src/game` with esbuild, mocks the kit (no WebGL, a stand-in audio graph), runs the title idle, then steps `update()` 30 times a second on each Sea setting | **Idle:** swamped at 55 s (Squall), 111 s (Mild) and 48 s (Gale), inside the 120 s limit. **Bail and wiggle the helm, no trimming:** swamped at 4:40, 5:30 and 3:44. No exceptions. Progress never went down. `start()` was called six times on one game with no reload. The stage 2 autopilot results for winning runs still apply: this stage changed no rule. |
| Browser play | Headless Chromium (SwiftShader WebGL) on the served `dist/`. 1280x720 with keyboard: Play, W, D and F held. 390x844 and 844x390 with touch: Play tapped. A second 1280x720 run dragged the camera round to the harbour. | No page errors and no requests outside the page's own server. The only console warning is three.js saying `PCFSoftShadowMap` is now `PCFShadowMap`; the kit sets that, not the game. No horizontal overflow in any of the three. In every layout the compass, markers, gauge and its advice line are inside the view and clear of the kit's objective, meters, counters, pause button and touch buttons (checked on the screenshots and against the kit's rectangles: wide meters 20,617 to 260,702 and counters 838,656 to 1260,702; upright buttons 212,548 to 374,748; side buttons 598,280 to 830,380). The harbour shot shows gulls, the striped lighthouse, the slate-roofed town with lit windows and the fading beam. |
| Frame rate | The same headless browser, title screen | 7 fps at 1280x720 and 390x844 in software rendering. The stage 2 export got 7.5 and 9 fps there. Software rendering says nothing about a GPU; the cost added is about 100 small draw calls (gulls and moored boats) and three small bolt meshes that are drawn only while a bolt shows. The sea is the main load (88k triangles at medium). |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs` (Playwright from `$HOME/.imd-taste`) | With `--out test/scratch/taste` the probe's full-page screenshot timed out after 30 s on this machine. The stage 2 export from git times out the same way here, so the cause is this machine's software WebGL, not the change. Run without `--out` (no screenshots): 14 of 16 checks pass: render, layout, targets, contrast, eyebrows, type-sizes, type-faces, glyphs, slogans, repetition, copy-budget (52 words of prose at 390, bar 60), chrome, motion and share. **casing** and **tracking** fail, as in stages 1 and 2. Both come from uppercase and letter-spacing rules in the protected `src/platform/shell.css`. My own 390x844 screenshot of the title screen shows the title, tagline, briefing, the Sea choice and Play on the first screen. |

Better Interface review (`.imd/reads/skills/better-interface/REFERENCE.md`) of the stage 3
changes, covering all six areas:

- **UI: checked. Finding (medium), fixed.** The lighthouse beam was a flat, even cone. Seen from
  near the harbour it read as a solid tan bar across the sky on the title screen and at the start
  of a run. It now fades along its length (`fadeTexture`, `src/game/bay.ts:229`). Every event
  answers in motion, light and sound. Lightning now has a bolt as well as a flash.
- **Layout: checked.** No overlay piece moved. The three screenshots and the kit's rectangles
  above show nothing of the game's under or over the kit's pieces.
- **Writing: checked. Finding (low), fixed.** The briefing ran to 57 words, near the probe's bar
  of 60. It is now 52 words and still says the situation, the jobs and the goal
  (`src/game/index.ts:975`).
- **Accessibility: checked (source and probe).** Sound carries meaning as well as mood (bells
  louder near a buoy), but nothing needs sound: buoys still have markers and distances. Reduced
  motion takes the flicker out of lightning bolts and dims them (`src/game/life.ts:204`).
- **Typography: checked.** No new font or size. The kit's capitals and tracking are outside the
  game's scope (see the probe).
- **Colour: checked.** The new world colours keep the rule that warm light means safety and
  progress and grey-blue means the storm. No new overlay colour.

Not done or measured: contrast of text over the moving 3D scene (the probe skips text over a
canvas), a real screen reader, real phones, controllers and touch hardware, and the frame rate
on a GPU. The headless browser renders WebGL in software, so its frame rate means nothing. Sound
was checked only as code (the simulation ran it against a stand-in audio graph), not by ear.
Play balance was checked by the autopilot in stage 2 and the simulation above, not by human
playtesters. A full run, start to finish, was not played in the browser: software rendering runs
the game at a few frames a second, and the kit caps each step at 1/20 s.
