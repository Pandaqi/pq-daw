# Hugo

The package ships three shortcodes and two partials in `dist/hugo`. They only build markup; the library does the rest.

## Shortcodes

```html
{{< daw tempo="120" duration="30" caption="A short demo" >}}
    {{< daw-track id="drums" volume="0.8" >}}
        {{< daw-track-part source="/audio/drums.wav" start="0" duration="8" >}}
    {{< /daw-track >}}
{{< /daw >}}
```

### `daw`

| Parameter | Default | |
| --- | --- | --- |
| `tempo` | `120` | BPM. |
| `duration` | `100` | Length of the timeline, in seconds. |
| `caption` | | Shown under the figure. |

It produces a `figure.pq-daw-wrapper` with a `daw-tracks` container and a `<noscript>`.

### `daw-track`

| Parameter | Default | |
| --- | --- | --- |
| `id` | | The track's name and its id for routing. |
| `type` | `regular` | `regular`, `bus` or `automation`. |
| `volume` | `0` | 0 to 1. |
| `pan` | `0` | -1 to 1. |
| `mute`, `solo`, `phase`, `record` | `false` | |
| `out` | `master` | Which track this one feeds. |
| `effects` | | Effects to start with, comma separated. |
| `master` | `false` | Make this the master track. |
| `visible`, `show`, `hide` | | Which controls to show. |

### `daw-track-part`

| Parameter | Default | |
| --- | --- | --- |
| `source` | | URL of the audio file. Empty makes an oscillator. |
| `start` | `0` | Position on the timeline, in seconds. |
| `duration` | | How long it plays. |
| `end` | | Where it stops on the timeline. |
| `offset` | `0` | Where in the file it starts. |
| `totalduration` | | Length of the file, if you want to skip probing it. |
| `fadestart`, `fadeend` | `0.05` | Fade lengths, in seconds. |
| `type` | `audio` | |

## Partials

`dist/hugo/_partials/daw-track.html` and `daw-track-part.html` take the same parameters as a dictionary. Use them if you generate tracks in a loop:

```html
{{ range .Params.tracks }}
    {{ partial "daw-track.html" (dict "id" .id "volume" .volume "inner" "") }}
{{ end }}
```

## Installing them

Mount the package's Hugo folder into your layouts, or copy `dist/hugo` into your theme. Both work; mounting keeps one copy:

```toml
[[module.mounts]]
    source = "node_modules/@pandaqi/pq-daw/dist/hugo"
    target = "layouts"
```
