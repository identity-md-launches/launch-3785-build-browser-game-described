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

### Validation record

These commands were run on the final source. The stage 2 results:

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | No errors. |
| Production build | `npm run build`, then `node scripts/share-tags.mjs` | Built in about 1 s: one JS chunk of 810 kB (223 kB gzip), plus CSS. `dist/og.png` was restored from git after the build. |
| Rules simulation | A scratch script (not committed) bundles `src/game` with esbuild, mocks the kit, and steps `update()` 30 times a second, with an autopilot that reads the gauge and markers. It tacks, trims, bails, patches when the hull is below 55%, surfs when the gauge says so, detours for nearby crates and lights buoys. It does not steer around rocks. | **Idle:** swamped at 56 s (Mild), 115 s (Squall) and 98 s (Gale). **Bail only:** lost when the tide turned on every setting. **Autopilot, 4 runs each:** Mild won 4 of 4 (4:10 to 5:57). Squall won 3 of 4 (3:56 to 5:46). Gale won 2 of 4 (3:03 and 5:57); the other two ran out of tide with 2 buoys lit. Autopilot runs surfed 0 to 3 seas and took 1 to 4 crates. Every run reached the Peak where all three buoys were lit. Progress never went down in any run. An earlier pass found the gauge saying "Surf now" before a press was accepted, which answered "Too soon". The windows now match. |
| Browser play | Headless Chromium (SwiftShader WebGL) on the served `dist/`. At 1440x900: Play, W, D, Space, Shift, G and F held. At 390x844 and 844x390 with touch: Play, then Patch, Surf and Reef held down for 250 ms each. | No page errors, failed requests or horizontal overflow. The touch layouts show Bail, Reef, Patch, Surf and Light. Patch with a sound hull says "The hull is sound". Surf with no sea says "Surf needs a big sea under the stern". The coached lesson, the three meters, the counters, the gauge and the blue Salvage marker showed in all three layouts. A synthetic tap that lasts less than one frame is not seen by the kit's touch buttons. Real fingers hold longer, and that is the protected kit's behaviour. |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` (Playwright installed under `$TMPDIR`) | 14 of 16 checks pass: render, layout, targets, contrast, eyebrows, type-sizes, type-faces, glyphs, slogans, repetition, copy-budget (57 words of prose at 390, bar 60), chrome, motion and share. **casing** and **tracking** fail, as in stage 1. Both come from uppercase and letter-spacing rules in the protected `src/platform/shell.css`. The 390 screenshot shows the title, tagline, briefing, the Sea choice and Play on the first screen. |

Better Interface review (`.imd/reads/skills/better-interface/REFERENCE.md`) of the stage 2
changes, covering all six areas:

- **Layout: checked. Finding (high), fixed.** The third difficulty choice was cut off by the kit's
  segmented control, which does not wrap: by 71 px at 320 wide and by 5 px at 390 (probe
  `layout` check). It is fixed by naming the field "Sea" with one-word choices
  (`src/game/index.ts:939`). The probe was rerun and `layout` passes. Overlay pieces are still
  placed from `kit.hud.layout()`, and the Speed counter is left out unless the view is wide
  (`src/game/index.ts:846`), so the upright phone's counter row keeps four items.
- **UI: checked. Finding (medium), fixed.** The surf cue lit before a press was accepted, so
  the game said "Surf now" and then "Too soon". The cue and the press now share one window
  (`src/game/index.ts:714`). **Finding (low), fixed:** a refused Patch muted a refused Surf for
  2 s, because both used one cooldown. Surf now has its own (`src/game/index.ts:724`). Every new
  action answers at once in motion, light and sound. Patch: amber sparks, the work ring, a
  knock-knock-knock and the Hull meter refilling. Surf: bow spray, a wider view, a rush and
  "Surfing" on the gauge. Salvage: a blue and amber burst and a chime. Broach: a slew, spray and
  a red edge.
- **Writing: checked.** Notices are one sentence that says what happened and what to do. The
  lessons name the control for the device in use (`CONTROLS`, `src/game/index.ts:93`). A refused
  action says why ("The hull is sound...", "No patches left. Sail through a salvage crate...").
- **Accessibility: checked (source and probe).** The kit owns focus, keyboard and targets
  (the probe's `targets` check passes). Under reduced motion the surf widening is off
  (`src/game/index.ts:828`), as are shake and flashes. The surf cue has words as well as the green
  bar (`src/game/overlay.ts:369`). The salvage marker has a name as well as a colour.
- **Typography: checked.** There is no new font or size. New words go through the kit's HUD,
  and the gauge uses the one overlay `FONT`. The kit's capitals and tracking are outside the
  game's scope (see the probe).
- **Colour: checked.** One new role: blue-white for salvage (`src/game/index.ts:851`,
  `src/game/salvage.ts`). Green keeps one meaning, "right", now including "surf now". Text over
  the moving 3D scene was not measured.

Not done or measured: contrast of text over the moving 3D scene (the probe skips text over a
canvas), a real screen reader, real phones, controllers and touch hardware, and the frame rate
on a GPU. The headless browser renders WebGL in software, so its frame rate means nothing. Sound
was checked only as code, not by ear. Play balance was checked by the autopilot above, not by
human playtesters.
