# API

```js
import { Daw, Track, Part, Plugin, Recorder, PLAYER, AUDIO, DOM, Color } from "@pandaqi/pq-daw";
import "@pandaqi/pq-daw/auto";   // side effect: builds every .pq-daw-wrapper
```

## Daw

`new Daw({ parent, node, offline })`

- `parent`: where the DAW is built.
- `node`: an element to read the initial settings from (the `pq-daw-wrapper`).
- `offline`: build an `OfflineAudioContext` instead of a live one. Used by the renderer.

| Method | |
| --- | --- |
| `loadResources()` | Set up audio and load every source. Returns a promise. |
| `addTrack(params)` | Add a track. `{ node, redraw }`; the track reads its settings from the data attributes on `node`. |
| `removeTrack(params)` | Remove the last track, or `{ track }`. |
| `getTracks()` | Every track. |
| `togglePlayPause()` | Start or pause playback. Returns a promise. |
| `reset()` | Stop and go back to the start. |
| `setTime(t)` / `getTime()` | Playhead, in seconds. |
| `isPlaying()` / `isLoaded()` | |
| `getDuration()` / `getTotalDurationFromTracks()` | |
| `getAllParts()` / `getAllEffects()` / `getAllPartSources()` | Across all tracks. |
| `getPartsAtCurrentTime(active?)` | |
| `visualize(redrawParts?)` | Redraw the timeline. |
| `findTrackWithID(id)` | |
| `getPixelsPerSecond()`, `getTimeInPixels(t)`, `getPixelsInTime(px)` | Timeline maths. |
| `generateConfig()` | Rebuild `daw.config` from the DOM. |

### Config

`daw.config` holds `tempo`, `duration`, `trackHeight`, `trackWidth`, `cursorWidth`, `pixelsPerSecond`, `secondsPerBeat` and `colors`. It is read from the wrapper's data attributes, then from defaults.

## Track

| Method | |
| --- | --- |
| `addPart(params)` | `{ dataset, recalculate, redraw, node }`. |
| `removePart(part)` / `removeAllParts()` | |
| `getParts()`, `getPartsAtTime(time)`, `getPartsWithStatus(active)` | |
| `addEffect({ type })` | Returns the effect. |
| `removeEffect(effect)` / `removeLastEffect()` / `getEffects()` | |
| `getName()` / `setName(name)` | |
| `getType()` / `isType(tp)` | |
| `recalculateVolume()` | Reapply mute, solo, pan and phase. |
| `getWidth()`, `getDuration()`, `getNum()` | |
| `startRecording(startTime?)` / `stopRecording(stopTime?)` | Returns a promise. |
| `isMuted()`, `isSolo()`, `isPhaseInverted()`, `isRecordEnabled()` | |
| `getInputNode()`, `getOutputNode()`, `getAnalyser()` | Web Audio nodes. |

## Part

| Method | |
| --- | --- |
| `getStartTime()` / `getEndTime()` / `getDuration()` | In seconds. |
| `getOffset()` | Where in the source it begins. |
| `getSource()` | The audio URL, if any. |
| `isPlaying()` | |
| `convertToAutomationPoint()` | Turn it into an automation part. |
| `remove()` | Take it off the timeline. |

## Plugin

The base class for the effects. Each subclass builds its own HTML and audio nodes. From the outside:

- `plugin.getSettings()` for the controls
- `plugin.toggleVisibility()` to open or close its window
- `plugin.remove()`

Every control is a DOM element; read and set them like the interface does.

## PLAYER

| Method | |
| --- | --- |
| `init()` | Called by the auto entry. |
| `render(daw, playback?)` | Render to WAV and download it. |
| `downloadRender(url)` | The download step on its own. |

## AUDIO

The audio helpers: `init()`, buffer loading and caching, and converting an `AudioBuffer` to a WAV blob.

## DOM

The shared DOM helpers: drag behaviour, resizing, sliders, buttons, and the `getControlFromPathString` lookup that lets the library find a control by a dotted path.

## Color

A small RGB helper used for track colours. `getTrackColor()` on a DAW's config gives each track a different hue.

## Recorder

One recorder per track, created when the track is. It owns the `MediaRecorder` and hands the result back as a part.

## Entries

| Import | |
| --- | --- |
| `@pandaqi/pq-daw` | The classes, no side effects. |
| `@pandaqi/pq-daw/auto` | The classes plus "build every `.pq-daw-wrapper`". |
| `@pandaqi/pq-daw/global` | `globalThis.PQ_DAW` with `daw` (the class) and `daws` (the instances). |
| `@pandaqi/pq-daw/styles.css` | The stylesheet. |
| `@pandaqi/pq-daw/static/daw/...` | Icons and impulse responses. |
