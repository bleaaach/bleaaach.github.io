# J5012 3D teardown viewer

Interactive exploded view of the reComputer Robotics J5012, from 诗军's
`J5012_Overview_Project` (overview HTML/CSS/JS + GLB). Vendored so the compare
page can embed it without external hosting.

The vendored files are the upstream page, unchanged in structure and behaviour:
layer labels on the left, leader lines from the compute module and carrier board
to the spec panels on the right, drag-to-orbit, and the assembled / exploded
switch.

## Used by

`src/components/compare/Body.astro` — compare page Fig. 1:

```html
<iframe src="/vendor/j5012/index.html?embed=1&lang=en" loading="lazy"></iframe>
```

The figure shows `poster.webp` while the iframe is still deferred, and only sets
the iframe `src` when the figure approaches the viewport. The viewer posts
`{ type: 'j5012:ready' }` to the parent once the model is live; the page then
fades the iframe in. If loading fails, the poster stays visible.

## Embed parameters

- `embed=1` — drops the standalone header and page heading, makes the page
  background transparent so the compare figure's paper shows through, and keeps
  the full composition (labels / model / spec panels) filling the frame. The
  heading's control pair becomes a compact "Exploded / Assembled" chip group in
  the empty top-right corner of the stage. Under 900 px the spec column is
  dropped and the canvas keeps a left gutter for the layer labels.
- `lang=en|zh` — initial UI language (default `zh`). The compare page seeds this
  from the site language when it sets the iframe `src`, and pushes later switches
  with `postMessage({ type: 'j5012:lang', lang })`, so the figure follows the
  header language button instead of its hidden own toggle.

Without `embed=1` the page runs as the standalone overview.

## Local changes vs the source project

- `index.html`: embed bootstrap script; `target="_top"` on the product-selector
  link and a site-relative `href`; the exploded/assembled chip group moved into
  `#stage`.
- `viewer.js`: read `embed` / `lang` from the query string; force the light
  theme in embed; slightly higher pixel ratio in embed; `go()` so both the
  heading switch and the chips drive the same transition; skip leaders whose
  spec panel is not rendered; `postMessage` ready / error events to the parent.
- `style.css`: embed-mode block at the end (transparent page, full-height
  composition, compact spec type, chip group, narrow-width rules).

Everything else (model, layer travel, camera framing, leader geometry, PBR
finishes, orbit controls) is upstream code. To re-sync with a newer upstream
build, re-apply these patches.

## Licenses

`lib/three.txt`, `lib/draco.txt`, `lib/seeed-oshw-apache-2.0.txt`.
Model and imagery © Seeed Studio.
