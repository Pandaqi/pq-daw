# Getting started

## Install

```bash
bun add @pandaqi/pq-daw
```

## Put a DAW on the page

```html
<div id="my-daw">
    <div class="pq-daw-wrapper"></div>
</div>

<script type="module">
    import "@pandaqi/pq-daw/auto";
</script>
```

The `pq-daw-wrapper` element is a setup node, not the DAW itself. On load the library reads it, builds a track and its controls next to it, and removes the setup node again.

That means the wrapper is where you describe the initial state. An empty wrapper gives you one empty track. Put tracks inside it as HTML to start with more.

```html
<figure class="pq-daw-wrapper" data-tempo="120" data-duration="30">
    <div class="daw-tracks">
        <div class="pq-daw-track" data-id="drums" data-volume="0.8">
            <div class="pq-daw-track-part" data-source="/drums.wav" data-start="0" data-duration="8"></div>
        </div>
    </div>
</figure>
```

[Scripting](/guide/scripting) covers the details and the equivalent in JavaScript.

## Styles

```html
<link rel="stylesheet" href="/node_modules/@pandaqi/pq-daw/dist/styles.css">
```

or compile `dist/sass/_daw.scss` into your own stylesheet. The DAW is not themed light/dark: its colours come from the tracks, and each track gets its own colour.

## Assets

Two things are loaded by URL by the DAW itself:

- the effect icons: `daw/assets/pq_daw_icons.webp`
- the impulse responses for the reverb: `daw/impulse_responses/*.wav`

Copy `dist/static/daw` from the package into your site's static root so they end up at `<base>/daw/...`. If they are missing the DAW still works; you just get no icons and a reverb that does nothing.

The stylesheet points at `../daw/assets/pq_daw_icons.webp`, relative to the CSS file, so it lines up when you serve the stylesheet from `/css/` and the assets from `/daw/`. If your layout is different, override the `background-image` in your own CSS.

## Without a bundler

```html
<link rel="stylesheet" href="https://unpkg.com/@pandaqi/pq-daw/dist/styles.css">
<script src="https://unpkg.com/@pandaqi/pq-daw/dist/pq-daw.global.js"></script>
```

The standalone build exposes `PQ_DAW`, initializes every wrapper it finds, and keeps the instances in `PQ_DAW.daws`.

## A DAW by hand

```js
import { Daw } from "@pandaqi/pq-daw";

const daw = new Daw({ parent: document.querySelector("#my-daw") });
await daw.loadResources();
```

`loadResources()` has to finish before you add parts that need audio, because it sets up the audio context and the buffers. If you skip the wrapper class, nothing happens automatically and you control everything.

## Hugo

There is a shortcode in the package:

```html
{{< daw >}}
    {{< daw-track name="Bass" >}}
        {{< daw-track-part source="/bass.wav" start="0" duration="8" >}}
    {{< /daw-track >}}
{{< /daw >}}
```

It wraps the same markup the setup node expects, so you don't have to remember the class names.
