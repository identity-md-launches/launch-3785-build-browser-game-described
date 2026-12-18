# STORM design

How STORM looks and how its screens are put together, taken from the source as built. Use it
to add to the game without breaking its look.

## Overview

STORM is a 3D sailing game in a web page. A player sails a small dinghy across a bay at night
in a gale, relights three dead buoys and gets back into harbour before the tide turns. It
should feel cold, wet and dark, with a few warm lights in it: the stern lantern, the
tanned sail, the relit buoys, the lighthouse and the town windows. Warm light means
safety and progress. Grey-blue means the storm.

The page is split in two, and the split is fixed:

- **The platform kit** (`src/platform/kit/kit.ts`, `src/platform/shell.css`, protected) draws
  the title, pause, settings, controls and end screens and the HUD pieces (objective, meters,
  counters, notices, touch buttons). The game only gives it words and three theme colours.
- **The game** (`src/game/**`) draws the 3D world and a canvas overlay on `kit.hud.canvas`:
  compass strip, markers, the wind and sail gauge, the lighting ring and the screen edges.

## Colors

Theme handed to the kit (`src/game/index.ts:976`, `gameDefinition.theme`):

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffb44c` | Lamp amber. Primary button, tagline, objective rule, meter fill. |
| `ink` | `#e8eef2` | All text on the kit's screens and HUD. |
| `surface` | `#0b1219` | Panel and button backgrounds, the page under the canvas. |

Overlay colours (`src/game/overlay.ts`, canvas `rgba()` strings):

| Use | Value |
| --- | --- |
| Unlit buoy marker | `rgba(255, 186, 96, 0.95)` (set in `index.ts`) |
| Harbour marker, "Sail drawing" text, best-trim wedge | `rgba(150, 230, 170, 0.95)`, `rgba(150, 240, 170, 1)`, `rgba(120, 230, 150, 0.55)` |
| Wind arrow | `rgba(170, 210, 255, 0.95)`; in a gust `rgba(255, 220, 120, 1)` |
| No-go zone and "Too close to the wind" | `rgba(255, 90, 60, 0.16)`, `rgba(255, 150, 120, 1)` |
| Boom line | `rgba(230, 160, 90, 1)` |
| Salvage crate marker | `rgba(150, 215, 255, 0.95)` (set in `index.ts`), matching the crate's blue strobe `#9fd8ff` (`salvage.ts`) |
| Surf cue: sea bar and "Sea astern: Surf now" / "Surfing" | `rgba(120, 240, 160, 1)` bar, 7 px; the words use the "right" green |
| Patch and lighting ring | `rgba(255, 190, 110, 0.95)` on a `rgba(10, 14, 22, 0.6)` track |
| Label plates behind overlay text | `rgba(8, 12, 20, 0.55 to 0.6)` |
| Swamping edge of the screen | `rgba(190, 30, 20, up to 0.75)` |

World colours: fog and sky horizon `#1b2430` (`FOG_COLOR`, `src/game/ocean.ts`), deep sea
`#07141c`, crest `#1d4250`, zenith `#070a10`, hull `#24463d`, sail `#c98a4b`, oilskin
`#e0b020`, buoy bands `#b3261e` / `#e6e1d6`, lamp light `#ffc46a`, lightning `#e8eeff`, moored hulls `#3b5f7a`, `#7a2f26`, `#2f5a3d`, `#6b5a2a`, turf `#25301f`, slate `#17181b`
to `#4a3e3a`, plaster `#c8c2b6`.

## World materials

Every surface in the world has a texture drawn in code (`src/game/textures.ts`); nothing is a
flat colour placeholder.

