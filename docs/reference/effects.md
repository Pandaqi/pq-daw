# Effects

Seven effects, all built on Web Audio nodes. Each one opens its own window under the track when you click its icon.

Add one from code with `track.addEffect({ type: "reverb" })`, or list them in a track's `data-effects` attribute.

## Compressor

Lowers the loud parts so the quiet parts can be raised. Controls:

- `threshold`: the level where compression starts.
- `knee`: how gradually it eases in.
- `ratio`: how much it compresses above the threshold.
- `attack`, `release`: how fast it reacts.
- `gain`: make-up gain applied afterwards.

## Delay

Repeats the sound. Controls:

- `delayTime`: time between repeats.
- `feedback`: how much of each repeat goes into the next.
- `numRepetitions`: how many repeats are generated.
- `pingPong`: bounce between left and right.

## Distortion

Clips the waveform. The main setting is `oversample`, which is the quality of the anti-aliasing. There is deliberately no drive knob: it distorts at a fixed amount, and you control how much of it you hear with the track volume or a gain effect.

## Equalizer

A high-pass and a low-pass filter. Each has a frequency, a Q and a gain. Everything between them passes through.

## Gain

A plain volume multiplier. Useful for pushing a signal into a distortion or a compressor without touching the track fader.

## Noise

Adds noise to the signal. A dropdown picks the noise type, and a band-pass filter shapes it. Useful for texture, tape hiss, wind, that sort of thing.

## Reverb

A convolution reverb built from impulse responses. Controls:

- `pregain`: level going in.
- `predelay`: gap before the reverb starts.
- `impulse`: which impulse response file to use.
- `duration`, `decay`: how long the tail lasts.
- `reverse`: plays the impulse backwards.

The impulse responses ship with the package in `dist/static/daw/impulse_responses`. If they are not on your server, the effect is silent rather than broken.

## Order

Effects run in the order they were added. There is no drag reordering in the interface; remove and re-add to change the order.
