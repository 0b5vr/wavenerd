# wavenerd-mixer

The DJ mixer for [Wavenerd](https://github.com/0b5vr/wavenerd), built on Web Audio API.

It provides:

- `Mixer`: two channels with gain, EQ and filter, a crossfader, DC removal and a master limiter
- `CueMixer`: a cue mix for headphones
- `AudioDestinationRouter`: routes sources to the output channels of the audio device
- `Reverb`, `Analyser`, `LevelMeter`

The package is private and not published. It is only meant for the Wavenerd app.

## Usage

```js
import { addWavenerdMixerModules, Mixer } from '@0b5vr/wavenerd-mixer';

const audio = new AudioContext();

// Install the audio worklets before constructing anything
await addWavenerdMixerModules(audio);

const mixer = new Mixer(audio);
deckA.node.connect(mixer.inputA);
deckB.node.connect(mixer.inputB);
mixer.output.connect(audio.destination);

mixer.xFaderPos = 0.0;
```

## Limitations

- The number of channels is fixed to two. `Mixer` and `CueMixer` hardcode the channels A and B.
- `Mixer` always creates its analysers and level meters, even when they are not used.
- Importing the package evaluates classes extending Web Audio nodes. Don't import it from a worker or an audio worklet, even for constants: it throws a `ReferenceError` such as `GainNode is not defined`.
- The package has no build. It exports the TypeScript source directly, and relies on Vite to resolve the `?url` imports of the worklets and assets.
