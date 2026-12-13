# wavenerd-visualizer

The audio visualizer for [Wavenerd](https://github.com/0b5vr/wavenerd), built on WebGL2.

`Visualizer` draws four scopes on a canvas: `vectorscope`, `oscilloscope`, `spectrum` and `waveform`.
It takes the audio data as plain `Float32Array`s, so it does not depend on the mixer or Web Audio API.
It accepts an `OffscreenCanvas` too, so it can run in a worker.

The package is private and not published. It is only meant for the Wavenerd app.

## Usage

```js
import { Visualizer } from '@0b5vr/wavenerd-visualizer';

// Give the lengths of the data passed to the waveform and the spectrum
const visualizer = new Visualizer(canvas, {
  timeDomainSize: 65536,
  frequencySize: 1024,
});
visualizer.resize(width, height);

visualizer.spectrum.mode = 'line';
visualizer.spectrum.color = [1.0, 1.0, 1.0, 1.0];

// Every frame
visualizer.clear();
visualizer.crispFramebuffer.clear();
visualizer.spectrum.setData(frequencyData);
visualizer.spectrum.render(visualizer.crispFramebuffer);
visualizer.crispFramebuffer.blit();

// When done
visualizer.dispose();
```

## Limitations

- The oscilloscope and the vectorscope use the last 8192 and 1024 samples of the given data. The data must be at least that long.
- The package has no build. It exports the TypeScript source directly, and relies on Vite to resolve the `?raw` imports of the shaders.
