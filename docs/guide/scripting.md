# Scripting the DAW

Everything the interface can do, the API can do. The interface is built from the same calls.

## Create a DAW

```js
import { Daw } from "@pandaqi/pq-daw";

const daw = new Daw({
    parent: document.querySelector("#my-daw"),
    node: document.querySelector(".pq-daw-wrapper")   // optional setup node
});

await daw.loadResources();
```

`loadResources()` sets up the audio context and loads every part's source. Wait for it before playing anything.

If you pass a `node`, it is read for its settings and then removed, exactly like the automatic setup does.

## Tracks

```js
const track = daw.addTrack({
    num: 2,
    redraw: true
});

daw.getTracks();      // Track[]
daw.removeTrack();    // removes the last one
daw.removeTrack({ track });
```

`addTrack` accepts a `node` (an element to read settings from), a `dataset` object, or nothing at all. `redraw: true` rebuilds the timeline, which is what you almost always want after adding something.

## Parts

```js
const part = track.addPart({
    dataset: {
        source: "/audio/drums.wav",
        start: 0,
        duration: 8,
        offset: 0,
        fadestart: 0.1,
        fadeend: 0.1
    },
    recalculate: true,
    redraw: true
});

track.getParts();
track.removePart(part);
```

Without `duration` the part uses the length of the audio file. Without `end` it ends where the duration stops.

## Effects

```js
const reverb = track.addEffect({ type: "reverb" });
track.getEffects();
track.removeEffect(reverb);
track.removeLastEffect();
```

`type` is one of `compressor`, `delay`, `distortion`, `equalizer`, `gain`, `noise`, `reverb`. The effect's controls are DOM elements, so change them the same way the interface does:

```js
const slider = reverb.getControlWithName("settings", "pregain");
slider.value = 0.5;
slider.dispatchEvent(new Event("input"));
```

There is no `reverb.setPregain()`: the library reads the DOM, and a control only does something once it fires an event.

## Playing

```js
await daw.togglePlayPause();

daw.getTime();        // seconds
daw.setTime(4);       // jump to 4 seconds
daw.isPlaying();
daw.reset();          // back to the start and stop
```

## Reading the state

```js
daw.getTracks();
daw.getAllParts();
daw.getAllEffects();
daw.getPartsAtCurrentTime();
daw.getDuration();
daw.getTotalDurationFromTracks();
```

Every value is derived from the DOM when you ask for it, so it is always the current state.

## Offline rendering

```js
import { PLAYER } from "@pandaqi/pq-daw";

await PLAYER.render(daw);              // downloads "Mixdown.wav"
await PLAYER.render(daw, true);        // ...and plays it back as well
```

Rendering builds an `OfflineAudioContext`, copies the whole DAW into it, and renders as fast as the machine allows. A five-minute mix takes a few seconds, not five minutes.

The copy is made from the HTML, which is the reason the library keeps its state in the DOM: copying the markup copies the project.
