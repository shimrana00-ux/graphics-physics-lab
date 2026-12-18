# Graphics & Physics Lab

A curated set of self-contained browser experiments exploring physics, real-time graphics, vector geometry, sound, and emergent motion.

**[Open the experiment hub](./index.html)**

## Experiments

| Experiment | What it explores | Implementation |
|---|---|---|
| [Spatial Physics](./demos/spatial-physics/) | Dragging, gravity, bouncing, pointer impulses | Canvas 2D |
| [Distortion Field](./demos/webgl-distortion/) | Animated pointer-responsive wave grid | Canvas 2D |
| [SVG Morphing](./demos/svg-morph/) | Live interpolation between vector shapes | SVG + JavaScript |
| [GLSL Sandbox](./demos/glsl-sandbox/) | Editable fragment shaders and live uniforms | WebGL2 / GLSL ES 3.00 |
| [Audio Visualizer](./demos/audio-visualizer/) | Frequency spectrum and waveform visualization | Web Audio API + Canvas |
| [Fluid Field](./demos/fluid-dynamics/) | Pointer-driven particle flow | Canvas 2D |\n| [Particle Studio](./demos/particle-studio/) | Generative particle art with motion and color controls | Canvas 2D |\n| [3D Wireframe](./demos/3d-wireframe/) | Interactive rotating cube, octahedron, sphere, and torus | Canvas 2D projection |

## Run locally

Open `index.html` in a modern browser or serve the repository root with a static web server. Most experiments work from a local file. Microphone access in Audio Visualizer requires HTTPS or localhost and explicit browser permission. GLSL Sandbox requires WebGL2 support.

## Accuracy and scope

These are interactive learning experiments, not production physics engines or scientific fluid simulations. The Fluid Field is a particle-flow visualization, not a Navier–Stokes solver. The Distortion Field uses Canvas 2D; the GLSL Sandbox is the experiment that uses WebGL2.

No external libraries, build step, account, or backend service is required.

## License

MIT.