| Texture | Function | Used on |
| --- | --- | --- |
| Wet rock with lichen | `rockTexture` | Rocks, reefs, cliffs |
| Dressed stone blocks | `stoneTexture` | Breakwaters, quay |
| Planks | `woodTexture(tint)` | Dinghy hull, thwarts, spars, tiller, quay deck, crates, moored boats |
| Weathered paint or cloth | `weatheredTexture(tint, seed)` | Rail, oilskin, bucket, pennant, buoy cages, lighthouse gallery and cap, crate bands, house plaster, gull bodies, cabin tops |
| Slates | `slateTexture` | House roofs |
| Turf and tracks | `turfTexture` | The headland behind the town |
| Red and white bands | `bandTexture` | Buoys, lighthouse |
| Tanned sailcloth | `sailTexture` | The sail, furled sails on moored boats |
| Gull wing | `wingTexture` | Gull wings: grey, black tips, white trailing edge |
| Lit windows | `windowTexture` | Emissive map on the houses |
| Soft glow, fade | `glowTexture`, `fadeTexture` | Halos, the boat's contact shadow on the sea, the lighthouse beam that thins with distance |

Light: a hemisphere fill, a moonlight directional light that casts shadows around the boat
(2048 map on high, 1024 on medium, off on low), a lightning light that flares with each
strike, point lights on the stern lantern, the lighthouse, each relit buoy and each crate
(crate lights off on low). Bloom on medium and high.

Rule: amber is for light and for things to do. Blue-white is salvage, the only thing worth a
detour. Green only means "right" (trim, the way home, the moment to surf).
Red only means danger (no-go zone, swamping). Every state the gauge shows in colour is also
shown in words, so colour is never the only signal.

## Typography

- The kit's screens use the kit's type (`src/platform/shell.css`): one family, `ui-sans-serif`,
  weights 500, 700 and 800. Titles and labels are set in capitals with letter-spacing by the kit.
  The game cannot change this.
- The overlay uses one font for everything: `600 12px system-ui, -apple-system, Segoe UI,
  sans-serif` (`src/game/overlay.ts:53`, `FONT`). Distances, marker names and the gauge's advice
  are the only text the game draws.
- Words the player reads during play go through `kit.hud.say` (notices), `objective` and
  `counter`, so they get the kit's sizes on every screen shape.

## Layout and spacing

- The overlay is placed from `kit.hud.layout()` every frame through `hudRoom()`
  (`src/game/hudroom.ts`). Nothing is placed by fixed screen sizes. `clear` is the free area
  with a margin (12 to 20 px in from `free`). `slot` is the gap in the top row.
- Compass strip: top centre on a wide view, max 360 px wide. On a phone it sits in the
  top-row gap or under the objective.
- Gauge (`drawGauge`, `src/game/overlay.ts:290`): a circle of radius 58 px on a wide view,
  40 px on an upright phone and 30 px on a short view. It sits in the bottom-right corner of the free
  area on a wide view and the top-right on a phone. It has a one-line word plate under it.
  On a phone, markers keep to the left of it.
- Markers: a diamond with its name and distance when on screen. Off screen, an arrow on the
  edge with the distance. On a phone the arrows step past each other and past markers so they
  never overlap.

## Components

| Component | Where | Behaviour |
| --- | --- | --- |
| Objective | `kit.hud.objective` in `index.ts` | "Relight the buoys: n of 3", then "Run for the harbour". |
| Meters | `kit.hud.meter` | Water aboard (fills towards swamping), Hull (empties as rocks and beam-on seas hole it, refills when patched) and Tide (empties as time runs out). |
| Counters | `kit.hud.counter` | Buoys n / 3, Patches (left in the locker), Storm (Rising, Gale, Severe, Peak), Speed in knots (wide view only), Score. |
| Notices | `kit.hud.say` through `say()` and `coach()` in `index.ts` | One short sentence about what just happened or what to do. `say` is for events (gusts, big seas, rocks, spouts, the tide, a patch, salvage, a surf or a broach). `coach` is for lessons and waits until nothing else is being said: the opening steer-and-trim lesson, then the first water aboard, the first leak and the first crate in sight. Every lesson names the control for the device in use (`CONTROLS` table). |
| Wind and sail gauge | `overlay.ts` `drawGauge` | Bow up. Shows the wind arrow, the red no-go zone, the boom, the green best-trim wedge, a white bar where a big sea will come from (green and thicker when it is time to surf), and advice in words ("Haul in", "Ease out", "Sail drawing", "Too close to the wind", ", reefed", "Sea astern: Surf now", "Surfing"). |
| Work ring | `overlay.ts` | Fills around the buoy while Light is held, or over the boat while Patch is held. |
| Salvage crates | `salvage.ts` | Wooden crates with orange bands and a pole light that double-blinks blue every 1.5 s. They drift downwind, and spouts drag them in and swallow them. A marker shows the nearest within 110 m. |
| Screen edges | `overlay.ts` | Dark vignette always. A red edge that grows as water rises. No flashing with reduced motion. |
| 3D cues | `boat.ts`, `bay.ts` | Masthead pennant points downwind. The sail flogs when eased too far. The bilge water rises in the hull. Lit buoys get a light, a halo and a tall light shaft that can be seen across the bay. |

