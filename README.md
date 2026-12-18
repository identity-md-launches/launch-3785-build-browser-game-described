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
- **Reef** (G, right mouse, left trigger or the Reef button) to make the sail smaller. The boat is
  slower but stays upright in gusts.
- **Light** (E, controller X or the Light button): hold it within 12 m of a dark buoy.
- **Look** around with the mouse, the right stick or by dragging. The camera drifts back
  behind the boat when you let go.

What works against you: rocks and reefs (each hit holes the hull, so it leaks faster), big
seas that cross the bay (meet them bow-on), gusts (they lay the boat over if the sheet is too
tight), waterspouts that wander downwind and pull you in, rain that fills the boat, and the
tide. The storm gets worse as time passes and with each buoy lit. You win by lighting all
three buoys and sailing into the harbour basin. You lose if the boat swamps or the tide
turns first. If you do nothing, the boat swamps in about 55 to 95 seconds. There are two
weather settings: Squall (6:30 of tide) and Tempest (5:30, rougher seas, an extra spout, a
faster leak).

### Install, preview and rebuild

```bash
npm ci                          # install the locked dependencies
npm run build                   # typecheck-free production build into dist/
node scripts/share-tags.mjs     # add title, description, favicon and og tags to dist/index.html
npx vite preview                # serve dist/ at http://localhost:4173
```

`npm run dev` runs the game with hot reload. `dist/` is the committed static export. Every
asset URL in it is relative (`./assets/...`), so it works from any subpath. `dist/og.png` is
the share image. It is a 1200 by 630 screenshot of the game's own title screen, and nothing
is downloaded to make it. After a rebuild, keep it or take a new one. The platform rebuilds
the game from `src/game` with its own `index.html`, so `scripts/share-tags.mjs` and
`dist/og.png` only matter for this static export.

### Validation record

Commands that were run on the final source, and their results:

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `npx tsc --noEmit -p .` | No errors. |
| Production build | `npm run build` | Built in under 1 s. One JS chunk, 800 kB (219 kB gzip), plus CSS. |
| Rules simulation | Headless run of `gameDefinition.setup()` with a mocked kit, 30 steps a second (scratch script, not committed) | No input: swamped at 93.6 s on Squall and 54.5 s on Tempest. Bail only: lost when the tide turned at 390 s. A crude autopilot that tacks, trims, bails and lights won 2 of 3 Squall runs (3:33 and 4:22) and 1 of 3 Tempest runs (5:09). Progress never went down. |
| Browser play | Headless Chromium (SwiftShader WebGL) on the served `dist/` at 1440x900, 390x844 (touch) and 844x390 (touch): load, Play, steer, trim, bail, reef | Renders. No page errors, failed requests or horizontal overflow. The objective, meters, counters, gauge and markers show in all three layouts. The kit's own warning that `PCFSoftShadowMap` is deprecated comes from the protected kit. |
| Design probe | `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` (Playwright installed outside the repo) | 14 of 16 checks pass: render, layout, targets, contrast, eyebrows, type-sizes, type-faces, glyphs, slogans, repetition, copy-budget, chrome, motion and share. **casing** and **tracking** fail. Both come from uppercase and letter-spacing rules in the protected `src/platform/shell.css`, which this game cannot change. The 390 screenshot shows the title, the one-line description and the Play button on the first screen. |

Better Interface review (`.imd/reads/skills/better-interface/REFERENCE.md`), covering all six areas:

- **Accessibility.** The kit owns focus, keyboard, buttons and reduced motion. The game drops camera
  shake and the hurt flash and dims lightning to 20% under reduced motion
  (`src/game/index.ts:341`, `:464`, `:530`, `src/game/overlay.ts:72`). Every colour state on the gauge also has
  words (`src/game/overlay.ts:360`). Prompts name the control for the device in use
  (`src/game/index.ts:559`).
- **Layout.** Overlay pieces are placed from `kit.hud.layout()` in all three shapes, and on a phone
  markers keep clear of the gauge. Finding: the lighthouse beam drew as a solid tube across the
  view. Fixed by narrowing it and lowering its opacity (`src/game/bay.ts:229`, `:232`).
- **Writing.** Finding: the tagline was a stack of three short slogans. It is now one plain line
  (`src/game/index.ts:680`). Notices are one sentence and say what to do.
- **Typography.** One overlay font and size (`src/game/overlay.ts:49`). The kit's capitals and
  letter-spacing are outside the game's scope (see the probe).
- **Colour.** Amber is for light and goals, green for right, red for danger. Text plates sit behind
  overlay text (`src/game/overlay.ts:371`). Finding: the sea foam washed the scene out to white. Fixed
  in `src/game/ocean.ts:117`.
- **UI.** Finding: the boat could start head to wind and not move. It now starts on a reach
  (`src/game/index.ts:376`).

What was not done or measured: contrast of text over the moving 3D scene (the probe skips text
over a canvas), real phones, real controllers and touch hardware, and the frame rate on a GPU.
The headless browser renders WebGL in software, so its frame rate means nothing. Sound was
checked only as code, not by ear.
