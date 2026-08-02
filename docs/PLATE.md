# The background plate

The city is a **hybrid composition**: a cinematic background image (the *plate*)
with live HTML perspective-mapped onto the blank sign faces in it.

The plate is the only part of the visual stage that is an asset. Everything
else — project signs, weather, traffic, crowds, tickers, drawers, controls — is
the interaction layer, and it does not change when the plate changes.

```
  ┌─────────────────────────── stage (swappable) ───────────────────────────┐
  │  city-plate.webp       an original photographic-quality street          │
  │                        with BLANK sign faces                            │
  └─────────────────────────────────────────────────────────────────────────┘
  ┌──────────────────── interaction layer (never changes) ──────────────────┐
  │  PlateSign × 8         live HTML warped onto the sign faces             │
  │  hotspots × 3          invisible buttons over booth / mailbox / stand   │
  │  foreground layers     traffic · crowd · rain · steam · siren events    │
  │  chrome                tickers · directory · scene controls · drawers   │
  └─────────────────────────────────────────────────────────────────────────┘
```

## Current status

**A plate is installed.** `city-plate.webp` (292 KB, served) with
`city-plate.png` (2.5 MB) kept as the lossless master and last-resort fallback.
The quads in `BILLBOARD_QUADS` are measured against it.

With no plate present the app falls back to the procedural CSS/SVG city
automatically — see `usePlateSource`. Nothing is broken by removing it; the site
simply runs on the fallback stage.

To install a plate, save a 16:9 image (1920×1080 or larger) as:

```
public/city/environment/city-plate.webp    ← preferred, probed first
public/city/environment/city-plate.png     ← drop-in slot / lossless master
```

The app probes them in that order on mount and switches to the plate stage the
moment one loads. No code change, no config change, no rebuild of anything else.

AVIF works too, but a format is only probed if it is listed in `PLATE.sources`,
and an entry for a file that does not exist costs every visitor a 404 plus a
console error before the probe falls through. Add the file and the entry in the
same change, never the entry alone.

## Verifying and calibrating

Two URL flags, both intended for this job:

| Flag | Does |
| --- | --- |
| `?stage=plate` | Forces the plate stage. Use it for every verification screenshot — the fallback is silent, so without this a mistyped filename looks like "the plate rendered badly" rather than "the plate is missing". |
| `?stage=procedural` | Forces the fallback, for comparison. |
| `?calibrate=1` | Draws every billboard quad and hotspot over the stage, labelled, with a **white dot on each quad's top-left corner**. |

```
http://localhost:3000/?stage=plate&calibrate=1
```

Adjust the `buildQuad` arguments in `src/config/plate.ts` until each green
outline sits on the corresponding blank sign face in the image, then reload.
The white corner dot is the mirroring check: if it appears on the right-hand
side of a quad, that quad is wound backwards and its sign will render mirrored.

## Generating one

```bash
python scripts/generate-plate.py --variant main
```

Needs `GEMINI_API_KEY` **and billing enabled** on that Google Cloud project.
Both image models (`gemini-3-pro-image-preview` and `gemini-2.5-flash-image`)
report a free-tier quota of `limit: 0`, so an unbilled key authenticates but
cannot generate. Variants: `main`, `warmer`, `cooler`; `--flash` for a draft.

Any other source is fine too — a commissioned matte painting, a render, a
licensed photograph you have the rights to. It only has to meet the spec below.

## What the plate must contain

From `PLATE_SPEC` in `src/config/plate.ts`:

- Street-level **one-point perspective**, vanishing point at **50% / 55%**
- Buildings filling the left and right thirds, top edge down to the pavement
- Wet road across the lower half, narrowing toward the vanishing point
- **Blank sign faces** — frames, brackets and bulb borders visible, but no text
  and no artwork on them
- No readable words anywhere, no brand marks, no traced real locations

That last pair is not a stylistic preference. Project names, taglines, status
and metrics have to stay live HTML so they update from GitHub, remain
translatable and selectable, and reach a screen reader. Anything baked into the
image is invisible to all of that.

## Perspective mapping

`src/lib/homography.ts` solves the homography taking a sign's own rectangle to
the four corners of its face in the image, and emits a CSS `matrix3d`. The
element is still ordinary HTML — it is warped, not drawn.

Corners are stored in `BILLBOARD_QUADS` as percentages, so they survive any
stage size; `PlateStage` converts them to pixels against the measured stage and
re-solves on resize only.

**Winding matters.** Corners must be ordered top-left, top-right, bottom-right,
bottom-left *in screen space*. A quad wound the other way mirrors its content —
which is exactly what happened on the right-hand wall during development, and
why `buildQuad` now re-orders when the near edge is the right-hand one.

## Re-measuring the quads for a new plate

The shipped quads are derived from the composition in `PLATE_SPEC`, not measured
off a photograph. A new plate will need them adjusted:

```bash
node scripts/make-calibration-plate.mjs
# rasterise it and install as city-main.png, then load the site
```

The calibration fixture draws every quad and hotspot as a labelled outline. With
it installed, each live sign should land exactly inside its outline. Adjust the
`buildQuad` arguments in `src/config/plate.ts` until they do, then swap the real
plate back in.

`public/city/environment/calibration.png` is that fixture, pre-rendered.

## Which projects appear

`PLATE_ZONES` — currently 8 signs plus the hero. Everything else lives in the
project directory, reachable from the Projects control and the semantic list.
The full roster is always in the DOM regardless of what the stage shows.

## Performance

The plate is the only large asset requested on a healthy first load. Keep the
preferred WebP or AVIF under ~1.2 MB; the current WebP is 292 KB. The PNG master
is retained as a last-resort fallback but is not requested when the WebP loads.
Every project surface and interaction remains live HTML rather than plate pixels.
