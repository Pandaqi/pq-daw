# PQ DAW

## Install

```bash
bun add @pandaqi/pq-daw
```

```js
import "@pandaqi/pq-daw/auto"; // initializes every .pq-daw-wrapper on the page
```

The repository's `static/` folder holds the icons and impulse responses the widget loads; copy it
into your site's static folder. The standalone IIFE at `dist/pq-daw.global.js` exposes
`globalThis.PQ_DAW`.

### Styles

`dist/styles.css` is the complete stylesheet: link it and the DAW looks right.

```html
<link rel="stylesheet" href="node_modules/@pandaqi/pq-daw/dist/styles.css">
```

If you use sass, `dist/sass/_daw.scss` is the same stylesheet as a partial you can compile into your
own bundle. The DAW is deliberately not themed (light/dark), because its colours come from the
tracks themselves.

**Pandaqi DAW** is a small, limited web implementation of a "Digital Audio Workstation". 

It uses vanilla website code (HTML, CSS, JavaScript), no dependencies, so it stays small and can be embedded into any web page.

## Why?

I created it to add interactive examples to my free [Music Mixing](https://pandaqi.com/tutorials/audio/music-mixing/) guide. 

In the future, it might be used in more guides on [Pandaqi Tutorials](https://pandaqi.com/tutorials). Because, well, I went a bit overboard and turned it into much more than just a small example widget.

It was designed to plug into the Hugo static website generator that powers Pandaqi, but it works just as well in any other HTML page.

![An example of what the DAW looks like](pq-daw-header.webp)

## How to use it

```js
import "@pandaqi/pq-daw/auto";
```

Any element with the class `pq-daw-wrapper` is automatically turned into a small DAW widget.

The package ships what the widget loads at runtime under `dist/static/daw/`: the icons
(`daw/assets/pq_daw_icons.webp`) and the impulse responses (`daw/impulse_responses/`). Copy
`dist/static` into your site's static root; if you serve it elsewhere, update the CSS
`background-image` path and the `baseURL` in the reverb plugin.

A plain `<script>` tag also works: `dist/pq-daw.global.js` sets `globalThis.PQ_DAW`.

> The Hugo shortcodes in `dist/hugo/_shortcodes` are **optional**. They are just a faster way to initialize a DAW
> with specific settings. You can create the DAW completely from script, or recreate these few simple
> HTML nodes in your own system.

## What can it do?

It mimics the basic functionality any music software will have. For free! Right in your browser! 

* **Create tracks.** 
* **Record audio.** 
* **Apply effects.** 
* **Trim the audio, match to the beat, fade in/out**
* **Upload audio from your own computer**

Get creative, start **mixing and mastering** without any setup or hassle, in the browser.

It does so using the "Web Audio API", which is built into every browser by default. It was also designed to be able to _hide_ any part (to simplify the examples in my tutorials) and be as simple as possible. It surely misses a lot of functionality---feel free to use this as a starting point.

Check the [Documentation](DOCS.md) for all the details.
