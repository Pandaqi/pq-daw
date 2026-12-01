# Tracks, parts and effects

Three things, in this order: a DAW holds tracks, a track holds parts, and a track can also hold effects.

## The DAW

One DAW is one project. It has a playhead, a timeline, a transport (play, pause, stop, record, render) and a set of tracks.

`data-tempo` sets the BPM, `data-duration` the length of the timeline in seconds. Both are read from the wrapper element, or from `Daw.config` if you build one in code.

## Tracks

A track is one channel. It has the controls you expect:

| Control | Attribute | |
| --- | --- | --- |
| Volume | `data-volume` | 0 to 1. |
| Panning | `data-pan` | -1 (left) to 1 (right). |
| Mute | `data-mute` | |
| Solo | `data-solo` | |
| Phase | `data-phase` | Inverts the signal. |
| Record | `data-record` | Arms the track for recording. |
| Name/id | `data-id` | Shown in the controls. |

`data-type` chooses what kind of track it is:

- `regular`: the normal case.
- `bus`: collects the output of other tracks, through `data-out`.
- `automation`: draws a value over time instead of audio.

`data-out` points a track at another track's id, so tracks can feed a bus instead of the master.

## Parts

A part is a piece of audio placed on the timeline. It has a `data-source` (a URL), a `data-start` and `data-duration` in seconds, and a `data-offset` that says where in the source it begins.

```
data-source="/music.wav"
data-start="4"          starts at 4 seconds on the timeline
data-duration="8"       plays for 8 seconds
data-offset="2"         but begins 2 seconds into the file
data-fadestart="0.1"    fade in, in seconds
data-fadeend="0.1"      fade out
```

Parts can be dragged, resized, and moved between tracks with the mouse. A part without a source becomes an oscillator, which is useful for testing without audio files.

## Effects

A track can hold any number of effects, in any order. Click the effect icon in the track controls to open its window below the track; the window belongs to that effect and looks different per type.

The effects are compressor, delay, distortion, equalizer, gain, noise and reverb. [Effects](/reference/effects) describes each one and its settings.

Order matters: the signal runs through them top to bottom, so distortion before reverb sounds different from reverb before distortion.

## Everything is HTML

This is the part that makes the library unusual: there are almost no settings hidden in JavaScript objects. The volume of a track is a `data-volume` attribute on its element. Mute is `data-mute`. Move the slider and the attribute changes; read the attribute and you have the value.

That means you can inspect a DAW with the browser's element inspector, copy its HTML to reproduce it, and change a setting by editing one attribute. It also means the DOM is the state: if you build markup by hand, it is the same thing the code would have built.

## What it does not do

No MIDI, no virtual instruments, no automation envelopes beyond the automation track type, no undo, no project save/load, and only `.wav` export. It is one project in one page.