## Responsive behaviour

The kit has three layouts, and the overlay follows them from `HudLayout.shape`:

- **wide** (desktop, tablet): compass top centre, gauge bottom right above the counters,
  marker names shown next to distances.
- **upright** (phone 600 wide or less): compass under the objective, gauge top right of the
  free area, markers use distances only and stay clear of the gauge and the touch buttons.
- **short** (phone on its side): compass in the top-row gap if it is 150 px or more, small
  gauge, and only what fits when `room.tight`.

The kit's segmented control on the title screen does not wrap, so the difficulty field is
labelled "Sea" with one-word choices (Squall, Mild, Gale; `src/game/index.ts:979`). At 320 wide
longer labels were cut off. Keep any new choice to one short word.

Touch, controller and keyboard all drive the same `InputState`. Prompts name the right
control for the device in use ("Hold E", "Hold X", "Hold Light").

## Motion

The sea, sky, rain, sail, buoys and spouts are always moving. Gulls circle the harbour and
ride the gale astern of the boat, flapping in bursts and gliding, banking into turns
(`src/game/life.ts`; 7, 11 or 15 by quality). Four fishing boats moored in the basin roll
and snub at their lines. Each lightning strike draws a forked bolt over the sea, with a
glow in the cloud, timed with the thunder. A soft shadow sits under the hull on the water. Surfing widens the field of
view by up to 9 degrees for the ride. Camera shake, the surf widening, lightning brightness
and the red hurt edge are cut or reduced when the player turns on reduced motion
(`kit.reducedMotion`). With reduced motion, a lightning bolt shows at a third of its
brightness and fades without flickering (`src/game/life.ts:204`). Search `index.ts` and
`life.ts` for `reducedMotion`.

## Sound

All sound is made in `src/game/audio.ts` from noise and oscillators, through one compressor
into `kit.audio.out`.

- **Bed:** the gale (broad noise and two whistling bands), rain, the wash along the hull
  (louder and brighter with speed), the low surge, a four-voice drone that changes chord
  every 9 s and brightens with each buoy lit, and a low pulse under it. The pulse comes in
  as the storm builds and quickens towards the peak, with an off-beat once it is severe
  (`audio.ts:341`).
- **The bay's voices, placed by distance** (`bayVoices`, `index.ts:366`): each buoy's bell
  clangs as it rocks, louder as you near it, so you can find a buoy by ear. Relit buoys ring
  fuller. The lighthouse foghorn sounds every 30 s, gulls cry when they are near, and the
  hull's timbers creak more as she heels.
- **Effects:** thunder (and a crack for a close strike), a sea breaking, rocks, bailing,
  reefing, tacking, a gust, a big sea's warning, a patch's mallet, a surf, a broach, salvage,
  a buoy relit, the storm's peak, the tide warnings, a refused action, the win and the loss.

## Don't

- Don't draw a menu, button or price of the game's own. The kit owns every screen.
- Don't place overlay items by pixel sizes copied from `shell.css`. Read `kit.hud.layout()`.
- Don't add a second overlay font or more colours. Reuse the ones above.
- Don't use colour as the only signal. Add a word or a shape.
