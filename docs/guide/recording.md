# Recording and rendering

## Recording

Recording uses the browser's microphone, so the page must be served over HTTPS (or `localhost`) and the user has to grant permission.

1. Enable record on a track (`data-record="true"`, or the button in the track controls).
2. Press the record button on the transport.
3. Press stop. The recording is added to that track as a part.

From code:

```js
await track.startRecording();
// ... later
await track.stopRecording();
```

`track.isRecordEnabled()` and `track.hasActiveRecording()` tell you where you are.

The recording is kept in memory as audio data. Reloading the page loses it: there is no project file, so save anything you want to keep by rendering it.

## Rendering to a file

The render button mixes the whole project down to one `.wav` and downloads it.

```js
import { PLAYER } from "@pandaqi/pq-daw";
await PLAYER.render(daw);
```

How it works: the DAW is copied into an `OfflineAudioContext`, which renders faster than real time. A three-minute song takes a couple of seconds. Automation is sampled in small steps during that render, so an automation track still moves the way it did live.

The file is named `Mixdown.wav`.

## Why only WAV

WAV is uncompressed and large, but it is the one format the browser can produce without a library. I looked at adding MP3: the smallest encoder that worked was about ten times the size of this entire library, which is a bad trade for a widget.

If you need MP3 or OGG, convert the WAV afterwards. `ffmpeg -i Mixdown.wav mixdown.mp3` is the whole recipe.

## Limitations

- One take at a time. Starting a second recording replaces the first.
- No punch-in or overdub while recording.
- Recording goes to the track you armed, at the playhead position.
- The browser decides the microphone's sample rate; the DAW does not resample.
- Nothing is saved between page loads.
